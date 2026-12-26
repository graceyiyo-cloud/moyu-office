// 遊戲規則，不碰畫面。畫面每格呼叫 step(dt, input)，再讀 boss、staff、events。
import { SEATS, SPOTS, PRINTS, PATROL, seatById, clamp, wrap, dist, collide, sight, findPath, wayFrom, standPoint } from './layout.js';
import { KINDS, SEAT_KINDS, DAYS, DAY_LEN, OVER_LEN, OVER_ADD, REACH, BOSSES, STAFF_LEN, WORK, FEEL, PAY, AWAY, SAY, OOPS, YELL, favDefault } from './data.js';

const D = Math.PI / 180, SIT_EYE = 1.2, STAND_EYE = 1.6, CROUCH = 0.92;
const rngOf = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ang = (o, p) => wrap(Math.atan2(p.x - o.x, p.z - o.z) - o.yaw - (o.head || 0));
const turn = (o, to, max) => { const d = wrap(to - o.yaw); o.yaw = wrap(o.yaw + clamp(d, -max, max)); return Math.abs(d); };

export class Sim {
  constructor({ mode, level = 0, seat = null, seed = Date.now(), favs = {}, hunt = mode === 'boss', cfg = hunt ? DAYS[level] : BOSSES[level] }) { // favs：分機 → 愛做的事；hunt：老闆是真人
    this.hunt = hunt; this.players = []; // 真人員工，連線時會有好幾個
    this.mode = mode; this.level = level; this.rng = rngOf(seed); this.t = 0; this.events = []; this.over = null;
    this.cfg = cfg; this.len = hunt ? (cfg.over ? OVER_LEN : DAY_LEN) : STAFF_LEN; this.left = this.len;
    const bs = seatById.boss;
    this.boss = { x: bs.sx, z: bs.sz, yaw: bs.yaw, head: 0, crouch: false, v: 0, noise: 0, st: 'sit', timer: 3, path: null, act: 0, say: '', sayT: 0, sayMax: 0 };
    this.staff = SEATS.filter((s) => !s.vacant && !s.boss).map((s) => ({
      id: s.id, seat: s, x: s.sx, z: s.sz, yaw: s.yaw, head: 0, sit: true, state: 'work', kind: null, last: null, timer: 0, aware: 0, cool: 1 + this.rng() * 6, v: 0, caught: 0, glance: 2 + this.rng() * 4, path: null, partner: null, fresh: 0,
      fav: favs[s.id] || favDefault(s.id), say: '', sayT: 0, sayMax: 0, cue: 0, paper: false,
    }));
    this.byId = Object.fromEntries(this.staff.map((e) => [e.id, e]));
    this.score = 0; this.hearts = 3; this.combo = 0; this.comboT = 0; this.caught = 0; this.wrong = 0; this.log = []; this.target = null; this.aimT = -9;
    this.ev = null; this.evI = 0; this.dark = false; this.errT = 5;
    if (hunt) Object.assign(this.boss, standPoint(bs), { st: 'play' });
    this.me = mode === 'boss' ? this.boss : this.enroll(this.byId[seat] || this.staff[0]);
  }
  // 這個位子由真人來坐：摸魚值、工作、起疑、警告都記在自己身上。tired 是每一招還剩幾成新鮮
  enroll(e) {
    e.me = true; e.cool = 1e9; if (!this.players.includes(e)) this.players.push(e);
    return Object.assign(e, { sus: 0, fun: 0, work: WORK.start, tired: {}, strikes: 0, awayT: 0, lock: 0, standT: 0, home: false, held: false, sinceVisit: this.cfg.visit ? this.cfg.visit - this.rand(...this.cfg.first) : 0, call: false, seen: false, rise: false, ctx: null, ctxOn: false, funBy: {}, coughCd: 0 });
  }
  emit(t, o = {}) { this.events.push({ t, ...o }); }
  rand(a, b) { return a + (b - a) * this.rng(); }
  pick(a) { return a[(this.rng() * a.length) | 0]; }
  get vis() { return this.dark ? 0.45 : 1; }
  // 頭上冒一句話；wait 秒後才出現，讓「抓到」的印章先跳完
  talk(o, list, t = 2.2, wait = 0) { o.say = this.pick(list); o.sayMax = t; o.sayT = t + wait; }

  // ── 感知 ──
  sees(o, eye, p, h, fov, range) {
    const d = dist(o, p); if (d > range * this.vis) return false;
    if (d > 0.5 && Math.abs(ang(o, p)) > fov * D) return false;
    return sight(o.x, o.z, eye, p.x, p.z, h);
  }
  bossEye() { return this.boss.crouch ? CROUCH : this.boss.st === 'sit' ? SIT_EYE : STAND_EYE; }
  // 老闆看不看得出這個人在偷懶
  exposed(e) {
    const b = this.boss, k = KINDS[e.kind]; if (!k) return false;
    if (!sight(b.x, b.z, this.bossEye(), e.x, e.z, k.h)) return false;
    if (k.back && e.sit) { const a = Math.abs(wrap(Math.atan2(b.x - e.x, b.z - e.z) - e.yaw)); if (a < 80 * D) return false; }
    return true;
  }
  staffSeesBoss(e, range = 8) { const k = KINDS[e.kind]; return this.sees(e, e.sit ? SIT_EYE : STAND_EYE, this.boss, this.boss.crouch ? CROUCH : this.boss.st === 'sit' ? SIT_EYE : STAND_EYE, k ? k.fov : 85, range); }

  // ── 主迴圈 ──
  step(dt, input = {}) {
    if (this.over) return;
    this.t += dt; this.left = Math.max(0, this.left - dt);
    this.stepEvent(dt);
    if (this.hunt) this.stepBossPlayer(dt, input); else { this.stepBossAI(dt); this.stepMe(dt, input); }
    this.stepStaff(dt);
    if (this.over) return;
    if (this.mode === 'boss') {
      this.findTarget();
      if (this.left <= 0) this.finish(this.cfg.over || this.caught >= this.cfg.goal);
    } else if (this.fun >= this.cfg.goal) this.finish(true); else if (this.left <= 0) this.finish(false, 'time');
  }
  finish(win, why = '') {
    let stars = 0;
    if (this.mode === 'boss') { if (win && !this.cfg.over) stars = 1 + (this.caught >= this.cfg.goal + 3 ? 1 : 0) + (this.wrong === 0 ? 1 : 0); } else if (win) stars = 3 - this.strikes;
    this.over = { win, why, stars }; this.emit('end', this.over);
  }

  // 當日薪水排名，高的在前，同薪水排同一名：[{ pay, ids }]
  payroll() { const m = {}; for (const e of this.staff) (m[Math.max(0, PAY.day - PAY.cut * e.caught)] ||= []).push(e.id); return Object.entries(m).map(([pay, ids]) => ({ pay: +pay, ids: ids.sort() })).sort((a, b) => b.pay - a.pay); }

  stepEvent(dt) {
    const c = (this.cfg.events || [])[this.evI]; this.dark = false;
    if (!c) return;
    if (!this.ev) { if (this.t < c[1] * this.len) return; this.ev = { type: c[0], left: c[2] }; this.emit('event', { type: c[0], on: true }); if (c[0] === 'tea') this.startTea(); }
    const ev = this.ev; ev.left -= dt; this.dark = ev.type === 'dark';
    if (ev.left <= 0) {
      if (ev.type === 'tea') for (const e of this.staff) if (e.tea && !e.me) { e.tea = false; if (e.state !== 'scold') this.goBack(e, 1.5); }
      this.dark = false; this.ev = null; this.evI++; this.emit('event', { type: ev.type, on: false });
    }
  }
  startTea() {
    const spots = SPOTS.filter((s) => s.kind === 'dessert'); const keep = this.players.length ? 2 : 0, pool = this.staff.filter((e) => !e.me && e.state === 'work').sort(() => this.rng() - 0.5).slice(0, spots.length - keep); // 留兩個位置給玩家
    pool.forEach((e, i) => { e.tea = true; this.send(e, spots[keep && i > 1 ? i + 1 : i], 1.3); });
  }

  // ── 玩家當老闆 ──
  move(o, input, dt, vmax, skip) {
    let mx = input.mx || 0, mz = input.mz || 0; const m = Math.hypot(mx, mz); if (m > 1) { mx /= m; mz /= m; }
    const k = Math.min(1, dt * 12); o.vx = (o.vx || 0) + (mx * vmax - (o.vx || 0)) * k; o.vz = (o.vz || 0) + (mz * vmax - (o.vz || 0)) * k;
    const px = o.x, pz = o.z; o.x += o.vx * dt; o.z += o.vz * dt; collide(o, 0.24, skip);
    o.v = Math.hypot(o.x - px, o.z - pz) / dt; if (m > 0.08) turn(o, Math.atan2(mx, mz), 11 * dt);
  }
  stepBossPlayer(dt, input) {
    const b = this.boss; b.act = Math.max(0, b.act - dt); this.comboT -= dt; if (this.comboT <= 0) this.combo = 0;
    b.crouch = !!input.sneak;
    if (b.act > 0.4) { b.v = 0; b.vx = b.vz = 0; } else this.move(b, input, dt, b.crouch ? 1.45 : 2.75);
    b.noise = b.crouch ? (b.v > 0.3 ? 0.8 : 0) : b.v / 2.75 * 4.3;
    if (input.grab && b.act <= 0) this.grab();
  }
  // 在不在老闆地上那個圈裡；只有柱子和比人高的櫃子擋得住
  inReach(e) { const b = this.boss, d = dist(b, e); return d <= REACH && (d < 1.9 || sight(b.x, b.z, STAND_EYE, e.x, e.z, STAND_EYE)); }
  // 圈裡偷懶的人都抓得到，近的、面前的優先；沒有人偷懶才會對到身邊在工作的人
  findTarget() {
    const b = this.boss; let best = null, bs = 1e9;
    if (b.act <= 0.3) for (const e of this.staff) {
      if (e.state === 'scold') continue; const d = dist(b, e), a = Math.abs(ang(b, e)), busy = e.state === 'slack' || e.state === 'hide';
      if (busy ? !this.inReach(e) : d > 1.75 || (a > 85 * D && d > 0.9) || !sight(b.x, b.z, b.crouch ? 1.15 : STAND_EYE, e.x, e.z, SIT_EYE)) continue;
      const s = d + a * 0.75 - (busy ? 20 : 0) - (e === this.target ? 0.4 : 0); if (s < bs) { bs = s; best = e; }
    }
    if (bs < 0) this.aimT = this.t; else if (this.t - this.aimT < 0.45) best = null; // 對準的人剛收手，先別跳到旁邊的人身上，不然會抓錯
    this.target = best;
  }
  grab() {
    const b = this.boss, e = this.target; b.act = 0.6;
    if (!e) { this.emit('miss'); return; }
    b.yaw = Math.atan2(e.x - b.x, e.z - b.z); b.act = 1.25; this.judge(e);
  }
  judge(e) {
    if (e.state === 'slack' || e.state === 'hide') {
      this.combo = this.comboT > 0 ? this.combo + 1 : 1; this.comboT = 11; const pts = Math.round(KINDS[e.kind].pts * (1 + 0.25 * (Math.min(this.combo, 5) - 1)) + (e.state === 'hide' ? 50 : 0));
      this.caught++; e.caught++; this.score += pts; this.log.push({ id: e.id, kind: e.kind, t: this.t }); if (this.cfg.over) { this.left = Math.min(60, this.left + Math.max(1.5, OVER_ADD - this.caught * 0.3)); }
      this.emit('catch', { id: e.id, pts, combo: this.combo, kind: e.kind, late: e.state === 'hide' }); this.talk(e, SAY[e.kind], 2.4, 0.45);
      const p = e.partner; this.scold(e, 1.6, 22);
      if (p && p.state === 'slack') p.aware += 0.35;
      for (const o of this.staff) { if (o === e || dist(o, e) > 3.2) continue; if (o.state === 'slack') o.aware += 0.3; else o.cool = Math.max(o.cool, 6); }
    } else { this.wrong++; this.hearts--; this.combo = 0; e.huff = 2.2; this.talk(e, OOPS); e.cool = Math.max(e.cool, 5); this.emit('wrong', { id: e.id, out: !e.sit }); if (this.hearts <= 0) this.finish(false, 'hearts'); }
  }

  // ── 員工（電腦） ──
  scold(e, t, cool) { if (e.partner) { e.partner.partner = null; e.partner = null; } e.state = 'scold'; e.timer = t; e.cool = cool; e.aware = 0; e.v = 0; e.path = null; e.head = 0; }
  standUp(e) { if (!e.sit) return; e.sit = false; Object.assign(e, standPoint(e.seat)); }
  sitDown(e) { const s = e.seat; e.sit = true; e.x = s.sx; e.z = s.sz; e.yaw = s.yaw; e.v = 0; e.path = null; }
  // 離開座位去某個地點
  send(e, goal, speed) { this.standUp(e); e.goal = goal; e.path = findPath(e, goal); e.state = 'walk'; e.speed = speed; e.kind = null; }
  taken(s) { return this.staff.some((o) => (!o.sit && dist(o, s) < 0.6) || (o.state === 'walk' && o.goal === s)); }
  outing() { let n = 0; for (const e of this.staff) if (!e.me && !e.tea && !e.sit && (e.state === 'walk' || e.state === 'slack') && e.goal?.kind !== 'print') n++; return n; }
  goBack(e, speed) { e.state = 'back'; e.kind = null; e.aware = 0; e.speed = speed; e.path = findPath(e, standPoint(e.seat)); }
  follow(o, dt, speed) {
    if (!o.path || !o.path.length) { o.v = 0; return true; }
    const p = o.path[0], d = dist(o, p); if (d < 0.08) { o.path.shift(); return !o.path.length; }
    turn(o, Math.atan2(p.x - o.x, p.z - o.z), 9 * dt); const s = Math.min(d, speed * dt); o.x += (p.x - o.x) / d * s; o.z += (p.z - o.z) / d * s; o.v = speed; return false;
  }
  startSlack(e) {
    if (this.rng() < AWAY.roam && this.outing() < AWAY.out) { const s = SPOTS.filter((p) => p.kind !== 'dessert' && !this.taken(p)); if (s.length) { this.send(e, this.pick(s), 1.25); return; } }
    const near = this.staff.find((o) => o !== e && !o.me && o.sit && o.state === 'work' && o.cool <= 2 && Math.abs(o.yaw - e.yaw) < 0.01 && dist(o, e) < 1.6);
    if (near && this.rng() < 0.3) { for (const [a, b] of [[e, near], [near, e]]) { a.state = 'slack'; a.kind = 'chat'; a.partner = b; a.timer = 13; a.aware = 0; a.fresh = 0; a.cue = this.rand(0.8, 3); } return; }
    let k = e.fav; if (this.rng() > 0.5) do k = this.pick(SEAT_KINDS); while (k === e.last && this.rng() < 0.7);
    if (this.dark && KINDS[k].back) k = 'phone';
    e.state = 'slack'; e.kind = e.last = k; e.timer = this.rand(9, 17); e.aware = 0; e.fresh = 0; e.cue = this.rand(0.8, 3);
  }
  spook(e) { // 發現老闆，收手
    e.state = 'hide'; e.timer = KINDS[e.kind].hide; e.aware = 1; this.emit('alert', { id: e.id });
    const p = e.partner; if (p && p.state === 'slack') p.aware += 0.5;
  }
  alarm(e, k, d, S, H) { // 看到老闆或聽到腳步，警覺每秒增加多少
    const b = this.boss; let up = 0;
    if (k.see && this.staffSeesBoss(e)) up += k.see * S * (0.14 + 2.3 * Math.max(0, 1 - d / 8) ** 1.7) * (b.st === 'sit' ? 0.2 : 1);
    const nr = b.noise * k.hear * H; if (d < nr) up += (1.7 * (1 - d / nr) + 0.5) * H; return up;
  }
  stepStaff(dt) {
    const b = this.boss, cfg = this.cfg, bossMode = this.hunt; const S = bossMode ? cfg.see : 0.9, H = bossMode ? cfg.hear : 0.8;
    let n = 0; for (const e of this.staff) if (!e.me && e.state === 'slack' && !e.tea) n++;
    const want = (bossMode ? cfg.want : 6) + (this.dark ? 4 : 0);
    if (n < want && this.rng() < dt * 0.9) {
      const pool = this.staff.filter((e) => !e.me && e.state === 'work' && e.cool <= 0 && !this.staffSeesBoss(e, 5.5) && dist(e, b) > (bossMode ? 4 : 2.4));
      if (pool.length) this.startSlack(this.pick(pool));
    }
    if ((this.errT -= dt) <= 0) { // 有人去影印，走到比較近的那一台
      this.errT = this.rand(...AWAY.print); const pool = this.staff.filter((e) => !e.me && e.state === 'work' && !(e.huff > 0));
      const at = PRINTS.filter((p) => !this.taken(p)); if (!this.dark && pool.length && at.length) { const e = this.pick(pool); this.send(e, at.sort((p, q) => dist(e, p) - dist(e, q))[0], 1.35); }
    }
    for (const e of this.staff) {
      if (e.huff > 0) e.huff -= dt; if (e.sayT > 0) e.sayT -= dt;
      if (e.me) continue;
      e.cool -= dt;
      switch (e.state) {
        case 'work': e.head *= 1 - Math.min(1, dt * 6); if (cfg.cough) this.maybeCough(e, dt); break;
        case 'slack': {
          const k = KINDS[e.kind]; e.timer -= dt; e.fresh += dt;
          let look = 0;
          if (e.partner) look = clamp(wrap(Math.atan2(e.partner.x - e.x, e.partner.z - e.z) - e.yaw), -1.35, 1.35);
          else if (cfg.glance && e.kind !== 'nap') { e.glance -= dt; if (e.glance < 0) { if (e.glance < -0.75) { e.glance = this.rand(4, 9) / cfg.glance; e.side = 0; } else { e.side ||= this.rng() < 0.5 ? -1 : 1; look = e.side * 1.75; } } }
          e.head += (look - e.head) * Math.min(1, dt * 9);
          const d = dist(e, b), up = this.alarm(e, k, d, S, H);
          e.aware = up ? e.aware + up * dt : Math.max(0, e.aware - 0.22 * dt);
          if (e.fresh < 0.8) e.aware = Math.min(e.aware, 0.6);
          if (bossMode && (e.cue -= dt) <= 0) { e.cue = this.rand(2.6, 4.2); if (d < 9.5) this.emit('cue', { id: e.id, kind: e.kind }); }
          if (e.aware >= 1) this.spook(e);
          else if (e.timer <= 0 && !e.tea) { if (e.partner) e.partner.partner = null; e.partner = null; e.cool = this.rand(4, 10); if (e.sit) { e.state = 'work'; e.kind = null; } else this.goBack(e, 1.3); }
          break;
        }
        case 'hide': e.timer -= dt; if (e.timer <= 0) { e.partner = null; e.cool = this.rand(6, 11); e.aware = 0; if (e.sit) { e.state = 'work'; e.kind = null; e.smug = 1.4; } else { e.tea = false; this.goBack(e, 2.3); } } break;
        case 'scold': e.timer -= dt; if (!e.sit) turn(e, Math.atan2(b.x - e.x, b.z - e.z), 6 * dt); if (e.timer <= 0) { e.kind = null; e.tea = false; if (e.sit) { e.state = 'work'; e.sweat = 6; } else this.goBack(e, 1.9); } break;
        case 'walk': if (e.huff > 0) { e.v = 0; break; }
          if (this.follow(e, dt, e.speed)) {
            const g = e.goal; if (this.players.some((p) => !p.sit && dist(p, g) < 0.5)) { this.goBack(e, 1.3); break; } // 被玩家佔走
            Object.assign(e, { x: g.x, z: g.z, yaw: g.yaw, v: 0, aware: 0, fresh: 0, cue: this.rand(0.8, 3) });
            if (g.kind === 'print') { e.state = 'print'; e.timer = this.rand(3.5, 5.5); } else { e.state = 'slack'; e.kind = g.kind; e.timer = e.tea ? 99 : this.rand(9, 15); }
          } break;
        case 'print': if (e.huff > 0) break; e.timer -= dt; if (e.timer <= 0) { this.goBack(e, 1.35); e.paper = true; } break;
        case 'back': if (e.huff > 0) { e.v = 0; break; } if (this.follow(e, dt, e.speed)) { this.sitDown(e); e.state = 'work'; e.paper = false; } break;
      }
      if (e.sweat > 0) e.sweat -= dt; if (e.smug > 0) e.smug -= dt;
    }
  }
  maybeCough(e, dt) {
    e.cough = (e.cough || 0) - dt; if (e.cough > 0 || dist(e, this.boss) > 3.6) return; if (this.rng() > dt * 1.5) return;
    if (!this.staffSeesBoss(e, 3.6)) return; e.cough = 12; if (this.rng() > this.cfg.cough) return;
    this.emit('cough', { id: e.id }); e.coughT = 1.2;
    for (const o of this.staff) if (o.state === 'slack' && !o.me && dist(o, e) < 3.4) o.aware += o.kind === 'nap' ? 0.25 : o.kind === 'video' ? 0.05 : 0.32;
  }

  // ── 電腦老闆 ──
  go(to, st) { const b = this.boss; if (b.st === 'sit') Object.assign(b, standPoint(seatById.boss)); b.path = findPath(b, to); b.st = st; b.goal = to; b.head = 0; b.soft = b.due = false; }
  nextPatrol() {
    const b = this.boss, c = this.cfg, late = this.players.reduce((a, p) => (p.sinceVisit > (a ? a.sinceVisit : c.visit) ? p : a), null);
    if (late) { this.go(late.sit ? standPoint(late.seat) : late, 'go'); b.due = true; late.sinceVisit = 0; return; }
    if (this.trips-- <= 0) { this.trips = 2 + (this.rng() * 4 | 0); this.go(standPoint(seatById.boss), 'home'); return; }
    const opts = PATROL.filter((p) => dist(p, b) > 3 && dist(p, b) < 11); this.go(this.pick(opts.length ? opts : PATROL), 'go');
  }
  answer() { const p = this.players.find((q) => q.call); if (!p) return false; p.call = false; this.go(standPoint(p.seat), 'call'); this.boss.who = p; return true; } // 有人工作沒進度，過去找他
  stepBossAI(dt) {
    const b = this.boss, c = this.cfg, me = b.who ||= this.players[0]; b.noise = b.v / 2.75 * 3.1; for (const p of this.players) { p.sinceVisit += dt; if (dist(b, p) < 2.6) p.sinceVisit = 0; } b.act = Math.max(0, b.act - dt); if (b.sayT > 0) b.sayT -= dt;
    if (this.trips === undefined) this.trips = 3;
    // 看到別的員工偷懶就過去，專程來看玩家時（due）不分心
    if (b.st === 'go' || b.st === 'look' || b.st === 'home') {
      if (!b.due) for (const e of this.staff) if (!e.me && e.state === 'slack' && e.fresh > 1.2 && dist(e, b) < 5 && this.sees(b, STAND_EYE, e, KINDS[e.kind].h, c.fov * 0.7, 5) && this.exposed(e) && this.rng() < dt * 1.4) { b.prey = e; this.go(e.sit ? standPoint(e.seat) : e, 'chase'); break; }
      this.answer(); const q = this.players.reduce((a, p) => (p.seen && p.sus > (a ? a.sus : 0.4) ? p : a), null);
      if (q) { b.who = q; b.st = 'stare'; b.timer = 2.4; b.v = 0; }
    }
    switch (b.st) {
      case 'sit': b.v = 0; b.timer -= dt; b.head = Math.sin(this.t * 0.9) * 0.6; if (!this.answer() && b.timer <= 0) this.nextPatrol(); break;
      case 'go': b.head = Math.sin(this.t * 1.7) * 0.45;
        if (c.turn && !b.spun && b.path && b.path.length && this.rng() < dt * c.turn * 0.22) { b.st = 'spin'; b.timer = 1.1; b.back = wrap(b.yaw + Math.PI); b.v = 0; b.head = 0; b.spun = true; break; }
        if (this.follow(b, dt, c.walk)) { b.st = 'look'; b.timer = this.rand(0.9, 2); b.spun = false; } break;
      case 'spin': b.v = 0; turn(b, b.back, 9 * dt); b.timer -= dt; if (b.timer <= 0) b.st = 'go'; break;
      case 'look': b.v = 0; b.head = Math.sin(this.t * 2.6) * 1.1; b.timer -= dt; if (b.timer <= 0) this.nextPatrol(); break;
      case 'home': b.head = Math.sin(this.t * 1.7) * 0.4; if (this.follow(b, dt, c.walk)) { const s = seatById.boss; Object.assign(b, { x: s.sx, z: s.sz, yaw: s.yaw, st: 'sit', v: 0, timer: this.rand(...c.rest) }); } break;
      case 'chase': { const e = b.prey; b.head = 0; if (e.state !== 'slack' && e.state !== 'hide') { b.st = 'look'; b.timer = 1; break; } const end = this.follow(b, dt, 2.35); if (dist(b, e) < 1.35 || end) { b.v = 0; if (dist(b, e) < 2) { b.yaw = Math.atan2(e.x - b.x, e.z - b.z); e.caught++; this.emit('npc', { id: e.id, kind: e.kind }); this.talk(b, YELL, 1.5); this.talk(e, SAY[e.kind], 1.9, 1.3); this.scold(e, 3.4, 20); b.st = 'scold'; b.timer = 3.4; b.act = 3.4; } else { b.st = 'look'; b.timer = 1; } } break; }
      case 'scold': b.v = 0; b.timer -= dt; turn(b, Math.atan2(b.prey.x - b.x, b.prey.z - b.z), 8 * dt); if (b.timer <= 0) { b.st = 'look'; b.timer = 0.6; } break;
      case 'stare': b.v = 0; b.head = 0; turn(b, Math.atan2(me.x - b.x, me.z - b.z), 6 * dt); b.timer -= dt; if (b.timer <= 0 && (!me || (me.sus < 0.4 && !me.rise))) this.nextPatrol(); break; // 還在他面前摸就不走
      case 'call': b.head = 0; if (this.follow(b, dt, 2.3)) { b.yaw = Math.atan2(me.seat.sx - b.x, me.seat.sz - b.z); if (me.sit && me.state === 'work') { me.work = Math.max(me.work, 38); this.emit('lecture', { who: me.id }); b.st = 'lecture'; b.timer = 2.6; b.act = 2.6; } else this.strike(me.sit ? '' : 'away', me); } break;
      case 'lecture': b.v = 0; b.timer -= dt; if (b.timer <= 0) this.nextPatrol(); break;
      case 'caught': b.v = 0; b.timer -= dt; turn(b, Math.atan2(me.x - b.x, me.z - b.z), 9 * dt); if (b.timer <= 0) { this.trips = 0; b.st = 'stare'; b.timer = FEEL.glare; b.soft = true; } break;
    }
  }
  strike(why, me) {
    const b = this.boss; b.who = me; this.talk(b, YELL, 1.6); this.talk(me, SAY[why === 'away' ? 'away' : me.kind] || SAY.away, 2, 0.7); me.strikes++; me.caught++; me.sus = 0; me.lock = 2.4; me.state = 'scold'; me.kind = null; b.st = 'caught'; b.timer = 2.4; b.act = 2.4; b.v = 0; me.work = Math.max(me.work, 40); me.call = false; me.sinceVisit = -6;
    this.log.push({ id: me.id, t: this.t }); this.emit('strike', { why, n: me.strikes, who: me.id }); if (me.strikes >= 3) this.out(me);
  }

  out() { this.finish(false, 'strikes'); } // 滿三張警告

  // ── 玩家當員工 ──
  findCtx(me) {
    if (me.sit) return null; let best = null, bd = 1e9;
    const put = (o, d) => { if (d < bd) { bd = d; best = o; } };
    const ds = Math.hypot(me.x - me.seat.sx, me.z - me.seat.sz); if (ds < 1.15) put({ kind: 'sit', n: '坐下' }, ds - 0.4);
    for (const s of SPOTS) { const d = dist(me, s); if (d < 0.75 && !this.staff.some((o) => o !== me && !o.sit && dist(o, s) < 0.5)) put({ kind: s.kind, n: KINDS[s.kind].n, x: s.x, z: s.z, yaw: s.yaw }, d); }
    for (const s of SEATS) if (s.vacant) { const d = Math.hypot(me.x - s.sx, me.z - s.sz); if (d < 1 && !this.staff.some((o) => o !== me && o.sit && o.x === s.sx && o.z === s.sz)) put({ kind: 'nap', n: '躲起來睡', x: s.sx, z: s.sz, yaw: s.yaw, sit: true }, d); }
    for (const e of this.staff) if (!e.me && e.sit && e.state !== 'scold') { const d = dist(me, e); if (d < 1.15) put({ kind: 'chat', n: '聊天', look: e, who: e.id }, d + 0.1); }
    return best;
  }
  stepMe(dt, input, me = this.me) { me.head *= 1 - Math.min(1, dt * 6); if (input.home) this.homeward(me, input); if (this.free(dt, me)) { this.control(dt, input, me); this.feel(dt, me); } }
  // 被罵的時候不能動
  free(dt, me) { if (me.lock <= 0) return true; me.lock -= dt; me.v = 0; if (me.lock <= 0) me.state = 'work'; me.seen = false; return false; }
  // 「回座位」：按一下自己走回去坐下，再按一次或推搖桿就停。按的時候搖桿還沒放開不算，不然一按就取消（held）
  homeward(me, input) { if (me.sit && !me.ctxOn) return; me.home = !me.home; me.path = null; me.held = me.home && Math.hypot(input.mx || 0, input.mz || 0) > 0.2; }
  stroll(dt, me) { me.path ||= wayFrom(me, standPoint(me.seat)); me.vx = me.vz = 0; if (this.follow(me, dt, 2.35)) { this.sitDown(me); me.home = false; me.ctx = null; this.emit('sit', { home: true }); } }
  // 操作：起身、坐下、摸魚、走路
  control(dt, input, me) {
    let mv = Math.hypot(input.mx || 0, input.mz || 0), want = null, ctx = null;
    if (me.held) { if (mv > 0.2) mv = 0; else me.held = false; } if (me.home && mv > 0.45) { me.home = false; me.path = null; }
    if (me.sit && !me.ctxOn) {
      me.standT = mv > 0.45 ? me.standT + dt : 0; if (me.standT > 0.22) { me.standT = 0; me.sit = false; Object.assign(me, standPoint(me.seat)); me.state = 'work'; me.kind = null; this.emit('stand'); }
      else if (input.hold && SEAT_KINDS.includes(input.hold)) want = input.hold;
    } else if (!me.ctxOn) { ctx = me.ctx = this.findCtx(me); if (input.ctx && ctx) { me.home = false; me.path = null; if (ctx.kind === 'sit') { this.sitDown(me); me.state = 'work'; this.emit('sit'); input.ctx = false; me.ctx = null; } else { me.ctxOn = ctx; me.from = { x: me.x, z: me.z }; } } }
    if (me.ctxOn) { ctx = me.ctxOn; if (!input.ctx) { if (ctx.sit) { me.sit = false; Object.assign(me, me.from); } me.ctxOn = null; } else { want = ctx.kind; if (ctx.x !== undefined) { me.x = ctx.x; me.z = ctx.z; me.yaw = ctx.yaw; } if (ctx.look) turn(me, Math.atan2(ctx.look.x - me.x, ctx.look.z - me.z), 9 * dt); me.sit = !!ctx.sit; me.v = 0; } }
    if (want) { if (me.kind !== want || me.state !== 'slack') { me.state = 'slack'; me.kind = want; this.emit('slack', { kind: want }); } }
    else if (me.state === 'slack') { me.state = 'hide'; me.timer = KINDS[me.kind].hide * FEEL.hide; }
    if (me.state === 'hide') { me.timer -= dt; if (me.timer <= 0) { me.state = 'work'; me.kind = null; } }
    if (!me.sit && !me.ctxOn && me.state !== 'hide') { if (me.home) this.stroll(dt, me); else this.move(me, input, dt, 2.35, me.seat.id); } else if (me.sit && !me.ctxOn) me.v = 0;
  }
  // 感受：摸魚值、工作進度、老闆有沒有起疑
  feel(dt, me) {
    const b = this.boss, c = this.cfg, slacking = me.state === 'slack' || me.state === 'hide', atDesk = me.sit && !me.ctxOn, F = me.tired;
    me.awayT = atDesk ? 0 : me.awayT + dt;
    // 摸魚值與工作進度
    for (const k in F) if (k !== me.kind) F[k] = Math.min(1, F[k] + FEEL.rest * dt);
    if (me.state === 'slack') { const k = me.kind, f = F[k] ?? 1; const g = KINDS[k].fun * f * dt; me.fun += g; me.funBy[k] = (me.funBy[k] || 0) + g; const w = SEAT_KINDS.includes(k) ? FEEL : FEEL.away; F[k] = Math.max(w.stale, f - w.tire * dt); }
    me.work = clamp(me.work + (atDesk && !slacking ? WORK.up : -WORK.down) * dt, 0, 100);
    if (me.work <= 0 && !me.call && !['call', 'lecture', 'caught'].includes(b.st)) this.idle(me);
    // 老闆起疑
    const busy = b.st === 'scold' || b.st === 'caught' || b.st === 'lecture';
    const h = slacking ? KINDS[me.kind].h : me.sit ? SIT_EYE : STAND_EYE;
    me.seen = !busy && this.sees(b, this.bossEye(), me, h, c.fov || 62, 9); const d = dist(b, me), r = c.r || 0.8; let up = 0; // 真人老闆沒有設定視野，用一般的
    if (me.seen) { if (slacking && this.exposed(me)) up = r * (0.35 + 1.9 * (1 - d / 9) ** 1.5) * (b.st === 'sit' ? FEEL.desk : b.soft ? FEEL.soft : 1); else if (!atDesk && me.awayT > 9) up = 0.13 * r; }
    me.rise = up > 0; me.sus = up ? me.sus + up * dt : Math.max(0, me.sus - (me.seen ? FEEL.calmSeen : FEEL.calm) * dt);
    if (me.sus >= 1) this.busted(me);
    // 同事打暗號
    me.coughCd -= dt;
    if (slacking && d < 5 && b.v > 0.4 && me.coughCd <= 0) { const o = this.staff.find((e) => !e.me && e.sit && e.state === 'work' && dist(e, me) < 3.2 && this.staffSeesBoss(e, 5)); if (o) { me.coughCd = 9; o.coughT = 1.2; if (this.rng() < 0.65) this.emit('cough', { id: o.id, warn: true, who: me.id }); } }
  }
  idle(me) { me.call = true; me.work = 12; this.emit('call', { who: me.id }); } // 工作沒進度
  busted(me) { this.strike('seen', me); } // 起疑滿了
}
// 單人模式只有一個玩家，畫面直接從 sim 讀他的狀態
for (const [k, f] of Object.entries({ sus: 'sus', fun: 'fun', work: 'work', fresh: 'tired', strikes: 'strikes', awayT: 'awayT', seen: 'seen', ctx: 'ctx', ctxOn: 'ctxOn', funBy: 'funBy', rise: 'rise' })) Object.defineProperty(Sim.prototype, k, { get() { return this.me[f]; }, set(v) { this.me[f] = v; } });
