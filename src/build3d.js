// 建模小工具：把很多小零件依頂點顏色合併成一個網格，減少繪製次數
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const c = new THREE.Color(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3();
export class Bag {
  constructor() { this.list = []; this.stack = [new THREE.Matrix4()]; }
  at(x, y, z, ry, fn) { const t = new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z); this.stack.push(this.stack[this.stack.length - 1].clone().multiply(t)); fn(this); this.stack.pop(); return this; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (Array.isArray(s)) one.set(...s); else one.setScalar(s);
    m4.compose(v.set(x, y, z), q.setFromEuler(eu.set(rx, ry, rz)), one).premultiply(this.stack[this.stack.length - 1]); g.applyMatrix4(m4);
    c.set(color); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); this.list.push(g); return this;
  }
  box(w, h, d, color, x, y, z, ry = 0, rx = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); }
  rbox(w, h, d, r, color, x, y, z, ry = 0, rx = 0, rz = 0) { return this.add(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), color, x, y, z, rx, ry, rz); }
  cyl(r0, r1, h, color, x, y, z, seg = 14, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.CylinderGeometry(r0, r1, h, seg), color, x, y, z, rx, ry, rz); }
  ball(r, color, x, y, z, s = 1, d = 1) { return this.add(new THREE.IcosahedronGeometry(r, d), color, x, y, z, 0, 0, 0, s); }
  sph(r, color, x, y, z, s = 1, w = 18, h = 12) { return this.add(new THREE.SphereGeometry(r, w, h), color, x, y, z, 0, 0, 0, s); }
  geo() { const g = mergeGeometries(this.list); this.list.forEach((x) => x.dispose()); this.list = []; return g; }
  mesh(mat, cast = true, recv = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = recv; return m; }
}
export const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 });
export const satin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
export function tex(w, h, draw, repeat) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); } return t;
}
export const seeded = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
