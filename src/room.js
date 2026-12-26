// 房間：開房、認領位子、開始、收發。畫面的零件由 main.js 給（ui）。
import { Live, Mirror } from './live.js';
import { DAYS, BOSSES, LIVE } from './data.js';
import { store, save, labelOf, called, favs, locked } from './roster.js';
import { icon } from './icons.js';

const SITE = 'https://graceyiyo-cloud.github.io/moyu-office/', $ = (s, r = document) => r.querySelector(s);
let ui, net = null, R = null, seq = 0, tick = 0, beat = 0, sent = '', worker = null, lock = null;
export const setup = (o) => { ui = o; };
export const on = () => !!R, hosting = () => !!R?.net.host, codeInUrl = () => (new URLSearchParams(location.search).get('r') || '').match(/^\d{4}$/)?.[0];
const link = (line) => `${location.protocol === 'https:' ? location.origin + location.pathname : SITE}?r=${R.net.code}${line ? '&openExternalBrowser=1' : ''}`; // 後面那個參數讓 LINE 用手機的瀏覽器打開，才讀得到存過的密語
const load = () => net ||= new Promise((res, rej) => { const v = $('script[src*="app.js"]')?.src.split('?v=')[1], s = document.createElement('script'); s.src = `net.js${v ? `?v=${v}` : ''}`; s.onload = () => res(window.MoyuNet); s.onerror = () => { net = null; s.remove(); rej(new Error('net')); }; document.head.append(s); });
export const mark = () => url(R.net.code);
const url = (code) => { history.pushState({ s: 'room' }, '', `${location.pathname}?r=${code}#room`); };

// ── 進出 ──
export async function make() {
  const me = ++seq; try { const N = await load(), r = await N.create(store.liveLv ?? 1); if (me !== seq) { r.leave(); return; } url(r.code); begin(r); invite(); } catch { if (me === seq) { ui.note('連不上，請檢查網路'); ui.show('online'); } }
}
export async function enter(code, push) {
  const me = ++seq; if (push) url(code); ui.show('room');
  try { const N = await load(), r = await N.join(code); if (me !== seq) { if (r?.leave && !r.host) r.leave(); return; } if (!r || r === 'old') { ui.note(r ? '版本不同，請重新整理' : '沒有這間房'); history.back(); return; } begin(r); } catch { if (me === seq) { ui.note('連不上，請檢查網路'); history.back(); } }
}
function begin(r) { R = { net: r, seats: {}, p: {}, ok: {}, ask: 0, info: null, st: 0, tried: false, linked: true, done: 0 }; r.listen(hear); }
// 離開畫面就離開房間；開房的人離開，房間就關掉
export function leave() { seq++; if (!R) return; const r = R; R = null; idle(); r.net.leave(mine(r)); }
const mine = (r = R) => Object.keys(r.seats).find((k) => r.seats[k] === r.net.uid) || null;
const here = (id) => { const u = R.seats[id]; return !!u && (u === R.net.uid || R.p[u] === true); }; // 位子上的人還連著
const crew = () => Object.keys(R.seats).filter(here), count = () => crew().length;
// 準備：記的是「準備好第幾場」，場次一換就自動算沒準備。開房的人不用按，他按的是開始
const set = (u) => u === R.net.owner || R.ok[u] === (R.info.st || 0) + 1, waiting = () => crew().filter((id) => !set(R.seats[id])).length;
export const guests = () => (R ? Object.entries(R.p).filter(([u, v]) => v && u !== R.net.uid).length : 0);

function hear(k, v) {
  if (!R) return; const S = ui.sim(), live = ui.game()?.live;
  if (k === 'link') { if (R.linked && !v) ui.note('連線中斷，重新連線中'); R.linked = v; return; }
  if (k === 'in') { if (live && S.feed) { const id = Object.keys(R.seats).find((q) => R.seats[q] === v[0]); if (id) S.feed(id, v[1]); } return; }
  if (k === 's') { if (v && live && !S.over) S.feed(v); return; }
  if (k === 'end') { R.end = v; if (live && v && !S.over) over(S, v); return; }
  if (k === 'seat') { R.seats = v || {}; if (!R.tried) { R.tried = true; const s = store.liveSeat; if (!mine() && s && s !== 'boss' && !here(s)) sit(s); } }
  if (k === 'p') R.p = v || {};
  if (k === 'ready') R.ok = v || {};
  if (k === 'info') {
    if (!v) { const was = R; R = null; idle(); was.net.gone = true; was.net.leave(); ui.gone(); return; }
    const old = R.info; R.info = v; if (!hosting()) { if (v.go && v.st !== R.st && mine() && (!old || !old.go || old.st !== v.st)) join(); else if (!v.go && live && !S.over) setTimeout(() => { const g = ui.game(); if (R && g?.live && !ui.sim().over && !(R.info.go && R.info.st === R.st)) { ui.note('這一場中斷了'); ui.toRoom(); } }, 1500); }
  }
  if (live && hosting() && !S.over && (k === 'seat' || k === 'p')) S.crew([...new Set([S.me === S.boss ? 'boss' : S.me.id, ...crew()])]);
  if (ui.state() === 'room') ui.show('room'); else if (R.info) { const q = '.card.live [data-b]', b = $(q), h = button('再一場', 'again'); if (b && !h.includes(`data-b="${b.dataset.b}"`)) { const f = document.activeElement === b; b.outerHTML = h; if (f) $(q).focus(); } }
}
async function sit(id) {
  if (!R || R.sitting) return; const old = mine(); if (old === id) return; R.sitting = true; const ok = await R.net.sit(id, old); if (!R) return; R.sitting = false; if (ok) { store.liveSeat = id; save(); } else if (R.info) ui.note('這個位子有人坐了');
}

// ── 遊戲 ──
const over = (S, v) => { try { const r = JSON.parse(v); if (r.st === R.st) S.settle(r); } catch { /* 看不懂就當作沒收到 */ } };
function run(sim) { tick = beat = 0; sent = ''; R.done = 0; R.lost = false; ui.start(sim, R.info.lv); wake(true); }
function join() { const me = mine(); if (!me || !R.info?.go) return; R.st = R.info.st; run(new Mirror({ me, hunt: here('boss'), level: R.info.lv, favs: favs() })); }
export function start() {
  if (!R || !mine()) return; if (!hosting()) { join(); return; }
  const n = waiting(), t = Date.now() - R.ask; if (n && !(t > 600 && t < 3500)) { if (t > 600) { R.ask = Date.now(); ui.note(`還有 ${n} 人沒準備，再按一次直接開始`); } return; } R.ask = 0; // 有人一直不按，也不會卡住大家
  const st = R.st = (R.info.st || 0) + 1; R.info = { ...R.info, st, go: true };
  R.net.start(st).catch(() => ui.note('連線不穩，請再試一次')); run(new Live({ me: mine(), crew: crew(), level: R.info.lv, favs: favs() }));
}
export function ready() { if (!R?.info || !mine() || hosting()) return; R.net.ready(set(R.net.uid) ? null : (R.info.st || 0) + 1).catch(() => ui.note('連線不穩，請再試一次')); }
// 每一格之後呼叫：開房的人廣播，其他人傳自己的動作
export function step(sim, dt) {
  if (!R) return; tick += dt; beat += dt;
  if (hosting()) { if (sim.over) { stop(sim); return; } if (tick >= 0.1) { tick = Math.min(tick - 0.1, 0.05); R.net.cast(sim.snap()); } return; }
  if (sim.quiet > 15 && !R.lost) { R.lost = true; ui.note('連線中斷，先回房間'); ui.toRoom(); return; }
  const p = sim.pack(); if ((p !== sent && tick >= 0.1) || beat > 1.5) { if (R.net.send(p)) { sent = p; beat = 0; } tick = 0; }
}
// 開房的人提早結束也會送出結算
export function stop(sim) { if (!R) return; if (hosting() && R.done !== R.st) { R.done = R.st; R.net.finish(R.st, sim.report()).catch(() => {}); } idle(); }
function idle() { wake(false); hide(false); }
// 開房的人切到別的分頁時，用背景計時器繼續算，其他人才不會停住（手機鎖定螢幕還是會停）
export function hide(yes, f) {
  if (!yes) { worker?.terminate(); worker = null; return; } if (worker || !hosting()) return;
  try { const u = URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'])); worker = new Worker(u); URL.revokeObjectURL(u); let t = performance.now(); worker.onmessage = () => { const n = performance.now(); let d = Math.min(1, (n - t) / 1000); t = n; for (; d > 0.001; d -= 0.05) f(Math.min(d, 0.05)); }; } catch { /* 不支援就停著 */ }
}
async function wake(yes) { try { if (yes) lock = await navigator.wakeLock?.request('screen'); else { await lock?.release(); lock = null; } } catch { /* 不支援 */ } }

// ── 畫面 ──
export const lobby = () => ui.page('連線', `<div class="cells two lob"><button data-act="mkroom"><em>找大家來</em><b>開房間</b></button><label><em>輸入房號</em><input class="code" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" enterkeyhint="go" placeholder="0000" aria-label="房號"></label></div>`);
// 開始、準備的按鈕，房間和結算畫面共用。word：可以開始時的字
export function button(word, ic) {
  const n = waiting(), i = ic ? icon(ic) : '', [t, a, c] = !mine() ? ['先選座位'] : hosting() ? (n ? [`等 ${n} 人準備`, 'live', ' alt'] : [i + word, 'live', '']) : R.p[R.net.owner] !== true ? ['開房的人不在'] : R.info.go ? ['加入', 'live', ''] : set(R.net.uid) ? [`${icon('check')}已準備`, 'ready', ' alt'] : [ic ? i + word : '準備', 'ready', ''];
  return `<button class="go${c || ''}" data-act="${a || ''}" data-b="${a || ''}${c || ''}${n}"${a === 'ready' ? ` aria-pressed="${!!c}"` : ''}${a ? '' : ' disabled=""'}>${t}</button>`;
}
export function room() {
  if (!R?.info) return ui.page('房間', '<p class="wait" role="status">連線中</p>'); const me = mine(), I = R.info, boss = here('boss'), host = hosting(), spy = me === 'boss', L = boss ? LIVE.days.map((d) => DAYS[d]) : BOSSES;
  // 老闆不知道哪些位子是真人，只看得到人數
  const cell = (s) => { const id = s.boss ? 'boss' : s.id, u = R.seats[id], took = !!u && u !== R.net.uid && here(id), see = took && (!spy || s.boss), own = u === R.net.uid, ok = (see || own) && !(own && host) && set(u); return { cls: u === R.net.uid ? 'on' : see ? 'took' : '', off: see, note: see ? `，有人坐了${ok ? '，準備好了' : ''}` : s.boss && !boss ? '，現在是電腦' : '', html: `${s.boss ? `<small>${boss ? '真人' : '電腦'}</small>` : ''}${ok || (see && !s.boss) ? `<u>${icon(ok ? 'check' : 'person')}</u>` : ''}` }; };
  return ui.page(`房間 ${R.net.code}<small>${count()} 人</small>`, `<div class="cells seg">${L.map((b, i) => `<button data-lv="${i}" class="${i === I.lv ? 'on' : ''}" aria-pressed="${i === I.lv}" ${host ? '' : 'disabled'}><b>${ui.esc(called(b.n))}</b><small>${b.note}</small></button>`).join('')}</div><div class="scroll">${ui.chart(cell, 'button', true)}</div>${button('開始')}`, locked() ? `<button class="ic" data-act="invite" aria-label="邀請">${icon('invite')}</button><button class="ic" data-act="pass" aria-label="輸入密語">${icon('lock')}</button>` : `<button class="pill" data-act="invite">${icon('invite')}邀請</button>`);
}
export async function invite() { if (!R) return; ui.nav('invite'); const N = await load(); ui.sheet(`<button class="ic share" data-act="back" aria-label="關閉">${icon('x')}</button><h2>房號 ${R.net.code}</h2><div class="qr">${N.qr(link())}</div><div class="btns h"><button class="go" data-act="send">${icon('share')}分享</button><button class="go alt" data-act="link">${icon('copy')}複製連結</button></div>`); }
export async function share(copy) {
  if (!R) return; const text = `來摸魚辦公室一起玩，房號 ${R.net.code}`, l = link(true);
  try { if (!copy && navigator.share) await navigator.share({ text, url: l }); else { await navigator.clipboard.writeText(copy ? l : `${text}\n${l}`); ui.note('已複製，可以貼到 LINE'); } } catch (e) { if (e.name !== 'AbortError') ui.note('無法分享'); }
}
export function pick(id) { if (R?.info && !(ui.game())) sit(id); }
export function level(i) { if (!hosting() || i === R.info.lv) return; R.info.lv = i; store.liveLv = i; save(); ui.show('room'); R.net.level(i).catch(() => {}); }
// 結算：真人的名次
export function results(sim) {
  const b = sim.board(), boss = sim.mode === 'boss', me = b.find((x) => x.id === sim.me.id), top = b.find((x) => x.rank === 1), t = boss ? (sim.caught ? '下班' : '一個都沒抓到') : !me ? '下班' : me.rank ? `第 ${me.rank} 名` : '今天太認真了';
  return { top: top?.id, html: `${top ? ui.face(top.id) : ''}<h2>${t}</h2>${boss ? `<div class="nums"><div><b>${sim.caught}</b>抓到</div><div><b>${sim.wrong}</b>冤枉</div></div>` : ''}${b.length ? `<section class="pay ranks"><h3>${icon('crown')}摸魚名次</h3><ol>${b.map((x) => `<li${x.id === sim.me.id ? ' class="me"' : ''}><b>${x.rank || '－'}</b><i>${ui.esc(labelOf(x.id))}</i><span>${x.pay} 元</span><span>摸魚 ${x.fun}</span></li>`).join('')}</ol></section>` : ''}` };
}
