// 假的網路：每一份訊息晚 lag 秒左右到，忽快忽慢但不會顛倒順序
import { Live, Mirror } from '../src/live.js';
import { SEATS } from '../src/layout.js';
import { HumanBoss, HUMANS, HumanStaff, WORKERS } from './human.js';
export const seats = SEATS.filter((s) => !s.vacant && !s.boss).map((s) => s.id);
class Pipe { constructor(lag, rng) { this.q = []; this.lag = lag; this.rng = rng; this.end = 0; } send(t, f) { this.end = Math.max(this.end, t + this.lag * (0.6 + this.rng() * 0.9) + (this.rng() < 0.01 ? 0.4 : 0)); this.q.push([this.end, f]); } pump(t) { while (this.q.length && this.q[0][0] <= t) this.q.shift()[1](); } }
const player = (s, id, i) => (id === 'boss' ? new HumanBoss(s, HUMANS[i % 3]) : new HumanStaff(s, WORKERS[i % 4]));
// crew[0] 是開房的人。傳回 { host, mirrors, stat }；each 每格檢查
export function match({ crew, level = 0, seed = 1, lag = 0.12, dt = 1 / 30, each, bot = player }) {
  const host = new Live({ me: crew[0], crew, level, seed }), rng = host.rng, stat = { near: 0, wrong: 0, catch: 0, bytes: 0, casts: 0 }, far = crew.slice(1).map((id, i) => { const m = new Mirror({ me: id, hunt: host.hunt, level }); m.rng = rng; return { id, m, b: bot(m, id, i + 1), up: new Pipe(lag, rng), down: new Pipe(lag, rng), sent: '', at: -9 }; }), hb = bot(host, crew[0], 0);
  let t = 0, cast = 0, guard = 0;
  while (!host.over && guard++ < 9000) {
    t += dt; for (const f of far) f.up.pump(t); const i = hb.input(dt); host.events.length = 0; host.step(dt, i); for (const e of host.events) if (e.t in stat) stat[e.t]++;
    if ((cast += dt) >= 0.1) { cast -= 0.1; const s = host.snap(); stat.bytes += Buffer.byteLength(s); stat.casts++; for (const f of far) f.down.send(t, () => f.m.feed(s)); }
    for (const f of far) { f.down.pump(t); const x = f.b.input(dt); f.m.events.length = 0; f.m.step(dt, x); const p = f.m.pack(), gap = t - f.at; if ((p !== f.sent && gap >= 0.1) || gap > 1.5) { f.sent = p; f.at = t; f.up.send(t, () => host.feed(f.id, p)); } }
    each?.(host, far, t);
  }
  const r = JSON.parse(JSON.stringify(host.report())); for (const f of far) f.m.settle(r); return { host, far, stat };
}
