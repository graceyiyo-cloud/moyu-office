// 辦公室平面：依座位圖配置。單位公尺，x 向東、z 向南。
// 北牆由西到東：影印機（111 後面的牆角）、垃圾桶兩個、飲水機、茶水櫃（111 後面）、電器櫃和冰箱（116 後面）、文件櫃（301～603 後面）、比人高的文件櫃（102 後面）。
// 西牆：文件櫃、大門（112 左邊）、文件櫃（101 後面）；南牆整面窗，離 801 那排椅背約兩塊磁磚（一塊 0.7）；603 和 102 中間一排矮櫃，上面有一台桌上型影印機；矮櫃和 603、601 的桌子之間是走道，可以前後走通。
// 中間的矮櫃和柱子靠近 808 那排，北側（117 後面）是大走道。
// 東南角是陽台，和室內隔著 L 形落地窗（802 旁邊那面有拉門，開著可以走出去），靠外面的牆角有一棵盆栽樹；再出去是馬路。
// yaw 為面向角度，前方 = (sin yaw, cos yaw)：0 面南、PI 面北、PI/2 面東。
export const ROOM = { x0: -11.4, x1: 10.15, z0: -6.1, z1: 6.1, h: 3 };
export const DESK_W = 1.5, DESK_D = 0.75, SEAT_OFF = 0.45, DIV_H = 1.12, CAB_H = 1.08;
const E = Math.PI / 2, S = 0, N = Math.PI, W = -Math.PI / 2;
const ZU = -3.2, ZL = 3.2;
const LX = [-7.875, -6.375, -4.875], MX = [-1.875, -0.375, 1.125, 2.625];

// chart：座位圖上的位置（原圖像素），選座位與小地圖共用
// 手機直向時從 mid 切成左右兩半上下疊，不用左右滑
export const CHART = { x: 18, y: 24, w: 814, h: 290, mid: 361.5 };
export const SEATS = [];
function seat(id, x, z, yaw, block, chart, o = {}) {
  SEATS.push({ id, x, z, yaw, block, chart, sx: x - Math.sin(yaw) * (DESK_D / 2 + SEAT_OFF), sz: z - Math.cos(yaw) * (DESK_D / 2 + SEAT_OFF), ...o });
}
const row = (ids, xs, z, yaw, block, cx, cw, cy, ch) => ids.forEach((id, i) => {
  const vacant = id[0] === '*';
  seat(vacant ? id.slice(1) : id, xs[i], z, yaw, block, [cx + cw * i, cy, cw, ch], { vacant });
});
seat('boss', -9, ZU, E, 'A', [18, 41, 62, 124], { boss: true });
row(['111', '113', '116'], LX, ZU - DESK_D / 2, S, 'A', 90, 89, 41, 62);
row(['112', '*115', '117'], LX, ZU + DESK_D / 2, N, 'A', 90, 89, 103, 62);
row(['301', '305', '602', '603'], MX, ZU - DESK_D / 2, S, 'B', 366, 84.2, 41, 62);
row(['303', '302', '*-', '601'], MX, ZU + DESK_D / 2, N, 'B', 366, 84.2, 103, 62);
seat('101', -9, ZL, E, 'C', [19, 185, 63, 123]);
row(['503', '203', '202'], LX, ZL - DESK_D / 2, S, 'C', 82, 91.6, 185, 61.5);
row(['501', '502', '201'], LX, ZL + DESK_D / 2, N, 'C', 82, 91.6, 246.5, 61.5);
row(['808', '807', '809', '802'], MX, ZL - DESK_D / 2, S, 'D', 366, 84.2, 185, 61.5);
row(['806', '801', '803', '805'], MX, ZL + DESK_D / 2, N, 'D', 366, 84.2, 246.5, 61.5);
seat('102', 7.35, -3.575, S, 'E', [713, 24, 118, 61]);
seat('105', 6.975, -2.45, E, 'E', [713, 85, 59, 115], { tall: true });
seat('103', 7.725, -2.45, W, 'E', [772, 85, 59, 115], { tall: true });
seat('107', 6.975, -0.95, E, 'E', [713, 200, 59, 114], { tall: true });
seat('106', 7.725, -0.95, W, 'E', [772, 200, 59, 114], { tall: true });
export const seatById = Object.fromEntries(SEATS.map((s) => [s.id, s]));

const R = (x0, x1, z0, z1, h, name) => ({ x0, x1, z0, z1, h, name });
export const DESKS = [
  R(-9.375, -4.125, ZU - 0.75, ZU + 0.75, 0.74, 'desk'), R(-2.625, 3.375, ZU - 0.75, ZU + 0.75, 0.74, 'desk'),
  R(-9.375, -4.125, ZL - 0.75, ZL + 0.75, 0.74, 'desk'), R(-2.625, 3.375, ZL - 0.75, ZL + 0.75, 0.74, 'desk'),
  R(6.6, 8.1, -3.95, -0.2, 0.74, 'desk'),
];
const T = 0.02;
export const DIVIDERS = [
  R(-8.625, -4.125, ZU - T, ZU + T, DIV_H), R(-2.625, 3.375, ZU - T, ZU + T, DIV_H),
  R(-8.625, -4.125, ZL - T, ZL + T, DIV_H), R(-2.625, 3.375, ZL - T, ZL + T, DIV_H),
  R(-8.625 - T, -8.625 + T, ZU - 0.75, ZU + 0.75, DIV_H), R(-8.625 - T, -8.625 + T, ZL - 0.75, ZL + 0.75, DIV_H),
  R(7.35 - T, 7.35 + T, -3.2, -0.2, DIV_H), R(6.6, 8.1, -3.2 - T, -3.2 + T, DIV_H),
];
const ZC = 0.62; // 中間矮櫃的中線
export const CABINETS = [R(-9.2, -5, ZC - 0.28, ZC + 0.28, CAB_H, 'cab'), R(-1.7, 3.2, ZC - 0.28, ZC + 0.28, CAB_H, 'cab'), R(4.35, 4.91, -6.1, -1, CAB_H, 'cab')]; // 最後一排直放，隔開 603 和 102，和 603 的桌子之間留一條走道
export const PILLAR = R(-3.725, -3.025, ZC - 0.35, ZC + 0.35, 3, 'pillar');
export const BINS = [R(-10.05, -9.67, -6.05, -5.72, 0.62, 'bin'), R(-9.6, -9.22, -6.05, -5.72, 0.62, 'bin')];
export const COOLER = R(-9.12, -8.74, -6.1, -5.74, 1.25, 'cooler');
export const PANTRY = R(-8.65, -5.7, -6.1, -5.5, 0.92, 'pantry');
export const APPLIANCE = R(-5.64, -4.8, -6.1, -5.6, 1.6, 'appliance');
export const FRIDGE = R(-4.76, -3.96, -6.1, -5.48, 1.75, 'fridge');
// 靠牆的文件櫃，face 是櫃門朝向、n 是幾個並排。人物身高約 1.43
export const LOCKERS = [
  { ...R(-2.65, 3.4, -6.1, -5.65, 1.5, 'locker'), face: S, n: 6 },
  { ...R(-11.4, -10.95, -4.15, -2.25, 1.75, 'locker'), face: E, n: 2 },
  { ...R(-11.4, -10.95, 2.25, 4.15, 1.5, 'locker'), face: E, n: 2 },
  { ...R(4.95, 8.75, -6.1, -5.65, 1.75, 'locker'), face: S, n: 4 },
];
export const PRINTER = R(-11.32, -10.62, -6.1, -5.42, 1.05, 'printer'); // 正面朝南
export const COPIER = { x: (CABINETS[2].x0 + CABINETS[2].x1) / 2, z: -4.2 }; // 矮櫃上的桌上型影印機，正面朝東
export const SHELF = R(9.77, 10.15, -2.1, 1.2, 1.95, 'shelf');
export const PLANTS = [R(-11.3, -10.85, 0.1, 0.55, 0.9, 'plant'), R(9.55, 10, -5.95, -5.5, 0.9, 'plant'), R(9.6, 10.05, 1.85, 2.3, 0.9, 'plant'), R(4.45, 4.9, 5.55, 6, 0.9, 'plant')]; // 後兩盆在陽台
export const TREE = R(9.45, 10.01, 5.42, 5.98, 0.5, 'tree'); // 陽台外側牆角的盆栽樹，樹冠在頭頂上，不擋路也不擋視線
export const DOOR = { z: -1.2, w: 1.7, h: 2.15 }; // 西牆
// 陽台：x0、z0 是兩面落地窗的位置，外側到 ROOM 的東南角；gate 是拉門開口（z 範圍）
export const BALC = { x0: 4.3, z0: 1.7, gate: [2.05, 3.15] };
export const PANES = { w: R(BALC.x0 - 0.06, BALC.x0 + 0.06, BALC.z0, ROOM.z1, ROOM.h), n: R(BALC.x0, ROOM.x1, BALC.z0 - 0.06, BALC.z0 + 0.06, ROOM.h) };

export const SOLIDS = [...DESKS, ...CABINETS, PILLAR, ...BINS, COOLER, PANTRY, APPLIANCE, FRIDGE, ...LOCKERS, PRINTER, SHELF, ...PLANTS, TREE, PANES.n, { ...PANES.w, z1: BALC.gate[0] }, { ...PANES.w, z0: BALC.gate[1] }];
const SIGHT = [...DESKS, ...DIVIDERS, ...CABINETS, PILLAR, COOLER, PANTRY, APPLIANCE, FRIDGE, ...LOCKERS, PRINTER, SHELF]; // 玻璃看得穿，不算

// 偷懶地點（站著的）
export const SPOTS = [
  { kind: 'dessert', x: 1.1, z: ZC + 0.69, yaw: N }, { kind: 'dessert', x: 1.9, z: ZC + 0.69, yaw: N }, { kind: 'dessert', x: 2.6, z: ZC + 0.69, yaw: N },
  { kind: 'dessert', x: 1.1, z: ZC - 0.72, yaw: S }, { kind: 'dessert', x: 1.9, z: ZC - 0.72, yaw: S }, { kind: 'dessert', x: 2.6, z: ZC - 0.72, yaw: S },
  { kind: 'coffee', x: -7.125, z: -5.15, yaw: N }, { kind: 'coffee', x: -8.65, z: -5.15, yaw: N }, // 站在兩張椅子中間，才不會和「坐下」搶按鈕
  { kind: 'gaze', x: 7.6, z: 5.65, yaw: S }, { kind: 'gaze', x: 5.4, z: 5.65, yaw: S }, { kind: 'gaze', x: -10.6, z: 5.65, yaw: S }, // 前兩個在陽台，太靠東邊老闆很難發現，站著不走就會贏；窗邊那個對著玻璃，不要正對窗框
];
// 影印：走過去的人是在做正事，抓了算冤枉
export const PRINTS = [{ kind: 'print', x: -10.97, z: -4.98, yaw: N }, { kind: 'print', x: 5.27, z: COPIER.z, yaw: W }];
// 老闆巡邏點
export const PATROL = [
  [-7.9, -5.1], [-3.4, -5.2], [-0.6, -5.15], [2.6, -5.15], [7.35, -5.17], [9.35, -3.6], [9.05, 0.7], [7.2, 4.2], [4.2, 0.4], [5.4, -1.7], [3.82, 3.6],
  [-7.4, -0.7], [-3.4, -0.7], [0.4, -0.7], [2.8, -0.7], [-7.4, 1.28], [-3.4, 1.5], [0.4, 1.28], [2.8, 1.28],
  [-7.4, 5.4], [-3.4, 5.4], [0.4, 5.4], [3, 5.4], [-10.5, 3.4], [-10.5, -3.6], [-3.4, -3.2], [-3.4, 3.2], [-10.2, 0],
].map(([x, z]) => ({ x, z }));

const CHAIR_R = 0.3;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// 圓形角色與家具、椅子的碰撞；skip 為可通過的座位
export function collide(p, r, skip) {
  for (let k = 0; k < 2; k++) {
    for (const b of SOLIDS) {
      const cx = clamp(p.x, b.x0, b.x1), cz = clamp(p.z, b.z0, b.z1);
      let dx = p.x - cx, dz = p.z - cz; const d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 1e-6) { p.x = cx + dx / d * r; p.z = cz + dz / d * r; } else {
        const s = [[p.x - b.x0, -1, 0], [b.x1 - p.x, 1, 0], [p.z - b.z0, 0, -1], [b.z1 - p.z, 0, 1]].sort((m, n) => m[0] - n[0])[0];
        p.x += s[1] * (s[0] + r); p.z += s[2] * (s[0] + r);
      }
    }
    for (const s of SEATS) {
      if (s.id === skip) continue;
      const dx = p.x - s.sx, dz = p.z - s.sz, d = Math.hypot(dx, dz), m = r + CHAIR_R;
      if (d < m && d > 1e-6) { p.x = s.sx + dx / d * m; p.z = s.sz + dz / d * m; }
    }
    p.x = clamp(p.x, ROOM.x0 + r, ROOM.x1 - r); p.z = clamp(p.z, ROOM.z0 + r, ROOM.z1 - r);
  }
  return p;
}

// 兩點連線是否被這個方塊擋住
export function blocks(b, ax, az, ah, bx, bz, bh) {
  const dx = bx - ax, dz = bz - az; let t0 = 0, t1 = 1;
  if (Math.abs(dx) < 1e-6) { if (ax < b.x0 || ax > b.x1) return false; } else {
    let u = (b.x0 - ax) / dx, v = (b.x1 - ax) / dx; if (u > v) [u, v] = [v, u];
    t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false;
  }
  if (Math.abs(dz) < 1e-6) { if (az < b.z0 || az > b.z1) return false; } else {
    let u = (b.z0 - az) / dz, v = (b.z1 - az) / dz; if (u > v) [u, v] = [v, u];
    t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false;
  }
  return Math.min(ah + (bh - ah) * t0, ah + (bh - ah) * t1) < b.h;
}
// 視線：兩點連線是否高於途中的隔板、櫃子
export function sight(ax, az, ah, bx, bz, bh) {
  for (const b of SIGHT) if (blocks(b, ax, az, ah, bx, bz, bh)) return false;
  return true;
}

// 走道格點與 A* 尋路
const G = 0.25, GW = Math.ceil((ROOM.x1 - ROOM.x0) / G), GH = Math.ceil((ROOM.z1 - ROOM.z0) / G);
const free = new Uint8Array(GW * GH);
const cx = (i) => ROOM.x0 + (i + 0.5) * G, cz = (j) => ROOM.z0 + (j + 0.5) * G;
const open = (x, z, r = 0.27) => {
  if (x < ROOM.x0 + r || x > ROOM.x1 - r || z < ROOM.z0 + r || z > ROOM.z1 - r) return false;
  const rr = r * r, cr = (r + CHAIR_R) ** 2; // 尋路很常呼叫，用平方比較省時間
  for (const b of SOLIDS) { const dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1); if (dx * dx + dz * dz < rr) return false; }
  for (const s of SEATS) { const dx = x - s.sx, dz = z - s.sz; if (dx * dx + dz * dz < cr) return false; }
  return true;
};
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) free[j * GW + i] = open(cx(i), cz(j)) ? 1 : 0;
export const isOpen = open;
export function nearestFree(x, z) {
  const i0 = Math.floor((x - ROOM.x0) / G), j0 = Math.floor((z - ROOM.z0) / G);
  let best = null, bd = 1e9;
  for (let r = 0; r < 12; r++) {
    for (let j = j0 - r; j <= j0 + r; j++) for (let i = i0 - r; i <= i0 + r; i++) {
      if (i < 0 || j < 0 || i >= GW || j >= GH || Math.max(Math.abs(i - i0), Math.abs(j - j0)) !== r || !free[j * GW + i]) continue;
      const d = Math.hypot(cx(i) - x, cz(j) - z); if (d < bd) { bd = d; best = [i, j]; }
    }
    if (best && r * G > bd) break;
  }
  return best;
}
const walkable = (a, b) => {
  const d = dist(a, b), n = Math.ceil(d / 0.12);
  for (let k = 0; k <= n; k++) if (!open(a.x + (b.x - a.x) * k / n, a.z + (b.z - a.z) * k / n, 0.24)) return false;
  return true;
};
export function findPath(from, to) {
  const a = nearestFree(from.x, from.z), b = nearestFree(to.x, to.z);
  if (!a || !b) return [{ x: to.x, z: to.z }];
  const start = a[1] * GW + a[0], goal = b[1] * GW + b[0];
  const g = new Float32Array(GW * GH).fill(1e9), prev = new Int32Array(GW * GH).fill(-1), done = new Uint8Array(GW * GH);
  const heap = [[0, start]]; g[start] = 0;
  const push = (n) => { heap.push(n); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; const c = i * 2 + 1; if (c < heap.length && heap[c][0] < heap[m][0]) m = c; if (c + 1 < heap.length && heap[c + 1][0] < heap[m][0]) m = c + 1; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length) {
    const [, c] = pop(); if (done[c]) continue; done[c] = 1; if (c === goal) break;
    const i = c % GW, j = (c / GW) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue; const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue;
      const n = nj * GW + ni; if (!free[n] || done[n] || (di && dj && (!free[j * GW + ni] || !free[nj * GW + i]))) continue;
      const v = g[c] + (di && dj ? 1.414 : 1); if (v < g[n]) { g[n] = v; prev[n] = c; push([v + Math.hypot(ni - b[0], nj - b[1]), n]); }
    }
  }
  const pts = []; for (let c = goal; c >= 0; c = prev[c]) pts.push({ x: cx(c % GW), z: cz((c / GW) | 0) });
  pts.reverse();
  const out = []; let k = 0;
  while (k < pts.length - 1) { let m = pts.length - 1; while (m > k + 1 && !walkable(pts[k], pts[m])) m--; out.push(pts[m]); k = m; }
  if (!out.length) out.push(pts[pts.length - 1]);
  return out;
}
// 玩家可以貼著家具站，直接走會切過桌角，所以先退回最近的走道再出發
export const wayFrom = (p, to) => { const w = findPath(p, to), c = nearestFree(p.x, p.z); if (c && !walkable(p, w[0])) w.unshift({ x: cx(c[0]), z: cz(c[1]) }); return w; };
export const standPoint = (s) => { const c = nearestFree(s.sx - Math.sin(s.yaw) * 0.55, s.sz - Math.cos(s.yaw) * 0.55); return { x: cx(c[0]), z: cz(c[1]) }; };
