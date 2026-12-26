// 連線的規則，不碰網路也不碰畫面。
// Live：開房的人那一台，負責計算整間辦公室，每秒把畫面壓成一行字（snap）廣播十次。
// Mirror：其他人的手機，自己的動作自己先算（不用等網路），別人和老闆照廣播的畫面走。
// 傳的都是分機和位置，沒有姓名。
import { Sim } from './sim.js';
import { SEATS, clamp, wrap, dist, standPoint } from './layout.js';
import { KINDS, DAYS, BOSSES, LIVE, PAY, REACH, SORRY } from './data.js';

const STATES = ['work', 'slack', 'hide', 'scold', 'walk', 'print', 'back'], BOSS = ['play', 'sit', 'go', 'look', 'home', 'chase', 'scold', 'spin', 'stare', 'call', 'lecture', 'caught'], K = Object.keys(KINDS);
const IDS = SEATS.filter((s) => !s.vacant && !s.boss).map((s) => s.id);
// 一個字存 0–63，兩個字存 0–4095
const A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', N = Object.fromEntries([...A].map((c, i) => [c, i]));
const one = (v) => A[clamp(Math.round(v), 0, 63)], two = (v) => { v = clamp(Math.round(v), 0, 4095); return A[v >> 6] + A[v & 63]; };
const deg = (a) => A[Math.round((wrap(a) + Math.PI) / (Math.PI * 2) * 64) & 63], at = (o) => two((o.x + 12) * 100) + two((o.z + 7) * 100) + deg(o.yaw);
class Tape { constructor(s) { this.s = s; this.i = 0; } one() { return N[this.s[this.i++]] ?? 0; } two() { return this.one() * 64 + this.one(); } deg() { return this.one() / 64 * Math.PI * 2 - Math.PI; } at() { return { x: this.two() / 100 - 12, z: this.two() / 100 - 7, yaw: this.deg() }; } }
const TICK = 33; // 時間的刻度：一秒 33 格
// 要傳給大家的事件：代號、欄位
const WIRE = { catch: ['c', 'id', 'pts', 'combo', 'kind'], wrong: ['w', 'id', 'out'], near: ['n', 'id'], cue: ['u', 'id', 'kind'], alert: ['a', 'id'], cough: ['g', 'id', 'who'], npc: ['p', 'id', 'kind'], strike: ['s', 'who', 'why', 'n'], call: ['l', 'who'], lecture: ['t', 'who'], event: ['e', 'type', 'on'], say: ['y', 'id', 'say', 'len', 'wait'] };
const READ = Object.fromEntries(Object.entries(WIRE).map(([t, [c, ...f]]) => [c, [t, f]])), NUM = new Set(['pts', 'combo', 'n', 'len', 'wait']), BIT = new Set(['out', 'on']);
const setup = (hunt, level) => (hunt ? { ...DAYS[LIVE.days[level]] } : { ...BOSSES[level], r: BOSSES[level].r * LIVE.calm });

// 名次：摸魚值不到基本量的不排，其他先比薪水再比摸魚值
export function board(list) {
  const l = list.map(({ id, fun, caught }) => ({ id, fun: Math.round(fun), pay: Math.max(0, PAY.day - PAY.cut * caught), ok: Math.round(fun) >= LIVE.quota })).sort((a, b) => b.ok - a.ok || b.pay - a.pay || b.fun - a.fun || (a.id < b.id ? -1 : 1)); // 同分按分機排，每台手機才會一樣
  let r = 0; return l.map((x, i) => { const p = l[i - 1]; if (!p || p.pay !== x.pay || p.fun !== x.fun) r = i + 1; return { ...x, rank: x.ok ? r : 0 }; });
}
const base = (me, hunt, level, favs, seed) => ({ mode: me === 'boss' ? 'boss' : 'staff', seat: me, hunt, cfg: setup(hunt, level), favs, seed });

export class Live extends Sim {
  // me：自己的位子；crew：真人坐的所有位子（含自己），'boss' 是老闆的位子
  constructor({ me, crew, level = 0, favs = {}, seed = Date.now() }) {
    super(base(me, crew.includes('boss'), level, favs, seed)); this.live = true; this.level = level; this.len = this.left = LIVE.len; this.hearts = Infinity; this.wire = []; this.no = 0; this.jury = []; this.crew(crew);
  }
  get humans() { return [...(this.hunt ? ['boss'] : []), ...this.players.map((p) => p.id)]; }
  // 有人進來、離開或斷線：真人和電腦交接
  crew(list) {
    if (list.includes('boss') !== this.hunt) this.swap(!this.hunt);
    for (const e of [...this.players]) if (e !== this.me && !list.includes(e.id)) this.quit(e);
    for (const id of list) { const e = this.byId[id]; if (e && !e.me) this.join(e); }
    if (this.hunt) this.cfg.want = Math.max(2, DAYS[LIVE.days[this.level]].want - LIVE.fewer * this.players.length); else this.cfg.visit = BOSSES[this.level].visit * (1 + LIVE.crowd * (this.players.length - 1));
  }
  join(e) {
    if (e.partner) { e.partner.partner = null; e.partner = null; } this.sitDown(e); Object.assign(e, { state: 'work', kind: null, tea: false, paper: false, huff: 0, aware: 0, net: null });
    if (e.work === undefined) this.enroll(e); else { e.me = true; e.cool = 1e9; e.lock = 0; e.ctxOn = null; this.players.push(e); } // 斷線又回來的，分數接著算
  }
  quit(e) {
    e.me = false; e.cool = this.rand(3, 8); e.aware = 0; e.lock = 0; e.call = false; e.net = null; this.players = this.players.filter((p) => p !== e); const b = this.boss; if (b.who === e) { b.who = null; if (!this.hunt) { b.st = 'look'; b.timer = 1; b.act = 0; } }
    if (e.sit && !e.ctxOn) { e.state = 'work'; e.kind = null; } else { if (e.sit) Object.assign(e, { sit: false }, standPoint({ sx: e.x, sz: e.z, yaw: e.yaw })); this.goBack(e, 1.4); } e.ctxOn = null;
  }
  swap(human) { // 老闆換人當
    const b = this.boss, was = this.cfg.events; this.hunt = human; this.cfg = { ...setup(human, this.level), events: was }; this.jury = []; Object.assign(b, { act: 0, crouch: false, who: null, path: null, net: null, v: 0, noise: 0 });
    if (human) { if (b.st === 'sit') Object.assign(b, standPoint(SEATS.find((s) => s.boss))); b.st = 'play'; } else { b.st = 'look'; b.timer = 1; for (const p of this.players) p.sinceVisit = this.cfg.visit - this.rand(...this.cfg.first); }
  }
  emit(t, o = {}) { super.emit(t, o); if (WIRE[t]) this.tell(t, o); }
  tell(t, o) { const [c, ...f] = WIRE[t]; this.wire.push({ left: 3, s: [++this.no % 4096, c, ...f.map((k) => (BIT.has(k) ? (o[k] ? 1 : 0) : o[k] ?? ''))].join() }); } // 連送三次，漏一次也不會不見
  talk(o, list, t = 2.2, wait = 0) { super.talk(o, list, t, wait); this.tell('say', { id: o === this.boss ? 'boss' : o.id, say: o.say, len: t, wait }); }

  step(dt, input = {}) {
    if (this.over) return; this.t += dt; this.left = Math.max(0, this.left - dt); this.stepEvent(dt); const b = this.boss;
    if (this.hunt) { if (this.me === b) this.stepBossPlayer(dt, input); else this.stepBossFar(dt); b.sorry = Math.max(0, (b.sorry || 0) - dt); if (b.sayT > 0) b.sayT -= dt; this.settle(dt); } else this.stepBossAI(dt);
    for (const p of this.players) { if (p === this.me) this.stepMe(dt, input, p); else this.stepFar(dt, p); if (p.state === 'slack') p.hot = this.t; if (this.hunt) this.act(dt, p); }
    this.stepStaff(dt); if (this.hunt) for (const e of this.staff) if (e.state === 'slack' || e.state === 'hide') e.away = this.t; if (this.me === b) this.findTarget(); if (this.left <= 0) this.finish(true);
  }
  out() { /* 連線時不會出局 */ }
  busted(p) { if (this.hunt) p.sus = 0.95; else super.busted(p); } // 真人老闆要自己動手抓，眼睛只是提醒
  idle(p) { if (this.hunt) { p.work = 35; this.emit('call', { who: p.id }); } else super.idle(p); } // 工作沒進度：真人老闆會收到通知
  scold(e, t, cool) { super.scold(e, t, cool); if (e.me) { e.lock = 2; e.kind = null; e.strikes++; e.sus = 0; } }
  act(dt, p) { // 真人員工看起來和電腦員工一樣有警覺圈圈和聲音，老闆才分不出來
    if (p.state !== 'slack') { p.aware = 0; p.cue = 1.6; return; } const d = dist(p, this.boss), up = this.alarm(p, KINDS[p.kind], d, this.cfg.see, this.cfg.hear); p.aware = up ? Math.min(0.92, p.aware + up * dt) : Math.max(0, p.aware - 0.22 * dt);
    if ((p.cue -= dt) <= 0) { p.cue = this.rand(2.6, 4.2); if (d < 9.5) this.emit('cue', { id: p.id, kind: p.kind }); }
  }
  // 抓人先等一下再判定：放開的訊息還在路上的話，算他收得快
  judge(e) { this.jury.push({ e, t: LIVE.wait, was: e.state }); }
  settle(dt) {
    for (const j of this.jury) if ((j.t -= dt) <= 0) {
      const { e, was } = j, b = this.boss; if (e.state === 'scold') continue;
      if (e.me && !(was === 'slack' && e.state === 'slack') && (was !== 'work' || e.state !== 'work' || this.t - (e.hot ?? -9) < LIVE.mercy + LIVE.wait)) { this.emit('near', { id: e.id }); continue; }
      if (!e.me && !['slack', 'hide'].includes(e.state) && this.t - (e.away ?? -9) < LIVE.mercy + LIVE.wait) { this.emit('near', { id: e.id }); continue; } // 電腦同事剛收手也一樣，不算冤枉
      const n = this.wrong; super.judge(e); if (this.wrong === n) b.act = LIVE.scold; else { b.act = b.sorry = LIVE.sorry; this.talk(b, SORRY, LIVE.sorry, 0.3); }
    }
    this.jury = this.jury.filter((j) => j.t > 0);
  }

  // ── 別人的操作 ──
  feed(id, s) {
    const e = id === 'boss' ? this.boss : this.byId[id], r = new Tape(s); if (!e || (id !== 'boss' && !e.me) || s.length < 7) return; const n = { ...r.at(), t: this.t }, f = r.one(), k = r.one();
    if (id !== 'boss') { Object.assign(n, { sit: !!(f & 1), desk: !!(f & 2), state: STATES[f >> 2], kind: K[k] }); if (!['work', 'slack', 'hide'].includes(n.state) || (n.state !== 'work' && !n.kind)) return; e.net = n; return; }
    if (!this.hunt || s.length < 9) return; Object.assign(n, { crouch: !!f, v: k / 10, grab: r.one(), who: r.one() }); const old = e.net; e.net = n; if (old && old.grab !== n.grab) { const q = this.staff[n.who]; e.act = 0.6; if (q && q.state !== 'scold' && dist(n, q) < REACH + 1.2) { e.act = 1.25; e.yaw = Math.atan2(q.x - n.x, q.z - n.z); this.judge(q); } }
  }
  near(o, n, dt) { const far = dist(o, n) > 2.5, k = far ? 1 : Math.min(1, dt * 14); o.x += (n.x - o.x) * k; o.z += (n.z - o.z) * k; o.yaw = wrap(o.yaw + wrap(n.yaw - o.yaw) * k); }
  stepBossFar(dt) { const b = this.boss, n = b.net; b.act = Math.max(0, b.act - dt); this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; if (!n) return; if (b.act <= 0.4) this.near(b, n, dt); b.crouch = n.crouch; b.v = n.v; b.noise = b.crouch ? (b.v > 0.3 ? 0.8 : 0) : b.v / 2.75 * 4.3; }
  stepFar(dt, p) {
    p.head *= 1 - Math.min(1, dt * 6); if (!this.free(dt, p)) return; const n = p.net;
    if (n) {
      const on = this.t - n.t < 4, x = p.x, z = p.z; p.state = on ? n.state : 'work'; p.kind = p.state === 'work' ? null : n.kind; p.sit = n.sit; p.ctxOn = n.sit && !n.desk; // 四秒沒消息就當作他停手了
      if (n.sit && n.desk) this.sitDown(p); else { this.near(p, n, dt); p.v = n.sit ? 0 : Math.hypot(p.x - x, p.z - z) / dt; }
    }
    this.feel(dt, p);
  }

  // ── 廣播 ──
  snap() {
    const b = this.boss, w = b.who ? this.staff.indexOf(b.who) : 63; let s = two(this.t * TICK) + one(this.ev ? (this.dark ? 1 : 2) : 0) + at(b) + one((b.head + 2) * 16) + one(BOSS.indexOf(b.st)) + one((b.crouch ? 1 : 0) + (b.act > 0 ? 2 : 0) + (b.sorry > 0 ? 4 : 0)) + one(w) + one(b.v * 10);
    for (const e of this.staff) {
      const desk = e.sit && !e.ctxOn, busy = (e.state === 'slack' || e.state === 'hide') && e.kind; s += one((e.sit ? 1 : 0) + (desk ? 2 : 0) + (e.paper ? 4 : 0) + STATES.indexOf(e.state) * 8);
      if (busy) s += one(K.indexOf(e.kind)) + one((e.head + 2) * 16) + (this.hunt ? one(e.aware * 63) : ''); if (!desk) s += at(e);
    }
    s += one(this.players.length); for (const p of this.players) s += one(this.staff.indexOf(p)) + two(p.fun * 4) + one(p.work * 0.63) + one(p.sus * 63) + one(p.caught);
    const ev = this.wire.map((x) => (x.left--, x.s)); this.wire = this.wire.filter((x) => x.left > 0); return `${s}|${ev.join(';')}`;
  }
  // 結算：誰被抓幾次、真人的摸魚值、老闆的成績
  report() { return { hit: Object.fromEntries(this.staff.filter((e) => e.caught).map((e) => [e.id, e.caught])), fun: Object.fromEntries(this.players.map((p) => [p.id, Math.round(p.fun)])), boss: this.hunt ? [this.caught, this.wrong] : null }; }
  board() { return board(this.players); }
}

const LAG = 0.14; // 別人的畫面慢一點播，網路偶爾塞車才不會一頓一頓
export class Mirror extends Sim {
  constructor({ me, hunt, level = 0, favs = {} }) {
    super(base(me, hunt, level, favs, 1)); this.live = true; this.level = level; this.len = this.left = LIVE.len; this.hearts = Infinity; this.snaps = []; this.rt = null; this.age = 0; this.last = -1; this.grabs = 0; this.aim = 63; this.stats = {}; this.fix = 0;
    for (const e of this.staff) Object.assign(e, { state: 'work', kind: null }); if (this.me !== this.boss) this.me.coughCd = 1e9;
  }
  get quiet() { return this.snaps.length ? this.age : 0; } // 多久沒收到畫面
  // 收到一格畫面
  feed(str) {
    const [s, ev] = str.split('|'), r = new Tape(s), o = { t: r.two() / TICK }; if (this.snaps.length && o.t < this.snaps.at(-1).t) return; o.ev = r.one(); o.boss = { ...r.at(), head: r.one() / 16 - 2, st: BOSS[r.one()] }; const f = r.one(); Object.assign(o.boss, { crouch: !!(f & 1), act: !!(f & 2), sorry: !!(f & 4), who: r.one(), v: r.one() / 10 }); const hunt = o.boss.st === 'play';
    o.staff = this.staff.map((e) => { const c = r.one(), q = { sit: !!(c & 1), desk: !!(c & 2), paper: !!(c & 4), state: STATES[c >> 3], kind: null, head: 0, aware: 0 }; if (q.state === 'slack' || q.state === 'hide') { q.kind = K[r.one()]; q.head = r.one() / 16 - 2; if (hunt) q.aware = r.one() / 63; } return Object.assign(q, q.desk ? { x: e.seat.sx, z: e.seat.sz, yaw: e.seat.yaw } : r.at()); });
    this.stats = {}; for (let n = r.one(); n > 0; n--) this.stats[this.staff[r.one()]?.id] = { fun: r.two() / 4, work: r.one() / 0.63, sus: r.one() / 63, caught: r.one() };
    if (hunt !== this.hunt) { this.hunt = hunt; this.cfg = setup(hunt, this.level); if (!hunt) this.emit('swap'); }
    this.snaps.push(o); if (this.snaps.length > 12) this.snaps.shift(); this.age = 0; for (const x of ev ? ev.split(';') : []) this.hear(x.split(','));
  }
  hear([no, c, ...v]) {
    no = +no; if (this.last >= 0 && ((no - this.last + 4096) % 4096 > 2048 || no === this.last)) return; this.last = no; const [t, f] = READ[c] || []; if (!t) return; const o = Object.fromEntries(f.map((k, i) => [k, NUM.has(k) ? +v[i] : BIT.has(k) ? v[i] === '1' : v[i]])), e = o.id === 'boss' ? this.boss : this.byId[o.id], b = this.boss;
    if (t === 'say') { if (e) { e.say = o.say; e.sayMax = o.len; e.sayT = o.len + o.wait; } return; } if (t === 'cough' && e) e.coughT = 1.2;
    if (t === 'wrong') { if (e) e.huff = 2.2; this.wrong++; if (this.me === b) b.act = b.sorry = LIVE.sorry; } if (t === 'catch') { this.caught++; this.log.push({ id: o.id, kind: o.kind }); if (e === this.me) this.jail(2); if (this.me === b) b.act = LIVE.scold; }
    if (t === 'strike' && o.who === this.me.id) this.jail(2.4); this.emit(t, o);
  }
  jail(t) { const p = this.me; Object.assign(p, { lock: t, state: 'scold', kind: null, sus: 0 }); this.fix = t + 1; }
  busted() { /* 由開房的人判定 */ } idle() { /* 同上 */ } out() { /* 同上 */ }
  judge(e) { this.grabs = (this.grabs + 1) % 64; this.aim = this.staff.indexOf(e); }

  step(dt, input = {}) {
    if (this.over || !this.snaps.length) return; const S = this.snaps, L = S.at(-1), b = this.boss, me = this.me; this.age += dt; this.t = L.t + Math.min(this.age, 0.5); this.left = Math.max(0, this.len - this.t); this.dark = L.ev === 1; this.ev = L.ev ? { type: this.dark ? 'dark' : 'tea' } : null;
    const goal = L.t + Math.min(this.age, 0.25) - LAG; if (this.rt === null || Math.abs(goal - this.rt) > 0.6) this.rt = goal; else this.rt += dt * (1 + clamp((goal - this.rt) * 2, -0.3, 0.3));
    let i = S.length - 1; while (i > 0 && S[i - 1].t >= this.rt) i--; const q = S[i], p = S[Math.max(0, i - 1)], u = q === p ? 1 : clamp((this.rt - p.t) / (q.t - p.t || 1), 0, 1), mix = (o, m, n) => { const jump = dist(m, n) > 1.6; o.x = jump ? n.x : m.x + (n.x - m.x) * u; o.z = jump ? n.z : m.z + (n.z - m.z) * u; o.yaw = wrap(m.yaw + wrap(n.yaw - m.yaw) * u); o.head = m.head + (n.head - m.head) * u; };
    if (me !== b) { const n = q.boss; mix(b, p.boss, n); b.st = n.st; b.crouch = n.crouch; b.v = n.v; b.act = n.act ? 1 : 0; b.sorry = n.sorry ? 1 : 0; b.who = this.staff[L.boss.who] || null; b.noise = b.crouch ? (b.v > 0.3 ? 0.8 : 0) : b.v / 2.75 * 4.3; } else b.sorry = Math.max(0, (b.sorry || 0) - dt);
    if (b.sayT > 0) b.sayT -= dt;
    this.staff.forEach((e, k) => {
      for (const f of ['huff', 'sayT', 'sweat', 'smug']) if (e[f] > 0) e[f] -= dt; if (e === me) return; const m = p.staff[k], n = q.staff[k], was = e.state, x = e.x, z = e.z; mix(e, m, n); e.sit = n.sit; e.state = n.state; e.kind = n.kind; e.paper = n.paper; e.aware = n.aware; e.v = e.sit ? 0 : Math.hypot(e.x - x, e.z - z) / dt;
      if (was === 'scold' && e.state === 'work') e.sweat = 6; if (was === 'hide' && e.state === 'work') e.smug = 1.4;
    });
    if (me === b) { this.stepBossPlayer(dt, input); this.findTarget(); return; }
    this.fix -= dt; if (me.lock <= 0 && this.fix <= 0 && L.staff[this.staff.indexOf(me)].state === 'scold') this.jail(1); // 被抓的通知漏掉時補上
    this.stepMe(dt, input, me); const s = this.stats[me.id]; if (s) { const k = Math.min(1, dt * 5); me.fun += (s.fun - me.fun) * k; me.work += (s.work - me.work) * k; me.sus += (s.sus - me.sus) * Math.min(1, dt * 14); me.caught = me.strikes = s.caught; }
  }
  // 自己的動作，傳給開房的人
  pack() {
    const m = this.me; if (m === this.boss) return at(m) + one(m.crouch ? 1 : 0) + one(m.v * 10) + one(this.grabs) + one(this.aim);
    const st = m.state === 'scold' ? 'work' : m.state; return at(m) + one((m.sit ? 1 : 0) + (m.sit && !m.ctxOn ? 2 : 0) + STATES.indexOf(st) * 4) + one(Math.max(0, K.indexOf(m.kind)));
  }
  settle(r) { for (const e of this.staff) e.caught = r.hit?.[e.id] || 0; this.ends = Object.entries(r.fun || {}).filter(([id]) => this.byId[id]).map(([id, fun]) => ({ id, fun, caught: this.byId[id].caught })); if (r.boss) [this.caught, this.wrong] = r.boss; this.finish(true); }
  board() { return board(this.ends || []); }
}
