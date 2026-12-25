// 老闆的衣服：合身的深灰藍西裝。身體用一圈一圈的橢圓撐出來，領子、口袋這些再貼著身體表面做
import * as THREE from 'three';

const NAVY = '#59627a', LAPEL = '#6d7690', SEAM = '#343b4b', PANTS = '#4b5367', SHIRT = '#fdfbf5', SCARF = '#b98a84', GOLD = '#c8a96c', WINE = '#8c4a4b';
const sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mixN = (a, b, t) => a + (b - a) * t;
// [高度, 左右半徑, 前後半徑]：肩膀寬、腰身收、下襬微開
const MAN = [[-0.095, 0.17, 0.143], [-0.03, 0.167, 0.139], [0.05, 0.157, 0.131], [0.12, 0.153, 0.129], [0.2, 0.162, 0.132], [0.27, 0.172, 0.127], [0.315, 0.172, 0.112], [0.345, 0.145, 0.092], [0.372, 0.092, 0.076], [0.385, 0.062, 0.062]];
const WOMAN = [[-0.095, 0.166, 0.141], [-0.03, 0.158, 0.136], [0.05, 0.142, 0.126], [0.12, 0.136, 0.122], [0.2, 0.146, 0.13], [0.27, 0.155, 0.123], [0.315, 0.154, 0.108], [0.345, 0.128, 0.088], [0.372, 0.086, 0.073], [0.385, 0.06, 0.06]];
const geo = (pos, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
const size = (T, y) => { let i = 1; while (i < T.length - 1 && T[i][0] < y) i++; const a = T[i - 1], b = T[i], t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0]))); return [mixN(a[1], b[1], t), mixN(a[2], b[2], t)]; };
// 一圈一圈往上疊成的桶子；bulge 讓某個角度凸一點（褲子的燙線）
function tube(T, bulge = () => 1, nu = 36) {
  const pos = [], idx = []; for (const [y, rx, rz, z = 0] of T) for (let i = 0; i < nu; i++) { const a = i / nu * 2 * Math.PI, k = bulge(a); pos.push(Math.sin(a) * rx * k, y, Math.cos(a) * rz * k + z); }
  for (let j = 0; j < T.length - 1; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, d = j * nu + (i + 1) % nu; idx.push(a, d, a + nu, d, d + nu, a + nu); } return geo(pos, idx);
}
// 貼在胸前的一片布：每個高度從 xa 到 xb，中間浮起 off，四邊收到表面
function patch(b, c, T, y0, y1, xa, xb, off, nv = 12, base = 0.0015) {
  const S = [0, 0.1, 0.5, 0.9, 1], pos = [], idx = [], n = S.length;
  for (let j = 0; j <= nv; j++) { const y = mixN(y0, y1, j / nv), [rx, rz] = size(T, y), A = xa(y), B = xb(y); S.forEach((s, i) => { const x = Math.max(-rx * 0.97, Math.min(rx * 0.97, mixN(A, B, s))), z = rz * Math.sqrt(1 - (x / rx) ** 2), l = Math.hypot(x / rx / rx, z / rz / rz), o = base + (i % (n - 1) && j % nv ? off : 0); pos.push(x + x / rx / rx / l * o, y, z + z / rz / rz / l * o); }); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); } b.add(geo(pos, idx), c);
}
// 後領：沿著後頸繞半圈，前面接到西裝領
function nape(b, c, T, y0, y1, off, nu = 22) {
  const pos = [], idx = [], R = [[y0, 0], [y0 + 0.004, off], [(y0 + y1) / 2, off], [y1 - 0.003, off * 0.9], [y1, 0]], n = nu + 1;
  for (const [y, o] of R) { const [rx, rz] = size(T, y); for (let i = 0; i <= nu; i++) { const a = Math.PI * (0.44 + 1.12 * i / nu); pos.push(Math.sin(a) * (rx + 0.001 + o), y, Math.cos(a) * (rz + 0.001 + o)); } }
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < nu; i++) { const a = j * n + i; idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); } b.add(geo(pos, idx), c);
}
export function jacket(b, m) {
  const T = m ? MAN : WOMAN, y0 = 0.16, top = 0.372, V = (y) => (m ? 0.05 : 0.054) * Math.max(0, (y - y0) / (0.355 - y0)) ** 0.85; b.add(tube(T), NAVY); for (const s of [1, -1]) b.sph(0.0505, NAVY, s * (m ? 0.168 : 0.15), 0.302, 0, 1, 18, 12); // 墊肩
  patch(b, SHIRT, T, y0, top, (y) => -V(y) - 0.004, V, 0.002, 14);
  const lap = (y) => (y < 0.276 ? mixN(0.005, m ? 0.056 : 0.05, Math.max(0, (y - y0) / (0.276 - y0)) ** 0.75) : y < 0.286 ? 0.018 : mixN(0.038, 0.026, sm(0.29, top, y))); // 領子的寬度，中間缺一角
  for (const s of [1, -1]) { const e = (y) => s * (V(y) - 0.002), o = (y) => s * (V(y) + lap(y)); patch(b, LAPEL, T, y0 - 0.004, top, s > 0 ? e : o, s > 0 ? o : e, 0.0095, 30); }
  patch(b, SEAM, T, -0.094, y0, () => -0.001, () => 0.005, 0.0018, 10); // 門襟
  for (const y of m ? [y0 - 0.012, y0 - 0.082] : [y0 - 0.014]) b.cyl(0.0085, 0.0085, 0.006, GOLD, 0.013, y, size(T, y)[1] + 0.003, 12, Math.PI / 2);
  for (const s of [1, -1]) patch(b, SEAM, T, 0.004, 0.026, () => s * 0.104 - 0.026, () => s * 0.104 + 0.026, 0.004, 3); // 口袋蓋
  if (m) {
    const w = (y) => Math.min(V(y) - 0.001, mixN(0.026, 0.0135, sm(0.17, 0.33, y))); patch(b, WINE, T, y0 + 0.004, 0.332, (y) => -w(y), w, 0.0065, 12);
    for (const y of [0.212, 0.252, 0.292]) patch(b, '#c79a8c', T, y, y + 0.007, (t) => -w(t) * 0.94, (t) => w(t) * 0.94, 0.0075, 2, 0.004); // 領帶的條紋
    const [, z] = size(T, 0.336); b.add(new THREE.CylinderGeometry(0.021, 0.0135, 0.03, 4, 1, false, Math.PI / 4), WINE, 0, 0.342, z + 0.002, -0.5, 0, 0, [1, 1, 0.75]);
    for (const s of [1, -1]) b.rbox(0.06, 0.03, 0.014, 0.006, SHIRT, s * 0.041, 0.352, 0.086, s * 0.5, -0.78, s * -0.5); // 襯衫領
    patch(b, SHIRT, T, 0.226, 0.25, (y) => 0.084 + (y - 0.226) * 0.1, (y) => 0.118 - (y - 0.226) * 0.75, 0.006, 3); patch(b, SEAM, T, 0.217, 0.227, () => 0.08, () => 0.121, 0.0045, 2); // 口袋巾
  } else {
    for (const s of [1, -1]) b.rbox(0.05, 0.03, 0.014, 0.006, SHIRT, s * 0.04, 0.36, 0.07, s * 0.55, -0.85, s * -0.4);
    const [, z] = size(T, 0.33); b.ball(0.015, SCARF, 0, 0.336, z + 0.008, [1, 1.1, 0.8], 2); // 絲巾打成蝴蝶結
    for (const s of [1, -1]) { b.sph(0.026, SCARF, s * 0.031, 0.342, z + 0.003, [1.25, 0.72, 0.5], 16, 10); patch(b, SCARF, T, s > 0 ? 0.222 : 0.24, 0.33, (y) => s * 0.009 - 0.011 + (y - 0.33) * s * -0.12, (y) => s * 0.009 + 0.011 + (y - 0.33) * s * -0.12, 0.007, 8); }
    const x = 0.08, y = 0.252, [rx, rz] = size(T, y), q = rz * Math.sqrt(1 - (x / rx) ** 2) + 0.012; b.ball(0.0125, GOLD, x, y, q, [1, 1, 0.6], 2); for (let i = 0; i < 5; i++) b.ball(0.0075, '#f6efe2', x + Math.cos(i * 1.2566) * 0.0145, y + Math.sin(i * 1.2566) * 0.0145, q - 0.002, [1, 1, 0.6], 1); // 胸針
  }
  nape(b, LAPEL, T, 0.334, 0.376, 0.007);
  b.at(0, 0, 0, Math.PI, () => { // 背面：中縫、兩道修身剪接線、兩邊開衩。當老闆時最常看到這一面
    patch(b, SEAM, T, -0.095, 0.34, () => -0.0022, () => 0.0022, 0.0012, 22);
    for (const s of [1, -1]) { const cut = (y) => s * (0.062 + 0.05 * sm(0.13, 0.31, y) + 0.018 * sm(0.13, -0.09, y)); patch(b, SEAM, T, 0, 0.312, (y) => cut(y) - 0.0018, (y) => cut(y) + 0.0018, 0.001, 18); patch(b, SEAM, T, -0.095, 0.004, (y) => cut(y) - 0.0042, (y) => cut(y) + 0.0042, 0.0016, 6); }
  });
  b.cyl(0.058, 0.066, 0.05, SHIRT, 0, 0.384, 0, 18);
}
export const upperArm = (b) => { b.add(new THREE.CapsuleGeometry(0.0495, 0.13, 5, 14), NAVY, 0, -0.08, 0); };
export function foreArm(b, skin, watch) { // 袖口露出一截襯衫，左手戴錶
  b.add(tube([[-0.13, 0.0475, 0.0475], [-0.1, 0.047, 0.047], [-0.03, 0.045, 0.045], [0.02, 0.042, 0.042], [0.045, 0.024, 0.024]], undefined, 16), NAVY); b.cyl(0.0445, 0.0445, 0.022, SHIRT, 0, -0.133, 0, 16);
  for (let i = 0; i < 3; i++) b.ball(0.0055, GOLD, 0, -0.112 + i * 0.016, -0.046, 1, 1); b.ball(0.046, skin, 0, -0.17, 0, 1, 2);
  if (watch) { b.cyl(0.042, 0.042, 0.012, GOLD, 0, -0.149, 0, 18); b.cyl(0.015, 0.015, 0.01, '#fdf8ea', 0.044, -0.15, 0, 14, 0, 0, Math.PI / 2); }
}
const crease = (a) => 1 + 0.07 * Math.exp(-((Math.min(a, 2 * Math.PI - a) / 0.2) ** 2)) + 0.04 * Math.exp(-(((a - Math.PI) / 0.2) ** 2));
export const thigh = (b) => { b.add(tube([[-0.305, 0.036, 0.038], [-0.285, 0.054, 0.056], [-0.262, 0.0595, 0.0615], [-0.2, 0.0625, 0.0655], [-0.05, 0.072, 0.074], [0.02, 0.066, 0.07], [0.06, 0.03, 0.035]], crease, 28), PANTS); };
export function shin(b, m) {
  b.add(tube([[-0.262, 0.055, 0.064, 0.004], [-0.2, 0.054, 0.06], [-0.08, 0.0565, 0.0592], [0, 0.0588, 0.0608], [0.018, 0.0565, 0.0585], [0.045, 0.034, 0.036]], crease, 28), PANTS); const c = m ? '#3a251c' : '#2a2430';
  b.rbox(0.082, 0.05, 0.13, 0.024, c, 0, -0.287, 0.02); b.sph(0.045, c, 0, -0.298, 0.088, [0.92, m ? 0.62 : 0.5, 1.15], 16, 10); b.rbox(0.086, 0.016, m ? 0.2 : 0.12, 0.008, '#1d1512', 0, m ? -0.314 : -0.315, m ? 0.038 : 0.078); if (!m) b.rbox(0.034, 0.03, 0.034, 0.008, '#1d1512', 0, -0.306, -0.034); else b.rbox(0.05, 0.006, 0.05, 0.003, '#5a3d30', 0, -0.262, 0.052, 0, 0.32);
}
