// 名單：內建（names.js，輸入密語才解得開）→ 本機 roster.local.js → 瀏覽器裡自己改的，後面的蓋過前面的。
// 每個人一行字：姓名 男／女 髮型 髮色 眼鏡 愛做的事，除了姓名都可以省略，沒寫男女就是女生角色（老闆沒寫就是男生）。
// 第一個詞是姓名，還沒有姓名的寫「-」，例如「- 男 平頭」；直接從男女寫起也可以。
import { SEATS } from './layout.js';
import { KINDS, SEAT_KINDS, favDefault } from './data.js';
import { HAIR_NAMES, HAIRC_NAMES, hairDefault } from './people.js';
import { LOCKED } from './names.js';
import { toKey, open } from './lock.js';
const KEY = 'moyu-office.v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const store = { names: {}, looks: {}, days: {}, bosses: {}, tally: {}, seat: null, sound: true, best: 0, seen: {}, key: '', ...load() };
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 無痕模式 */ } };
export const STAFF = SEATS.filter((s) => !s.vacant && !s.boss);

// 「王小明 男 平頭 黑色 眼鏡 零食」→ { n, m, h, c, g, f }
export const FAV_NAMES = { phone: '手機', snack: '零食', shop: '網拍', video: '影片', nap: '睡覺' };
export function parse(t) {
  const o = {}, name = [];
  for (const [i, w] of String(t).trim().split(/\s+/).entries()) {
    const h = HAIR_NAMES.indexOf(w), c = HAIRC_NAMES.indexOf(w), f = SEAT_KINDS.find((k) => FAV_NAMES[k] === w || KINDS[k].n === w);
    if (/^[男女]生?$/.test(w)) o.m = w[0] === '男'; else if (!i) name.push(w); else if (h >= 0) o.h = h; else if (c >= 0) o.c = c; else if (w === '眼鏡') o.g = true; else if (w === '沒戴眼鏡') o.g = false; else if (f) o.f = f; else name.push(w);
  }
  o.n = name.join(' ').replace(/^[-－]\s*/, '').slice(0, 8); return o;
}
const table = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).map(([k, v]) => [k, parse(v)]));
let base = {}, local = {};
// 解開後只記住金鑰，不記密語；換了密語，舊金鑰就失效，要重新輸入
export const locked = () => !!LOCKED && !!globalThis.crypto?.subtle && !Object.keys(base).length && !Object.keys(local).length;
export async function unlock(pass, box = LOCKED) { const key = await toKey(pass, box), o = await open(key, box); if (o) { base = table(o); store.key = key; save(); } return !!o; }
export async function unlockSaved(box = LOCKED) { if (!box || !store.key) return false; const o = await open(store.key, box); if (o) base = table(o); else { store.key = ''; save(); } return !!o; }
export const setLocal = (o) => { local = table(o); };
const given = (id) => ({ ...base[id], ...local[id] }); // 名單裡寫的，不含瀏覽器裡改的
const mine = (id) => { const v = store.looks[id]; return typeof v === 'number' ? { h: v } : v || {}; }; // 舊版只存髮型編號
export const nameOf = (id) => (id in store.names ? store.names[id] : given(id).n || '');
export const labelOf = (id) => nameOf(id) || (id === 'boss' ? '老闆' : `分機 ${id}`);
export const called = (t) => t.replace('老闆', () => labelOf('boss')); // 畫面上的「老闆」換成名單裡的稱呼，分享出去的文字不換
const BOSS = { true: { h: 11, c: 6 }, false: { h: 32, c: 2 } }, hairOf = (id, m) => (id === 'boss' ? BOSS[!!m] : hairDefault(id, m)); // 老闆預設是西裝頭，換成女生是包頭
const plain = (id, m) => (id === 'boss' ? { m: true, ...hairOf(id, m ?? true), g: true } : { m: false, ...hairOf(id, m), g: false, f: favDefault(id) });
export const lookOf = (id) => { const o = { ...given(id), ...mine(id) }; return { ...plain(id, o.m), ...o }; };
// 換成男生或女生角色：髮型、髮色沒特別選過就跟著換
export function recast(id, look, m) { const a = hairOf(id, look.m), b = hairOf(id, m), o = { ...look, m }; for (const k of ['h', 'c']) if (o[k] === a[k]) o[k] = b[k]; return o; }
export function setPerson(id, v, look) {
  v = v.trim().slice(0, 8); if (v === (given(id).n || '')) delete store.names[id]; else store.names[id] = v;
  const d = { ...plain(id, look.m), ...given(id) }, o = {}; for (const k of ['m', 'h', 'c', 'g', 'f']) if (look[k] !== d[k]) o[k] = look[k];
  if (Object.keys(o).length) store.looks[id] = o; else delete store.looks[id]; save();
}
export const favs = () => Object.fromEntries(STAFF.map((s) => [s.id, lookOf(s.id).f]));
// 只寫出特別指定過的外觀，沒指定的維持預設。老闆在第一行，分機寫成「老闆」
const row = (id) => { const g = given(id), o = { ...g, ...mine(id) }, look = [o.m ? '男' : o.m === false && (id === 'boss' || g.m) ? '女' : '', HAIR_NAMES[o.h], HAIRC_NAMES[o.c], o.g === undefined ? '' : o.g ? '眼鏡' : g.g || id === 'boss' ? '沒戴眼鏡' : '', FAV_NAMES[o.f]].filter(Boolean); return [id === 'boss' ? '老闆' : id, nameOf(id) || (look.length ? '-' : ''), ...look].filter(Boolean).join(' '); };
export const exportText = () => ['boss', ...STAFF.map((s) => s.id)].map(row).join('\n');
export function importText(t) {
  let n = 0; const ok = new Set(STAFF.map((s) => s.id));
  for (const line of t.split(/\r?\n/)) { const m = line.trim().match(/^(\d{3}|老闆)[\s,，:：]+(\S.*)$/), id = m && (m[1] === '老闆' ? 'boss' : m[1]); if (!m || !(id === 'boss' || ok.has(id))) continue; const { n: name, ...look } = parse(m[2]); if (!name && !Object.keys(look).length) continue; const now = lookOf(id); setPerson(id, name || nameOf(id), { ...('m' in look ? recast(id, now, look.m) : now), ...look }); n++; }
  return n;
}
