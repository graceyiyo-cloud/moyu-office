import { Sim } from './sim.js';
import { BossBot } from './bot.js';
import { View } from './view.js';
import { SEATS, CHART, clamp, wrap, dist } from './layout.js';
import { KINDS, SEAT_KINDS, DAYS, BOSSES } from './data.js';
import { HAIR_N, HAIR_NAMES, hash } from './people.js';
import { store, save, STAFF, nameOf, labelOf, setName, setLocal, exportText, importText } from './roster.js';
import { icon } from './icons.js';
import * as snd from './audio.js';

const $ = (s, r = document) => r.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hud = $('#hud'), scrEl = $('#screen'), sheet = $('#sheet'), pad = $('#pad'), stick = $('#stick'), root = document.documentElement;
const touchDev = matchMedia('(pointer:coarse)').matches; if (touchDev) root.classList.add('touch'); else root.classList.add('keys');
let view, sim, bot = null, state = 'home', game = null, paused = false, ended = 0, scale = 1, last = 0;
const inp = { sx: 0, sy: 0, keys: new Set(), sneak: false, shift: false, grab: false, hold: null, ctx: false };

// ── 座位表 ──
function chart(cell, tag = 'button') {
  return `<div class="chart">${SEATS.map((s) => { const [x, y, w, h] = s.chart, c = cell(s) || {}; const st = `left:${(x - CHART.x) / CHART.w * 100}%;top:${(y - CHART.y) / CHART.h * 100}%;width:${w / CHART.w * 100}%;height:${h / CHART.h * 100}%`; const t = s.vacant || s.boss || tag !== 'button' ? 'div' : 'button';
    return `<${t} class="seat ${s.tall ? 'tall' : ''} ${s.vacant ? 'none' : ''} ${s.boss ? 'boss' : ''} ${c.cls || ''}" style="${st}" ${t === 'button' ? `data-seat="${s.id}" aria-label="${esc(labelOf(s.id))}"` : ''}>${s.boss ? '<b>老闆</b>' : s.id === '-' ? '' : `<i>${s.id}</i>`}${s.vacant || s.boss ? '' : `<b>${esc(nameOf(s.id))}</b>`}${c.html || ''}</${t}>`; }).join('')}</div>`;
}
const stars = (n) => [0, 1, 2].map((i) => icon('star').replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('');

// ── 選單 ──
const SCREENS = {
  home: () => `<section class="home"><h1>摸魚辦公室</h1><div class="cells two"><button data-go="boss"><em>抓偷懶</em><b>當老闆</b></button><button data-go="staff"><em>偷偷摸魚</em><b>當員工</b></button></div><div class="row"><button class="pill" data-go="roster">${icon('users')}名單</button><button class="pill" data-act="sound" aria-label="聲音">${icon(store.sound ? 'sound' : 'mute')}</button></div></section>`,
  boss: () => page('今天星期幾', `<div class="cells days">${DAYS.map((d, i) => { const r = store.days[i] || {}; return `<button data-day="${i}"><em>${d.n}</em><b>${d.over ? '不限' : `抓 ${d.goal} 個`}</b><small>${d.note}</small><span class="st">${d.over ? (r.best ? `<small>最多 ${r.best} 個</small>` : '') : stars(r.stars || 0)}</span></button>`; }).join('')}</div>`),
  staff: () => page('坐哪一格', `<div class="cells seg">${BOSSES.map((b, i) => `<button data-boss="${i}" class="${i === (store.lv || 0) ? 'on' : ''}" aria-pressed="${i === (store.lv || 0)}"><b>${b.n}</b><small>${b.note}</small><span class="st">${stars((store.bosses[i] || {}).stars || 0)}</span></button>`).join('')}</div><div class="scroll">${chart((s) => ({ cls: s.id === store.seat ? 'on' : '' }))}</div><button class="go" data-act="work" ${store.seat ? '' : 'disabled'}>${store.seat ? `${esc(labelOf(store.seat))} 上班` : '先選座位'}</button>`),
  roster: () => page('名單', `<div class="scroll">${chart(() => ({}))}</div>`, `<button class="pill" data-act="paste">${icon('paste')}貼上</button><button class="pill" data-act="copy">${icon('copy')}複製</button>`),
};
const page = (t, body, extra = '') => `<section class="page"><div class="head"><button class="ic" data-act="back" aria-label="返回">${icon('back')}</button><h2>${t}</h2>${extra}</div><div class="body">${body}</div></section>`;
function show(s) {
  state = s; const x = $('.scroll', scrEl)?.scrollLeft; scrEl.innerHTML = SCREENS[s] ? SCREENS[s]() : ''; const sc = $('.scroll', scrEl);
  if (sc) { const on = $('.seat.on', sc); sc.scrollLeft = x ?? (on ? on.offsetLeft - sc.clientWidth / 2 + on.offsetWidth / 2 : 0); }
}
function openSheet(html, wide) { sheet.innerHTML = `<div class="card ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; sheet.hidden = false; }
const closeSheet = () => { sheet.hidden = true; sheet.innerHTML = ''; };

// ── 歷史紀錄：首頁 → 選單 → 暫停 → 遊戲，遊戲中按返回一定先暫停 ──
const nav = (s) => { history.pushState({ s }, '', `#${s}`); };
function goTo(s) { nav(s); render(s); }
function render(s) {
  if (s === 'play') { if (game) resume(); else history.back(); return; }
  if (s === 'pause') { if (game && !ended) pause(); else history.back(); return; }
  if (s === 'edit' || s === 'paste') { history.back(); return; }
  closeSheet(); if (game) stopGame(); if (!SCREENS[s]) s = 'home'; show(s);
}
addEventListener('popstate', (e) => { const s = e.state?.s || 'home'; if (!sheet.hidden && (s === 'roster')) { closeSheet(); show('roster'); return; } render(s); });

// ── 遊戲流程 ──
function startGame(mode, level, seat) {
  game = { mode, level, seat }; ended = 0; paused = false; scale = 1; bot = null; closeSheet(); scrEl.innerHTML = ''; state = 'play';
  sim = new Sim({ mode, level, seat }); Object.assign(inp, { sneak: false, shift: false, grab: false, hold: null, ctx: false, sx: 0, sy: 0 }); inp.keys.clear();
  view.begin(sim); hud.hidden = false; $('#lids').className = ''; buildPad(true); buildGoal(); lives(); hudT = {}; snd.unlock(); snd.music(true); snd.play('bell');
  const first = !store.seen[mode]; store.seen[mode] = 1; save();
  toast(first ? (mode === 'boss' ? '從背後靠近，躡腳就不會被聽到' : '按住摸魚，老闆來了就放開') : `${sim.cfg.n}　${sim.cfg.note}`, first ? 4200 : 2200);
}
function begin(mode, level, seat) { nav('pause'); nav('play'); startGame(mode, level, seat); }
function stopGame() { game = null; paused = false; ended = 0; hud.hidden = true; snd.music(false); $('#vig').style.opacity = 0; $('#lids').className = ''; demo(); }
function pause() { paused = true; inp.hold = null; inp.ctx = false; inp.keys.clear(); inp.sx = inp.sy = 0; snd.music(false); $('#lids').className = ''; openSheet(`<h2>休息一下</h2><div class="btns"><button class="go" data-act="resume">${icon('play')}繼續</button><button class="go alt" data-act="again">${icon('again')}重來</button><button class="go alt" data-act="quit">${icon('home')}離開</button></div>`); }
function resume() { paused = false; closeSheet(); snd.unlock(); snd.music(true); }
function finish() {
  const o = sim.over, b = game.mode === 'boss', c = sim.cfg; snd.music(false); let h;
  if (b) {
    const r = store.days[game.level] ||= {}; const rec = c.over && sim.caught > (r.best || 0); r.best = Math.max(r.best || 0, sim.caught); r.stars = Math.max(r.stars || 0, o.stars); save(); const by = {}; for (const l of sim.log) by[l.id] = (by[l.id] || 0) + 1;
    h = `<h2>${o.why === 'hearts' ? '冤枉太多人了' : c.over ? (rec ? '新紀錄' : '下班') : o.win ? '準時下班' : '沒抓夠'}</h2>${c.over ? '' : `<div class="stars">${stars(o.stars)}</div>`}<div class="nums"><div><b>${sim.caught}</b>抓到</div><div><b>${sim.wrong}</b>冤枉</div><div><b>${sim.score}</b>分數</div></div>${chart((s) => ({ html: by[s.id] ? `<em>${by[s.id] > 1 ? by[s.id] : '抓'}</em>` : '' }), 'div')}`;
  } else {
    const r = store.bosses[game.level] ||= {}; r.stars = Math.max(r.stars || 0, o.stars); save(); const top = Object.entries(sim.funBy).sort((x, y) => y[1] - x[1]).slice(0, 4);
    h = `<h2>${o.win ? '摸魚成功' : o.why === 'strikes' ? '被請去會議室' : '今天太認真了'}</h2><div class="stars">${stars(o.stars)}</div>${top.length ? `<div class="list">${top.map(([k, v]) => `<div>${icon(k)}${KINDS[k].n}<b>${Math.round(v)}</b></div>`).join('')}</div>` : ''}`;
  }
  const nx = b && o.win && !c.over && game.level < DAYS.length - 1; snd.play(o.win ? 'win' : 'lose'); history.replaceState({ s: 'result' }, '', '#result');
  openSheet(`${h}<div class="btns ${nx ? '' : 'h'}">${nx ? `<button class="go" data-act="next">${DAYS[game.level + 1].n}</button>` : ''}<button class="go ${nx ? 'alt' : ''}" data-act="again">${icon('again')}再一次</button><button class="go alt" data-act="quit">${icon('home')}離開</button></div>`, b);
}
function demo() { sim = new Sim({ mode: 'boss', level: 0 }); bot = new BossBot(sim, 0.7); view.fps = false; view.begin(sim); view.rig.yaw = 2.7; }

// ── 遊戲中介面 ──
let hudT = {}, toastT;
function toast(t, ms = 1800) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); }
function buildGoal() { const c = sim.cfg; $('#goal').innerHTML = game.mode === 'staff' ? '<div class="meters"><div class="f"><span>摸魚</span><u><s></s></u></div><div class="w"><span>工作</span><u><s></s></u></div></div>' : c.over ? '<div class="count">抓到<b>0</b>個</div>' : `<div class="stamps">${Array.from({ length: c.goal }, (_, i) => `<i>${i + 1}</i>`).join('')}</div>`; $('#eye').innerHTML = icon('eye'); $('#eye').hidden = true; $('#warn').innerHTML = icon('foot'); }
function lives() { $('#lives').innerHTML = game.mode === 'boss' ? [0, 1, 2].map((i) => icon('heart').replace('<svg', `<svg class="${i < sim.hearts ? 'on' : ''}"`)).join('') : [0, 1, 2].map((i) => `<i class="slip ${i < sim.strikes ? 'on' : ''}">${i < sim.strikes ? '警' : ''}</i>`).join(''); }
let padKey = '';
function buildPad(force) {
  const k = game.mode === 'boss' ? 'boss' : sim.me.sit && !sim.ctxOn ? 'sit' : 'up'; if (k === padKey && !force) return; padKey = k; pad.className = k === 'boss' ? '' : `staff ${k}`; hud.classList.toggle('sit', k === 'sit');
  pad.innerHTML = k === 'boss' ? `<button class="act" data-k="sneak" aria-pressed="false">${icon('foot')}躡腳<kbd>Shift</kbd></button><button class="act big idle" data-k="grab">${icon('grab')}抓<kbd>空白鍵</kbd></button>` : k === 'sit' ? `<div class="acts">${SEAT_KINDS.map((s, i) => `<button class="act" data-hold="${s}">${icon(s)}${{ phone: '手機', snack: '零食', shop: '網拍', video: '影片', nap: '睡覺' }[s]}<u><s></s></u><kbd>${i + 1}</kbd></button>`).join('')}</div>` : `<button class="act big ctx" data-k="ctx" disabled></button>`; hudT.ctx = null;
}
const setA = (k, v, f) => { if (hudT[k] !== v) { hudT[k] = v; f(v); } };
function seal(txt, sub, x, y) { const e = document.createElement('div'); e.className = 'seal'; e.style.transform = `translate(${x}px,${y}px)`; e.innerHTML = `<b>${txt}</b>${sub ? `<i>${sub}</i>` : ''}`; document.body.append(e); setTimeout(() => e.remove(), 960); }
function drawHud(mx, mz) {
  const el = sim.len, day = 1 - sim.left / Math.max(el, sim.left), m = Math.floor((9 + day * 9) * 12) * 5;
  setA('t', sim.cfg.over ? Math.ceil(sim.left) : m, (v) => { $('#clock b').textContent = sim.cfg.over ? `${v} 秒` : `${String((v / 60) | 0).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; }); setA('d', Math.round(day * 200), (v) => { $('#clock s').style.transform = `scaleX(${v / 200})`; }); setA('late', sim.left < 12, (v) => $('#clock').classList.toggle('late', v));
  if (game.mode === 'boss') {
    setA('n', sim.caught, (v) => { if (sim.cfg.over) $('#goal b').textContent = v; else [...$('.stamps').children].forEach((c, i) => { if (i < v && !c.classList.contains('on')) { c.className = 'on new'; c.textContent = '抓'; } }); });
    setA('tg', !!sim.target, (v) => $('[data-k=grab]').classList.toggle('idle', !v)); setA('sn', inp.sneak || inp.shift, (v) => { const b = $('[data-k=sneak]'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); });
  } else {
    buildPad(); const f = sim.fun / sim.cfg.goal; setA('f', Math.round(f * 300), (v) => { $('.f s').style.transform = `scaleX(${v / 300})`; }); setA('w', Math.round(sim.work), (v) => { $('.w s').style.transform = `scaleX(${v / 100})`; $('.w').classList.toggle('low', v < 22); });
    const sus = sim.sus; setA('e', sus > 0.02, (v) => { $('#eye').hidden = !v; }); setA('s', Math.round(sus * 40), (v) => { $('#eye').style.setProperty('--p', v / 40); $('#vig').style.opacity = Math.max(0, v / 40 - 0.15); });
    if (padKey === 'sit') for (const k of SEAT_KINDS) { const v = Math.round((sim.fresh[k] ?? 1) * 20); setA(`k${k}`, v, () => { $(`[data-hold=${k}] s`).style.transform = `scaleX(${v / 20})`; }); setA(`h${k}`, inp.hold === k, (d) => $(`[data-hold=${k}]`).classList.toggle('down', d)); }
    if (padKey === 'up') { const c = sim.ctxOn || sim.ctx; setA('ctx', c ? c.kind + c.n : '-', () => { const b = $('[data-k=ctx]'); b.disabled = !c; b.innerHTML = c ? `${icon(c.kind)}${c.n}<kbd>空白鍵</kbd>` : icon('walk'); }); }
    setA('lid', sim.me.state === 'slack' && sim.me.kind === 'nap', (v) => { $('#lids').className = v ? 'on' : ''; });
    // 老闆在畫面外時，邊緣顯示腳步
    const b = sim.boss, d = dist(b, sim.me), p = view.screen(view.people.boss.px, 1.2, view.people.boss.pz), W = $('#warn'), on = d < 7.5 && b.st !== 'sit' && !(p.ok && p.x > 0 && p.x < view.w && p.y > 0 && p.y < view.h);
    setA('wn', on, (v) => { W.hidden = !v; }); if (on) { const r = wrap(Math.atan2(b.x - sim.me.x, b.z - sim.me.z) - view.rig.yaw), ww = view.w / 2 - 34, hh = view.h / 2 - 130; W.style.transform = `translate(${view.w / 2 - Math.sin(r) * ww}px,${view.h / 2 - Math.cos(r) * hh}px) scale(${1.15 - d * 0.05})`; W.style.opacity = clamp(1.3 - d / 8, 0.35, 1); }
  }
}
const buzz = (p) => { try { navigator.vibrate?.(p); } catch { /* 不支援 */ } };
function onEvents() {
  for (const e of sim.events.splice(0)) {
    if (!game) continue; const p = e.id && view.people[e.id], s = p && view.screen(p.px, 1.1, p.pz), near = p ? clamp(1.2 - Math.hypot(p.px - sim.me.x, p.pz - sim.me.z) / 9, 0, 1) : 1;
    if (e.t === 'catch') { snd.play('catch', e.combo); buzz(45); view.burst(p.px, p.pz); view.shake = 0.8; scale = 0.25; seal('抓到', `${KINDS[e.kind].n}　+${e.pts}${e.combo > 1 ? `　連抓 ${e.combo}` : ''}`, s.x, s.y); }
    if (e.t === 'wrong') { snd.play('wrong'); buzz([30, 40, 30]); view.shake = 0.5; lives(); toast(`${labelOf(e.id)}在認真工作`); }
    if (e.t === 'miss') snd.play('grab');
    if (e.t === 'alert' && near > 0.1) snd.play('alert', near);
    if (e.t === 'cough' && near > 0.1) snd.play('cough');
    if (e.t === 'slack') snd.play('slack');
    if (e.t === 'npc') { snd.play('catch', 1); toast(`${labelOf(e.id)}被抓了，趁現在`); }
    if (e.t === 'strike') { snd.play('strike'); buzz([80, 50, 120]); view.shake = 1.2; inp.hold = null; inp.ctx = false; lives(); seal('抓到了', e.why === 'away' ? '打分機找不到人' : `警告 ${e.n}／3`, view.w / 2, view.h * 0.42); }
    if (e.t === 'call') { snd.play('ring'); toast('工作沒進度，老闆來找你了', 2600); }
    if (e.t === 'lecture') toast('好險，有在位子上');
    if (e.t === 'sit') { inp.ctx = false; snd.play('hide'); }
    if (e.t === 'event') { const T = { tea: ['下午茶來了', '點心收走了'], dark: ['停電了', '電來了'] }[e.type]; toast(T[e.on ? 0 : 1], 2400); snd.play(e.type === 'dark' ? (e.on ? 'dark' : 'light') : 'tea'); }
    if (e.t === 'end') { ended = 1.7; inp.hold = null; inp.ctx = false; snd.play('bell'); }
  }
}

// ── 主迴圈 ──
let stepD = 0, bossD = 0, keyT = 0;
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; if (paused) { if (!document.hidden) view.r.render(view.scene, view.cam); return; }
  let mx = 0, mz = 0; scale += (1 - scale) * Math.min(1, dt * 4);
  if (bot) { sim.step(dt, bot.input(dt)); sim.events.length = 0; if (sim.over) { sim = new Sim({ mode: 'boss', level: 0 }); bot = new BossBot(sim, 0.7); } view.frame(dt, sim, { demo: true }); return; }
  if (!game) return;
  if (!ended) {
    const K = inp.keys, ix = inp.sx + (K.has('d') ? 1 : 0) - (K.has('a') ? 1 : 0), iy = inp.sy + (K.has('w') ? 1 : 0) - (K.has('s') ? 1 : 0), y = view.rig.yaw; mx = Math.sin(y) * iy - Math.cos(y) * ix; mz = Math.cos(y) * iy + Math.sin(y) * ix; if (K.has('q')) view.rig.yaw += dt * 2.2; if (K.has('e')) view.rig.yaw -= dt * 2.2;
    const i = { mx, mz, sneak: inp.sneak || inp.shift, grab: inp.grab, hold: inp.hold, ctx: inp.ctx }; sim.step(dt * scale, i); inp.grab = false; onEvents(); sound(dt);
  } else if ((ended -= dt) <= 0) { ended = 0.001; paused = true; finish(); return; }
  view.frame(dt, sim, { mx, mz, moving: Math.min(1, Math.hypot(mx, mz)), zoom: 0.86 + 0.14 * scale, party: ended && sim.over.win && game.mode === 'staff' }); if (game) drawHud();
}
function sound(dt) {
  const me = sim.me, b = sim.boss; if (me.v > 0.4) { stepD += me.v * dt; if (stepD > 0.72) { stepD = 0; snd.play('step', b.crouch ? 0.12 : 0.55); } }
  if (game.mode === 'staff') { const d = dist(b, me); if (b.v > 0.3) { bossD += b.v * dt; if (bossD > 0.7) { bossD = 0; if (d < 9) snd.play('step', 1.5 * (1 - d / 9) + 0.1); } } snd.setTense(clamp(Math.max(sim.sus * 1.4, d < 5 && b.st !== 'sit' ? 0.5 : 0), 0, 1)); } else snd.setTense(sim.left < 14 ? 0.8 : sim.staff.some((e) => e.aware > 0.5 && dist(e, b) < 4) ? 0.45 : 0);
  if ((keyT -= dt) < 0) { keyT = 0.05 + Math.random() * 0.28; snd.play('key', 0.5); }
}

// ── 操作 ──
function bindInput() {
  const cv = view.canvas, ptr = new Map(); let pinch = 0;
  const setStick = (p, e) => { let dx = e.clientX - p.x, dy = e.clientY - p.y; const l = Math.hypot(dx, dy), m = 46; if (l > m) { p.x += dx * (1 - m / l) * 0.6; p.y += dy * (1 - m / l) * 0.6; dx *= m / l; dy *= m / l; } inp.sx = Math.abs(dx) < 5 ? 0 : dx / m; inp.sy = Math.abs(dy) < 5 ? 0 : -dy / m; stick.style.cssText = `left:${p.x - 58}px;top:${p.y - 58}px;bottom:auto`; stick.firstChild.style.transform = `translate(${dx}px,${dy}px)`; };
  cv.addEventListener('pointerdown', (e) => { snd.unlock(); if (!game || paused) return; cv.setPointerCapture(e.pointerId); const left = e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.5 && ![...ptr.values()].some((p) => p.k === 's'); const p = { k: left ? 's' : 'l', x: e.clientX, y: e.clientY }; ptr.set(e.pointerId, p); if (left) setStick(p, e); });
  cv.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) return; if (p.k === 's') { setStick(p, e); return; } const g = view.rig, looks = [...ptr.values()].filter((q) => q.k === 'l'), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (looks.length === 2) { const d = Math.hypot(looks[0].x - looks[1].x, looks[0].y - looks[1].y); if (pinch) g.dist = clamp(g.dist * pinch / d, 3, 11); pinch = d; return; } const s = 0.0058; g.yaw = wrap(g.yaw - dx * s * (view.fps ? 0.8 : 1)); g.pitch = clamp(g.pitch + dy * s * 0.7, view.fps ? 0.1 : 0.22, 1.3); g.look = view.time; });
  const up = (e) => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); pinch = 0; if (p.k === 's') { inp.sx = inp.sy = 0; stick.style.cssText = ''; stick.firstChild.style.transform = ''; } }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, up);
  cv.addEventListener('wheel', (e) => { if (game && !paused) view.rig.dist = clamp(view.rig.dist * (1 + Math.sign(e.deltaY) * 0.09), 3, 11); }, { passive: true });
  addEventListener('contextmenu', (e) => { if (!e.target.closest('.field')) e.preventDefault(); });
  pad.addEventListener('pointerdown', (e) => { const b = e.target.closest('.act'); if (!b || b.disabled || paused || ended) return; e.preventDefault(); snd.unlock(); if (b.dataset.k === 'sneak') { inp.sneak = !inp.sneak; return; } try { b.setPointerCapture(e.pointerId); } catch { /* 已放開 */ } b.classList.add('down'); if (b.dataset.hold) inp.hold = b.dataset.hold; else if (b.dataset.k === 'grab') inp.grab = true; else inp.ctx = true; });
  const rel = (e) => { const b = e.target.closest?.('.act'); b?.classList.remove('down'); if (b?.dataset.hold && inp.hold === b.dataset.hold) { inp.hold = null; snd.play('hide'); } if (b?.dataset.k === 'ctx') inp.ctx = false; }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, rel); addEventListener('pointerup', () => { if (!inp.keyCtx && padKey === 'up' && !$('.act.down', pad)) inp.ctx = false; });
  const map = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyQ: 'q', KeyE: 'e' };
  addEventListener('keydown', (e) => {
    if (e.target.closest?.('.field')) return; if (e.code === 'Escape') { if (state === 'play' && game && !ended && !paused) history.back(); else if (game && paused && !sim.over) act('resume'); else if (state !== 'home' || !sheet.hidden) history.back(); return; }
    if (!game || paused || ended) return; root.classList.add('keys'); if (map[e.code]) { inp.keys.add(map[e.code]); e.preventDefault(); return; } if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
    if (e.code.startsWith('Shift')) inp.shift = true; if (e.code === 'KeyC') inp.sneak = !inp.sneak; if (e.code === 'KeyV') toggleView(); if (e.code === 'Space') { e.preventDefault(); if (game.mode === 'boss') inp.grab = true; else { inp.ctx = true; inp.keyCtx = true; } } const n = +e.code.replace('Digit', ''); if (game.mode === 'staff' && n >= 1 && n <= 5) inp.hold = SEAT_KINDS[n - 1];
  });
  addEventListener('keyup', (e) => { if (map[e.code]) inp.keys.delete(map[e.code]); if (e.code.startsWith('Shift')) inp.shift = false; if (e.code === 'Space') { inp.ctx = false; inp.keyCtx = false; } const n = +e.code.replace('Digit', ''); if (n && inp.hold === SEAT_KINDS[n - 1]) { inp.hold = null; snd.play('hide'); } });
  addEventListener('blur', () => { inp.keys.clear(); inp.shift = false; inp.hold = null; inp.ctx = false; });
  document.addEventListener('visibilitychange', () => { snd.sleep(document.hidden); if (document.hidden && game && !paused && !ended) { paused = true; history.back(); } });
}
function toggleView() { view.fps = !view.fps; const g = view.rig; if (view.fps) { g.pitch = 0.62; g.yaw = sim.me.yaw; } else g.pitch = 0.72; g.look = view.time; }

// ── 按鈕 ──
function editSeat(id) {
  const cur = store.looks[id] ?? hash(id) % HAIR_N; nav('edit'); openSheet(`<h2>分機 ${id}</h2><input class="field" maxlength="8" placeholder="姓名或綽號" value="${esc(nameOf(id))}" aria-label="姓名"><div class="hair"><button class="ic" data-hair="-1" aria-label="上一個髮型">${icon('back')}</button><span>${HAIR_NAMES[cur]}</span><button class="ic flip" data-hair="1" aria-label="下一個髮型">${icon('back')}</button></div><button class="go" data-act="done">儲存</button>`); sheet.dataset.id = id; sheet.dataset.h = cur;
}
async function act(a) {
  snd.unlock(); snd.play('tap');
  if (a === 'back' || a === 'quit') { if (a === 'quit') history.go(sim.over ? -2 : -1); else history.back(); }
  if (a === 'sound') { store.sound = !store.sound; save(); snd.setOn(store.sound); show('home'); }
  if (a === 'work' && store.seat) begin('staff', store.lv || 0, store.seat);
  if (a === 'resume') { nav('play'); resume(); }
  if (a === 'again' || a === 'next') { const g = game; if (history.state?.s === 'pause') nav('play'); else history.replaceState({ s: 'play' }, '', '#play'); startGame(g.mode, g.level + (a === 'next' ? 1 : 0), g.seat); }
  if (a === 'done') { const id = sheet.dataset.id; setName(id, $('.field', sheet).value); store.looks[id] = +sheet.dataset.h; save(); view.addPerson(id); history.back(); }
  if (a === 'copy') { const t = exportText(); try { await navigator.clipboard.writeText(t); note('已複製'); } catch { nav('paste'); openSheet(`<h2>名單</h2><textarea class="field" readonly>${esc(t)}</textarea>`); $('.field', sheet).select(); } }
  if (a === 'paste') { nav('paste'); openSheet(`<h2>貼上名單</h2><textarea class="field" placeholder="111 王小明&#10;112 陳小美" aria-label="名單"></textarea><button class="go" data-act="import">套用</button>`); $('.field', sheet).focus(); }
  if (a === 'import') { const n = importText($('.field', sheet).value); if (!n) { $('.field', sheet).focus(); note('每行一位：分機 空格 姓名'); return; } view.makePeople(); history.back(); note(`已更新 ${n} 位`); }
}
let noteT; function note(t) { let e = $('#note'); if (!e) { e = document.createElement('div'); e.id = 'note'; e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 18px 10px;border-radius:13px;z-index:9;white-space:nowrap'; document.body.append(e); } e.textContent = t; e.hidden = false; clearTimeout(noteT); noteT = setTimeout(() => { e.hidden = true; }, 2000); }
addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.act) act(d.act); else if (d.go) { snd.unlock(); snd.play('tap'); goTo(d.go); }
  else if (d.day) begin('boss', +d.day); else if (d.boss) { store.lv = +d.boss; save(); show('staff'); }
  else if (d.seat) { snd.play('tap'); if (state === 'roster') editSeat(d.seat); else { store.seat = d.seat; save(); show('staff'); } }
  else if (d.hair) { const h = (+sheet.dataset.h + +d.hair + HAIR_N) % HAIR_N; sheet.dataset.h = h; $('.hair span').textContent = HAIR_NAMES[h]; }
  else if (b.id === 'bPause') history.back(); else if (b.id === 'bView') toggleView();
});

// ── 啟動 ──
const localRoster = () => new Promise((res) => { if (location.protocol !== 'file:' && !['localhost', '127.0.0.1'].includes(location.hostname)) return res(); const s = document.createElement('script'); s.src = 'roster.local.js'; s.onload = () => { setLocal(window.MOYU_ROSTER); res(); }; s.onerror = () => res(); document.head.append(s); });
(async () => {
  await localRoster(); snd.setOn(store.sound); $('#bView').innerHTML = icon('view'); $('#bPause').innerHTML = icon('pause');
  try { view = new View(); } catch { scrEl.innerHTML = '<section class="home"><h1>摸魚辦公室</h1><div class="pill">這個瀏覽器無法顯示 3D，請改用 Chrome</div></section>'; return; }
  demo(); bindInput(); const s = history.state?.s || location.hash.slice(1);
  if (history.state?.s && s !== 'home') { if (['play', 'result'].includes(s)) history.go(-2); else if (['pause', 'edit', 'paste'].includes(s)) history.back(); else show(s); } else if (['boss', 'staff', 'roster'].includes(s)) { history.replaceState({ s: 'home' }, '', '#home'); goTo(s); } else { history.replaceState({ s: 'home' }, '', '#home'); show('home'); }
  requestAnimationFrame(loop); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.__moyu = { get sim() { return sim; }, view, inp, get game() { return game; } };
})();
