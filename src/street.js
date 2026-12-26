// 窗外的街景：樓下店面、人行道、馬路、來往的車子、對面的公寓。
// 不受室內燈光影響，明暗直接算進顏色裡；離辦公室越遠越淡，最後融進背景色。
import * as THREE from 'three';
import { ROOM, BALC } from './layout.js';
import { Bag, tex } from './build3d.js';

const PI = Math.PI, G = -3.4; // 路面的高度：辦公室在二樓，站在窗邊剛好看得到車子
const ROAD = { z0: 9.3, z1: 16.1, near: 10.95, far: 14.45 }, SIDE = { x0: 12.4, x1: 17.2 }, LOOP = 72; // 南邊大馬路、東邊巷子（路面範圍）；LOOP 是車子繞回來的距離
const air = { uBg: { value: new THREE.Color() }, uTint: { value: new THREE.Color('#ffffff') } };
function paint(o) {
  const m = new THREE.MeshBasicMaterial({ toneMapped: false, ...o });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, air); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uBg, uTint; varying vec2 vAt;').replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight * uTint, uBg, smoothstep(.55, .97, length((vAt - vec2(-1., 4.)) / vec2(34., 28.))));\n#include <opaque_fragment>');
  }; return m;
}
// 把陽光的明暗乘進頂點顏色，畫的時候就不用再算光
function mesh(b, mat) {
  const g = b.geo(), n = g.attributes.normal, c = g.attributes.color; for (let i = 0; i < n.count; i++) { const k = 0.7 + 0.32 * Math.max(0, n.getX(i) * 0.3 + n.getY(i) * 0.82 + n.getZ(i) * 0.48); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } g.deleteAttribute('normal'); return new THREE.Mesh(g, mat);
}
const GLASS = '#8fa3aa', DARK = '#5a5659', LIT = '#fff3d2', RED = '#c9786a', SHADE = '#a19b96';
function car(kind, c) { // 車頭朝 +z，底部是路面
  const b = new Bag(), S = [-1, 1], wheel = (x, z, r = 0.32, w = 0.2) => { b.cyl(r, r, w, DARK, x, r, z, 16, 0, 0, PI / 2); b.cyl(r * 0.5, r * 0.5, w + 0.015, '#d8d3c9', x, r, z, 12, 0, 0, PI / 2); };
  const shadow = (w, l) => b.add(new THREE.CylinderGeometry(1, 1, 0.01, 28), SHADE, 0, 0.03, 0, 0, 0, 0, [w, 1, l]);
  if (kind === 'scooter' || kind === 'rider') {
    shadow(0.34, 0.86); for (const z of [-0.52, 0.55]) wheel(0, z, 0.21, 0.1); b.rbox(0.3, 0.3, 0.8, 0.11, c, 0, 0.47, -0.32); b.rbox(0.26, 0.07, 0.5, 0.03, c, 0, 0.3, 0.16); b.rbox(0.36, 0.56, 0.1, 0.05, c, 0, 0.6, 0.47, 0, -0.24); b.rbox(0.25, 0.1, 0.66, 0.05, DARK, 0, 0.66, -0.3); b.box(0.52, 0.045, 0.045, DARK, 0, 0.95, 0.4); b.ball(0.07, LIT, 0, 0.8, 0.5, [1, 1, 0.6]); b.rbox(0.18, 0.06, 0.04, 0.02, RED, 0, 0.55, -0.73);
    if (kind === 'rider') { b.add(new THREE.CapsuleGeometry(0.17, 0.3, 4, 12), '#a9b7a2', 0, 1.0, -0.22, 0.12); b.ball(0.17, '#f0cbaa', 0, 1.42, -0.14, 1, 2); b.sph(0.2, '#e2b8a8', 0, 1.46, -0.16, [1, 0.95, 1.05], 18, 12); b.rbox(0.3, 0.1, 0.05, 0.03, GLASS, 0, 1.44, 0.03); for (const s of S) { b.add(new THREE.CapsuleGeometry(0.055, 0.42, 4, 8), '#a9b7a2', s * 0.2, 1.02, 0.1, 1.25); b.add(new THREE.CapsuleGeometry(0.075, 0.34, 4, 8), '#6f7480', s * 0.12, 0.7, 0.02, 1.45); b.add(new THREE.CapsuleGeometry(0.065, 0.24, 4, 8), '#6f7480', s * 0.12, 0.5, 0.24); } }
  } else if (kind === 'truck') { // 小貨車
    shadow(0.95, 2.35); for (const s of S) for (const z of [-1.3, 1.25]) wheel(s * 0.72, z); b.box(1.2, 0.16, 3.9, DARK, 0, 0.42, -0.1); b.rbox(1.56, 1.24, 1.25, 0.17, c, 0, 1.0, 1.35); b.rbox(1.34, 0.46, 0.06, 0.03, GLASS, 0, 1.3, 1.965); for (const s of S) { b.rbox(0.05, 0.4, 0.72, 0.02, GLASS, s * 0.77, 1.3, 1.38); b.rbox(0.26, 0.14, 0.05, 0.02, LIT, s * 0.54, 0.76, 1.98); b.box(0.06, 0.34, 2.7, c, s * 0.77, 0.83, -0.72); b.rbox(0.2, 0.12, 0.05, 0.02, RED, s * 0.62, 0.5, -2.07); }
    b.box(1.56, 0.08, 2.74, '#cfc8ba', 0, 0.63, -0.72); for (const z of [0.62, -2.05]) b.box(1.58, 0.34, 0.06, c, 0, 0.83, z); for (const [x, z, w, h, l, k] of [[-0.34, -0.1, 0.72, 0.5, 0.8, '#d8bd96'], [0.4, -0.2, 0.6, 0.38, 0.9, '#e3cda8'], [-0.3, -1.2, 0.8, 0.62, 1, '#cbb08a'], [0.42, -1.35, 0.56, 0.44, 0.7, '#b9c7b0']]) b.rbox(w, h, l, 0.03, k, x, 0.67 + h / 2, z);
  } else {
    const L = kind === 'hatch' ? 3.3 : 3.95, back = kind === 'hatch' ? -0.36 : -0.22, len = kind === 'hatch' ? 2.15 : 2.05; shadow(0.98, L / 2 + 0.16); for (const s of S) for (const z of [-1, 1]) wheel(s * 0.72, z * L * 0.31); b.rbox(1.62, 0.5, L, 0.18, c, 0, 0.58, 0);
    b.rbox(1.42, 0.52, len, 0.2, GLASS, 0, 1.0, back); b.rbox(1.34, 0.12, len - 0.42, 0.055, c, 0, 1.25, back); b.box(1.435, 0.4, 0.08, c, 0, 1.02, back - 0.05); b.rbox(1.5, 0.12, L + 0.05, 0.05, '#d5cec2', 0, 0.37, 0);
    for (const s of S) { b.rbox(0.32, 0.14, 0.08, 0.03, LIT, s * 0.55, 0.65, L / 2 - 0.01); b.rbox(0.3, 0.13, 0.08, 0.03, RED, s * 0.57, 0.67, -L / 2 + 0.01); b.ball(0.07, c, s * 0.83, 0.92, back + len / 2 - 0.25, [1, 0.8, 0.7], 1); } if (kind === 'taxi') b.rbox(0.4, 0.13, 0.17, 0.04, '#fffaf0', 0, 1.36, back);
  }
  return b;
}
const LEAF = ['#9db58f', '#8aa57e', '#aabf9a', '#93ad8a'];
function tree(b, r, x, z, s = 1, y = G) { b.cyl(0.07 * s, 0.1 * s, 1.7 * s, '#a08a74', x, y + 0.85 * s, z, 8); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = i ? 0.55 * s : 0; b.ball((0.62 + r() * 0.22) * s, LEAF[(r() * 4) | 0], x + Math.sin(a) * q, y + (2.25 + (i % 3) * 0.32) * s, z + Math.cos(a) * q, [1, 0.82, 1], 1); } }
function bush(b, r, x, z, w, y, colors) { const n = Math.max(3, Math.round(w / 0.42)); for (let i = 0; i < n; i++) { const px = x + ((i + 0.5) / n - 0.5) * w, h = 0.3 + r() * 0.14; b.ball(h, LEAF[(r() * 4) | 0], px, y + h * 0.6, z + (r() - 0.5) * 0.2, [1, 0.85, 0.9], 1); for (let k = 0; k < 5; k++) { const a = r() * 7; b.ball(0.055 + r() * 0.03, colors[(r() * colors.length) | 0], px + Math.sin(a) * h * 0.75, y + h * (0.75 + r() * 0.5), z + Math.cos(a) * h * 0.7, 1, 0); } } }

export function buildStreet(W, r) {
  const out = W.out = new THREE.Group(), b = new Bag(), flat = (x0, x1, z0, z1, y, c) => b.box(x1 - x0, 0.04, z1 - z0, c, (x0 + x1) / 2, G + y - 0.02, (z0 + z1) / 2);
  const WALK = '#e6dccb', KERB = '#f4eee2', TAR = '#b7b1ab', LINE = '#fbf8f0', YEL = '#ecd08c', X = 40, { x0, x1, z0, z1 } = ROOM;
  // 地面、馬路、標線
  flat(-X, X, -X, X, 0, WALK); flat(-X, X, ROAD.z0, ROAD.z1, 0.012, TAR); flat(SIDE.x0, SIDE.x1, -X, ROAD.z0, 0.012, TAR);
  for (const [a, e, z] of [[-X, SIDE.x0, ROAD.z0], [SIDE.x1, X, ROAD.z0], [-X, X, ROAD.z1]]) b.box(e - a, 0.14, 0.2, KERB, (a + e) / 2, G + 0.05, z + (z === ROAD.z1 ? 0.1 : -0.1)); for (const x of [SIDE.x0 - 0.1, SIDE.x1 + 0.1]) b.box(0.2, 0.14, X + ROAD.z0, KERB, x, G + 0.05, (ROAD.z0 - X) / 2);
  const mid = (ROAD.z0 + ROAD.z1) / 2; for (const k of [-0.12, 0.12]) flat(-X, X, mid + k - 0.05, mid + k + 0.05, 0.03, YEL); for (const z of [ROAD.z0 + 0.35, ROAD.z1 - 0.35]) for (let x = -X; x < X; x += 0.01 + 40) flat(x, x + 40, z - 0.05, z + 0.05, 0.03, LINE);
  const cx = (SIDE.x0 + SIDE.x1) / 2; for (let z = -38; z < 5; z += 3) flat(cx - 0.06, cx + 0.06, z, z + 1.6, 0.03, LINE); for (let x = SIDE.x0 + 0.35; x < SIDE.x1 - 0.3; x += 0.82) flat(x, x + 0.44, 6.3, 8.6, 0.03, LINE); for (let z = ROAD.z0 + 0.55; z < ROAD.z1 - 0.5; z += 0.82) flat(-14.6, -12.2, z, z + 0.44, 0.03, LINE); // 斑馬線
  for (let x = -X; x < SIDE.x0; x += 1.4) flat(x, x + 0.03, z1 + 0.4, ROAD.z0 - 0.2, 0.004, '#d9cdb9'); for (const z of [7.3, 8.3]) flat(-X, SIDE.x0 - 0.2, z, z + 0.03, 0.004, '#d9cdb9');
  // 辦公室樓下的店面
  const top = -0.36, H = top - G, E = 0.2, S = z1 + E, WALL = '#efe5d3'; b.box(x1 - x0 + E * 2, H, z1 - z0 + E * 2, WALL, (x0 + x1) / 2, G + H / 2, (z0 + z1) / 2);
  const AWN = [['#a9bfa2', '#f7f1e4'], ['#d9a897', '#f9f1e6'], ['#b7bfcf', '#f6f2ea'], ['#dcc08f', '#fbf4e4'], ['#a9bfa2', '#f7f1e4']], bay = (x1 - x0 + E * 2) / 5;
  const shop = (i) => { const [a, c] = AWN[i]; b.box(bay - 0.5, 2.1, 0.06, '#8f8577', 0, G + 1.13, 0); for (const s of [-1, 1]) b.box((bay - 0.7) / 2, 1.9, 0.08, s > 0 ? '#c6d6d4' : '#d3dfdb', s * (bay - 0.56) / 4, G + 1.15, 0.01); b.box(bay - 0.4, 0.4, 0.12, a, 0, G + 2.7, 0.04); for (let k = 0; k < 9; k++) b.box((bay - 0.4) / 9, 0.05, 1.05, k % 2 ? c : a, -(bay - 0.4) / 2 + (k + 0.5) * (bay - 0.4) / 9, G + 2.3, 0.5, 0, 0.32); };
  for (let i = 0; i < 5; i++) b.at(x0 - E + (i + 0.5) * bay, 0, S, 0, () => shop(i)); for (let i = 0; i < 3; i++) { b.at(x1 + E, 0, z0 + 2 + i * 4.1, PI / 2, () => { b.box(2.6, 1.6, 0.06, '#8f8577', 0, G + 1.7, 0); b.box(2.4, 1.4, 0.08, '#c6d6d4', 0, G + 1.7, 0.01); b.box(0.06, 1.4, 0.1, '#f7f1e4', 0, G + 1.7, 0.02); }); b.at(x0 - E, 0, z0 + 2 + i * 4.1, -PI / 2, () => b.box(2, 1.4, 0.08, '#c6d6d4', 0, G + 1.7, 0)); }
  for (let i = 0; i < 4; i++) bush(b, r, -8.9 + i * 4.3, S + 0.5, 0.9, G, ['#f3cdd2', '#f9ead0']);
  // 行道樹、路燈、停在路邊的車
  for (const x of [-22, -16.6, -10.6, -6.4, -1.7]) tree(b, r, x, 8.4, 0.7 + r() * 0.08); for (const z of [3.4, -3.4, -9, -15]) tree(b, r, 11.4, z, 0.7 + r() * 0.08); for (const x of [-19, -10.2, 4.3, 11.8]) tree(b, r, x, 17.3, 0.86 + r() * 0.12); for (const [x, z] of [[-15, 1], [-16.5, -6], [-9, -11], [-1, -12.5], [6, -10.6], [-21, 4]]) tree(b, r, x, z, 0.85 + r() * 0.25);
  for (const [x, z, s] of [[2.2, 8.9, 1], [-14.9, 8.9, 1], [8.3, 16.5, -1], [-7.6, 16.5, -1]]) { b.cyl(0.045, 0.06, 4.1, '#c5beb2', x, G + 2.05, z, 10); b.box(0.06, 0.06, 1.1, '#c5beb2', x, G + 4.08, z + s * 0.5); b.rbox(0.2, 0.08, 0.5, 0.03, '#fff6dd', x, G + 4.04, z + s * 1.05); }
  const park = (kind, c, x, z, ry) => b.at(x, G, z, ry, () => { const k = car(kind, c); for (const g of k.list) { const g2 = g.clone(); g2.applyMatrix4(b.stack[b.stack.length - 1]); b.list.push(g2); } });
  park('sedan', '#cfd3cf', SIDE.x1 - 1, 1.4, PI); park('hatch', '#c99a8c', SIDE.x1 - 1, -4.2, PI); park('sedan', '#e9dfcc', SIDE.x1 - 1, -9.4, PI); ['#e6d2b0', '#b9c7b0', '#d9a897', '#f1ece0', '#a9b4c4'].forEach((c, i) => park('scooter', c, 4.6 + i * 0.86, 8.35, 0.12)); ['#f1ece0', '#c9b6cf'].forEach((c, i) => park('scooter', c, -4.3 + i * 0.86, 8.45, -0.1));
  // 對面：矮牆、開花的樹叢、鐵皮小屋
  b.box(X * 2, 1.1, 0.18, '#e9dcc6', 0, G + 0.55, 18.3); b.box(X * 2, 0.07, 0.26, '#f6eedf', 0, G + 1.12, 18.3); for (const [x, w] of [[-13.5, 3], [-9.6, 2.2], [-3.2, 3.4], [3.6, 2.6], [9.8, 4], [15, 2.4], [-20, 4]]) bush(b, r, x, 18.35, w, G + 1.05, ['#e5a3b4', '#efbfca', '#f6dfe3', '#d98ea6']);
  b.box(3.2, 3, 3, '#ded3bf', 11.9, G + 1.5, 20.6); for (let i = 0; i < 9; i++) b.box(0.39, 0.07, 3.6, i % 2 ? '#9dbdb0' : '#8fb0a3', 10.3 + i * 0.4, G + 3.12 - Math.abs(i - 4) * 0.06, 20.5);
  const m = mesh(b, paint({ vertexColors: true })); out.add(m);
  // 粉紅、淡紫磁磚大樓，米色公寓，窗戶外有鐵窗
  const facade = (base, line, win, awn) => tex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.strokeStyle = line; g.lineWidth = 1; for (let y = 0; y < 256; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } for (let x = 0; x < 256; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } for (const [x, y] of [[34, 40], [150, 40], [34, 168], [150, 168]]) { g.fillStyle = win; g.fillRect(x, y, 70, 58); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 5, y + 5, 26, 48); g.strokeStyle = '#f5f2ec'; g.lineWidth = 3; g.strokeRect(x, y, 70, 58); g.lineWidth = 1.6; for (let k = 1; k < 7; k++) { g.beginPath(); g.moveTo(x + k * 10, y); g.lineTo(x + k * 10, y + 58); g.stroke(); } g.beginPath(); g.moveTo(x, y + 29); g.lineTo(x + 70, y + 29); g.stroke(); if (awn) { g.fillStyle = awn; g.fillRect(x - 5, y - 9, 80, 9); } } });
  const bld = (t, x, z, w, h, d, rx, ry) => { t = t.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paint({ map: t })); o.position.set(x, G + h / 2, z); out.add(o); };
  const fp = facade('#ecd0d2', '#e3c1c5', '#a9bac1', '#9dc0ae'), fv = facade('#c9bfd5', '#bdb2cc', '#aab6c1', '#94bcab'), ft = facade('#e8dac0', '#ddcbad', '#a8b2b6', '#8db3a0');
  bld(fp, -5.6, 21, 7, 12.6, 4.4, 2, 4); bld(fv, 1.2, 20.7, 6, 13.6, 4, 2, 4); bld(fp, 7.2, 21.4, 5.4, 11.4, 4, 2, 4); bld(ft, 18, 22.3, 8.6, 10, 6, 3, 3); bld(ft, -14.8, 22, 9, 9.4, 6, 3, 3); bld(fv, -23.5, 21.4, 7, 12, 5, 2, 4); bld(fp, 21.6, -1.6, 6, 12, 10, 3, 4); bld(ft, 21.9, -13, 6.4, 9.4, 9, 3, 3); bld(fv, 27, 21.6, 7, 12, 5, 2, 4);
  // 來往的車：靠辦公室這側往西開，對面往東開（靠右行駛）
  const mat = m.material, go = [['taxi', '#e8c36c', 'near', 0, 5.4], ['sedan', '#dcd2bf', 'near', 27, 5.4], ['hatch', '#a9b9c6', 'near', 45, 5.4], ['truck', '#93adc4', 'far', 6, 6], ['sedan', '#f5f2ea', 'far', 25, 6], ['hatch', '#cf9f90', 'far', 51, 6]].map(([k, c, lane, at, v]) => ({ m: mesh(car(k, c), mat), s: lane === 'near' ? -1 : 1, z: ROAD[lane], at, v }));
  go.push({ m: mesh(car('rider', '#b9c7b0'), mat), s: -1, z: 9.95, at: 14, v: 4.6 }, { m: mesh(car('rider', '#e6d2b0'), mat), s: 1, z: 15.5, at: 40, v: 5 }); for (const o of go) { o.m.rotation.y = o.s * PI / 2; out.add(o.m); }
  const white = new THREE.Color('#ffffff'), dusk = new THREE.Color('#f6e0cb'), gloom = new THREE.Color('#7f8498');
  W.street = (dt, bg, ev, dk) => { air.uBg.value.copy(bg); air.uTint.value.copy(white).lerp(dusk, ev).lerp(gloom, dk * 0.8); for (const o of go) { o.at = (o.at + o.v * dt) % LOOP; o.m.position.set(o.s * (o.at - LOOP / 2) - 1, G, o.z); } }; W.street(0, white, 0, 0);
  out.traverse((o) => { if (o.isMesh) { o.matrixAutoUpdate = go.some((k) => k.m === o); o.updateMatrix(); } });
}
