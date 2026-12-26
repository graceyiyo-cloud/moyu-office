// 擬真玩家：只看得到手機畫面裡的圖示、聽得到聲音，會猶豫、會按錯人
import { PATROL, dist, findPath, standPoint, wrap } from '../src/layout.js';
import { REACH } from '../src/data.js';
export const HUMANS = [{ react: 0.25, slip: 0.05, sneak: 4.5 }, { react: 0.42, slip: 0.15, sneak: 3.2 }, { react: 0.65, slip: 0.3, sneak: 1.6 }];
const CAM = { d: 8, p: 0.8, tv: Math.tan(30 * Math.PI / 180), th: Math.tan(30 * Math.PI / 180) * 384 / 824 };
// 擬真員工：只輪流按幾顆，反應慢、會恍神，常等眼睛亮了才放，被嚇到會停一下才敢再按
// react 反應秒數、shy 停多久、watch 先注意到老闆走近的機率、lapse 恍神的機率、rash 剛被抓完馬上又按的機率、hold 幾秒換一招
export const WORKERS = [
  { n: '熟練', react: 0.3, shy: 0.6, watch: 0.9, lapse: 0.08, rash: 0, hold: 5, kinds: ['nap', 'video', 'snack', 'shop', 'phone'] },
  { n: '普通', react: 0.5, shy: 1.2, watch: 0.6, lapse: 0.2, rash: 0.1, hold: 7, kinds: ['phone', 'snack', 'video'] },
  { n: '隨興', react: 0.75, shy: 1.8, watch: 0.35, lapse: 0.35, rash: 0.25, hold: 10, kinds: ['phone', 'snack'] },
  { n: '只按手機', react: 0.6, shy: 1.5, watch: 0.5, lapse: 0.25, rash: 0.15, hold: 99, kinds: ['phone'] },
];
export class HumanStaff {
  constructor(sim, o) { this.s = sim; this.o = o; this.wait = 1; this.risk = 0; this.slow = 0; this.i = (sim.rng() * o.kinds.length) | 0; this.left = o.hold; this.hit = 0; this.rest = this.near = this.see = this.scared = false; }
  input(dt) {
    const s = this.s, b = s.boss, me = s.me, o = this.o, d = dist(b, me), at = Math.abs(wrap(Math.atan2(me.x - b.x, me.z - b.z) - b.yaw));
    const near = s.hunt ? d < REACH + 0.8 : !['sit', 'scold', 'caught', 'lecture'].includes(b.st) && (d < 2.8 || (d < 5.5 && at < 1)); // 真人老闆看地上的圈，快碰到自己就收
    if (near && !this.near) this.see = s.rng() < o.watch; this.near = near;
    if (s.sus > 0.08 || (near && this.see)) { if (!this.risk) this.slow = s.rng() < o.lapse ? 1.1 : 0; this.risk += dt; if (this.risk > o.react + this.slow) this.wait = o.shy; } else { this.risk = 0; this.wait -= dt; }
    if (s.strikes > this.hit) { this.hit = s.strikes; this.scared = s.rng() >= o.rash; } if (this.scared) { if ((s.hunt && d < REACH + 0.3) || b.st === 'caught' || b.st === 'stare' || (d < 3 && at < 1.2)) this.wait = o.shy; else this.scared = false; }
    if (s.work < 20) this.rest = true; if (s.work > 45) this.rest = false; if (this.wait > 0 || this.rest) return {};
    this.left -= dt; if (this.left <= 0) { this.left = o.hold; this.i++; } return { hold: o.kinds[this.i % o.kinds.length] };
  }
}
export class HumanBoss {
  constructor(sim, o) { this.s = sim; this.o = o; this.yaw = sim.boss.yaw; this.t = null; this.think = 0.8; this.press = null; this.path = []; this.heard = null; this.been = []; }
  // 這個點在不在鏡頭畫面內
  onScreen(e) { const b = this.s.boss, c = Math.cos(CAM.p), n = Math.sin(CAM.p), fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), dx = e.x - b.x, dz = e.z - b.z; const a = dx * fx + dz * fz + CAM.d * c, y = 0.3 - CAM.d * n, l = dx * fz - dz * fx, depth = a * c - y * n, up = a * n + y * c; return depth > 0.3 && Math.abs(l) < depth * CAM.th && Math.abs(up) < depth * CAM.tv * 0.86; }
  visible(e) { const d = dist(e, this.s.boss); return e.state === 'slack' && d < 9 && (this.s.inReach(e) || this.s.exposed(e)) && this.onScreen(e); }
  goto(p) { this.path = findPath(this.s.boss, p); }
  input(dt) {
    const s = this.s, b = s.boss, o = this.o, out = {}; if (b.v > 0.3) { const d = wrap(Math.atan2(b.vx, b.vz) - this.yaw); if (Math.abs(d) < 2.5) this.yaw = wrap(this.yaw + d * dt * 0.95); }
    for (const c of s.events) if (c.t === 'cue' && !this.visible(s.byId[c.id])) this.heard = { x: s.byId[c.id].x, z: s.byId[c.id].z, e: s.byId[c.id], at: s.t };
    this.think -= dt; if (this.t && this.t.state !== 'slack' && !this.press) { this.t = null; this.think = Math.max(this.think, o.react); }
    if (!this.t && this.think <= 0) { // 找目標：看得到的先抓，沒有就循聲音，再沒有就巡
      const c = s.staff.filter((e) => this.visible(e)).map((e) => [dist(e, b) + s.rng() * 2, e]).sort((x, y) => x[0] - y[0])[0];
      if (c) { this.t = c[1]; this.goto(this.t.sit ? standPoint(this.t.seat) : this.t); this.go = null; this.think = o.react; } else if (this.heard && s.t - this.heard.at < 4) { this.goto(this.heard.e.sit ? standPoint(this.heard.e.seat) : this.heard); this.heard = null; this.go = 1; } else if (!this.path.length) { const p = PATROL.filter((q) => dist(q, b) > 2.5 && dist(q, b) < 8 && !this.been.includes(q)); const q = p[(s.rng() * p.length) | 0] || PATROL[0]; this.been = [q, ...this.been].slice(0, 6); this.goto(q); }
    }
    if (this.press) { this.press.t -= dt; if (this.press.t <= 0) { out.grab = true; this.press = null; this.t = null; this.think = 0.35 + o.react; } else if (this.press.t > 0.2 && s.target !== this.press.e) this.press = null; } else if (s.target) { if (s.target.state === 'slack' && this.onScreen(s.target)) this.press = { t: o.react, e: s.target }; else if (this.t && s.target.state === 'work' && dist(b, this.t) < REACH && s.rng() < o.slip * dt) this.press = { t: 0.15, e: s.target }; }
    while (this.path.length && dist(b, this.path[0]) < 0.25) this.path.shift();
    const e = this.t, d = e ? dist(b, e) : 99; if (e && !this.path.length && d > 1.2) this.goto(e.sit ? standPoint(e.seat) : e);
    if (this.think > 0 && !this.t) return out; const p = this.path[0]; if (p) { const l = dist(b, p) || 1; out.mx = (p.x - b.x) / l; out.mz = (p.z - b.z) / l; } out.sneak = d < o.sneak; return out;
  }
}
