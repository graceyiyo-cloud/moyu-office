// Q 版人物：關節階層＋姿勢表，每格往目標姿勢靠近
import * as THREE from 'three';
import { Bag, matte, tex } from './build3d.js';
import { HR, HAIRC, hair, coversEars, hairDefault, hash, mix } from './hair.js';
import { jacket, upperArm, foreArm, thigh, shin } from './suit.js';
export * from './hair.js';

const faceTex = (f) => new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, map: tex(256, 200, (g) => { g.lineCap = g.lineJoin = 'round'; f(g); }) });
const INK = '#3d2f29';
const eye = (g, x, y, r = 11, h = 1.25) => { g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, r, r * h, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + r * 0.3, y - r * 0.45, r * 0.32, 0, 7); g.fill(); };
const arc = (g, x, y, r, a, b, w = 5, c = INK) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
const line = (g, p, w = 5, c = INK) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
let brow = INK; // 老闆的眉毛跟著髮色
let man = false; // 正在畫男生的臉：腮紅淡一點，平常的表情加上眉毛
const cheeks = (g, c = 'rgba(232,130,120,.42)') => { g.globalAlpha = man ? 0.45 : 1; g.fillStyle = c; for (const x of [52, 204]) { g.beginPath(); g.ellipse(x, 122, 19, 12, 0, 0, 7); g.fill(); } g.globalAlpha = 1; };
const brows = (g) => { line(g, [62, 68, 82, 62, 100, 66], 8); line(g, [194, 68, 174, 62, 156, 66], 8); };
const FACES = {
  work: (g) => { cheeks(g); eye(g, 82, 92); eye(g, 174, 92); arc(g, 128, 118, 9, 0.3, 2.84, 4); },
  fun: (g) => { cheeks(g, 'rgba(236,120,120,.55)'); arc(g, 82, 100, 14, 3.5, 5.92, 6); arc(g, 174, 100, 14, 3.5, 5.92, 6); g.fillStyle = '#a8433d'; g.beginPath(); g.arc(128, 118, 15, 0, Math.PI); g.fill(); },
  sleep: (g) => { cheeks(g); arc(g, 82, 90, 14, 0.4, 2.74, 5); arc(g, 174, 90, 14, 0.4, 2.74, 5); g.fillStyle = '#b06a5c'; g.beginPath(); g.ellipse(128, 124, 7, 9, 0, 0, 7); g.fill(); },
  shock: (g) => { for (const x of [80, 176]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 90, 21, 0, 7); g.fill(); arc(g, x, 90, 21, 0, 7, 4); g.fillStyle = INK; g.beginPath(); g.arc(x, 90, 6, 0, 7); g.fill(); } g.fillStyle = '#7d3a34'; g.beginPath(); g.ellipse(128, 134, 11, 15, 0, 0, 7); g.fill(); },
  sad: (g) => { cheeks(g); eye(g, 82, 98, 10, 1); eye(g, 174, 98, 10, 1); line(g, [60, 80, 96, 70]); line(g, [196, 80, 160, 70]); arc(g, 128, 140, 13, 3.6, 5.8, 5); g.fillStyle = '#9fd0e6'; g.beginPath(); g.ellipse(64, 122, 7, 11, 0, 0, 7); g.fill(); },
  angry: (g) => { cheeks(g, 'rgba(226,90,70,.5)'); eye(g, 82, 96); eye(g, 174, 96); line(g, [58, 66, 102, 82], 8); line(g, [198, 66, 154, 82], 8); arc(g, 128, 142, 14, 3.5, 5.92, 6); },
  smug: (g) => { cheeks(g); eye(g, 90, 94, 9, 1); eye(g, 182, 94, 9, 1); line(g, [66, 74, 100, 72], 5); line(g, [160, 72, 194, 74], 5); g.fillStyle = '#a8433d'; g.beginPath(); g.ellipse(134, 126, 6, 7, 0, 0, 7); g.fill(); },
  boss: (g) => { cheeks(g, 'rgba(220,130,110,.35)'); eye(g, 82, 94, 9, 1.1); eye(g, 174, 94, 9, 1.1); line(g, [60, 72, 102, 74], 8, brow); line(g, [196, 72, 154, 74], 8, brow); arc(g, 128, 122, 11, 0.4, 2.74, 5); },
  bossAngry: (g) => { cheeks(g, 'rgba(226,80,60,.55)'); eye(g, 82, 98, 9, 1.1); eye(g, 174, 98, 9, 1.1); line(g, [56, 64, 104, 84], 10, brow); line(g, [200, 64, 152, 84], 10, brow); g.fillStyle = '#7d2f2a'; g.beginPath(); g.ellipse(128, 136, 17, 12, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(115, 126, 26, 5); },
};
let faces, facesM; const bossFaces = {}; const faceGeo = new THREE.SphereGeometry(HR * 1.012, 22, 16, Math.PI / 2 - 0.92, 1.84, 0.92, 1.42);
const SKIN = ['#f6d7bd', '#f2cdb0', '#eac19f', '#f8dfca'];

const G = {}; // 共用道具
function props() {
  const mk = (f) => { const b = new Bag(); f(b); return b.geo(); };
  G.phone = mk((b) => { b.rbox(0.075, 0.14, 0.012, 0.008, '#3a3f4a', 0, 0, 0); b.box(0.063, 0.12, 0.004, '#a8dcef', 0, 0, -0.008); });
  G.bag = mk((b) => { b.rbox(0.13, 0.17, 0.06, 0.028, '#e9a13f', 0, 0, 0); b.box(0.1, 0.05, 0.064, '#fdf3dc', 0, 0.01, 0); b.box(0.13, 0.014, 0.03, '#d98a2d', 0, 0.085, 0); });
  G.cup = mk((b) => { b.cyl(0.036, 0.03, 0.08, '#fdf8ee', 0, 0, 0, 14); b.cyl(0.03, 0.03, 0.004, '#7b4f34', 0, 0.039, 0, 12); });
  G.cake = mk((b) => { b.cyl(0.07, 0.06, 0.01, '#fffdf7', 0, 0, 0, 16); b.rbox(0.06, 0.05, 0.06, 0.012, '#f6c9cf', 0, 0.03, 0); b.ball(0.014, '#d2453f', 0, 0.064, 0); });
  G.paper = mk((b) => { b.box(0.21, 0.016, 0.29, '#fdfcf8', 0, 0, 0); b.box(0.15, 0.002, 0.012, '#a9b0ab', 0, 0.01, -0.09); b.box(0.15, 0.002, 0.012, '#a9b0ab', 0, 0.01, -0.06); b.box(0.11, 0.002, 0.012, '#a9b0ab', -0.02, 0.01, -0.03); });
  G.phones = mk((b) => { b.add(new THREE.TorusGeometry(HR * 1.13, 0.016, 8, 24, Math.PI), '#8f7fae', 0, 0, 0); for (const x of [-1, 1]) b.cyl(0.062, 0.062, 0.05, '#b6a6d2', x * HR * 1.08, -0.005, 0, 18, 0, 0, Math.PI / 2); });
}
const Z = [0, 0];
// lean 上身前傾、hp/hy/hr 頭俯仰/轉/歪、l r 手臂 [前後, 外張, 肘, 前臂往身體中間彎]、th 大腿、sh 小腿、y 骨盆高、z 骨盆前移
const P = {
  type: { lean: 0.16, hp: 0.1, l: [-1.12, 0.1, -0.42], r: [-1.12, -0.1, -0.42] },
  phone: { lean: 0.04, hp: 0.42, l: [-0.62, 0.05, -1.3], r: [-0.75, -0.3, -1.65] },
  snack: { lean: -0.06, hp: -0.04, l: [-0.75, 0.28, -1.2], r: [-1.15, -0.2, -1.75] },
  shop: { lean: 0.34, hp: 0, hr: 0.1, l: [-1.25, 0.3, -1.6], r: [-1.2, -0.1, -0.3] },
  video: { lean: -0.3, hp: 0.16, l: [-2.7, 0.75, -2.1], r: [-2.7, -0.75, -2.1], th: -1.25, sh: 0.55 },
  nap: { lean: 0.98, hp: -0.3, hr: 0.75, hy: 0.5, l: [-1.9, 0.55, -0.9], r: [-1.9, -0.55, -0.9], z: 0.05 },
  chat: { lean: 0, hp: 0, l: [-0.5, 0.35, -1.2], r: [-0.8, -0.4, -1.3] },
  hide: { lean: 0.2, hp: -0.12, l: [-1.15, 0.12, -0.5], r: [-1.15, -0.12, -0.5] },
  scold: { lean: 0.22, hp: 0.5, l: [-0.55, 0.05, -0.75], r: [-0.55, -0.05, -0.75] },
  huff: { lean: -0.1, hp: -0.1, l: [-0.75, -0.3, -1.75], r: [-0.85, 0.3, -1.7] },
  stand: { lean: 0, hp: 0, l: [0.05, 0.14, -0.15], r: [0.05, -0.14, -0.15] },
  walk: { lean: 0.08, hp: 0, l: [0, 0.16, -0.5], r: [0, -0.16, -0.5] },
  sneak: { lean: 0.62, hp: -0.4, l: [-1.25, 0.35, -1.5], r: [-1.25, -0.35, -1.5], th: -1.05, sh: 1.35, y: 0.43 },
  grab: { lean: 0.22, hp: -0.06, l: [0.5, 0.4, -0.6], r: [-1.62, 0.05, -0.05] },
  wag: { lean: 0.1, hp: 0.12, l: [0.35, 0.55, -1.5], r: [-1.35, -0.1, -1.1] },
  eat: { lean: 0, hp: 0.05, l: [-0.8, 0.15, -1.15], r: [-1.1, -0.15, -1.7] },
  sip: { lean: -0.05, hp: -0.1, l: [0.05, 0.14, -0.2], r: [-1.2, -0.1, -1.7] },
  proud: { lean: -0.02, hp: 0, l: [0.68, -0.03, 0, -0.9], r: [0.68, 0.03, 0, 0.9] }, // 老闆站著時背著手
  gaze: { lean: -0.06, hp: -0.14, l: [0.55, 0.12, -0.75], r: [0.55, -0.12, -0.75] },
  carry: { lean: 0, hp: 0, l: [-0.6, 0.1, -1.25], r: [-0.6, -0.1, -1.25] },
  cheer: { lean: -0.1, hp: -0.2, l: [-2.7, 0.35, -0.3], r: [-2.7, -0.35, -0.3] },
};
const KIND_POSE = { phone: 'phone', snack: 'snack', shop: 'shop', video: 'video', nap: 'nap', chat: 'chat', dessert: 'eat', coffee: 'sip', gaze: 'gaze' };

const makeFaces = (m, boss) => Object.fromEntries(Object.entries(FACES).filter(([k]) => k.startsWith('boss') === boss).map(([k, f]) => [k, faceTex((g) => { man = m; f(g); man = false; if (m && ['work', 'fun', 'sleep'].includes(k)) brows(g); })]));
function facesOf(boss, m, c) { if (!boss) return m ? facesM ||= makeFaces(true, false) : faces ||= makeFaces(false, false); brow = mix(HAIRC[c], '#7d736b', 0.35); return bossFaces[`${c}${m}`] ||= makeFaces(m, true); }
// 頭：頭髮、耳朵、鼻子、眼鏡
function head(b, skin, { m, h, c, g }) {
  b.sph(HR, skin, 0, 0, 0, [1, 0.96, 0.96], 24, 16); if (!coversEars(h, m)) for (const x of [-1, 1]) b.ball(0.036, skin, x * 0.196, -0.02, 0.005, [0.6, 1, 0.8]); b.ball(0.014, '#e2a78c', 0, -0.012, 0.198, 1, 1); hair(b, h, HAIRC[c], m, skin);
  if (g) { for (const x of [-0.073, 0.073]) b.add(new THREE.TorusGeometry(0.047, 0.007, 6, 20), '#4a4039', x, 0.012, 0.196, 0, x * 3); b.box(0.05, 0.008, 0.008, '#4a4039', 0, 0.018, 0.21); }
}
const skinOf = (id) => (id === 'boss' ? '#f0cbaa' : SKIN[hash(id) % 4]);
// 髮型縮圖用：只有頭
export function bust(id, look) {
  const g = new THREE.Group(), b = new Bag(), f = facesOf(id === 'boss', look.m, look.c); head(b, skinOf(id), { ...look, g: false }); const k = b.mesh(matte, false, false), F = new THREE.Mesh(faceGeo, f.work || f.boss); F.scale.set(1, 0.96, 0.96); g.add(k, F); g.dispose = () => k.geometry.dispose(); return g;
}
export class Person {
  constructor(id, look = {}, boss = id === 'boss') { // look：{m 男生, h 髮型, c 髮色, g 眼鏡}
    const m = !!look.m, c = look.c ?? hairDefault(id, m).c; this.faces = facesOf(boss, m, c); if (!G.phone) props();
    this.id = id; this.boss = boss; this.root = new THREE.Group(); this.t = (hash(id) % 100) / 10; this.cur = null; this.px = null;
    const h = hash(id), skin = skinOf(id);
    const wear = ['#b7c6d3', '#eceff0', '#bccabb'][h % 3], top = m ? wear : '#3b3a40', sleeve = m ? wear : '#fbf8f2', leg = m ? '#3f434e' : '#2f2e34', shirt = '#fdfaf4', tie = m ? ['#5d6b86', '#8a5a50', '#5f7360'][h % 3] : ['#b98a7d', '#8fa58c', '#8b93ad', '#c4a06a'][h % 4]; // 男生：襯衫、長領帶；女生：背心、領結
    const grp = (p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }, M = (p, f, cast = true) => { const b = new Bag(); f(b); const m = b.mesh(matte, cast, true); p.add(m); return m; };
    this.hip = grp(this.root, 0, 0.6, 0); const w = boss ? (m ? 1.18 : 1.06) : m ? 1.1 : 1;
    M(this.hip, (b) => {
      if (boss) { jacket(b, m); b.cyl(0.05, 0.05, 0.05, skin, 0, 0.41, 0, 12); return; }
      b.add(new THREE.CapsuleGeometry(0.135, 0.17, 5, 16), top, 0, 0.17, 0, 0, 0, 0, [1.08 * w, 1, 0.86 * w]); b.add(new THREE.CylinderGeometry(m ? 0.132 : 0.128, m ? 0.126 : 0.14, 0.1, 18), leg, 0, 0.01, 0, 0, 0, 0, m ? [1.13 * w, 1, 0.91 * w] : [w, 1, w]);
      if (m) { const flat = (r0, r1, h) => new THREE.CylinderGeometry(r0, r1, h, 4, 1, false, Math.PI / 4); b.add(new THREE.CylinderGeometry(0.134, 0.134, 0.02, 18), '#3a2f29', 0, 0.062, 0, 0, 0, 0, [1.13 * w, 1, 0.92 * w]); b.box(0.032, 0.023, 0.008, '#c9b98f', 0, 0.062, 0.136); b.add(flat(0.02, 0.034, 0.12), tie, 0, 0.206, 0.128, 0, 0, 0, [1, 1, 0.3]); b.add(flat(0.034, 0.002, 0.026), tie, 0, 0.133, 0.128, 0, 0, 0, [1, 1, 0.3]); b.add(flat(0.016, 0.02, 0.07), tie, 0, 0.298, 0.117, -0.42, 0, 0, [1, 1, 0.3]); b.add(flat(0.024, 0.017, 0.026), tie, 0, 0.337, 0.098, -0.5, 0, 0, [1, 1, 0.6]); for (const x of [-1, 1]) b.rbox(0.064, 0.034, 0.016, 0.007, shirt, x * 0.043, 0.345, 0.089, x * 0.5, -0.72, x * -0.5); } else b.add(new THREE.ConeGeometry(0.075, 0.2, 3), shirt, 0, 0.29, 0.075 * w, Math.PI - 0.12, 0, 0, [1, 1, 0.6]); b.cyl(0.06, 0.07, 0.05, shirt, 0, 0.375, 0, 14); b.cyl(0.05, 0.05, 0.08, skin, 0, 0.4, 0, 12);
      if (!m) { b.ball(0.022, tie, 0.026, 0.345, 0.108, [1.3, 0.9, 0.6]); b.ball(0.022, tie, -0.026, 0.345, 0.108, [1.3, 0.9, 0.6]); }
    });
    this.neck = grp(this.hip, 0, 0.42, 0); this.head = grp(this.neck, 0, 0.17, 0.01);
    this.skull = M(this.head, (b) => head(b, skin, { m, h: look.h ?? hairDefault(id, m).h, c, g: look.g }));
    this.face = new THREE.Mesh(faceGeo, this.faces.work); this.face.scale.set(1, 0.96, 0.96); this.head.add(this.face);
    const arm = (s) => { const u = grp(this.hip, s * 0.155 * w, 0.31, 0); M(u, (b) => (boss ? upperArm(b) : b.add(new THREE.CapsuleGeometry(0.047, 0.13, 4, 10), sleeve, 0, -0.08, 0)), false); const e = grp(u, 0, -0.17, 0); M(e, (b) => { if (boss) { foreArm(b, skin, s > 0); return; } b.add(new THREE.CapsuleGeometry(0.041, 0.11, 4, 10), sleeve, 0, -0.065, 0); b.ball(0.047, skin, 0, -0.165, 0, 1, 2); }, false); const hand = grp(e, 0, -0.175, 0); return { u, e, hand }; };
    this.L = arm(1); this.R = arm(-1);
    const lg = (s) => { const t = grp(this.root, s * 0.075 * w, 0.6, 0); M(t, (b) => (boss ? thigh(b) : b.add(new THREE.CapsuleGeometry(0.062 * w, 0.2, 4, 10), leg, 0, -0.13, 0))); const k = grp(t, 0, -0.27, 0); M(k, (b) => { if (boss) { shin(b, m); return; } b.add(new THREE.CapsuleGeometry(0.052, 0.18, 4, 10), leg, 0, -0.12, 0); b.rbox(0.09, 0.07, 0.17, 0.034, '#1f1e22', 0, -0.285, 0.035); }); return { t, k }; };
    this.l1 = lg(1); this.l2 = lg(-1);
    const pr = (g, p, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(g, matte); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.visible = false; p.add(m); return m; };
    this.pr = { phone: pr(G.phone, this.R.hand, 0, -0.05, 0.02, -2.9), snack: pr(G.bag, this.L.hand, -0.02, -0.02, 0.05, 1.9), coffee: pr(G.cup, this.R.hand, 0, -0.03, 0.05, 2.5), dessert: pr(G.cake, this.L.hand, 0, -0.05, 0.03, 1.75), video: pr(G.phones, this.head, 0, 0.03, 0), paper: pr(G.paper, this.hip, 0, 0.17, 0.3, 0.12) };
    if (boss) this.root.scale.setScalar(1.1);
  }
  dispose() { this.root.traverse((o) => { if (o.isMesh && o.geometry !== faceGeo && !Object.values(G).includes(o.geometry)) o.geometry.dispose(); }); this.root.removeFromParent(); }
  setFace(k) { if (this.fk !== k) { this.fk = k; this.face.material = this.faces[k]; } }
  // e：sim 的角色資料；o：{pose, face, sit, instant}
  update(dt, e, o = {}) {
    this.t += dt; const t = this.t; let name, face = 'work', kind = e.state === 'slack' ? e.kind : null, sit = e.sit;
    if (this.boss) {
      sit = e.st === 'sit'; const mad = ['scold', 'caught', 'chase', 'call', 'stare', 'lecture'].includes(e.st); face = mad || (e.act > 0.3 && !(e.sorry > 0)) ? 'bossAngry' : 'boss';
      name = e.sorry > 0 ? 'scold' : e.act > 0 && e.st === 'play' ? 'grab' : e.act > 0 ? 'wag' : sit ? 'type' : e.crouch ? 'sneak' : e.v > 0.15 ? 'walk' : 'proud';
    } else if (kind) { name = KIND_POSE[kind]; face = kind === 'nap' ? 'sleep' : 'fun'; }
    else if (e.state === 'hide') { name = sit ? 'hide' : 'stand'; face = 'shock'; }
    else if (e.state === 'scold') { name = 'scold'; face = 'sad'; }
    else if (e.state === 'print' && !(e.huff > 0)) name = 'carry';
    else if (e.huff > 0) { name = 'huff'; face = 'angry'; }
    else { name = sit ? 'type' : e.v > 0.15 ? 'walk' : 'stand'; if (e.smug > 0) face = 'smug'; if (e.sweat > 0) face = 'sad'; if (e.coughT > 0) { e.coughT -= dt; face = 'smug'; } }
    if (o.pose) name = o.pose; if (o.face) face = o.face; this.setFace(face);
    for (const k in this.pr) this.pr[k].visible = kind === k; this.pr.paper.visible = !!e.paper;
    const p = P[name], T = { lean: p.lean, hp: p.hp, hy: p.hy || 0, hr: p.hr || 0, l0: p.l[0], l1: p.l[1], l2: p.l[2], l3: p.l[3] || 0, r3: p.r[3] || 0, r0: p.r[0], r1: p.r[1], r2: p.r[2], tL: sit ? p.th ?? -1.5 : p.th ?? 0, sL: sit ? p.sh ?? 1.45 : p.sh ?? 0, tR: 0, sR: 0, y: sit ? 0.5 : p.y ?? 0.6, z: sit ? 0.12 + (p.z || 0) : 0 }; T.tR = T.tL; T.sR = T.sL;
    const s = Math.sin;
    if (name === 'type') { T.l2 += s(t * 13) * 0.1; T.r2 += s(t * 11 + 1) * 0.1; T.hp += s(t * 0.8) * 0.04; }
    if (name === 'phone') { T.r2 += s(t * 3) * 0.03; T.hr = s(t * 0.7) * 0.1; }
    if (name === 'snack' || name === 'eat') { const u = s(t * 3.2) * 0.5 + 0.5; T.r0 = -0.85 - u * 0.55; T.r2 = -1.2 - u * 0.95; T.hp += s(t * 12) * 0.025; }
    if (name === 'sip') { const u = Math.max(0, s(t * 1.4)); T.r2 -= u * 0.5; T.hp -= u * 0.2; }
    if (name === 'video') { T.hr = s(t * 4) * 0.09; T.lean += s(t * 2) * 0.02; }
    if (name === 'nap') { T.lean += s(t * 1.8) * 0.022; }
    if (name === 'shop') { T.r1 += s(t * 2.4) * 0.07; }
    if (name === 'chat') { T.r2 += s(t * 5) * 0.28; T.r0 += s(t * 3.1) * 0.2; T.hp = s(t * 4) * 0.08; }
    if (name === 'wag') { T.r2 += s(t * 12) * 0.3; T.hp += s(t * 6) * 0.05; }
    if (name === 'stand' || name === 'proud') { T.y += s(t * 2) * 0.004; }
    if (name === 'cheer') { T.l1 += s(t * 9) * 0.2; T.r1 -= s(t * 9) * 0.2; T.y += Math.abs(s(t * 7)) * 0.05; }
    if (name === 'scold') T.hp += s(t * 3) * 0.04;
    if (name === 'walk' || (name === 'sneak' && e.v > 0.1)) { this.ph = (this.ph || 0) + dt * (name === 'walk' ? 4 + e.v * 2.6 : 6.5); const a = s(this.ph), k = name === 'walk' ? 0.62 : 0.4; T.tL += a * k; T.tR -= a * k; T.sL += Math.max(0, -a) * 0.7 + 0.08; T.sR += Math.max(0, a) * 0.7 + 0.08; if (name === 'walk') { T.l0 -= a * 0.55; T.r0 += a * 0.55; } T.y += Math.abs(Math.cos(this.ph)) * 0.022; }
    if (e.paper && name !== 'huff') { T.l0 = T.r0 = -0.62; T.l1 = 0.08; T.r1 = -0.08; T.l2 = T.r2 = -1.2; }
    if (name === 'hide' && !o.still) { T.hr = s(t * 40) * 0.03; }
    const C = this.cur ||= { ...T }, k = Math.min(1, dt * (e.state === 'hide' || name === 'grab' ? 22 : name === 'type' || name === 'walk' ? 14 : 9)); for (const i in T) C[i] += (T[i] - C[i]) * k;
    const hx = (e.head || 0); this.hy = (this.hy || 0) + (hx - (this.hy || 0)) * Math.min(1, dt * 12); const tw = kind === 'nap' ? 0 : this.hy;
    this.hip.position.set(0, C.y, C.z); this.hip.rotation.set(C.lean, tw * 0.35, 0); this.neck.rotation.set(C.hp, C.hy + tw * 0.65, C.hr);
    this.L.u.rotation.set(C.l0, 0, C.l1); this.L.e.rotation.set(C.l2, 0, C.l3); this.R.u.rotation.set(C.r0, 0, C.r1); this.R.e.rotation.set(C.r2, 0, C.r3);
    this.l1.t.position.set(this.l1.t.position.x, C.y, C.z); this.l2.t.position.set(this.l2.t.position.x, C.y, C.z); this.l1.t.rotation.x = C.tL; this.l1.k.rotation.x = C.sL; this.l2.t.rotation.x = C.tR; this.l2.k.rotation.x = C.sR;
    // 位置平滑（坐下、起身時滑過去）
    if (this.px === null) { this.px = e.x; this.pz = e.z; this.yaw = e.yaw; } const d = Math.hypot(e.x - this.px, e.z - this.pz), f = d > 0.35 ? Math.min(1, dt * 9) : 1; this.px += (e.x - this.px) * f; this.pz += (e.z - this.pz) * f;
    let dy = e.yaw - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.yaw += dy * Math.min(1, dt * 14);
    this.root.position.set(this.px, 0, this.pz); this.root.rotation.y = this.yaw;
  }
}
