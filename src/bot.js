// 自動玩家：首頁示範與測難度共用
import { dist, findPath, standPoint, wrap } from './layout.js';
import { KINDS } from './data.js';
export class BossBot { // skill 1 = 反應快且會從背後靠近
  constructor(sim, skill = 1) { this.s = sim; this.k = skill; this.t = null; this.re = 0; this.wait = 0; }
  input(dt) {
    const s = this.s, b = s.boss, out = {}; this.re -= dt; this.wait -= dt;
    if (this.wait > 0) return out;
    if (!this.t || this.t.state !== 'slack' || this.re <= 0) {
      const c = s.staff.filter((e) => e.state === 'slack').map((e) => [dist(e, b) + s.rng() * 6 * (1.4 - this.k), e]).sort((x, y) => x[0] - y[0])[0];
      if (!c) { this.t = null; return out; } if (c[1] !== this.t && this.t) this.wait = 0.9 * (1.3 - this.k); this.t = c[1]; this.re = 2.5; this.path = findPath(b, this.t.sit ? standPoint(this.t.seat) : this.t);
    }
    const e = this.t, d = dist(b, e);
    if (s.target && (s.target.state === 'slack' || s.target.state === 'hide') && s.rng() < dt * (3 + 9 * this.k)) { out.grab = true; this.t = null; this.wait = 0.5 * (1.4 - this.k); return out; }
    while (this.path.length && dist(b, this.path[0]) < 0.25) this.path.shift();
    const p = this.path[0] || e; const l = dist(b, p) || 1; out.mx = (p.x - b.x) / l; out.mz = (p.z - b.z) / l; out.sneak = this.k > 0.6 && d < 4.6; return out;
  }
}
export class StaffBot { // 只在座位上摸魚，看到老闆靠近就收手；lag 為反應秒數
  constructor(sim, lag = 0.45, brave = 1) { this.s = sim; this.lag = lag; this.brave = brave; this.kind = null; this.danger = 0; this.T = 0; }
  input(dt) {
    const s = this.s, b = s.boss, me = s.me; const d = dist(b, me); const facing = Math.abs(wrap(Math.atan2(me.x - b.x, me.z - b.z) - b.yaw));
    const bad = s.sus > 0.22 || b.st !== 'sit' && b.st !== 'scold' && (d < 3.2 / this.brave || (d < 7 / this.brave && facing < 1.15));
    this.danger = bad ? this.danger + dt : 0; if (!bad) this.safe = (this.safe || 0) + dt; else if (this.danger > this.lag) this.safe = 0;
    if (this.danger > this.lag || this.safe < 0.7) { this.kind = null; return {}; }
    if (s.work < 12) this.rest = true; if (s.work > 45) this.rest = false; if (this.rest) { this.kind = null; return {}; }
    this.T -= dt; if (!this.kind || this.T <= 0) { this.kind = ['phone', 'snack', 'shop', 'video', 'nap'].sort((x, y) => KINDS[y].fun * (s.fresh[y] ?? 1) - KINDS[x].fun * (s.fresh[x] ?? 1))[0]; this.T = 3; }
    return { hold: this.kind };
  }
}
