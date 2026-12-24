// 名單：程式只內建分機，不含任何姓名。姓名存在瀏覽器或本機的 roster.local.js（不進 Git）。
import { SEATS } from './layout.js';
const KEY = 'moyu-office.v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const store = { names: {}, looks: {}, days: {}, bosses: {}, seat: null, sound: true, best: 0, seen: {}, ...load() };
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 無痕模式 */ } };
export const STAFF = SEATS.filter((s) => !s.vacant && !s.boss);
let local = {};
export const setLocal = (o) => { local = o && typeof o === 'object' ? o : {}; };
export const nameOf = (id) => (id in store.names ? store.names[id] : local[id] || '');
export const labelOf = (id) => (id === 'boss' ? '老闆' : nameOf(id) || `分機 ${id}`);
export const setName = (id, v) => { v = v.trim().slice(0, 8); if (v === (local[id] || '')) delete store.names[id]; else store.names[id] = v; save(); };
export const exportText = () => STAFF.map((s) => `${s.id} ${nameOf(s.id)}`.trim()).join('\n');
export function importText(t) {
  let n = 0; const ok = new Set(STAFF.map((s) => s.id));
  for (const line of t.split(/\r?\n/)) { const m = line.trim().match(/^(\d{3})[\s,，:：]+(.{1,8})$/); if (m && ok.has(m[1])) { store.names[m[1]] = m[2].trim(); n++; } }
  if (n) save(); return n;
}
