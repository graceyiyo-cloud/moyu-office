// 連線：Firebase 匿名登入和即時資料庫。另外打包成 net.js，進入連線畫面才下載。
// 規則在 firebase/rules.json。這裡的金鑰只是專案的識別，本來就會公開，能做什麼由規則決定。
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence, signInAnonymously } from 'firebase/auth';
import { getDatabase, ref, get, set, update, remove, onValue, onChildAdded, onChildChanged, onDisconnect, serverTimestamp } from 'firebase/database';
import qrcode from 'qrcode-generator';

const CONFIG = { apiKey: 'AIzaSyBGknx2cgEVDT5s6pHZbEmWaeqRzoTdTHk', authDomain: 'moyu-office-online.firebaseapp.com', projectId: 'moyu-office-online', appId: '1:567171243320:web:ad43bd5a44379a34aab5cd', databaseURL: 'https://moyu-office-online-default-rtdb.asia-southeast1.firebasedatabase.app' };
export const V = 2; // 傳輸格式或辦公室平面改了就加一，新舊版不能同一間
const HOURS = 6; // 房間最多留幾小時，要和規則一致
let db, uid;

export async function login() {
  if (uid) return uid; if (!db) { const app = initializeApp(CONFIG); login.auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence] }); db = getDatabase(app); }
  await login.auth.authStateReady(); uid = (login.auth.currentUser || (await signInAnonymously(login.auth)).user).uid; return uid;
}
const at = (code, p = '') => ref(db, `rooms/${code}${p && `/${p}`}`);

// 開房：隨機四位數，被用掉就換一個
export async function create(lv) {
  await login(); let err;
  for (let i = 0; i < 8; i++) { const code = String(1000 + Math.floor(Math.random() * 9000)); try { await set(at(code), { host: uid, at: serverTimestamp(), info: { v: V, lv, st: 0, go: false } }); return new Room(code, true); } catch (e) { err = e; if (e.code !== 'PERMISSION_DENIED') throw e; } }
  throw err;
}
// 進房：沒有這間傳回 null，版本不同傳回 'old'
export async function join(code) {
  await login(); const [host, t, info] = (await Promise.all(['host', 'at', 'info'].map((k) => get(at(code, k))))).map((s) => s.val());
  if (!host || !info || Date.now() - t > HOURS * 36e5) return null; if (info.v !== V) return 'old'; const r = new Room(code, host === uid, host); if (r.host && info.go) await r.abort(); return r;
}

class Room {
  constructor(code, host, owner = uid) { Object.assign(this, { code, host, owner, uid, off: [], busy: 0 }); }
  // f(種類, 內容)：info 房間狀態、seat 位子、p 誰還連著、ready 誰準備好第幾場、s 畫面、end 結算、in 別人的動作、link 自己有沒有連上
  listen(f) {
    const on = (p, k = p) => this.off.push(onValue(at(this.code, p), (s) => f(k, s.val()), () => f('info', null)));
    this.off.push(onValue(ref(db, '.info/connected'), (s) => { const ok = s.val() === true; f('link', ok); if (ok) this.here(); })); on('seat'); on('p'); on('ready');
    if (this.host) { const g = (s) => f('in', [s.key, s.val()]); this.off.push(onChildAdded(at(this.code, 'in'), g), onChildChanged(at(this.code, 'in'), g)); } else { on('end'); on('s'); }
    on('info');
  }
  async here() { const p = at(this.code, `p/${uid}`); try { await onDisconnect(p).set(false); if (!this.gone) await set(p, true); } catch { /* 房間已經關了 */ } }
  // 換位子；被別人先坐走傳回 false
  async sit(id, old) { try { await update(at(this.code), { ...(old ? { [`seat/${old}`]: null } : {}), ...(id ? { [`seat/${id}`]: uid } : {}) }); return true; } catch { return false; } }
  ready(st) { return set(at(this.code, `ready/${uid}`), st); }
  level(lv) { return set(at(this.code, 'info/lv'), lv); }
  start(st) { return update(at(this.code), { 'info/st': st, 'info/go': true, at: serverTimestamp(), s: null, end: null, in: null }); }
  finish(st, r) { return update(at(this.code), { 'info/go': false, s: null, in: null, end: JSON.stringify({ st, ...r }) }); }
  abort() { return update(at(this.code), { 'info/go': false, s: null, in: null }); }
  // 網路塞住時先不送，免得越積越多
  put(p, v) { if (this.busy > 4) return false; this.busy++; const f = () => { this.busy--; }; set(at(this.code, p), v).then(f, f); return true; }
  cast(s) { return this.put('s', s); }
  send(s) { return this.put(`in/${uid}`, s); }
  async leave(seat) {
    this.gone = true; for (const f of this.off.splice(0)) f(); const p = at(this.code, `p/${uid}`);
    try { await onDisconnect(p).cancel(); if (this.host) await remove(at(this.code)); else await update(at(this.code), { [`p/${uid}`]: null, [`in/${uid}`]: null, [`ready/${uid}`]: null, ...(seat ? { [`seat/${seat}`]: null } : {}) }); } catch { /* 已經斷線或關房 */ }
  }
}

export function qr(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="加入房間的 QR code" shape-rendering="crispEdges"><path d="${d}" fill="currentColor"/></svg>`; }
