// 畫面：場景、鏡頭、光線、頭上標示
import * as THREE from 'three';
import { ROOM, blocks, clamp, wrap, dist } from './layout.js';
import { buildWorld, SCREENS, WORK_SCREENS } from './world.js';
import { Person, bust, hash } from './people.js';
import { STAFF, lookOf, labelOf } from './roster.js';
import { icon } from './icons.js';
import { KINDS, REACH } from './data.js';

const $ = (s) => document.querySelector(s);
export class View {
  constructor() {
    const cv = this.canvas = $('#c'); const R = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.02;
    const s = this.scene = new THREE.Scene(); s.background = new THREE.Color('#dde8ea'); this.cam = new THREE.PerspectiveCamera(46, 1, 0.08, 80);
    this.hemi = new THREE.HemisphereLight('#ffffff', '#e6dccd', 2.35); this.sun = new THREE.DirectionalLight('#fff4e4', 1.45); this.sun.position.set(4, 13, 9.7); this.sun.target.position.set(-1, 0, 0.3); this.sun.castShadow = true; const c = this.sun.shadow.camera; Object.assign(c, { left: -13, right: 13, top: 10, bottom: -10, near: 1, far: 32 }); this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.025; this.sun.shadow.radius = 4;
    this.fill = new THREE.DirectionalLight('#fff6ec', 0.75); this.fill.position.set(-7, 6, -9.3); s.add(this.fill);
    this.torch = new THREE.SpotLight('#fff1c9', 0, 11, 0.5, 0.6, 1.1); s.add(this.hemi, this.sun, this.sun.target, this.torch, this.torch.target);
    this.W = buildWorld(s); this.people = {}; this.makePeople();
    this.rig = { yaw: 2.4, pitch: 0.7, dist: 6, x: 0, y: 1, z: 0, ox: 0, oz: 0, look: 0, fp: 0 }; this.aim = null; this.faces = []; this.fps = false; this.dark = 0; this.day = 0; this.shake = 0; this.dpr = Math.min(devicePixelRatio || 1, 2); this.slow = 0; this.parts = [];
    const ring = (a, b, col, o) => { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 56), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.015; m.visible = false; s.add(m); return m; };
    this.noise = ring(0.965, 1, '#8b6f55', 0.4); this.mark = ring(0.4, 0.47, '#c4573a', 0.95); this.meRing = ring(0.3, 0.35, '#6f8f6c', 0.8);
    { // 真人老闆抓得到的範圍：淡淡的底加一圈清楚的邊
      const n = 72, p = [0, 0, 0], c = [1, 1, 1, 0.1], ix = []; for (const [r, a] of [[0.8, 0.16], [0.975, 0.3], [0.975, 0.95], [1, 0.95]]) for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; p.push(Math.sin(t) * r * REACH, 0, Math.cos(t) * r * REACH); c.push(1, 1, 1, a); }
      for (let i = 0; i < n; i++) { ix.push(0, i + 1, i + 2); for (const k of [0, 2]) { const u = 1 + k * (n + 1) + i, v = u + n + 1; ix.push(u, v, u + 1, u + 1, v, v + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); g.setIndex(ix);
      this.reach = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: '#f2c24b', toneMapped: false })); this.reach.position.y = 0.018; this.reach.visible = false; s.add(this.reach);
    }
    this.bits = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.09, 0.065), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }), 60); this.bits.count = 0; this.bits.frustumCulled = false; s.add(this.bits);
    addEventListener('resize', () => this.resize()); this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight; this.w = w; this.h = h; this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  makePeople() {
    const box = $('#tags'); box.textContent = ''; for (const k in this.people) this.people[k].dispose(); this.tags = {};
    for (const s of STAFF) this.addPerson(s.id); this.addPerson('boss');
  }
  addPerson(id) { this.people[id]?.dispose(); const p = this.people[id] = new Person(id, lookOf(id)); this.scene.add(p.root); this.tags[id]?.el.remove(); this.tag(id); }
  tag(id) { const el = document.createElement('div'); el.className = 'tag'; el.innerHTML = '<i class="bub"></i><b></b>'; el.lastChild.textContent = labelOf(id); $('#tags').append(el); this.tags[id] = { el, bub: el.firstChild, name: el.lastChild, k: null, on: null }; }
  setCone(fov) { // 老闆視線扇形
    if (this.cone) { this.cone.removeFromParent(); this.cone.geometry.dispose(); this.cone = null; } if (!fov) return; const n = 28, a = fov * Math.PI / 180, p = [], c = [], ix = []; for (let r = 0; r <= 4; r++) for (let i = 0; i <= n; i++) { const t = -a + 2 * a * i / n, d = 0.35 + r * 1.55; p.push(Math.sin(t) * d, 0, Math.cos(t) * d); c.push(1, 1, 1, [0.5, 0.42, 0.3, 0.16, 0][r] * Math.min(1, Math.min(i, n - i) / 3 + 0.35)); if (r < 4 && i < n) { const k = r * (n + 1) + i; ix.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); g.setIndex(ix); this.cone = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: '#f2c24b', toneMapped: false })); this.cone.position.y = 0.02; this.scene.add(this.cone);
  }
  burst(x, z) { for (let i = 0; i < 26; i++) { const a = Math.random() * 7, v = 1 + Math.random() * 2; this.parts.push({ x, y: 1.3, z, vx: Math.sin(a) * v, vy: 2 + Math.random() * 2.4, vz: Math.cos(a) * v, r: Math.random() * 7, s: 4 + Math.random() * 8, t: 1.3, c: ['#fdfaf2', '#e2b8a8', '#c4573a', '#a9bfa2', '#f0d58c'][i % 5] }); } }
  screen(x, y, z) { const v = this.v ||= new THREE.Vector3(); v.set(x, y, z).project(this.cam); return { x: (v.x + 1) / 2 * this.w, y: (1 - v.y) / 2 * this.h, ok: v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.15 }; }
  begin(sim) { // 開場鏡頭直接就位
    const m = sim.me, g = this.rig; this.aim = null; g.yaw = m.yaw; [g.p0, g.dist] = sim.mode === 'staff' ? (this.w < this.h ? [1.06, 7.6] : [0.8, 6.4]) : [0.8, 6.4]; g.pitch = g.p0; g.ox = g.oz = 0; g.x = m.x; g.z = m.z; g.y = 1; for (const k in this.people) { this.people[k].px = null; this.people[k].cur = null; this.people[k].head.visible = true; } this.setCone(sim.mode === 'staff' && sim.cfg.cone ? sim.cfg.fov : 0); this.parts = [];
  }
  frame(dt, sim, o) { // o: {demo, input, zoom}
    const g = this.rig, me = sim.me, b = sim.boss, staffMode = sim.mode === 'staff'; this.time = (this.time || 0) + dt;
    // 人物與螢幕
    for (const e of sim.staff) { const p = this.people[e.id]; p.update(dt, e, o.party && e.state !== 'back' ? { pose: 'cheer', face: 'fun' } : {}); const m = this.W.screens[e.id], k = this.dark > 0.5 ? 'off' : e.state === 'slack' && (e.kind === 'shop' || e.kind === 'video') && e.sit ? e.kind : WORK_SCREENS[hash(e.id) % 3]; if (m.material !== SCREENS[k]) m.material = SCREENS[k]; }
    this.people.boss.update(dt, b); const pm = this.people[staffMode ? me.id : 'boss'];
    // 鏡頭
    const fp = this.fps && !o.demo; g.fp += ((fp ? 1 : 0) - g.fp) * Math.min(1, dt * 8); if (fp && g.fp > 0.995) g.fp = 1; if (!fp && g.fp < 0.005) g.fp = 0;
    if (o.demo) { g.yaw += dt * 0.07; g.pitch = 0.6; g.dist = this.w < this.h ? 15 : 11.5; g.x = -1; g.z = 0.2; g.y = 0.6; } else {
      const k = Math.min(1, dt * 7); g.x += (pm.px - g.x) * k; g.z += (pm.pz - g.z) * k; g.y += ((staffMode && me.sit ? 0.95 : 1.05) - g.y) * k;
      if (o.moving > 0.2 && this.time - g.look > 1.1 && !(staffMode && me.sit)) { const d = wrap(Math.atan2(o.mx, o.mz) - g.yaw); if (o.auto || Math.abs(d) < 2.5) g.yaw = wrap(g.yaw + d * dt * (fp ? 1.6 : 0.95) * o.moving); }
    }
    if (this.aim !== null) { const d = wrap(this.aim - g.yaw); g.yaw = wrap(g.yaw + d * Math.min(1, dt * 5)); if (Math.abs(d) < 0.02 || !me.sit || this.time - g.look < 0.1) this.aim = null; } // 走回座位後轉回來面向桌子，自己拖鏡頭就不轉
    // 坐著摸魚時，鏡頭往老闆的方向帶一點，直向畫面才看得到他走過來
    let ox = 0, oz = 0; if (staffMode && me.sit && !fp && !o.demo && b.st !== 'sit') { const d = dist(b, me) || 1, w = clamp(1.3 - d / 8, 0, 1) * Math.min(1.3, d * 0.4) / d; ox = (b.x - me.x) * w; oz = (b.z - me.z) * w; }
    { const k = Math.min(1, dt * 1.7); g.ox += (ox - g.ox) * k; g.oz += (oz - g.oz) * k; } const cx = g.x + g.ox, cz = g.z + g.oz;
    this.shake = Math.max(0, this.shake - dt * 2.6); const sh = this.shake * this.shake * 0.12, port = this.w < this.h && !o.demo ? 1.22 : 1, D = g.dist * port * (o.zoom || 1), cp = Math.cos(g.pitch), sp = Math.sin(g.pitch), fx = Math.sin(g.yaw), fz = Math.cos(g.yaw);
    const T = [cx - fx * D * cp, g.y + D * sp, cz - fz * D * cp], eh = staffMode && me.sit ? 1.16 : b.crouch && !staffMode ? 1.0 : 1.42, tp = g.fp * g.fp * (3 - 2 * g.fp);
    const F = [pm.px + fx * 0.1, eh, pm.pz + fz * 0.1], fpitch = g.pitch - 0.62; const c = this.cam; c.position.set(T[0] + (F[0] - T[0]) * tp + (Math.random() - 0.5) * sh, T[1] + (F[1] - T[1]) * tp + (Math.random() - 0.5) * sh, T[2] + (F[2] - T[2]) * tp);
    c.lookAt(cx * (1 - tp) + (F[0] + fx * 3) * tp, g.y * (1 - tp) + (F[1] - Math.tan(clamp(fpitch, -0.7, 0.9)) * 3) * tp, cz * (1 - tp) + (F[2] + fz * 3) * tp); const fv = (this.w < this.h ? 60 : 44) + tp * (this.w < this.h ? 18 : 22); if (Math.abs(c.fov - fv) > 0.05) { c.fov = fv; c.updateProjectionMatrix(); }
    pm.head.visible = tp < 0.75; this.W.fps.visible = tp > 0.6;
    for (const f of this.W.fade) { const q = c.position, hid = tp < 0.5 && (f.pane ? blocks(f.box, q.x, q.z, 0, o.demo ? cx : pm.px, o.demo ? cz : pm.pz, 0) : !o.demo && [1.25, 0.35].some((h) => blocks(f.box, q.x, q.z, q.y, pm.px, pm.pz, h))); f.mat.opacity += ((hid ? f.min : f.max || 1) - f.mat.opacity) * Math.min(1, dt * 9); if (f.pane) f.pane.visible = f.mat.opacity > 0.02; } // 落地窗隔在鏡頭和主角中間就收起來
    const m = 0.25, q = c.position, w = this.W.walls; w.n.visible = q.z > ROOM.z0 + m; w.s.visible = q.z < ROOM.z1 - m; w.w.visible = q.x > ROOM.x0 + m; w.e.visible = q.x < ROOM.x1 - m; w.bs.visible = w.s.visible; w.be.visible = w.e.visible;
    // 光線：一天的時間與停電
    const day = this.day = 1 - sim.left / Math.max(sim.len, sim.left), dk = this.dark += ((sim.dark ? 1 : 0) - this.dark) * Math.min(1, dt * (sim.dark ? 14 : 5)); const L = this.L ||= { a: new THREE.Color('#d9e7ec'), b: new THREE.Color('#f0d6bf'), d: new THREE.Color('#4a4e63'), s0: new THREE.Color('#fff5e8'), s1: new THREE.Color('#ffc795'), l0: new THREE.Color('#fffaf0'), l1: new THREE.Color('#5d5b63'), c0: new THREE.Color('#f4eee3'), c1: new THREE.Color('#4b4a55') }; const ev = Math.max(0, day * 1.7 - 0.7);
    this.scene.background.copy(L.a).lerp(L.b, ev).lerp(L.d, dk * 0.85); this.W.street(dt, this.scene.background, ev, dk); this.sun.color.copy(L.s0).lerp(L.s1, ev); this.sun.intensity = 1.45 * (1 - dk * 0.93); this.fill.intensity = 0.75 * (1 - dk); this.hemi.intensity = 2.35 - ev * 0.25 - dk * 1.8; this.W.lamp.color.copy(L.l0).lerp(L.l1, dk); this.W.ceil.color.copy(L.c0).lerp(L.c1, dk);
    this.torch.intensity = dk * 46; this.torch.position.set(this.people.boss.px, 1.35, this.people.boss.pz); const ty = b.yaw + (b.head || 0); this.torch.target.position.set(b.x + Math.sin(ty) * 4, 0.4, b.z + Math.cos(ty) * 4);
    const hrs = 9 + day * 9; this.W.clock[0].rotation.z = -(hrs % 12) * Math.PI / 6; this.W.clock[1].rotation.z = -(hrs % 1) * Math.PI * 2;
    // 地面標示
    const pb = this.people.boss; this.noise.visible = !staffMode && !o.demo && b.noise > 0.4; if (this.noise.visible) { this.nr = (this.nr || 0) + (b.noise - (this.nr || 0)) * Math.min(1, dt * 8); this.noise.scale.setScalar(Math.max(0.1, this.nr)); this.noise.position.set(pb.px, 0.015, pb.pz); } else this.nr = 0;
    const t = !staffMode && !o.demo && sim.target; this.mark.visible = !!t; if (t) { this.mark.position.set(t.x, 0.02, t.z); this.mark.scale.setScalar(1 + Math.sin(this.time * 7) * 0.05); }
    this.reach.visible = sim.hunt && !o.demo; if (this.reach.visible) { this.reach.position.x = pb.px; this.reach.position.z = pb.pz; const m = this.reach.material; m.opacity += ((b.act > 0.3 || b.sorry > 0 ? 0.3 : 1) - m.opacity) * Math.min(1, dt * 9); } // 剛抓完還不能再抓的時候變淡
    this.meRing.visible = staffMode && !fp; if (staffMode) this.meRing.position.set(pm.px, 0.016, pm.pz);
    if (this.cone) { const busy = ['scold', 'caught', 'lecture'].includes(b.st); this.cone.visible = !busy && b.st !== 'sit'; this.cone.position.set(pb.px, 0.02, pb.pz); this.cone.rotation.y = b.yaw + b.head; this.cone.material.color.set(sim.seen && sim.sus > 0.05 ? '#e0523a' : '#f2c24b'); }
    // 紙片
    const M = this.M ||= new THREE.Object3D(), col = this.col ||= new THREE.Color(); this.parts = this.parts.filter((p) => (p.t -= dt) > 0); this.parts.slice(0, 60).forEach((p, i) => { p.vy -= 7 * dt; p.x += p.vx * dt; p.y = Math.max(0.02, p.y + p.vy * dt); p.z += p.vz * dt; if (p.y > 0.03) p.r += p.s * dt; M.position.set(p.x, p.y, p.z); M.rotation.set(p.r, p.r * 0.7, 0); M.scale.setScalar(Math.min(1, p.t * 3)); M.updateMatrix(); this.bits.setMatrixAt(i, M.matrix); this.bits.setColorAt(i, col.set(p.c)); }); this.bits.count = Math.min(60, this.parts.length); this.bits.instanceMatrix.needsUpdate = true; if (this.bits.instanceColor) this.bits.instanceColor.needsUpdate = true;
    this.r.render(this.scene, c); this.labels(sim, o); this.adapt(dt);
  }
  // ── 大頭照：list 為 [{cv, id, look, e, o}]，cv 是 2D 畫布，離開畫面會自動清掉 ──
  setFaces(list) {
    for (const f of this.faces) f.p.dispose();
    if (!this.fs) { const s = this.fs = new THREE.Scene(); s.background = new THREE.Color('#e3e8d8'); const l = new THREE.DirectionalLight('#fff4e4', 1.7); l.position.set(-1.5, 3, 3); s.add(new THREE.HemisphereLight('#ffffff', '#e6dccd', 2.5), l); this.fcam = new THREE.PerspectiveCamera(27, 1, 0.1, 10); this.fcam.position.set(0, 1.42, 2.15); this.fcam.lookAt(0, 1.13, 0); }
    this.faces = list.filter((f) => f.cv).map((f) => ({ ...f, x: f.cv.getContext('2d'), p: new Person(f.id, f.look || lookOf(f.id)), t: 0 })); for (const f of this.faces) f.p.root.scale.setScalar(1);
  }
  // 髮型縮圖：排隊慢慢畫，從 from 那一個往兩邊畫，每格畫兩個才不會卡。list 為 [{cv, look}]
  setHairs(id, list, from = 0) { this.hairs = { id, list: list.map((x, i) => [Math.abs(i - from), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) }; }
  drawHairs() {
    const H = this.hairs; if (!H) return; if (!H.list.length || !H.list[0].cv.isConnected) { this.hairs = null; return; } const R = this.r; if (!this.hcam) { this.hcam = new THREE.PerspectiveCamera(22, 1, 0.1, 10); this.hcam.position.set(0, 0.14, 1.75); this.hcam.lookAt(0, -0.02, 0); }
    for (const { cv, look } of H.list.splice(0, 2)) { const n = Math.min(cv.width, this.canvas.height, this.canvas.width), u = n / this.dpr, g = bust(H.id, look); g.rotation.y = look.h === 5 || look.h === 32 ? 1.2 : 0.55; /* 馬尾、包頭要側一點才看得到後面 */ this.fs.add(g); R.setViewport(0, 0, u, u); R.setScissor(0, 0, u, u); R.setScissorTest(true); R.render(this.fs, this.hcam); g.removeFromParent(); g.dispose(); const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(this.canvas, 0, this.canvas.height - n, n, n, 0, 0, cv.width, cv.height); }
    R.setScissorTest(false); R.setViewport(0, 0, this.w, this.h);
  }
  drawFaces(dt) { // 先畫在主畫布角落再複製出去，同一格的主畫面會蓋掉它
    if (!this.faces.length) return; if (!this.faces[0].cv.isConnected) { this.setFaces([]); return; } const R = this.r;
    for (const f of this.faces) { f.t += dt; const n = Math.min(f.cv.width, this.canvas.height, this.canvas.width), u = n / this.dpr; f.p.update(dt, { state: 'work', sit: false, x: 0, z: 0, v: 0, yaw: Math.sin(f.t * 0.9) * 0.45, ...f.e }, f.o || {}); this.fs.add(f.p.root); R.setViewport(0, 0, u, u); R.setScissor(0, 0, u, u); R.setScissorTest(true); R.render(this.fs, this.fcam); f.p.root.removeFromParent(); f.x.drawImage(this.canvas, 0, this.canvas.height - n, n, n, 0, 0, f.cv.width, f.cv.height); }
    R.setScissorTest(false); R.setViewport(0, 0, this.w, this.h);
  }
  labels(sim, o) {
    const me = sim.me, staffMode = sim.mode === 'staff', b = sim.boss;
    const put = (id, e, bub, prog, showName, cls) => {
      const T = this.tags[id], on = !!(bub || showName); const p = this.people[id]; let s = null; if (on) { s = this.screen(p.px, (e.sit ? 1.5 : 1.72) + (id === 'boss' ? 0.16 : 0), p.pz); if (!s.ok) s = null; else if (cls && cls.startsWith('say') && s.x > 0 && s.x < this.w) s.x = clamp(s.x, 70, this.w - 70); }
      const st = s ? 1 : 0; if (T.on !== st) { T.on = st; T.el.style.display = s ? '' : 'none'; } if (!s) return;
      T.el.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`; const k = (bub || '') + (cls || ''); if (T.k !== k) { T.k = k; T.bub.className = `bub ${cls || ''}`; T.bub.innerHTML = bub ? (bub[0] === '!' ? `<em>${bub.slice(1)}</em>` : icon(bub)) : ''; T.bub.hidden = !bub; }
      const aim = e === sim.target && !staffMode && !o.demo; if (T.aim !== aim) { T.aim = aim; T.el.classList.toggle('aim', aim); } // 按下去會抓到的人，名牌變紅
      if (T.sn !== showName) { T.sn = showName; T.name.hidden = !showName; } const g = prog ? Math.round(prog * 24) : 0; if (T.g !== g) { T.g = g; T.bub.style.setProperty('--p', g / 24); }
    };
    for (const e of sim.staff) {
      let bub = null, pr = 0, cls = '', nm = false; const d = dist(e, me);
      if (e.coughT > 0) { bub = '!咳咳'; cls = 'say'; } else if (e.sayT > 0 && e.sayT <= e.sayMax && !o.demo) { bub = `!${e.say}`; cls = e.huff > 0 ? 'say bad' : 'say'; } else if (e.state === 'hide' && (!sim.live || e === me || d < 5)) { bub = '!！'; cls = 'pop'; } // 連線時離得遠就看不出誰剛收手
      else if (e.state === 'slack' && e.kind) { if (o.demo) bub = e.kind; else if (staffMode) { if (e === me) { bub = e.kind; cls = 'me'; } else if (d < 6) { bub = e.kind; cls = 'dim'; } } else if (d < 9 && (sim.inReach(e) || sim.exposed(e))) { bub = e.kind; pr = Math.min(1, e.aware); cls = pr > 0.6 ? 'hot' : ''; } }
      if (!o.demo) nm = staffMode ? e !== me && d < 2.6 : e === sim.target || d < 2.7; if (e === me && staffMode) nm = false; put(e.id, e, bub, pr, nm, cls);
    }
    let bb = null, cls = ''; if (staffMode && !o.demo) { if (b.sayT > 0 && b.sayT <= b.sayMax) { bb = `!${b.say}`; cls = 'say bad'; } else if (b.st === 'lecture') { bb = '!進度呢'; cls = 'say bad'; } else if (b.st === 'stare') { bb = '!？'; cls = 'pop'; } else if (b.st === 'call') { bb = sim.live && b.who !== me ? '!找人' : '!找你'; cls = 'say bad'; } } put('boss', b, bb, 0, staffMode && !o.demo, cls);
  }
  adapt(dt) { // 太卡時降低解析度
    if (document.hidden || dt > 0.2) return; this.avg = (this.avg || 0.016) * 0.97 + dt * 0.03; if (this.avg > 0.027 && this.dpr > 1) { this.slow += dt; if (this.slow > 2.5) { this.dpr = Math.max(1, this.dpr - 0.35); this.slow = 0; this.avg = 0.016; this.resize(); } } else this.slow = 0;
  }
}
