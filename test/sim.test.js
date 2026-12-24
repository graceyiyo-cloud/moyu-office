// 難度與規則檢查。node test/sim.test.js [boss|staff|rules]，不指定就同時跑三段。
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Sim } from '../src/sim.js';
import { BossBot, StaffBot } from '../src/bot.js';
import { DAYS, BOSSES } from '../src/data.js';
import { SEATS } from '../src/layout.js';
const part = process.argv[2], dt = 1 / 24, N = 14;
const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length, pct = (a) => `${Math.round(avg(a) * 100)}%`;
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } };
const run = (s, input) => { let g = 0; while (!s.over && g++ < 20000) { s.step(dt, input(s)); s.events.length = 0; } ok(s.over, `${s.cfg.n} 沒有結束`); for (const e of [...s.staff, s.boss]) ok(Number.isFinite(e.x + e.z + e.yaw), 'NaN'); return s; };
const seats = SEATS.filter((s) => !s.vacant && !s.boss).map((s) => s.id);

if (!part) {
  const f = fileURLToPath(import.meta.url);
  const codes = await Promise.all(['boss', 'staff', 'rules'].map((p) => new Promise((res) => { let o = ''; const c = spawn(process.execPath, [f, p]); c.stdout.on('data', (d) => { o += d; }); c.stderr.on('data', (d) => { o += d; }); c.on('close', (x) => { console.log(o.trimEnd()); res(x); }); })));
  bad = codes.filter(Boolean).length; console.log(bad ? `失敗 ${bad} 段` : '全部通過');
}
if (part === 'boss') { console.log('當老闆：抓到人數（過關率）高手／普通／新手');
  DAYS.forEach((d, level) => console.log(' ', d.n, '目標', d.goal, [1, 0.75, 0.45].map((k) => { const c = [], w = []; for (let i = 0; i < N; i++) { const s = new Sim({ mode: 'boss', level, seed: i * 97 + 5 }), b = new BossBot(s, k); run(s, () => b.input(dt)); c.push(s.caught); w.push(+s.over.win); } return `${avg(c).toFixed(1)}（${pct(w)}）`; }).join('　'))); }
if (part === 'staff') { console.log('當員工：過關率 警告數 剩餘秒 摸魚值，高手／普通／新手');
  BOSSES.forEach((d, level) => console.log(' ', d.n, '目標', d.goal, [[0.25, 1], [0.55, 1.1], [0.9, 1.25]].map(([lag, br]) => { const w = [], st = [], l = [], f = []; for (let i = 0; i < N * 2; i++) { const s = new Sim({ mode: 'staff', level, seat: seats[i % seats.length], seed: i * 131 + 7 }), b = new StaffBot(s, lag, br); run(s, () => b.input(dt)); w.push(+s.over.win); st.push(s.strikes); l.push(s.left); f.push(s.fun); } return `${pct(w)} ${avg(st).toFixed(1)} ${avg(l).toFixed(0)}s ${avg(f).toFixed(0)}`; }).join('　'))); }
if (part === 'rules') {
  let s = run(new Sim({ mode: 'boss', level: 0, seed: 1 }), () => ({})); ok(!s.over.win, '老闆不動也過關');
  for (const id of seats) { s = run(new Sim({ mode: 'staff', level: 1, seat: id, seed: 2 }), () => ({})); ok(!s.over.win && s.strikes === 0, `${id} 認真上班卻被抓`); }
  for (const id of seats) { s = run(new Sim({ mode: 'staff', level: 1, seat: id, seed: 3 }), () => ({ hold: 'nap' })); ok(s.over.why === 'strikes', `${id} 一直睡卻沒被抓滿`); }
  let n = 0; s = run(new Sim({ mode: 'boss', level: 0, seed: 4 }), () => ({ mx: Math.sin(++n / 60), mz: Math.cos(n / 47), grab: n % 20 === 0 })); ok(s.over.why === 'hearts', '亂抓沒有懲罰');
  s = new Sim({ mode: 'staff', level: 0, seat: '111', seed: 9 }); for (let i = 0; i < 8; i++) s.step(dt, { mz: -1 }); ok(!s.me.sit, '推搖桿沒有起身'); s.step(dt, {}); s.step(dt, { ctx: true }); ok(s.me.sit && s.me.state === 'work', '按坐下沒有坐回去');
  console.log('規則：空玩、認真上班、一直睡、亂抓、起身坐下，已檢查');
}
process.exit(bad ? 1 : 0);
