// 辦公室場景
import * as THREE from 'three';
import { ROOM, SEATS, DIVIDERS, DIV_H, CABINETS, CAB_H, PILLAR, PANTRY, FRIDGE, LOCKERS, PRINTER, SOFA, SHELF, PLANTS, DOOR, VIEW } from './layout.js';
import { Bag, matte, satin, tex, seeded } from './build3d.js';

const C = { oak: '#dcc6a2', oakD: '#c4a87e', cream: '#f1e9da', white: '#faf7f0', wall: '#f3ecdf', black: '#2b2927', steel: '#b9b3a7', ink: '#4b423b', green: '#7f9a72', greenD: '#5f7f5c', pink: '#e79aae', gold: '#c9a24e' };
const pick = (r, a) => a[(r() * a.length) | 0];

// ── 螢幕畫面 ──
const scr = (bg, f) => new THREE.MeshBasicMaterial({ map: tex(160, 96, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); f(g, w, h); }), toneMapped: false });
const bar = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, 160, 11); };
export const SCREENS = {
  sheet: scr('#fbfbf7', (g) => { bar(g, '#6f9a7c'); g.strokeStyle = '#cdd6cc'; for (let y = 22; y < 96; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(160, y); g.stroke(); } for (let x = 24; x < 160; x += 27) { g.beginPath(); g.moveTo(x, 13); g.lineTo(x, 96); g.stroke(); } g.fillStyle = '#7d8780'; for (let i = 0; i < 34; i++) g.fillRect(28 + (i % 5) * 27, 25 + ((i / 5) | 0) * 9, 8 + (i * 7) % 13, 3); g.fillStyle = '#e9d9a8'; g.fillRect(105, 40, 26, 9); }),
  doc: scr('#d9d6cd', (g) => { bar(g, '#6d86a8'); g.fillStyle = '#fff'; g.fillRect(36, 16, 88, 80); g.fillStyle = '#8b8b88'; for (let i = 0; i < 9; i++) g.fillRect(46, 26 + i * 8, i % 4 === 3 ? 36 : 68, 3); }),
  erp: scr('#eef0ef', (g) => { bar(g, '#8a7f74'); g.fillStyle = '#d5dcd8'; g.fillRect(0, 11, 34, 85); for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#fff' : '#e4e9e5'; g.fillRect(40, 18 + i * 11, 114, 10); g.fillStyle = '#7f8b85'; g.fillRect(44, 22 + i * 11, 20 + (i * 13) % 24, 3); g.fillRect(112, 22 + i * 11, 30, 3); } }),
  shop: scr('#fff4ee', (g) => { bar(g, '#e8825f'); const c = ['#f2b8a4', '#b9cfe0', '#f3d58f', '#c8dab8', '#e4b7cf', '#c9bfe2', '#f0c1a0', '#a9d3c9']; for (let i = 0; i < 8; i++) { const x = 8 + (i % 4) * 37, y = 17 + ((i / 4) | 0) * 40; g.fillStyle = '#fff'; g.fillRect(x, y, 33, 36); g.fillStyle = c[i]; g.fillRect(x + 3, y + 3, 27, 21); g.fillStyle = '#d95f43'; g.fillRect(x + 3, y + 28, 16, 4); } }),
  video: scr('#1d1b22', (g) => { const s = g.createLinearGradient(0, 0, 160, 96); s.addColorStop(0, '#7fb6d9'); s.addColorStop(1, '#f2c0a8'); g.fillStyle = s; g.fillRect(6, 5, 148, 76); g.fillStyle = '#f6efe2'; g.beginPath(); g.ellipse(80, 62, 30, 24, 0, 0, 7); g.fill(); g.beginPath(); g.arc(80, 38, 19, 0, 7); g.fill(); g.beginPath(); g.moveTo(63, 30); g.lineTo(64, 10); g.lineTo(77, 22); g.moveTo(97, 30); g.lineTo(96, 10); g.lineTo(83, 22); g.fill(); g.fillStyle = '#40352f'; g.beginPath(); g.arc(73, 37, 2.6, 0, 7); g.arc(87, 37, 2.6, 0, 7); g.fill(); g.fillStyle = '#777'; g.fillRect(6, 86, 148, 4); g.fillStyle = '#e25b4a'; g.fillRect(6, 86, 62, 4); }),
  off: new THREE.MeshStandardMaterial({ color: '#1c1b1d', roughness: 0.35 }),
};
export const WORK_SCREENS = ['sheet', 'doc', 'erp'];

// ── 桌面 ──
function plant(b, x, y, z, s = 1) { b.cyl(0.055 * s, 0.045 * s, 0.11 * s, C.gold, x, y + 0.055 * s, z, 16); for (let i = 0; i < 8; i++) { const a = i * 2.4, l = (0.16 + (i % 3) * 0.05) * s; b.add(new THREE.ConeGeometry(0.018 * s, l, 4), i % 2 ? C.greenD : '#8fa562', x + Math.sin(a) * 0.022 * s, y + 0.1 * s + l / 2, z + Math.cos(a) * 0.022 * s, Math.cos(a) * 0.22, a, -Math.sin(a) * 0.22, [1, 1, 0.45]); } }
function bouquet(b, r, x, y, z, s, colors, pot = '#efe8da') {
  b.cyl(0.15 * s, 0.11 * s, 0.2 * s, pot, x, y + 0.1 * s, z, 18);
  for (let i = 0; i < 14; i++) { const a = r() * 7, h = r(); b.add(new THREE.ConeGeometry(0.035 * s, 0.24 * s, 4), pick(r, [C.greenD, C.green, '#6b8f6e']), x + Math.sin(a) * 0.2 * s, y + (0.24 + h * 0.14) * s, z + Math.cos(a) * 0.2 * s, Math.cos(a) * 1.1, 0, -Math.sin(a) * 1.1); }
  for (let i = 0; i < 40; i++) { const t = i / 40, a = i * 2.4, rad = Math.sqrt(1 - (t * 0.95) ** 2) * 0.23 * s; b.ball((0.038 + r() * 0.026) * s, pick(r, colors), x + Math.sin(a) * rad, y + (0.23 + t * 0.24) * s, z + Math.cos(a) * rad, [1, 0.8, 1], 1); }
}
const FL = [['#c0304a', '#b79ad6', '#f4ecdf', '#8d6cc0', '#d9435a'], ['#5b45a8', '#7a5cc4', '#f0a9bd', '#c63a56', '#fbeef0', '#e2718f'], ['#6a4bb5', '#f3b9c6', '#c34d9b', '#e07ab8', '#cfd98f', '#8f6ccf']];
const BIND = ['#8fa58c', '#d9b48f', '#e8dcc4', '#a9a3b8', '#c98b7b', '#f7f2e6', '#7d8ea3'];
const DOORMAT = [ROOM.x0 + 0.55, DOOR.z];
const FIG = ['#f2a7b8', '#fdfaf2', '#f3c53c', '#8cc0a5', '#f0935d', '#6b5b95'];

function desk(b, g, s, i) {
  const r = seeded(i * 77 + 13), T = 0.74;
  b.at(s.x, 0, s.z, s.yaw, () => {
    b.rbox(1.495, 0.035, 0.745, 0.012, C.oak, 0, T - 0.018, 0); b.box(1.46, 0.5, 0.02, C.white, 0, 0.47, 0.34);
    for (const x of [-0.72, 0.72]) b.box(0.035, 0.7, 0.62, '#e6dfd0', x, 0.36, 0);
    b.rbox(0.38, 0.56, 0.52, 0.02, C.white, 0.5, 0.32, 0.03); for (let k = 0; k < 3; k++) { b.box(0.36, 0.006, 0.01, '#cfc6b4', 0.5, 0.24 + k * 0.17, -0.232); b.box(0.1, 0.014, 0.012, '#8d8578', 0.5, 0.2 + k * 0.17, -0.233); }
    if (s.id === '-') return;
    const mx = s.boss ? 0 : (r() - 0.5) * 0.16, up = r() < 0.4 ? 0.09 : 0; s.mon = { x: mx, y: T + 0.29 + up, z: 0.2 };
    if (up) { b.rbox(0.62, 0.02, 0.24, 0.006, '#c08a55', mx, T + 0.08, 0.2); for (const x of [-0.29, 0.29]) b.box(0.02, 0.075, 0.22, '#c08a55', mx + x, T + 0.038, 0.2); }
    b.cyl(0.1, 0.11, 0.014, C.black, mx, T + 0.01 + up, 0.23, 20); b.box(0.045, 0.16, 0.03, C.black, mx, T + 0.09 + up, 0.25);
    b.rbox(0.56, 0.345, 0.032, 0.01, C.black, mx, s.mon.y, 0.222);
    b.rbox(0.4, 0.018, 0.13, 0.006, '#353231', mx, T + 0.01, -0.13); for (let k = 0; k < 3; k++) b.box(0.37, 0.004, 0.026, '#55504d', mx, T + 0.02, -0.165 + k * 0.034);
    const pad = pick(r, ['#f0b9ac', '#bfcfb8', '#d8c7e2', '#e9d7b4']); b.rbox(0.2, 0.006, 0.18, 0.003, pad, mx + 0.34, T + 0.004, -0.13, 0.15); b.rbox(0.055, 0.03, 0.09, 0.014, pick(r, ['#f3b4c3', '#3a3735', '#fbf7ef']), mx + 0.34, T + 0.02, -0.13);
    // 米色話機
    b.at(-0.58, T, 0.12, 0.25, () => { b.rbox(0.19, 0.05, 0.2, 0.015, '#ece3cf', 0, 0.025, 0); b.rbox(0.055, 0.04, 0.21, 0.018, '#e2d7bf', -0.062, 0.07, 0); for (let k = 0; k < 12; k++) b.box(0.016, 0.006, 0.016, '#a99f8c', 0.018 + (k % 3) * 0.026, 0.053, -0.05 + ((k / 3) | 0) * 0.026); });
    if (s.vacant) return;
    if (r() < 0.55) plant(b, 0.6, T, 0.24, 0.9 + r() * 0.4);
    if (r() < 0.6) { const c = pick(r, ['#fbf7ee', '#e8b8a8', '#a9bfa2', '#c9d6e2']); b.cyl(0.038, 0.034, 0.085, c, 0.62, T + 0.043, -0.08, 16); b.add(new THREE.TorusGeometry(0.024, 0.007, 6, 12), c, 0.662, T + 0.045, -0.08); b.cyl(0.032, 0.032, 0.004, '#8b5e3c', 0.62, T + 0.08, -0.08, 14); }
    if (r() < 0.6) for (let k = 0; k < 4; k++) b.box(0.03, 0.27, 0.2, pick(r, ['#f2dfa0', '#f0a6b8', '#fdfbf4', '#a7c7a0', '#d9d2c4']), 0.42 + k * 0.034 + (r() < 0.5 ? 0.02 : 0), T + 0.135, 0.24, 0, 0, (r() - 0.5) * 0.1);
    if (r() < 0.65) for (let k = 0; k < 3; k++) b.box(0.19, 0.003, 0.26, '#fdfcf7', -0.42 + r() * 0.03, T + 0.003 + k * 0.004, -0.15, (r() - 0.5) * 0.7);
    if (r() < 0.35) { b.rbox(0.05, 0.06, 0.13, 0.014, '#e0457b', 0.5, T + 0.03, -0.24); b.cyl(0.036, 0.036, 0.022, '#f7f0df', 0.5, T + 0.065, -0.25, 16, 0, 0, Math.PI / 2); }
    if (r() < 0.4) { b.cyl(0.036, 0.034, 0.1, pick(r, ['#8fb0a4', '#d7a08f', '#38342f']), -0.36, T + 0.05, 0.22, 14); for (let k = 0; k < 4; k++) b.cyl(0.005, 0.005, 0.15, pick(r, ['#d9534f', '#3b6ea5', '#e2b13c', '#3a3a3a']), -0.36 + (r() - 0.5) * 0.03, T + 0.11, 0.22 + (r() - 0.5) * 0.03, 6, (r() - 0.5) * 0.4, 0, (r() - 0.5) * 0.4); }
    const n = (r() * 4) | 0; for (let k = 0; k < n; k++) { const c = pick(r, FIG), x = mx - 0.22 + k * 0.14 + r() * 0.04, y = s.mon.y + 0.173; b.ball(0.022, c, x, y + 0.018, 0.222); b.ball(0.018, c, x, y + 0.046, 0.222); b.ball(0.007, c, x - 0.01, y + 0.064, 0.222, 1, 0); b.ball(0.007, c, x + 0.01, y + 0.064, 0.222, 1, 0); }
  });
  if (s.id === '112' || s.id === '806') b.at(s.x, 0, s.z, s.yaw, () => bouquet(b, r, -0.6, T, -0.12, 0.72, FL[0]));
  if (s.id === '-') return;
  // 螢幕
  const m = new THREE.Mesh(g, s.vacant ? SCREENS.off : SCREENS.sheet); m.position.set(s.x + Math.cos(s.yaw) * s.mon.x + Math.sin(s.yaw) * 0.204, s.mon.y, s.z - Math.sin(s.yaw) * s.mon.x + Math.cos(s.yaw) * 0.204); m.rotation.y = s.yaw + Math.PI; return m;
}
function chair(b, s, i) {
  const r = seeded(i * 31 + 5), dark = r() < 0.65, c = dark ? '#38342f' : '#a9a7a6', f = dark ? '#2c2926' : '#77757a';
  b.at(s.sx, 0, s.sz, s.yaw, () => {
    for (let k = 0; k < 5; k++) { const a = k * 1.2566; b.box(0.035, 0.025, 0.24, f, Math.sin(a) * 0.12, 0.06, Math.cos(a) * 0.12, a); b.ball(0.026, '#1e1c1a', Math.sin(a) * 0.235, 0.028, Math.cos(a) * 0.235, 1, 0); }
    b.cyl(0.026, 0.026, 0.32, f, 0, 0.22, 0, 10); b.rbox(0.44, 0.07, 0.42, 0.03, c, 0, 0.42, 0.02);
    b.rbox(0.4, 0.42, 0.05, 0.024, c, 0, 0.73, -0.2, 0, -0.08); b.box(0.05, 0.3, 0.03, f, 0, 0.52, -0.22);
    if (r() < 0.45 && !s.vacant) { const k = pick(r, ['#5d718c', '#8c6f63', '#d6c7ad', '#4b4a4f', '#a7857f', '#7c8c78']); b.rbox(0.45, 0.32, 0.085, 0.035, k, 0, 0.81, -0.205, 0, -0.08); }
  });
}

export function buildWorld(scene) {
  const W = { walls: {}, fps: new THREE.Group(), screens: {}, fade: [] }; const r = seeded(20261224);
  const add = (o, g = scene) => { g.add(o); return o; };
  // 高的家具各自一個網格，擋到主角時變透明
  const solo = (box, fn, min = 0.22) => { const g = new Bag(), mat = matte.clone(); mat.transparent = true; fn(g); add(g.mesh(mat)); W.fade.push({ box, mat, min }); };
  // 地板
  const floorT = tex(256, 256, (g) => { g.fillStyle = '#d8d0c3'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,250,240,.16)' : 'rgba(120,104,88,.09)'; g.fillRect(r() * 256, r() * 256, 2, 2); } g.fillStyle = 'rgba(120,104,88,.05)'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); g.strokeStyle = 'rgba(120,104,88,.22)'; g.lineWidth = 1.5; g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 128, 128, 128); }, [(ROOM.x1 - ROOM.x0) / 1.4, (ROOM.z1 - ROOM.z0) / 1.4]);
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.z1 - ROOM.z0), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.92 }))); fl.rotation.x = -Math.PI / 2; fl.position.set((ROOM.x0 + ROOM.x1) / 2, 0, (ROOM.z0 + ROOM.z1) / 2); fl.receiveShadow = true;
  const slab = new Bag(); slab.box(ROOM.x1 - ROOM.x0 + 0.5, 0.35, ROOM.z1 - ROOM.z0 + 0.5, '#cbbda6', (ROOM.x0 + ROOM.x1) / 2, -0.18, (ROOM.z0 + ROOM.z1) / 2); add(slab.mesh(matte, false, false));

  // 桌椅
  const b = new Bag(), scrG = new THREE.PlaneGeometry(0.52, 0.305);
  SEATS.forEach((s, i) => { const m = desk(b, scrG, s, i + 1); if (m) { W.screens[s.id] = m; add(m); } chair(b, s, i + 1); });
  // 置物櫃
  for (const c of CABINETS) {
    const w = c.x1 - c.x0, n = Math.round(w / 1.02), u = w / n, cx = (c.x0 + c.x1) / 2; b.box(w, CAB_H - 0.09, 0.52, '#ece3d0', cx, 0.06 + (CAB_H - 0.09) / 2 - 0.02, 0); b.box(w - 0.06, 0.06, 0.46, '#8c8374', cx, 0.03, 0); b.rbox(w + 0.04, 0.045, 0.58, 0.012, '#fbf8f1', cx, CAB_H - 0.022, 0);
    for (let k = 0; k < n; k++) for (const z of [0.262, -0.262]) { const x = c.x0 + (k + 0.5) * u, dr = (k + (z > 0 ? 0 : 1)) % 3; if (dr === 0) for (let j = 0; j < 3; j++) { b.box(u - 0.03, 0.29, 0.012, '#f3ebda', x, 0.21 + j * 0.305, z); b.box(0.13, 0.026, 0.016, C.black, x, 0.28 + j * 0.305, z); } else for (const e of [-1, 1]) { b.box(u / 2 - 0.02, 0.9, 0.012, '#f3ebda', x + e * u / 4, 0.515, z); b.box(0.024, 0.12, 0.016, C.black, x + e * 0.045, 0.62, z); } }
  }
  // 花籃、賀卡、點心桌
  const cards = []; const basket = (x, z, s, cl, k) => { bouquet(b, r, x, CAB_H, z, s, cl, '#cfc4ae'); b.box(0.008, 0.42 * s, 0.008, '#8aa06d', x, CAB_H + 0.6 * s, z - 0.05); cards.push([x, CAB_H + 0.86 * s, z - 0.05, k]); for (let i = 0; i < 9; i++) b.ball(0.026 * s, '#eab53a', x + 0.2 * s + Math.sin(i) * 0.03, CAB_H + (0.3 - i * 0.026) * s, z + 0.13 * s + (i % 3) * 0.03, [1, 0.7, 1], 0); };
  basket(-1.15, 0, 1.25, FL[1], 0); basket(-0.15, 0, 1.15, FL[2], 1); basket(-5.7, 0, 1.2, FL[1], 1);
  b.rbox(1.95, 0.02, 0.62, 0.006, '#cdb294', 1.85, CAB_H + 0.012, 0); for (const z of [-0.31, 0.31]) b.box(1.95, 0.34, 0.012, '#c5a987', 1.85, CAB_H - 0.16, z);
  for (let i = 0; i < 4; i++) { const x = 1.12 + i * 0.48; b.cyl(0.17, 0.15, 0.014, '#fffdf7', x, CAB_H + 0.03, 0, 22); for (let k = 0; k < 6; k++) { const a = k * 1.047; if (i % 2) b.rbox(0.055, 0.045, 0.055, 0.016, k % 2 ? '#f3c7d0' : '#fdf3e2', x + Math.sin(a) * 0.09, CAB_H + 0.06, Math.cos(a) * 0.09, a); else { b.cyl(0.03, 0.022, 0.07, '#eef3ef', x + Math.sin(a) * 0.09, CAB_H + 0.07, Math.cos(a) * 0.09, 12); b.ball(0.024, k % 2 ? '#f0a63a' : '#d9574a', x + Math.sin(a) * 0.09, CAB_H + 0.11, Math.cos(a) * 0.09, 1, 0); } } }
  b.rbox(0.5, 0.02, 0.3, 0.01, '#e8dcc6', -7.6, CAB_H + 0.012, 0); for (let k = 0; k < 5; k++) b.box(0.05, 0.3, 0.24, pick(r, ['#8fa58c', '#c98b6b', '#e4d3b0', '#a7a2b5']), -8.6 + k * 0.056, CAB_H + 0.15, 0); plant(b, -6.7, CAB_H, 0, 1.6); b.rbox(0.34, 0.2, 0.3, 0.02, '#c9a77c', -7.6, CAB_H + 0.12, 0);
  // 柱子（上半段只在第一人稱顯示）
  const pw = PILLAR.x1 - PILLAR.x0, px = (PILLAR.x0 + PILLAR.x1) / 2; solo(PILLAR, (g) => { g.box(pw, 1.8, 0.7, '#efe7d8', px, 0.9, 0); g.box(pw, 0.012, 0.7, '#c9b99f', px, 1.806, 0); g.box(pw + 0.03, 0.09, 0.73, '#cfc3ad', px, 0.045, 0); g.rbox(0.09, 0.14, 0.02, 0.01, '#fdfbf5', px + 0.1, 1.3, 0.36); });
  const up = new Bag(); up.box(pw, 1.2, 0.7, '#efe7d8', px, 2.41, 0); add(up.mesh(matte, false), W.fps);
  // 茶水間、冰箱、影印機、沙發、書架、盆栽
  const PW = PANTRY.x1 - PANTRY.x0, PX = (PANTRY.x0 + PANTRY.x1) / 2, PZ = (PANTRY.z0 + PANTRY.z1) / 2;
  b.at(PX, 0, PZ, Math.PI, () => {
    b.box(PW, 0.86, 0.58, '#b9c4ae', 0, 0.45, 0); b.rbox(PW + 0.02, 0.045, 0.62, 0.01, '#fbf7ee', 0, 0.9, 0); for (let k = 0; k < 4; k++) { const x = (k - 1.5) * PW / 4; b.box(PW / 4 - 0.03, 0.72, 0.012, '#c5cfba', x, 0.46, -0.295); b.box(0.12, 0.014, 0.016, '#8a7f6d', x, 0.76, -0.3); }
    b.rbox(0.3, 0.38, 0.34, 0.03, '#46403b', -0.74, 1.11, 0.02); b.box(0.22, 0.14, 0.03, '#d8d0c2', -0.74, 1.14, -0.15); b.cyl(0.035, 0.03, 0.07, '#fdfaf2', -0.74, 0.97, -0.17, 14); b.cyl(0.075, 0.09, 0.2, '#e9e2d4', 0.05, 1.02, 0, 18); b.ball(0.02, '#5c534a', 0.05, 1.13, 0); for (let k = 0; k < 5; k++) b.cyl(0.036, 0.032, 0.08, pick(r, ['#e8b8a8', '#a9bfa2', '#fbf7ee', '#c9d6e2']), 0.5 + k * 0.1, 0.965, (k % 2) * 0.09, 14); b.rbox(0.42, 0.26, 0.32, 0.02, '#f7f3ea', -1.19, 1.06, 0.02); b.box(0.26, 0.18, 0.01, '#3f3b3a', -1.24, 1.06, -0.145);
  });
  solo(FRIDGE, (g) => g.at((FRIDGE.x0 + FRIDGE.x1) / 2, 0, (FRIDGE.z0 + FRIDGE.z1) / 2, 0, () => { g.rbox(0.76, 1.75, 0.66, 0.04, '#dfe5dc', 0, 0.88, 0); g.box(0.74, 0.012, 0.01, '#aeb8aa', 0, 1.15, 0.33); g.box(0.02, 0.3, 0.03, '#98a294', -0.28, 1.38, 0.35); g.box(0.02, 0.3, 0.03, '#98a294', -0.28, 0.9, 0.35); }));
  // 文件櫃：上半玻璃門看得到資料夾，下半是拉門
  const carton = (g, x, w, a) => { g.rbox(w, 0.22, 0.28, 0.012, '#d3b78f', x, 0.11, -0.01, a); g.rbox(w + 0.012, 0.05, 0.292, 0.01, '#c4a87e', x, 0.2, -0.01, a); }, tops = [(g) => { carton(g, -2.45, 0.42, 0.06); carton(g, -1.97, 0.34, -0.1); carton(g, 2.5, 0.46, -0.04); plant(g, 0.5, 0, 0, 1.5); }, (g) => carton(g, 0.5, 0.36, 0.08), (g) => plant(g, -0.45, 0, 0, 1.5)];
  LOCKERS.forEach((c, ci) => solo(c, (g) => { const w = c.face ? c.z1 - c.z0 : c.x1 - c.x0, d = c.face ? c.x1 - c.x0 : c.z1 - c.z0, u = w / c.n, H = c.h, m = H * 0.44, F = d / 2, t = (H - m - 0.07) / 2; g.at((c.x0 + c.x1) / 2, 0, (c.z0 + c.z1) / 2, c.face, () => {
    g.box(w - 0.04, 0.06, d - 0.05, '#8c8374', 0, 0.03, 0); g.box(w, m - 0.06, d - 0.03, '#ece3d0', 0, (m + 0.06) / 2, -0.015); g.box(w, H - 0.06, 0.012, '#ece3d0', 0, H / 2 + 0.03, -F + 0.006); g.box(w, H - m, 0.02, '#d3dfdc', 0, (H + m) / 2, -F + 0.022); g.rbox(w + 0.03, 0.045, d + 0.02, 0.012, '#fbf8f1', 0, H - 0.022, 0); g.box(w, 0.025, d - 0.03, '#f7f2e6', 0, m + 0.012, -0.015); g.box(w, 0.02, d - 0.08, '#f7f2e6', 0, m + 0.02 + t, -0.03);
    for (let i = 0; i <= c.n; i++) g.box(0.03, H - 0.06, d - 0.02, '#f7f2e6', Math.max(-w / 2 + 0.015, Math.min(w / 2 - 0.015, -w / 2 + i * u)), H / 2 + 0.02, -0.01);
    for (let i = 0; i < c.n; i++) { const x = -w / 2 + (i + 0.5) * u; for (const e of [-1, 1]) { g.box(u / 2 - 0.03, m - 0.12, 0.012, '#f3ebda', x + e * (u / 4 - 0.004), m / 2 + 0.03, F - 0.024 + (e > 0 ? 0.008 : 0)); g.box(0.024, 0.11, 0.016, C.black, x + e * 0.05, m / 2 + 0.06, F - 0.014); } g.box(0.024, H - m - 0.05, 0.02, '#fbf8f1', x, (H + m) / 2 - 0.01, F - 0.02);
      for (let k = 0; k < 2; k++) { let p = x - u / 2 + 0.04; const end = x + u / 2 - 0.05 - (r() < 0.4 ? r() * 0.3 : 0); while (p < end) { const q = 0.045 + r() * 0.025, h = t * (0.76 + r() * 0.16); g.box(q - 0.006, h, 0.24, pick(r, BIND), p + q / 2, m + 0.03 + k * t + h / 2, -0.03); g.box(q * 0.5, 0.05, 0.004, '#fdfbf4', p + q / 2, m + 0.03 + k * t + h * 0.62, 0.092); p += q; } } }
    g.at(0, H, 0, 0, tops[ci]);
  }); }, 0.05));
  b.rbox(0.7, 0.85, 0.6, 0.03, '#ece9e2', 8.98, 0.43, -5.75); b.rbox(0.66, 0.16, 0.56, 0.03, '#57534f', 8.98, 0.93, -5.77); b.box(0.3, 0.02, 0.12, '#8fb8c9', 8.85, 1.02, -5.55, 0, 0.3); b.box(0.42, 0.02, 0.3, '#fdfcf8', 8.98, 0.62, -5.42);
  b.rbox(2.36, 0.26, 0.74, 0.08, '#b7a892', 6.1, 0.27, -5.7); b.rbox(2.36, 0.5, 0.2, 0.08, '#ad9d86', 6.1, 0.52, -5.98); for (const x of [-1.1, 1.1]) b.rbox(0.2, 0.44, 0.74, 0.08, '#ad9d86', 6.1 + x, 0.36, -5.7); b.rbox(0.36, 0.3, 0.14, 0.06, '#e6b9ab', 5.4, 0.55, -5.78, 0.2, -0.2); b.rbox(0.36, 0.3, 0.14, 0.06, '#a9b99f', 6.85, 0.55, -5.78, -0.2, -0.2);
  solo(SHELF, (g) => g.at((SHELF.x0 + SHELF.x1) / 2, 0, (SHELF.z0 + SHELF.z1) / 2, 0, () => { const l = SHELF.z1 - SHELF.z0, n = Math.round(l / 1.1), u = l / n; for (let y = 0; y < 5; y++) g.box(0.36, 0.03, l, C.white, 0, 0.06 + y * 0.46, 0); for (let k = 0; k <= n; k++) g.box(0.36, 1.9, 0.03, C.white, 0, 0.97, -l / 2 + k * u); for (let y = 0; y < 4; y++) for (let k = 0; k < n; k++) { if (r() < 0.3) continue; let z = -l / 2 + 0.08 + k * u; const m = 3 + (r() * 9 | 0); for (let j = 0; j < m; j++) { const t = 0.05 + r() * 0.03, h = 0.27 + r() * 0.08; g.box(0.24, h, t - 0.006, pick(r, BIND), -0.02, 0.08 + y * 0.46 + h / 2, z + t / 2); z += t; } } }));
  for (const p of PLANTS) { const x = (p.x0 + p.x1) / 2, z = (p.z0 + p.z1) / 2; b.cyl(0.2, 0.15, 0.36, '#efe6d5', x, 0.18, z, 20); for (let i = 0; i < 16; i++) { const a = i * 2.4, h = 0.5 + (i % 5) * 0.17, o = 0.1 + (i % 4) * 0.05; b.cyl(0.008, 0.01, h, '#7a8f62', x + Math.sin(a) * o * 0.5, 0.34 + h / 2, z + Math.cos(a) * o * 0.5, 5, Math.cos(a) * 0.22, 0, -Math.sin(a) * 0.22); b.add(new THREE.SphereGeometry(0.12, 8, 6), pick(r, [C.green, C.greenD, '#95ab80']), x + Math.sin(a) * o * 1.5, 0.36 + h, z + Math.cos(a) * o * 1.5, 0.5, a, 0, [0.75, 0.16, 1.25]); } }
  b.rbox(0.8, 0.02, 1.3, 0.01, '#a3b196', DOORMAT[0], 0.011, DOORMAT[1]); b.rbox(0.66, 0.022, 1.16, 0.01, '#b7c3aa', DOORMAT[0], 0.012, DOORMAT[1]);
  add(b.mesh(matte));

  // 賀卡
  const cardT = [['開幕誌慶', '駿業興隆'], ['開幕誌慶', '大業日新']].map((t) => new THREE.MeshBasicMaterial({ map: tex(160, 128, (g) => { g.fillStyle = '#e08a72'; g.fillRect(0, 0, 160, 128); g.strokeStyle = '#f7dcb4'; g.lineWidth = 3; g.strokeRect(7, 7, 146, 114); g.fillStyle = '#8c2318'; g.font = '700 32px "LXGW WenKai TC","DFKai-SB",serif'; g.textAlign = 'center'; g.fillText(t[0], 80, 54); g.fillText(t[1], 80, 98); }) }));
  for (const [x, y, z, k] of cards) for (const t of [0, Math.PI]) { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.27), cardT[k])); m.position.set(x, y, z); m.rotation.y = t; }

  // 磨砂玻璃隔板
  const gl = new Bag(), al = new Bag(); for (const d of DIVIDERS) { const w = d.x1 - d.x0, l = d.z1 - d.z0, x = (d.x0 + d.x1) / 2, z = (d.z0 + d.z1) / 2; gl.rbox(Math.max(w, 0.018) - (w > l ? 0.03 : 0.02), DIV_H - 0.76, Math.max(l, 0.018) - (l > w ? 0.03 : 0.02), 0.009, '#ffffff', x, 0.76 + (DIV_H - 0.76) / 2, z); al.box(w, 0.03, l, '#c9c5bc', x, 0.755, z); }
  add(gl.mesh(new THREE.MeshStandardMaterial({ color: '#c4dcd4', transparent: true, opacity: 0.58, roughness: 0.35, vertexColors: true, depthWrite: false }), false, false)); add(al.mesh(satin, false));

  // 牆：鏡頭在外側時整面隱藏
  const X0 = ROOM.x0, X1 = ROOM.x1, Z0 = ROOM.z0, Z1 = ROOM.z1, H = ROOM.h, LX = X1 - X0, LZ = Z1 - Z0, MX = (X0 + X1) / 2, MZ = (Z0 + Z1) / 2;
  const wall = (k, fn) => { const g = new THREE.Group(); const w = new Bag(); fn(w, g); g.add(w.mesh(matte, false)); add(g); W.walls[k] = g; };
  const glass = new THREE.MeshStandardMaterial({ color: '#dceaf0', transparent: true, opacity: 0.16, roughness: 0.1, depthWrite: false });
  const skirt = '#cfc3ad', frame = '#bdb6a8';
  wall('n', (w) => { w.box(LX, H, 0.16, C.wall, MX, H / 2, Z0 - 0.08); w.box(LX, 0.09, 0.02, skirt, MX, 0.045, Z0 + 0.01); w.box(PW, 0.62, 0.34, '#c5cfba', PX, 2.05, Z0 + 0.17); for (let k = 0; k < 4; k++) w.box(PW / 4 - 0.03, 0.56, 0.012, '#d2dac8', PX + (k - 1.5) * PW / 4, 2.05, Z0 + 0.345); w.rbox(2.6, 1.15, 0.05, 0.02, '#cdb08a', -4.55, 1.7, Z0 + 0.02); for (let k = 0; k < 11; k++) w.box(0.24, 0.3, 0.006, pick(r, ['#fdfbf4', '#f7e6b5', '#f2c7c1', '#cfe0cf', '#d5dcea']), -5.6 + (k % 6) * 0.42, 1.95 - ((k / 6) | 0) * 0.48, Z0 + 0.05, 0, 0, (r() - 0.5) * 0.16); });
  wall('s', (w, g) => { w.box(LX, 0.6, 0.16, C.wall, MX, 0.3, Z1 + 0.08); w.rbox(LX, 0.04, 0.26, 0.01, '#e2d8c4', MX, 0.61, Z1 + 0.03); w.box(LX, 0.32, 0.16, C.wall, MX, H - 0.16, Z1 + 0.08); w.box(LX, 0.08, 0.1, frame, MX, 2.12, Z1 + 0.06); w.box(LX, 0.06, 0.1, frame, MX, 0.66, Z1 + 0.06); const col = [X0, (PILLAR.x0 + PILLAR.x1) / 2, 4.35, X1];
    for (const x of col) w.box(0.5, 2.1, 0.3, C.wall, x, 1.66, Z1 + 0.04); for (let i = 0; i < 3; i++) { const a = col[i], l = col[i + 1] - a, n = Math.round(l / 1.3); for (let k = 1; k < n; k++) w.box(0.09, 2.05, 0.12, frame, a + l * k / n, 1.655, Z1 + 0.06); for (let k = 0; k < 9; k++) w.box(0.075, 2.02, 0.02, k % 2 ? '#8b857d' : '#7b756d', a + l - 0.33 - k * 0.07, 1.65, Z1 - 0.03, 0.5); }
    const p = new THREE.Mesh(new THREE.PlaneGeometry(LX, 2.06), glass); p.rotation.y = Math.PI; p.position.set(MX, 1.68, Z1 + 0.07); g.add(p); });
  wall('w', (w, g) => { const a = DOOR.z - DOOR.w / 2, e = DOOR.z + DOOR.w / 2, D = DOOR.h; w.box(0.16, H, a - Z0, C.wall, X0 - 0.08, H / 2, (Z0 + a) / 2); w.box(0.16, H, Z1 - e, C.wall, X0 - 0.08, H / 2, (e + Z1) / 2); w.box(0.16, H - D, DOOR.w, C.wall, X0 - 0.08, (H + D) / 2, DOOR.z); w.box(0.02, 0.09, a - Z0, skirt, X0 + 0.01, 0.045, (Z0 + a) / 2); w.box(0.02, 0.09, Z1 - e, skirt, X0 + 0.01, 0.045, (e + Z1) / 2);
    // 玻璃拉門：靠 112 那片固定，另一片拉開一點
    w.box(0.02, D, DOOR.w, '#f0dcb4', X0 - 0.15, D / 2, DOOR.z); for (const z of [a, e]) w.box(0.2, D + 0.03, 0.07, '#8f8a80', X0 - 0.05, D / 2, z); w.box(0.24, 0.12, DOOR.w + 0.6, '#8f8a80', X0 - 0.01, D + 0.03, DOOR.z + 0.23); w.box(0.2, 0.02, DOOR.w, '#a7a196', X0 - 0.05, 0.01, DOOR.z);
    const leaf = (x, z) => { const l = DOOR.w / 2 + 0.05; w.box(0.03, D - 0.05, l, '#cfe3e2', x, D / 2, z); for (const s of [-1, 1]) w.box(0.045, D - 0.04, 0.05, '#b9b3a7', x, D / 2, z + s * (l / 2 - 0.02)); for (const y of [0.05, D - 0.06]) w.box(0.045, 0.09, l, '#b9b3a7', x, y, z); w.box(0.034, 0.16, l - 0.1, '#f6faf7', x, 1.02, z); }; leaf(X0 - 0.085, a + DOOR.w / 4 + 0.03); leaf(X0 - 0.03, e - DOOR.w / 4 + 0.3); w.cyl(0.016, 0.016, 0.62, '#6f6a62', X0 + 0.02, 1.1, DOOR.z + 0.36, 10);
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.09, 28), new THREE.MeshBasicMaterial({ map: tex(96, 96, (c) => { c.fillStyle = '#c4573a'; c.fillRect(0, 0, 96, 96); c.fillStyle = '#fffaf0'; c.font = '700 58px "LXGW WenKai TC","DFKai-SB",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('拉', 48, 51); }) })); s.rotation.y = Math.PI / 2; s.position.set(X0 + 0.012, 1.42, DOOR.z + 0.52); g.add(s); });
  wall('e', (w, g) => { const a = VIEW.z0, e = VIEW.z1, l = e - a, m = (a + e) / 2; w.box(0.16, H, a - Z0, C.wall, X1 + 0.08, H / 2, (Z0 + a) / 2); w.box(0.16, H, Z1 - e, C.wall, X1 + 0.08, H / 2, (e + Z1) / 2); w.box(0.16, 0.16, l, C.wall, X1 + 0.08, H - 0.08, m); w.box(0.02, 0.09, a - Z0, skirt, X1 - 0.01, 0.045, (Z0 + a) / 2); w.box(0.02, 0.09, Z1 - e, skirt, X1 - 0.01, 0.045, (e + Z1) / 2);
    w.box(0.14, 0.07, l, frame, X1 + 0.05, 0.035, m); w.box(0.14, 0.07, l, frame, X1 + 0.05, H - 0.19, m); for (let k = 0; k <= 3; k++) w.box(0.12, H - 0.18, k % 3 ? 0.06 : 0.1, frame, X1 + 0.05, (H - 0.16) / 2, a + l * k / 3); const p = new THREE.Mesh(new THREE.PlaneGeometry(l, H - 0.2), glass); p.rotation.y = -Math.PI / 2; p.position.set(X1 + 0.06, (H - 0.16) / 2, m); g.add(p);
    for (const [z, s] of [[a, 1], [e, -1]]) for (let k = 0; k < 6; k++) w.cyl(0.045, 0.055, H - 0.24, k % 2 ? '#f6efe2' : '#ebe1cf', X1 - 0.07 - (k % 2) * 0.03, (H - 0.2) / 2, z + s * (0.02 + k * 0.075), 8); w.cyl(0.014, 0.014, l + 0.3, '#b98e62', X1 - 0.08, H - 0.2, m, 8, Math.PI / 2);
    w.rbox(0.05, 1.1, 2.1, 0.02, '#fdfcf8', X1 - 0.025, 1.65, -3.65); w.box(0.02, 0.04, 2, '#b9b3a7', X1 - 0.06, 1.1, -3.65);
    const cg = new THREE.Group(); cg.position.set(X1 - 0.03, 2.42, -0.45); cg.rotation.y = -Math.PI / 2; const f = new Bag(); f.cyl(0.3, 0.3, 0.05, '#b98e62', 0, 0, 0, 32, Math.PI / 2); f.cyl(0.265, 0.265, 0.056, '#fdfaf2', 0, 0, 0.001, 32, Math.PI / 2); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; f.box(0.012, i % 3 ? 0.03 : 0.05, 0.01, C.ink, Math.sin(t) * 0.225, Math.cos(t) * 0.225, 0.03, 0, 0, -t); } cg.add(f.mesh(matte, false));
    const hand = (l, t, c) => { const h = new Bag(); h.box(t, l, 0.01, c, 0, l / 2 - 0.02, 0.036); const m = h.mesh(matte, false); cg.add(m); return m; }; W.clock = [hand(0.14, 0.02, C.ink), hand(0.21, 0.013, '#b5653c')]; g.add(cg); });

  // 天花板與嵌燈（第一人稱）
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(LX, LZ), new THREE.MeshBasicMaterial({ color: '#f4eee3' })); ceil.rotation.x = Math.PI / 2; ceil.position.set(MX, H, MZ); W.fps.add(ceil); W.ceil = ceil.material;
  const lampM = W.lamp = new THREE.MeshBasicMaterial({ color: '#fffaf0', toneMapped: false }), lampG = new THREE.CircleGeometry(0.1, 20), lamps = new THREE.InstancedMesh(lampG, lampM, 60), mm = new THREE.Matrix4().makeRotationX(Math.PI / 2); let li = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 6; j++) { mm.setPosition(X0 + 1.1 + i * 2.05, H - 0.01, Z0 + 1.1 + j * 2.1); lamps.setMatrixAt(li++, mm); } W.fps.add(lamps); W.fps.visible = false; add(W.fps);

  // 窗外：粉紅與淡紫磚大樓、鐵窗、米色公寓
  const facade = (base, line, win, awn) => tex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.strokeStyle = line; g.lineWidth = 1; for (let y = 0; y < 256; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } for (let x = 0; x < 256; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } for (const [x, y] of [[34, 40], [150, 40], [34, 168], [150, 168]]) { g.fillStyle = win; g.fillRect(x, y, 70, 58); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 5, y + 5, 26, 48); g.strokeStyle = '#f5f2ec'; g.lineWidth = 3; g.strokeRect(x, y, 70, 58); g.lineWidth = 1.6; for (let k = 1; k < 7; k++) { g.beginPath(); g.moveTo(x + k * 10, y); g.lineTo(x + k * 10, y + 58); g.stroke(); } g.beginPath(); g.moveTo(x, y + 29); g.lineTo(x + 70, y + 29); g.stroke(); if (awn) { g.fillStyle = awn; g.fillRect(x - 5, y - 9, 80, 9); } } });
  const bld = (t, x, y, z, w, h, d, rx, ry) => { t = t.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); W.out.add(m); };
  W.out = new THREE.Group(); add(W.out); const fp = facade('#ecd0d2', '#e3c1c5', '#a9bac1', '#9dc0ae'), fv = facade('#c3b8d0', '#b7abc6', '#aab6c1', '#94bcab'), ft = facade('#e8dac0', '#ddcbad', '#a8b2b6', '#8db3a0');
  bld(fp, -5.5, -1.5, 15.7, 7, 14, 4, 2, 4); bld(fv, 1, -1.5, 15.3, 6, 15, 4, 2, 4); bld(fp, 7.4, -2, 16.1, 6, 13, 4, 2, 4); bld(ft, 16.5, -3, 18.5, 8, 11, 6, 2, 3); bld(ft, -15, -3.4, 17.7, 9, 9, 6, 3, 3); bld(fp, 20, -3, 4.5, 5, 12, 10, 3, 4);
  return W;
}
