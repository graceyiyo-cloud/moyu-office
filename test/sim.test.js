// 難度與規則檢查。node test/sim.test.js [human1|human2|boss|staff|worker|rules|mash|trips|home|reach|names|looks|live1|live2]，不指定就同時跑全部。
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Sim } from '../src/sim.js';
import { BossBot, StaffBot } from '../src/bot.js';
import { HumanBoss, HUMANS, HumanStaff, WORKERS } from './human.js';
import { DAYS, BOSSES, KINDS, SEAT_KINDS, SAY, OOPS, YELL, HEAR, PAY, REACH } from '../src/data.js';
import { ROOM, SEATS, SPOTS, PRINTS, PATROL, dist, findPath, isOpen, standPoint, wayFrom } from '../src/layout.js';
const part = process.argv[2], dt = 1 / 24, N = 14;
const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length, pct = (a) => `${Math.round(avg(a) * 100)}%`;
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } };
const run = (s, input) => { let g = 0; while (!s.over && g++ < 20000) { const i = input(s); s.events.length = 0; s.step(dt, i); } ok(s.over, `${s.cfg.n} 沒有結束`); for (const e of [...s.staff, s.boss]) ok(Number.isFinite(e.x + e.z + e.yaw), 'NaN'); return s; };
const seats = SEATS.filter((s) => !s.vacant && !s.boss).map((s) => s.id);
const page = () => { const mem = {}; globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } }; const ctx = new Proxy({}, { get: () => () => ctx, set: () => true }); globalThis.document = { createElement: () => ({ getContext: () => ctx }) }; }; // 假的網頁環境

if (!part) {
  const f = fileURLToPath(import.meta.url);
  const codes = await Promise.all(['human1', 'human2', 'boss', 'staff', 'worker', 'rules', 'mash', 'trips', 'home', 'reach', 'names', 'looks', 'live1', 'live2'].map((p) => new Promise((res) => { let o = ''; const c = spawn(process.execPath, [f, p]); c.stdout.on('data', (d) => { o += d; }); c.stderr.on('data', (d) => { o += d; }); c.on('close', (x) => { console.log(o.trimEnd()); res(x); }); })));
  bad = codes.filter(Boolean).length; console.log(bad ? `失敗 ${bad} 段` : '全部通過');
}
if (part === 'human1' || part === 'human2') { console.log('當老闆（擬真玩家，只靠畫面和聲音）：抓到 冤枉（過關率）熟練／普通／隨興');
  DAYS.forEach((d, level) => (level < 3) === (part === 'human1') && console.log(' ', d.n, '目標', d.goal, HUMANS.map((h) => { const c = [], x = [], w = []; for (let i = 0; i < N * 2; i++) { const s = new Sim({ mode: 'boss', level, seed: i * 61 + 11 }), b = new HumanBoss(s, h); run(s, () => b.input(dt)); c.push(s.caught); x.push(s.wrong); w.push(+s.over.win); } return `${avg(c).toFixed(1)} ${avg(x).toFixed(1)}（${pct(w)}）`; }).join('　'))); }
if (part === 'boss') { console.log('當老闆（知道所有人位置，當作上限）：抓到人數（過關率）高手／普通／新手');
  DAYS.forEach((d, level) => console.log(' ', d.n, '目標', d.goal, [1, 0.75, 0.45].map((k) => { const c = [], w = []; for (let i = 0; i < N; i++) { const s = new Sim({ mode: 'boss', level, seed: i * 97 + 5 }), b = new BossBot(s, k); run(s, () => b.input(dt)); c.push(s.caught); w.push(+s.over.win); } return `${avg(c).toFixed(1)}（${pct(w)}）`; }).join('　'))); }
if (part === 'staff') { console.log('當員工：過關率 警告數 剩餘秒 摸魚值，高手／普通／新手');
  BOSSES.forEach((d, level) => console.log(' ', d.n, '目標', d.goal, [[0.25, 1], [0.55, 1.1], [0.9, 1.25]].map(([lag, br]) => { const w = [], st = [], l = [], f = []; for (let i = 0; i < N * 2; i++) { const s = new Sim({ mode: 'staff', level, seat: seats[i % seats.length], seed: i * 131 + 7 }), b = new StaffBot(s, lag, br); run(s, () => b.input(dt)); w.push(+s.over.win); st.push(s.strikes); l.push(s.left); f.push(s.fun); } return `${pct(w)} ${avg(st).toFixed(1)} ${avg(l).toFixed(0)}s ${avg(f).toFixed(0)}`; }).join('　'))); }
if (part === 'worker') { // 難度以這個為準：每個座位各玩一場
  const need = [[0.95, 0.95, 0.9, 0.9], [0.95, 0.85, 0.65, 0.8], [0.85, 0.7, 0.35, 0.45]]; console.log(`當員工（擬真玩家）：過關率 過關秒數 警告數，${WORKERS.map((o) => o.n).join('／')}`);
  BOSSES.forEach((d, level) => console.log(' ', d.n, '目標', d.goal, WORKERS.map((o, j) => { const w = [], st = [], t = []; seats.forEach((seat, i) => { const s = new Sim({ mode: 'staff', level, seat, seed: i * 131 + 7 }), b = new HumanStaff(s, o); run(s, () => b.input(dt)); w.push(+s.over.win); st.push(s.strikes); if (s.over.win) t.push(s.t); }); const m = t.sort((x, y) => x - y)[t.length >> 1]; ok(avg(w) >= need[level][j], `${d.n}對${o.n}的玩家太難`); ok(level || m < 60, `${d.n}要玩太久才會贏`); return `${pct(w)} ${Math.round(m)}s ${avg(st).toFixed(1)}`; }).join('　')));
}
if (part === 'rules') {
  let s = run(new Sim({ mode: 'boss', level: 0, seed: 1 }), () => ({})); ok(!s.over.win, '老闆不動也過關');
  for (const id of seats) { s = run(new Sim({ mode: 'staff', level: 1, seat: id, seed: 2 }), () => ({})); ok(!s.over.win && s.strikes === 0, `${id} 認真上班卻被抓`); }
  for (const level of [0, 1, 2]) for (const [kind, n] of [['coffee', '咖啡機前'], ['gaze', '陽台']]) { const p = SPOTS.find((q) => q.kind === kind), w = seats.filter((id, i) => { const x = new Sim({ mode: 'staff', level, seat: id, seed: i * 131 + 7 }); Object.assign(x.me, { sit: false, x: p.x, z: p.z }); return run(x, () => ({ ctx: true })).over.win; }).length; ok(w <= seats.length * 0.4, `${BOSSES[level].n}：站在${n}不走也會贏（${w} 場）`); }
  let n = 0; s = run(new Sim({ mode: 'boss', level: 0, seed: 4 }), () => ({ mx: Math.sin(++n / 60), mz: Math.cos(n / 47), grab: n % 20 === 0 })); ok(s.over.why === 'hearts', '亂抓沒有懲罰');
  s = new Sim({ mode: 'staff', level: 0, seat: '111', seed: 9 }); for (let i = 0; i < 8; i++) s.step(dt, { mz: -1 }); ok(!s.me.sit, '推搖桿沒有起身'); s.step(dt, {}); s.step(dt, { ctx: true }); ok(s.me.sit && s.me.state === 'work', '按坐下沒有坐回去');
  const pay = (x, total, t) => { const p = x.payroll(), all = p.flatMap((r) => r.ids); ok(all.length === seats.length && seats.every((id) => all.includes(id)), `${t}：薪水排名漏人或重複`); ok(p.every((r, i) => r.pay >= 0 && (!i || r.pay < p[i - 1].pay)), `${t}：薪水沒有由高到低`); ok(p.reduce((n, r) => n + (PAY.day - r.pay) / PAY.cut * r.ids.length, 0) === total, `${t}：扣薪和被抓次數對不上`); return p; };
  for (const level of [0, 4, 5]) { const x = new Sim({ mode: 'boss', level, seed: level + 3 }), b = new BossBot(x, 0.9); run(x, () => b.input(dt)); ok(x.caught > 0, `${DAYS[level].n}：一個都沒抓到，薪水沒測到`); pay(x, x.caught, DAYS[level].n); }
  for (const level of [0, 1, 2]) { let c = 0; const x = new Sim({ mode: 'staff', level, seat: '305', seed: level + 5 }), add = () => { c += x.events.filter((e) => e.t === 'npc').length; }; run(x, () => { add(); return { hold: 'snack' }; }); add(); ok(x.strikes > 0, `${BOSSES[level].n}：玩家沒被抓到，薪水沒測到`); ok(pay(x, c + x.strikes, BOSSES[level].n).find((r) => r.ids.includes('305')).pay === PAY.day - PAY.cut * x.strikes, `${BOSSES[level].n}：玩家的薪水不對`); }
  s = new Sim({ mode: 'boss', level: 0, seed: 6 }); s.byId['305'].caught = 12; ok(s.payroll().at(-1).pay === 0 && s.payroll().at(-1).ids.join() === '305', '被抓超過 10 次薪水變成負的');
  console.log('規則：空玩、認真上班、站在咖啡機前或陽台不走、亂抓、起身坐下、薪水排名，已檢查');
}
if (part === 'mash') { // 不理老闆一直按：每個座位各玩三輪取平均，只玩一輪會差到五、六個座位
  const got = []; for (const [level, most] of [[0, 0.65], [1, 0.45], [2, 0.25]]) for (const k of ['nap', 'phone', '']) { const w = avg([0, 1, 2].map((n) => seats.filter((id, i) => run(new Sim({ mode: 'staff', level, seat: id, seed: i * 131 + 7 + n * 5003 }), (x) => ({ hold: k || SEAT_KINDS[(x.t / 5 | 0) % 5] })).over.win).length)); got.push(w.toFixed(0)); ok(w <= seats.length * most, `${BOSSES[level].n}：不理老闆一直按${k ? KINDS[k].n : '五招輪流'}也會贏（平均 ${w.toFixed(1)} 個座位）`); }
  console.log(`不理老闆一直按睡覺／手機／五招輪流，會贏的座位（共 ${seats.length}）：${got.join(' ')}`);
}
if (part === 'reach') { // 當老闆：黃圈裡偷懶的人都抓得到，圈外的抓不到，剛收手的不會害你抓錯
  const s = new Sim({ mode: 'boss', level: 0, seed: 3 }), b = s.boss, at = [], S = SEATS.filter((x) => seats.includes(x.id)); s.stepStaff = () => {}; for (let x = ROOM.x0; x < ROOM.x1; x += 0.45) for (let z = ROOM.z0; z < ROOM.z1; z += 0.45) if (isOpen(x, z, 0.24)) at.push({ x, z });
  const calm = () => { for (const e of s.staff) { s.sitDown(e); Object.assign(e, { state: 'work', kind: null, partner: null, huff: 0 }); } Object.assign(b, { act: 0, vx: 0, vz: 0 }); s.target = null; s.aimT = -9; s.hearts = 3; s.over = null; s.left = 99; }; let inn = 0, wall = 0, out = 0;
  at.forEach((p, i) => { for (const q of S) { const d = Math.hypot(p.x - q.sx, p.z - q.sz); if (d > REACH + 1) continue; calm(); Object.assign(b, p, { yaw: i * 1.7, crouch: i % 2 === 0 }); const e = s.byId[q.id]; e.state = i % 5 ? 'slack' : 'hide'; e.kind = SEAT_KINDS[i % 5]; s.findTarget(); if (d > REACH) { out++; ok(s.target !== e, `${q.id} 在圈外 ${d.toFixed(1)} 公尺也抓得到`); } else if (s.target === e) { inn++; const n = s.caught; s.grab(); ok(s.caught === n + 1 && !s.wrong, `${q.id} 按了抓卻沒抓到`); } else wall++; } });
  ok(wall / (inn + wall) < 0.02, `圈裡有 ${pct([wall / (inn + wall)])} 的人抓不到`); ok(out > 500 && inn > 3000, '測到的位置太少');
  const by = (id) => { calm(); Object.assign(b, standPoint(s.byId[id].seat), { yaw: s.byId[id].yaw, crouch: false }); return s.byId[id]; }; let e = by('305'); s.findTarget(); ok(s.target === e, '身邊在工作的人沒有對到'); s.grab(); ok(s.wrong === 1, '抓在工作的人沒有懲罰');
  e = by('305'); const o = s.staff.find((x) => x !== e && dist(x, b) > 1.9 && s.inReach(x)); o.state = 'slack'; o.kind = 'phone'; s.findTarget(); ok(s.target === o, '身邊有人在工作，就對不到圈裡偷懶的人'); const w = s.wrong; o.state = 'work'; o.kind = null; s.t += 0.2; s.findTarget(); s.grab(); ok(s.wrong === w && s.hearts === 3, '對方剛收手，卻抓錯旁邊的人'); b.act = 0; s.t += 1; s.findTarget(); ok(s.target === e, '等一下之後還是對不到身邊的人');
  const { Live } = await import('../src/live.js'), { LIVE } = await import('../src/data.js'); // 連線：抓到要唸一下才能再抓、電腦同事剛收手不算冤枉
  { const L = new Live({ me: 'boss', crew: ['boss', '101'], seed: 2 }), c = L.boss, near = L.staff.filter((x) => !x.me); L.stepStaff = () => {}; Object.assign(c, standPoint(near[4].seat)); const g = near.filter((x) => L.inReach(x)); for (const x of g) { x.state = 'slack'; x.kind = 'phone'; } let last = -9, n = 0; for (let i = 0; i < 24 * 8; i++) { const k = L.caught; L.step(dt, { grab: true }); if (L.caught > k) { ok(L.t - last > LIVE.scold - 0.5, `連線時 ${(L.t - last).toFixed(1)} 秒就又抓了一個`); last = L.t; n++; } } ok(n >= 3, `連線時八秒只抓到 ${n} 個`);
    const x = g.find((y) => y.state === 'slack') || near.find((y) => y.state === 'work'); Object.assign(c, standPoint(x.seat), { act: 0, yaw: x.yaw }); for (const y of L.staff) if (y !== x) { y.state = 'work'; y.kind = null; } x.state = 'slack'; x.kind = 'phone'; L.jury = []; L.step(dt, {}); const f = L.wrong; L.events.length = 0; L.step(dt, { grab: true }); x.state = 'work'; x.kind = null; for (let i = 0; i < 12; i++) L.step(dt, {}); ok(L.wrong === f && L.events.some((v) => v.t === 'near'), '連線時電腦同事剛收手算成冤枉'); }
  console.log(`黃圈：${at.length} 個站的位置，圈裡 ${inn} 人次抓得到，被柱子或高櫃子擋住 ${wall}`);
}
if (part === 'home') { // 「回座位」：從哪裡都走得回去、不穿過家具，推搖桿就停
  const S = 0.1, W = Math.round((ROOM.x1 - ROOM.x0) / S), H = Math.round((ROOM.z1 - ROOM.z0) / S), P = (i, j) => ({ x: ROOM.x0 + (i + 0.5) * S, z: ROOM.z0 + (j + 0.5) * S }), a = standPoint(SEATS.find((s) => s.id === seats[0])), q = [[Math.floor((a.x - ROOM.x0) / S), Math.floor((a.z - ROOM.z0) / S)]], seen = new Set([q[0].join()]), at = []; // 玩家走得到的每個位置
  while (q.length) { const [i, j] = q.pop(); at.push(P(i, j)); for (const [m, n] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) { const p = P(m, n), k = `${m},${n}`; if (!seen.has(k) && isOpen(p.x, p.z, 0.235)) { seen.add(k); q.push([m, n]); } } }
  ok(at.length > 9000, `只走得到 ${at.length} 個位置`); let hit = 0, lost = 0; at.forEach((p, k) => { if (k % 3) return; const s = SEATS.find((o) => o.id === seats[k % seats.length]), g = standPoint(s); let c = p; for (const w of wayFrom(p, g)) { const d = dist(c, w); for (let t = 0; t <= d; t += 0.05) if (!isOpen(c.x + (w.x - c.x) * t / d, c.z + (w.z - c.z) * t / d, 0.2)) { hit++; break; } c = w; } if (dist(c, g) > 0.1) lost++; }); ok(!hit && !lost, `回座位的路：${hit} 條穿過家具、${lost} 條走不到`);
  const up = (seat, o = {}) => { const s = new Sim({ mode: 'staff', level: 0, seat, seed: 5, ...o }), b = s.boss; s.stepBossAI = () => {}; b.st = 'sit'; for (let i = 0; i < 12; i++) s.step(dt, { mz: 1 }); ok(!s.me.sit, `${seat} 站不起來`); return s; }, go = (s, input, sec = 14) => { let t = 0; while (!s.me.sit && (t += dt) < sec) { const x = s.me.x, z = s.me.z; s.step(dt, input(t)); if (!s.me.sit) ok(Math.hypot(s.me.x - x, s.me.z - z) < 2.4 * dt + 1e-6, '走太快'); } return t; }, tap = (more = {}) => { let n = 0; return () => ({ ...more, home: !n++ }); }, desk = (s) => s.me.sit && !s.me.home && s.me.state === 'work' && s.me.x === s.me.seat.sx && s.me.z === s.me.seat.sz && s.me.yaw === s.me.seat.yaw;
  let far = 0; seats.forEach((id, k) => { for (let i = 0; i < 6; i++) { const s = up(id); Object.assign(s.me, at[(k * 1237 + i * 4001) % at.length]); far = Math.max(far, go(s, tap())); ok(desk(s), `${id} 沒有坐回自己的位子`); ok(s.events.some((e) => e.t === 'sit'), '坐下沒有通知畫面'); } });
  for (const id of ['101', '808']) {
    let s = up(id), i = 0; Object.assign(s.me, at[4000]); go(s, () => ({ mx: 0.9, home: !i++ })); ok(desk(s), '搖桿還沒放開就取消了'); for (let n = 0; n < 24; n++) s.step(dt, { mx: 0.9 }); ok(desk(s), '坐下後被還沒放開的搖桿帶起來'); s.step(dt, {}); for (let n = 0; n < 12; n++) s.step(dt, { mx: 0.9 }); ok(!s.me.sit, '放開再推搖桿卻站不起來');
    s = up(id); Object.assign(s.me, at[4000]); go(s, tap(), 0.5); ok(s.me.home && s.me.v > 2, '按了沒有走'); s.step(dt, { mx: 1 }); ok(!s.me.home && !s.me.path, '推搖桿沒有停'); go(s, tap(), 0.5); go(s, tap(), 0.3); ok(!s.me.home && s.me.v < 0.1, '再按一次沒有停');
    s = up(id); Object.assign(s.me, at[4000]); go(s, tap(), 0.5); s.strike('seen', s.me); const x = s.me.x; for (let n = 0; n < 24; n++) s.step(dt, {}); ok(s.me.x === x && s.me.lock > 0, '被罵的時候還在走'); go(s, () => ({})); ok(desk(s), '被罵完沒有繼續走回去');
    s = up(id); Object.assign(s.me, at[4000]); s.strike('seen', s.me); go(s, tap()); ok(desk(s), '被罵的時候按，罵完沒有走回去');
    s = up(id); const c = SPOTS.find((p) => p.kind === 'coffee'); Object.assign(s.me, { x: c.x, z: c.z }); for (let n = 0; n < 24; n++) s.step(dt, { ctx: true }); ok(s.me.state === 'slack', '沒有開始泡咖啡'); go(s, tap()); ok(desk(s), '泡咖啡到一半按，沒有走回去');
    s = up(id); s.sitDown(s.me); s.step(dt, { home: true }); ok(desk(s), '坐著的時候按有反應');
  }
  const { match, seats: all } = await import('./net.js'); let back = 0; // 連線：開房的人和其他人都用，別人看到的要一樣
  for (const lag of [0.08, 0.18]) { const crew = [all[2], all[9], all[20]], was = {}; match({ crew, lag, seed: 9, bot: (s, id, i) => { let t = 0, on = false; return { input: (d) => { t += d; if (t % 24 < 5) { on = false; return { mx: Math.sin(t + i), mz: Math.cos(t * 0.7 + i) }; } const home = !on; on = true; return { home }; } }; }, each: (h, fs, t) => { if (t % 24 > 21 && t < 118) for (const id of crew) { const own = id === h.me.id ? h.me : fs.find((f) => f.id === id).m.me; if (!own.sit) { was[id] = 1; continue; } back++; const e = h.byId[id]; ok(e.sit && dist(e, own) < 0.01, `${id} 在開房的人那邊沒有坐回去`); for (const f of fs) if (f.id !== id && t % 24 > 22) ok(f.m.byId[id].sit, `${id} 在別人的手機上沒有坐回去`); } } }); ok(!Object.keys(was).length, `連線時沒走回去：${Object.keys(was)}`); }
  ok(back > 500, '連線時沒有人坐回去'); console.log(`回座位：${at.length} 個位置都走得回去，最久 ${far.toFixed(1)} 秒`);
}
if (part === 'trips') { // 離開座位的人：會不會卡住、擠在同一點，去影印的人算不算在工作
  let trips = 0, prints = 0, far = 0; const used = PRINTS.map(() => 0);
  for (const p of [...SPOTS, ...PRINTS, ...PATROL]) { ok(isOpen(p.x, p.z, 0.24), `${p.kind || '巡邏點'}（${p.x}, ${p.z}）卡在家具裡`); for (const s of SEATS) if (s.id !== '-') { let q = standPoint(s), through = false; for (const k of findPath(q, p)) { for (let t = 0; t <= 1; t += 0.05) through ||= !isOpen(q.x + (k.x - q.x) * t, q.z + (k.z - q.z) * t, 0.2); q = k; } ok(!through && dist(q, p) < 0.3, `${s.id} 走不到${p.kind || '巡邏點'}（${p.x}, ${p.z}）`); } }
  { const x = 3.86; for (let z = -5.2; z <= -0.6; z += 0.05) ok(isOpen(x, z, 0.35), `603、601 和矮櫃之間的走道在 z=${z.toFixed(1)} 走不過去`); const a = { x: 3, z: -5.2 }, e = { x: 3, z: -0.7 }; let q = a, len = 0; for (const p of findPath(a, e)) { len += dist(q, p); q = p; } ok(len < 7, `從 603 後面走到 601 後面繞了 ${len.toFixed(1)} 公尺`); }
  for (let i = 0; i < 24; i++) {
    const boss = i % 2 === 0, s = new Sim(boss ? { mode: 'boss', level: i % 6, seed: i * 53 + 3 } : { mode: 'staff', level: i % 3, seat: seats[i % seats.length], seed: i * 53 + 3 }), b = boss ? new BossBot(s, 0.6) : new StaffBot(s, 0.5, 1.1), out = {};
    run(s, () => {
      for (const e of s.staff) {
        if (e.me) continue; if (e.sit) { if (out[e.id] !== undefined) trips++; delete out[e.id]; continue; }
        out[e.id] ??= s.t; if (!e.tea) { far = Math.max(far, s.t - out[e.id]); ok(s.t - out[e.id] < 75, `${e.id} 離開座位 ${Math.round(s.t - out[e.id])} 秒沒回來（${e.state}）`); }
        if (e.state === 'print') { prints++; used[PRINTS.findIndex((p) => dist(p, e) < 0.3)]++; ok(!e.kind, `${e.id} 影印時被當成偷懶`); }
        if (e.state === 'slack' || e.state === 'print') for (const o of s.staff) if (o !== e && !o.sit && !o.me && (o.state === 'slack' || o.state === 'print')) ok(dist(o, e) > 0.3, `${e.id} 和 ${o.id} 站在同一點`);
      }
      return b.input(dt);
    });
  }
  ok(trips > 60, `離座只有 ${trips} 次`); ok(prints > 0 && used.every((n) => n > 0), '有影印機沒人用'); console.log(`離座：24 場共 ${trips} 次，最久 ${Math.round(far)} 秒回座，沒有人卡住或重疊；每個座位都走得到所有地點`);
}
if (part === 'names') { // 名單：加密、匯入匯出、台詞長度。失敗時不印姓名和密語
  page(); const R = await import('../src/roster.js'), L = await import('../src/lock.js'); ok(R.STAFF.length === 32 && seats.includes('808') && !seats.includes('115'), '座位人數不對');
  const fake = { boss: '測試總', ...Object.fromEntries(R.STAFF.map((s) => [s.id, `人${s.id}`])) }, make = async (p) => { const b = { n: 1000, s: L.random(16) }; return L.seal(await L.toKey(p, b), b, fake); }, box = await make('測試用的密語abc'), box2 = await make('換過的另一組密語');
  ok(R.locked() && R.STAFF.every((s) => !R.nameOf(s.id) && R.labelOf(s.id) === `分機 ${s.id}`) && R.called('當老闆') === '當老闆', '沒有密語也看得到姓名'); for (const p of ['', '測試用的密語', '測試用的密語abd']) ok(!(await R.unlock(p, box)) && R.locked() && !R.store.key, '錯的密語解開了');
  ok(await R.unlock(' 測試用的「密語」ＡＢＣ ', box) && !R.locked() && R.STAFF.every((s) => R.nameOf(s.id) === fake[s.id]), '對的密語解不開'); ok(R.labelOf('boss') === '測試總' && R.called('按住摸魚，老闆來了就放開') === '按住摸魚，測試總來了就放開' && R.called('神出鬼沒') === '神出鬼沒', '老闆的稱呼沒有套用'); ok(await R.unlockSaved(box), '沒有記住這台裝置'); ok(!(await R.unlockSaved(box2)) && !R.store.key, '換密語後舊金鑰還能用');
  const all = R.exportText(); ok(all.split('\n').length === 33 && all.startsWith('老闆 測試總\n'), '匯出行數不對'); ok(R.importText(all) === 33 && R.exportText() === all && !Object.keys(R.store.names).length && !Object.keys(R.store.looks).length, '匯出再匯入不一致');
  const [a, b] = R.STAFF.map((s) => s.id), old = R.nameOf(b); ok(R.importText(`${a}：測試 員 灰白 眼鏡 零食\n亂打的一行\n999 不存在`) === 1, '匯入行數不對'); const l = R.lookOf(a); ok(R.nameOf(a) === '測試 員' && l.g && l.f === 'snack' && R.nameOf(b) === old, '外觀或愛好沒有套用');
  R.setPerson(a, '', l); ok(R.nameOf(a) === '' && R.labelOf(a) === `分機 ${a}`, '清空姓名後沒有改顯示分機'); R.store.looks[b] = 2; ok(R.lookOf(b).h === 2, '讀不到舊版髮型'); ok(Object.keys(R.favs()).length === 32, '愛好人數不對');
  const { HAIR_NAMES } = await import('../src/people.js'), c = '117', girl = [2, 3, 4, 5], hairs = () => R.STAFF.map((s) => R.lookOf(s.id)); // 男生、女生角色
  R.store.names = {}; R.store.looks = {}; ok(hairs().every((o) => o.m === false && HAIR_NAMES[o.h] !== '平頭'), '女生預設不該有平頭'); const was = JSON.stringify(R.lookOf(c)), list = R.STAFF.map((s) => `${s.id} 人${s.id} 男`).join('\n');
  ok(R.importText(list) === 32 && hairs().every((o) => o.m && !girl.includes(o.h)) && new Set(hairs().map((o) => o.h)).size >= 5, '男生預設配到女生髮型，或髮型太單調'); ok(R.exportText() === `老闆 測試總\n${list}`, '男生角色匯出不一致');
  R.setPerson(c, '', R.recast(c, R.lookOf(c), false)); ok(!R.store.looks[c] && JSON.stringify({ ...R.lookOf(c) }) === was, '男生換回女生後外觀不一樣'); R.importText(`${c} 小明 男 馬尾 灰白`); const p = R.lookOf(c), q = R.recast(c, p, false); ok(p.m && p.h === 5 && p.c === 6 && !q.m && q.h === 5 && q.c === 6, '自己選的髮型、髮色被換掉');
  R.setLocal({ [c]: '小明 男' }); R.store.looks = {}; ok(R.lookOf(c).m && !girl.includes(R.lookOf(c).h), '名單寫了男卻不是男生角色'); R.setPerson(c, '小明', R.recast(c, R.lookOf(c), false)); ok(R.store.looks[c].m === false && !R.lookOf(c).m && R.exportText().includes(`${c} 小明 女`), '名單是男生時改不回女生'); R.setLocal({});
  const old2 = R.lookOf('boss'), same = (x, y) => JSON.stringify(Object.entries(x).sort()) === JSON.stringify(Object.entries(y).sort()); ok(old2.m && old2.g && HAIR_NAMES[old2.h] === '西裝頭', '老闆的預設外觀不對'); R.setPerson('boss', '測試總', { ...old2, h: 14, c: 1, g: false }); const now = { ...R.lookOf('boss') }, text2 = R.exportText(); ok(text2.startsWith(`老闆 測試總 ${HAIR_NAMES[14]} 黑色 沒戴眼鏡\n`), '老闆的外觀沒有匯出');
  R.store.looks = {}; R.store.names = {}; R.importText(text2); ok(same(R.lookOf('boss'), now) && R.labelOf('boss') === '測試總', '老闆的外觀匯入後不一樣'); R.importText('老闆 女 眼鏡'); ok(!R.lookOf('boss').m && R.labelOf('boss') === '測試總', '只改老闆外觀時姓名不見了'); R.setPerson('boss', '測試總', old2); ok(!R.store.looks.boss, '老闆改回預設後還留著外觀');
  R.setPerson(a, '', { ...R.lookOf(a), h: 12 }); const row = R.exportText().split('\n').find((x) => x.startsWith(a)); ok(row === `${a} - ${HAIR_NAMES[12]}` && R.importText(row) === 1 && R.nameOf(a) === '' && R.lookOf(a).h === 12, '沒有姓名的人換髮型後匯出匯入不一致');
  for (const t of [...Object.values(SAY).flat(), ...OOPS, ...YELL]) ok(t.length <= 8, `台詞太長：${t}`); for (const k of Object.keys(KINDS)) ok(SAY[k]?.length && HEAR[k], `${k} 沒有台詞或聲音`);
  const { version } = await import('../tools/stamp.mjs'), v = version(), { existsSync, readFileSync, readdirSync } = await import('node:fs'), root = new URL('../', import.meta.url), real = new URL('roster.local.js', root), read = (f) => readFileSync(new URL(f, root), 'utf8'); let leak = '';
  ok(read('index.html').includes(`app.js?v=${v}`) && read('index.html').includes(`style.css?v=${v}`) && read('sw.js').includes(`'moyu-office-${v}'`), '版本號不是最新，要重新打包');
  if (existsSync(real)) { // 這台電腦有名單時，確認要發布的檔案解得開，而且沒有明文
    const w = {}; new Function('window', read('roster.local.js'))(w); const { LOCKED } = await import('../src/names.js'), text = JSON.stringify(w.MOYU_ROSTER), secret = [w.MOYU_PASS, L.tidy(w.MOYU_PASS), ...Object.values(w.MOYU_ROSTER).map((v) => v.split(/\s+/)[0]).filter((v) => v.length > 1), Buffer.from(text).toString('base64').slice(0, 32)];
    ok(R.STAFF.every((s) => w.MOYU_ROSTER[s.id]) && Object.keys(w.MOYU_ROSTER).every((k) => k === 'boss' || seats.includes(k)) && JSON.stringify(await L.open(await L.toKey(w.MOYU_PASS, LOCKED), LOCKED)) === text && read('app.js').includes(LOCKED.d), 'names.js 或 app.js 不是最新名單，要重新打包');
    const files = ['./', 'src/', 'test/', 'tools/'].flatMap((d) => readdirSync(new URL(d, root), { withFileTypes: true }).filter((f) => f.isFile() && f.name !== 'roster.local.js').map((f) => d + f.name)); for (const f of files) { const t = read(f); ok(!secret.some((x) => t.includes(x)), `${f} 裡有明文姓名或密語`); } leak = `、${files.length} 個檔案沒有明文`;
  }
  console.log(`名單：密語、男女角色、匯入匯出、舊存檔、台詞長度${leak}，已檢查`);
}
if (part === 'looks') { // 髮型和老闆的衣服：名稱不重複、選單不漏、每一款都畫得出來
  page(); const P = await import('../src/people.js'), S = await import('../src/suit.js'), { FAV_NAMES, parse } = await import('../src/roster.js'), { Bag } = await import('../src/build3d.js'), H = P.HAIR_NAMES, skin = '#f4cfae';
  const words = [...H, ...P.HAIRC_NAMES, ...Object.values(FAV_NAMES), '眼鏡', '沒戴眼鏡', '男', '女', '男生', '女生', '老闆', '-']; ok(new Set(words).size === words.length && H.every((n, i) => /^\S{2,6}$/.test(n) && parse(`小明 ${n}`).h === i), '髮型名稱重複，或和其他選項同名');
  ok(H.slice(0, 11).join() === '短髮,側分,鮑伯,長髮,丸子頭,馬尾,平頭,捲髮,油頭,刺蝟頭,中分', '舊髮型的順序變了，以前選的會變成別款');
  const reach = (f) => { const b = new Bag(); f(b); const p = b.geo().attributes.position.array; return p.length && p.every(Number.isFinite) ? p.reduce((n, v) => Math.max(n, Math.abs(v)), 0) : NaN; };
  for (const m of [true, false]) {
    const L = P.hairList(m); ok(L.length === H.length && new Set(L).size === H.length && L.every((h) => H[h]), `${m ? '男' : '女'}生的髮型選單漏了或重複`);
    for (const h of L) { const d = reach((b) => P.hair(b, h, P.HAIRC[0], m, skin)); ok(d > 0.15 && d < 0.6, `${H[h]}（${m ? '男' : '女'}）畫不出來或頂點跑掉（${d}）`); }
    for (const [n, f] of Object.entries({ 外套: (b) => S.jacket(b, m), 小腿: (b) => S.shin(b, m), 大腿: S.thigh, 上臂: S.upperArm, 前臂: (b) => S.foreArm(b, skin, true) })) { const d = reach(f); ok(d > 0.05 && d < 0.5, `老闆的${n}（${m ? '男' : '女'}）畫不出來或頂點跑掉（${d}）`); }
  }
  console.log(`外觀：${H.length} 種髮型男女都畫得出來，名稱不重複，舊存檔的髮型不變，老闆的西裝正常`);
}
if (part === 'live1' || part === 'live2') { // 連線：假的網路（延遲、塞車），每台手機看到的要和開房的人一樣
  const { match } = await import('./net.js'), { Live, Mirror, board } = await import('../src/live.js'), { LIVE, SORRY } = await import('../src/data.js'), human = part === 'live2', dot = 1 / 30, rows = [];
  const pickOf = (n, g) => [...seats].sort((a, b) => ((+a * 7919 + g * 131) % 997) - ((+b * 7919 + g * 131) % 997)).slice(0, n);
  for (const level of [0, 1, 2]) {
    const hit = [], fun = [], near = [], big = []; for (let g = 0; g < 8; g++) {
      const n = [2, 4, 8, 14][g % 4], o = pickOf(n, g), crew = !human ? o : g % 2 ? ['boss', ...o.slice(1)] : [o[0], 'boss', ...o.slice(2)]; let off = 0, all = 0, wide = 0;
      const { host, far, stat } = match({ crew, level, seed: g * 77 + level, lag: 0.08 + (g % 3) * 0.05, each: (h, fs, t) => { if (t < 2) return; for (const f of fs) for (const e of h.staff) { const m = f.m.byId[e.id]; if (m === f.m.me) continue; all++; if (m.state !== e.state) off++; wide = Math.max(wide, dist(m, e)); } } });
      ok(off / all < 0.06, `${n} 人：手機上的狀態和開房的人差太多（${pct([off / all])}）`); ok(wide < 3, `${n} 人：有人的位置差了 ${wide.toFixed(1)} 公尺`); const b = JSON.stringify(host.board()); ok(far.every((f) => JSON.stringify(f.m.board()) === b && JSON.stringify(f.m.payroll()) === JSON.stringify(host.payroll()) && f.m.over?.win), `${n} 人：每台手機的名次不一樣`);
      ok(far.every((f) => f.id === 'boss' || Math.abs(f.m.me.fun - host.byId[f.id].fun) < 6), `${n} 人：自己手機上的摸魚值和結算差太多`); ok(host.humans.length === n && host.staff.filter((e) => e.me).length === n - +human, `${n} 人：真人數不對`); for (const p of host.players) { hit.push(p.caught); fun.push(p.fun); } near.push(stat.near); big.push(stat.bytes / stat.casts);
      const p = host.payroll(); ok(p.reduce((s, r) => s + (PAY.day - r.pay) / PAY.cut * r.ids.length, 0) === host.staff.reduce((s, e) => s + Math.min(10, e.caught), 0), '連線的扣薪和被抓次數對不上'); if (human) ok(host.caught > 4, `真人老闆只抓到 ${host.caught} 個`);
    }
    ok(avg(hit) < 3.2, `難度 ${level + 1} 太難，平均被抓 ${avg(hit).toFixed(1)} 次`); const less = avg(fun.map((f) => +(f < LIVE.quota))); ok(avg(fun) > LIVE.quota * 2 && less <= (human ? 0.05 : 0), `難度 ${level + 1} 有 ${pct([less])} 的人摸不滿基本量（${Math.round(Math.min(...fun))}）`); ok(Math.max(...big) < 400, `一格畫面 ${Math.round(Math.max(...big))} 字，太大`); rows.push(`${avg(hit).toFixed(1)} 次・摸魚 ${Math.round(avg(fun))}`); if (human && !level) ok(avg(near) > 0, '沒有出現「收得好快」');
  }
  if (!human) { // 規則
    const L = (o) => new Live({ me: '305', crew: ['305'], level: 0, seed: 5, ...o }), run2 = (h, s, f) => { for (let i = 0; i < s * 30; i++) { f?.(h); h.step(dot, {}); h.events.length = 0; } };
    let h = L({ crew: ['305', '111'] }); const at = (e, o = {}) => { e.net = { x: e.seat.sx, z: e.seat.sz, yaw: e.seat.yaw, sit: true, desk: true, state: 'work', kind: null, t: h.t, ...o }; }; run2(h, 6, () => at(h.byId['111'], { state: 'slack', kind: 'phone' })); const had = h.byId['111'].fun; ok(had > 5, '別人摸魚沒有加分'); h.crew(['305']); ok(!h.byId['111'].me, '離開的人沒有換電腦坐'); run2(h, 20); ok(h.byId['111'].sit || h.byId['111'].state !== 'work', '換電腦坐之後卡住'); h.crew(['305', '111']); ok(h.byId['111'].me && h.byId['111'].fun >= had && h.byId['111'].sit, '斷線回來沒有接著算'); run2(h, 1, () => at(h.byId['111'], { state: 'slack', kind: 'phone' })); const f0 = h.byId['111'].fun; run2(h, 8); ok(h.byId['111'].state === 'work' && h.byId['111'].fun < f0 + 14, '斷線的人還一直摸魚');
    h = L({ crew: ['305', '111', 'boss'] }); ok(h.hunt && h.boss.st === 'play', '真人沒有當上老闆'); const go = (e, st, was) => { h.boss.act = 0; h.jury = []; e.lock = 0; at(e, { state: was, kind: was === 'work' ? null : 'phone' }); run2(h, 0.7, () => at(e, { state: was, kind: was === 'work' ? null : 'phone' })); const c = e.caught, w = h.wrong; let nr = 0; h.judge(e); for (let i = 0; i < 12; i++) { at(e, { state: st, kind: st === 'work' ? null : 'phone' }); h.step(dot, {}); nr += h.events.filter((x) => x.t === 'near').length; h.events.length = 0; } return [e.caught - c, h.wrong - w, nr].join(); };
    const q = h.byId['111']; ok(go(q, 'slack', 'slack') === '1,0,0', '摸魚被抓沒有算'); run2(h, 3); ok(go(q, 'work', 'slack') === '0,0,1', '剛放開應該算收得快'); run2(h, 3); ok(go(q, 'work', 'work') === '0,1,0' && h.boss.sorry > 0 && !h.over, '認真工作被抓應該算冤枉，老闆要道歉'); for (let i = 0; i < 6; i++) { run2(h, 3); go(q, 'slack', 'slack'); } ok(q.caught === 7 && !h.over, '連線時不該出局'); h.crew(['305', '111']); ok(!h.hunt, '老闆離開後沒有換電腦當'); run2(h, 20); ok(h.boss.st !== 'play' && Number.isFinite(h.boss.x), '換電腦當老闆後不會動'); h.crew(['305', '111', 'boss']); ok(h.hunt && h.boss.st === 'play', '老闆回來沒有接手');
    h = L({ crew: ['305', '111', 'boss'] }); run2(h, 40, () => at(h.byId['111'], { state: 'slack', kind: 'phone' })); ok(h.byId['111'].work > 0, '真人老闆時工作條卡在 0'); for (const s of ['', 'x', '!!!!!!!', '_'.repeat(50), '中文亂碼測試一二三']) { h.feed('111', s); h.feed('boss', s); h.feed('999', s); } run2(h, 1); ok([h.boss, ...h.staff].every((e) => Number.isFinite(e.x + e.z + e.yaw)), '亂傳的資料讓位置壞掉');
    const m = new Mirror({ me: '111', hunt: true, level: 0 }), s = h.snap(); m.feed(s); m.feed(s); m.feed('亂碼|'); m.step(dot, {}); ok(m.snaps.length >= 1 && !/[^\x20-\x7e]/.test(s.split('|')[0]), '畫面格式不對'); ok(board([{ id: 'a', fun: 10, caught: 0 }, { id: 'b', fun: 90, caught: 1 }, { id: 'c', fun: 80, caught: 0 }, { id: 'd', fun: 99, caught: 0 }]).map((x) => x.id + x.rank).join() === 'd1,c2,b3,a0', '名次規則不對'); for (const t of SORRY) ok(t.length <= 8, `台詞太長：${t}`);
    for (const l of [0, 1, 2]) for (const x of [false, true]) { const y = new Live({ me: x ? 'boss' : '305', crew: x ? ['boss'] : ['305'], level: l, seed: 9 }); while (!y.over) { y.step(dot, {}); y.events.length = 0; } ok(x || (y.me.caught === 0 && y.board()[0].rank === 0), '整場不摸魚不該有名次'); }
  }
  console.log(`連線（${human ? '真人' : '電腦'}老闆，2～14 人）：平均被抓 ${rows.join('／')}；每台手機的名次一致${human ? '' : '，斷線、換人、冤枉、收得快、亂傳資料都正常'}`);
}
process.exit(bad ? 1 : 0);
