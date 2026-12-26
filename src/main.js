import { Sim } from './sim.js';
import { BossBot } from './bot.js';
import { View } from './view.js';
import { SEATS, CHART, clamp, wrap, dist } from './layout.js';
import { KINDS, SEAT_KINDS, DAYS, BOSSES, HEAR, FEEL, PAY, REACH, LIVE } from './data.js';
import { hairList, HAIR_NAMES, HAIRC, HAIRC_NAMES } from './people.js';
import { store, save, STAFF, FAV_NAMES, nameOf, labelOf, called, lookOf, recast, favs, setPerson, setLocal, locked, unlock, unlockSaved, exportText, importText } from './roster.js';
import { icon } from './icons.js';
import * as snd from './audio.js';
import * as room from './room.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hud = $('#hud'), scrEl = $('#screen'), sheet = $('#sheet'), pad = $('#pad'), stick = $('#stick'), root = document.documentElement;
const touchDev = matchMedia('(pointer:coarse)').matches; if (touchDev) root.classList.add('touch'); else root.classList.add('keys');
let view, sim, bot = null, state = 'home', game = null, paused = false, ended = 0, scale = 1, last = 0;
const inp = { sx: 0, sy: 0, keys: new Set(), sneak: false, shift: false, grab: false, home: false, hold: null, ctx: false };

// ── 座位表：左右兩半，手機直向時上下疊 ──
const HALF = [[CHART.x, CHART.mid - CHART.x], [CHART.mid, CHART.x + CHART.w - CHART.mid]];
function chart(cell, tag = 'button', boss = false) { // boss：老闆那一格也可以點
  return `<div class="chart">${HALF.map(([hx, hw]) => `<div class="half" style="--w:${hw}">${SEATS.filter((s) => s.chart[0] >= hx && s.chart[0] < hx + hw).map((s) => { const [x, y, w, h] = s.chart, c = cell(s) || {}; const st = `left:${(x - hx) / hw * 100}%;top:${(y - CHART.y) / CHART.h * 100}%;width:${w / hw * 100}%;height:${h / CHART.h * 100}%`; const t = s.vacant || (s.boss && !boss) || tag !== 'button' ? 'div' : 'button';
    return `<${t} class="seat ${s.tall ? 'tall' : ''} ${s.vacant ? 'none' : ''} ${s.boss ? 'boss' : ''} ${c.cls || ''}" style="${st}" ${t === 'button' ? `data-seat="${s.id}" aria-label="${esc(labelOf(s.id))}${c.note || ''}"${c.off ? ' disabled' : ''}` : ''}>${s.boss ? `<b>${esc(labelOf('boss'))}</b>` : s.id === '-' ? '' : `<i>${s.id}</i>`}${s.vacant || s.boss ? '' : `<b>${esc(nameOf(s.id))}</b>`}${c.html || ''}</${t}>`; }).join('')}</div>`).join('')}</div>`;
}
// 摸魚榜：自己當老闆時累計抓到的次數
const face = (id) => `<canvas class="face" data-face="${id}" width="220" height="220" aria-hidden="true"></canvas>`;
// 大頭照正在做的事；睡覺沒有桌子可以趴，改成站著閉眼
const acting = (kind) => (kind === 'nap' ? { o: { pose: 'stand', face: 'sleep' } } : { e: { state: 'slack', kind } });
function rank() { const t = STAFF.map((s) => [s.id, store.tally[s.id] || 0]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 3); return t.length < 3 ? '' : `<div class="rank"><h3>${icon('crown')}摸魚榜</h3><div>${t.map(([id, n]) => `<div>${face(id)}<b>${esc(labelOf(id))}</b><small>被抓 ${n} 次</small></div>`).join('')}</div></div>`; }
// 今日薪水排名：同薪水排同一名，自己的名字有底色
const payroll = () => `<section class="pay"><h3>${icon('cash')}今日薪水排名</h3><ol>${sim.payroll().map(({ pay, ids }, i) => `<li${pay < PAY.day ? ' class="cut"' : ''}><div><small>第 ${i + 1} 名</small><b>${pay} 元</b></div><span>${ids.map((id) => `<i class="${nameOf(id) ? '' : 'no'}${id === sim.me.id ? ' me' : ''}">${esc(nameOf(id) || id)}</i>`).join('')}</span></li>`).join('')}</ol></section>`;
const stars = (n) => [0, 1, 2].map((i) => icon('star').replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('');

// ── 選單 ──
const SCREENS = {
  home: () => `<section class="home"><h1>摸魚辦公室</h1><div class="cells three"><button data-go="boss"><em>抓偷懶</em><b>${esc(called('當老闆'))}</b></button><button data-go="staff"><em>偷偷摸魚</em><b>當員工</b></button><button data-go="online"><em>大家一起</em><b>連線</b></button></div><div class="row"><button class="pill" data-go="roster">${icon('users')}名單</button>${locked() ? `<button class="pill" data-act="pass">${icon('lock')}輸入密語</button>` : ''}<button class="pill" data-act="sound" aria-label="聲音">${icon(store.sound ? 'sound' : 'mute')}</button></div></section>`,
  boss: () => page('今天星期幾', `<div class="cells days">${DAYS.map((d, i) => { const r = store.days[i] || {}; return `<button data-day="${i}"><em>${d.n}</em><b>${d.over ? '不限' : `抓 ${d.goal} 個`}</b><small>${d.note}</small><span class="st">${d.over ? (r.best ? `<small>最多 ${r.best} 個</small>` : '') : stars(r.stars || 0)}</span></button>`; }).join('')}</div>${rank()}`),
  staff: () => page('坐哪一格', `<div class="cells seg">${BOSSES.map((b, i) => `<button data-boss="${i}" class="${i === (store.lv || 0) ? 'on' : ''}" aria-pressed="${i === (store.lv || 0)}"><b>${esc(called(b.n))}</b><small>${b.note}</small><span class="st">${stars((store.bosses[i] || {}).stars || 0)}</span></button>`).join('')}</div><div class="scroll">${chart((s) => ({ cls: s.id === store.seat ? 'on' : '' }))}</div><button class="go" data-act="work" ${store.seat ? '' : 'disabled'}>${store.seat ? `${esc(labelOf(store.seat))} 上班` : '先選座位'}</button>`),
  roster: () => page('名單', `<div class="scroll">${chart(() => ({}), 'button', true)}</div>${locked() ? `<div class="foot"><button class="go" data-act="pass">${icon('lock')}輸入密語</button></div>` : ''}`, `<button class="pill" data-act="paste">${icon('paste')}貼上</button><button class="pill" data-act="copy">${icon('copy')}複製</button>`),
  online: () => room.lobby(), room: () => room.room(),
};
const page = (t, body, extra = '') => `<section class="page"><div class="head"><button class="ic" data-act="back" aria-label="返回">${icon('back')}</button><h2>${t}</h2>${extra}</div><div class="body">${body}</div></section>`;
function show(s) {
  state = s; const x = $('.scroll', scrEl)?.scrollLeft; scrEl.innerHTML = SCREENS[s] ? SCREENS[s]() : ''; const sc = $('.scroll', scrEl);
  if (sc) { const on = $('.seat.on', sc); sc.scrollLeft = x ?? (on ? on.parentNode.offsetLeft + on.offsetLeft - sc.clientWidth / 2 + on.offsetWidth / 2 : 0); }
  view.setFaces($$('[data-face]', scrEl).map((cv) => ({ cv, id: cv.dataset.face }))); renew();
}
function openSheet(html, wide) { sheet.innerHTML = `<div class="card ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; sheet.hidden = false; }
const closeSheet = () => { sheet.hidden = true; sheet.innerHTML = ''; };

// ── 歷史紀錄：首頁 → 選單 → 暫停 → 遊戲，遊戲中按返回一定先暫停 ──
const nav = (s) => { history.pushState({ s }, '', `#${s}`); };
function goTo(s) { nav(s); render(s); }
function render(s) {
  if (room.on() && !['room', 'invite', 'close', 'pause', 'play', 'result'].includes(s)) { if (room.hosting() && room.guests() && !leaving) { room.mark(); askClose(); return; } leaving = false; if (game) stopGame(); room.leave(); }
  if (s === 'play') { if (game) resume(); else history.back(); return; }
  if (s === 'pause') { if (game && !ended) pause(); else history.back(); return; }
  if (['edit', 'paste', 'pass', 'invite', 'close'].includes(s)) { history.back(); return; }
  closeSheet(); if (game) stopGame(); if (!SCREENS[s]) s = 'home';
  if (s === 'room' && !room.on()) { const c = room.codeInUrl(); if (c) room.enter(c); else history.back(); return; } show(s);
}
// 還有人在房間裡時，開房的人要離開先問一次
let leaving = false;
function askClose() { show('room'); nav('close'); openSheet(`<h2>關掉房間？</h2><p>其他人也會離開</p><div class="btns h"><button class="go" data-act="close">關掉</button><button class="go alt" data-act="back">留下</button></div>`); }
addEventListener('popstate', (e) => { const s = e.state?.s || 'home'; if (!sheet.hidden && !game && (s === 'roster' || s === 'room')) { closeSheet(); show(s); return; } render(s); });

// ── 遊戲流程 ──
function startGame(mode, level, seat, live = null) { // live：連線用的規則
  game = { mode, level, seat, live: !!live }; ended = 0; paused = false; scale = 1; bot = null; closeSheet(); scrEl.innerHTML = ''; state = 'play';
  sim = live || new Sim({ mode, level, seat, favs: favs() }); Object.assign(inp, { sneak: false, shift: false, grab: false, home: false, hold: null, ctx: false, sx: 0, sy: 0 }); inp.keys.clear();
  view.begin(sim); hud.hidden = false; tipAt = 5; $('#bPause').innerHTML = icon(live ? 'x' : 'pause'); $('#bPause').setAttribute('aria-label', live ? '離開' : '暫停'); $('#lids').className = ''; buildPad(true); buildGoal(); lives(); hudT = {}; snd.unlock(); snd.music(true); snd.play('bell');
  const k = live ? `live-${mode}` : mode, first = !store.seen[k]; store.seen[k] = 1; save();
  toast(called(first ? (live && mode === 'boss' ? '有些位子是真人，找出來抓' : live ? '少被抓、多摸魚的人贏' : mode === 'boss' ? '黃圈裡有人偷懶，按抓就抓得到' : '按住摸魚，老闆來了就放開') : `${sim.cfg.n}　${sim.cfg.note}`), first ? 4200 : 2200);
}
function begin(mode, level, seat) { nav('pause'); nav('play'); startGame(mode, level, seat); }
function stopGame() { if (game?.live) room.stop(sim); game = null; paused = false; ended = 0; hud.hidden = true; snd.music(false); $('#vig').style.opacity = 0; $('#lids').className = ''; demo(); }
function pause() { paused = !game.live; inp.hold = null; inp.ctx = false; inp.keys.clear(); inp.sx = inp.sy = 0; $('#lids').className = ''; if (game.live) { openSheet(`<h2>遊戲還在進行</h2><div class="btns"><button class="go" data-act="resume">${icon('play')}繼續</button><button class="go alt" data-act="${room.hosting() ? 'over' : 'exit'}">${icon(room.hosting() ? 'check' : 'home')}${room.hosting() ? '結束這一場' : '離開房間'}</button></div>`); return; } snd.music(false); openSheet(`<h2>休息一下</h2><div class="btns"><button class="go" data-act="resume">${icon('play')}繼續</button><button class="go alt" data-act="again">${icon('again')}重來</button><button class="go alt" data-act="quit">${icon('home')}離開</button></div>`); }
function resume() { paused = false; closeSheet(); snd.unlock(); snd.music(true); }
function finish() {
  if (game.live) { finishLive(); return; }
  const o = sim.over, b = game.mode === 'boss', c = sim.cfg; snd.music(false); let h, pose = {};
  if (b) {
    const r = store.days[game.level] ||= {}, rec = c.over && sim.caught > (r.best || 0), by = {}; let king = null; r.best = Math.max(r.best || 0, sim.caught); r.stars = Math.max(r.stars || 0, o.stars);
    for (const l of sim.log) { by[l.id] = (by[l.id] || 0) + 1; store.tally[l.id] = (store.tally[l.id] || 0) + 1; if (!king || by[l.id] > by[king]) king = l.id; if (l.id === king) pose = acting(l.kind); } save();
    h = `<h2>${o.why === 'hearts' ? '冤枉太多人了' : c.over ? (rec ? '新紀錄' : '下班') : o.win ? '準時下班' : '沒抓夠'}</h2>${c.over ? '' : `<div class="stars">${stars(o.stars)}</div>`}<div class="nums"><div><b>${sim.caught}</b>抓到</div><div><b>${sim.wrong}</b>冤枉</div><div><b>${sim.score}</b>分數</div></div>${payroll()}${king && by[king] > 1 ? `<div class="king">${face(king)}<div><small>今日摸魚王</small><b>${esc(labelOf(king))}</b></div><em>${by[king]} 次</em></div>` : ''}${chart((s) => ({ html: by[s.id] ? `<em>${by[s.id] > 1 ? by[s.id] : '抓'}</em>` : '' }), 'div')}`;
  } else {
    const r = store.bosses[game.level] ||= {}; r.stars = Math.max(r.stars || 0, o.stars); save(); const top = Object.entries(sim.funBy).sort((x, y) => y[1] - x[1]).slice(0, 4);
    pose = o.win ? { o: { pose: 'cheer', face: 'fun' } } : o.why === 'strikes' ? { e: { state: 'scold' } } : { e: { sweat: 1 } };
    h = `${face(sim.me.id)}<h2>${o.win ? '摸魚成功' : o.why === 'strikes' ? '被請去會議室' : '今天太認真了'}</h2><div class="stars">${stars(o.stars)}</div>${payroll()}${top.length ? `<div class="list">${top.map(([k, v]) => `<div>${icon(k)}${KINDS[k].n}<b>${Math.round(v)}</b></div>`).join('')}</div>` : ''}`;
  }
  const nx = b && o.win && !c.over && game.level < DAYS.length - 1; snd.play(o.win ? 'win' : 'lose'); history.replaceState({ s: 'result' }, '', '#result');
  openSheet(`<button class="ic share" data-act="share" aria-label="分享">${icon('share')}</button>${h}<div class="btns h">${nx ? `<button class="go full" data-act="next">${DAYS[game.level + 1].n}</button>` : ''}<button class="go ${nx ? 'alt' : ''}" data-act="again">${icon('again')}再一次</button><button class="go alt" data-act="quit">${icon('home')}離開</button></div>`, b);
  $('.card', sheet).classList.toggle('mine', !b); view.setFaces($$('[data-face]', sheet).map((cv) => ({ cv, id: cv.dataset.face, ...pose })));
}
function finishLive() {
  const { top, html } = room.results(sim), b = sim.mode === 'boss', win = top === sim.me.id || (b && sim.caught > 0); snd.music(false); snd.play(win ? 'win' : 'lose'); if (history.state?.s === 'pause') nav('result'); else history.replaceState({ s: 'result' }, '', '#result');
  openSheet(`${html}${payroll()}<div class="btns h">${room.button('再一場', 'again')}<button class="go alt" data-act="lobby">${icon('users')}回房間</button></div>`, true); $('.card', sheet).classList.add('live');
  view.setFaces($$('[data-face]', sheet).map((cv) => ({ cv, id: cv.dataset.face, o: { pose: 'cheer', face: 'fun' } })));
}
async function share() {
  const url = location.protocol === 'https:' ? location.origin + location.pathname : 'https://graceyiyo-cloud.github.io/moyu-office/', c = sim.cfg;
  const text = game.mode === 'boss' ? `我在摸魚辦公室${c.n}抓到 ${sim.caught} 個人偷懶，換你試試` : sim.over.win ? `我在${c.n}眼皮底下摸魚成功，換你試試` : `我摸魚被${c.n}抓到了，換你試試`;
  try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text}\n${url}`); note('已複製，可以貼到 LINE'); } } catch (e) { if (e.name !== 'AbortError') note('無法分享'); }
}
function demo() { sim = new Sim({ mode: 'boss', level: 0, favs: favs() }); bot = new BossBot(sim, 0.7); view.fps = false; view.begin(sim); view.rig.yaw = 2.7; }

// ── 遊戲中介面 ──
let hudT = {}, toastT;
function toast(t, ms = 1800) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); }
// 第一次遇到才出現的提示，每則只出現一次
let tipAt = -9;
function tip(k, t) { if (store.seen[k] || sim.t < tipAt || $('#toast').classList.contains('on')) return; tipAt = sim.t + 7; store.seen[k] = 1; save(); toast(t, 3400); }
// 畫面外的東西放在邊緣，避開上方資訊與下方按鈕；r 是相對鏡頭的角度
function edge(r, m = 34) { const top = view.h < 520 ? 90 : 176, bot = view.h < 520 ? 90 : view.w < view.h ? 250 : 130, hh = (view.h - top - bot) / 2; return { x: view.w / 2 - Math.sin(r) * (view.w / 2 - m), y: top + hh - Math.cos(r) * hh }; }
const bearing = (o) => wrap(Math.atan2(o.x - sim.me.x, o.z - sim.me.z) - view.rig.yaw);
function cue(e, p) { // 看不到人在偷懶時，從聲音的方向冒出字
  const q = sim.byId[e.id], d = dist(q, sim.me), s = view.screen(p.px, 1.75, p.pz), inside = s.ok && s.x > 20 && s.x < view.w - 20 && s.y > 110 && s.y < view.h - 120, r = bearing(q);
  snd.play('cue', { k: e.kind, v: clamp(1.1 - d / 10, 0.12, 1), pan: clamp(-Math.sin(r), -1, 1) * 0.8 }); if ((inside && (sim.inReach(q) || sim.exposed(q))) || $$('.cue').length > 2) return;
  const at = inside ? { x: clamp(s.x, 50, view.w - 50), y: s.y } : edge(r, 54), el = document.createElement('div'); for (let i = 0; i < 3; i++) if ($$('.cue').some((c) => Math.abs(c.offsetLeft - at.x) < 104 && Math.abs(c.offsetTop - at.y) < 28)) at.y += at.y < view.h / 2 ? 30 : -30; /* 不和別的字疊在一起 */ el.className = 'cue'; el.textContent = HEAR[e.kind]; el.style.cssText = `left:${at.x}px;top:${at.y}px;font-size:${Math.round(26 - d)}px`; hud.prepend(el); setTimeout(() => el.remove(), 1500); if (!inside) tip('cue', '聽到聲音了，往那邊找');
}
function tips() {
  const me = sim.me, key = root.classList.contains('keys') && !touchDev;
  if (game.mode === 'boss') {
    const q = sim.staff.find((e) => e.state === 'slack' && dist(e, me) < 7 && sim.exposed(e) && view.screen(e.x, 1.4, e.z).ok); if (q) tip('reach', '黃圈裡偷懶的人都抓得到'); if (q && q.aware > 0.45 && !me.crouch) tip('ring', '圈圈滿了就會收手，試試躡腳');
    if (sim.staff.some((e) => (e.state === 'print' || e.paper) && dist(e, me) < 3.5)) tip('print', '去影印的人在做事，不能抓');
  } else {
    if (sim.hunt && dist(sim.boss, me) < REACH + 2.5) tip('circle', called('在老闆的黃圈裡偷懶會被抓')); if (sim.sus > 0.18 && me.state === 'slack') tip('seen', '被看到了，先放開'); if (me.state === 'slack' && (sim.fresh[me.kind] ?? 1) < FEEL.stale + 0.08) tip('stale', '同一招膩了，換一個'); if (sim.work < 24) tip('work', '工作條快沒了，放開做點事');
    if (sim.strikes && sim.boss.st === 'stare') tip('glare', called('等老闆走開再摸')); if (sim.t > 18 && me.sit && sim.sus < 0.05) tip('stand', key ? '按方向鍵可以離開座位' : '推搖桿可以離開座位');
  }
}
function buildGoal() { const c = sim.cfg; hud.dataset.m = game.mode; $('#goal').innerHTML = game.mode === 'staff' ? `<div class="meters"><div class="f"><span>摸魚</span><u><s></s></u>${game.live ? '<b></b>' : ''}</div><div class="w"><span>工作</span><u><s></s></u></div></div>` : c.over || game.live ? '<div class="count">抓到<b>0</b>個</div>' : `<div class="stamps" style="--n:${Math.ceil(c.goal / 2)}">${Array.from({ length: c.goal }, (_, i) => `<i>${i + 1}</i>`).join('')}</div>`; $('#eye').innerHTML = icon('eye'); $('#eye').hidden = true; $('#warn').innerHTML = icon('foot'); }
function lives() { $('#lives').innerHTML = game.live ? (game.mode === 'boss' ? '' : `<b>${Math.max(0, PAY.day - PAY.cut * sim.me.caught)} 元</b>`) : game.mode === 'boss' ? [0, 1, 2].map((i) => icon('heart').replace('<svg', `<svg class="${i < sim.hearts ? 'on' : ''}"`)).join('') : [0, 1, 2].map((i) => `<i class="slip ${i < sim.strikes ? 'on' : ''}">${i < sim.strikes ? '警' : ''}</i>`).join(''); }
let padKey = '';
function buildPad(force) {
  const k = game.mode === 'boss' ? 'boss' : sim.me.sit && !sim.ctxOn ? 'sit' : 'up'; if (k === padKey && !force) return; padKey = k; pad.className = k === 'boss' ? '' : `staff ${k}`; hud.classList.toggle('sit', k === 'sit');
  pad.innerHTML = k === 'boss' ? `<button class="act" data-k="sneak" aria-pressed="false">${icon('foot')}躡腳<kbd>Shift</kbd></button><button class="act big idle" data-k="grab">${icon('grab')}抓<kbd>空白鍵</kbd></button>` : k === 'sit' ? `<div class="acts">${SEAT_KINDS.map((s, i) => `<button class="act" data-hold="${s}">${icon(s)}${{ phone: '手機', snack: '零食', shop: '網拍', video: '影片', nap: '睡覺' }[s]}<u><s></s></u><kbd>${i + 1}</kbd></button>`).join('')}</div>` : `<button class="act" data-k="home" aria-pressed="false">${icon('sit')}回座位<kbd>R</kbd></button><button class="act big ctx" data-k="ctx" disabled></button>`; hudT.ctx = hudT.hm = null;
}
const setA = (k, v, f) => { if (hudT[k] !== v) { hudT[k] = v; f(v); } };
function seal(txt, sub, x, y) { const e = document.createElement('div'); e.className = 'seal'; e.style.transform = `translate(${x}px,${y}px)`; e.innerHTML = `<b>${txt}</b><i>${sub}</i><i>薪水 −${PAY.cut}</i>`; document.body.append(e); setTimeout(() => e.remove(), 960); }
function drawHud(mx, mz) {
  const el = sim.len, day = 1 - sim.left / Math.max(el, sim.left), m = Math.floor((9 + day * 9) * 12) * 5;
  setA('t', sim.cfg.over ? Math.ceil(sim.left) : m, (v) => { $('#clock b').textContent = sim.cfg.over ? `${v} 秒` : `${String((v / 60) | 0).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; }); setA('d', Math.round(day * 200), (v) => { $('#clock s').style.transform = `scaleX(${v / 200})`; }); setA('late', sim.left < 12, (v) => $('#clock').classList.toggle('late', v));
  if (game.mode === 'boss') {
    setA('n', sim.caught, (v) => { if (sim.cfg.over || game.live) $('#goal b').textContent = v; else [...$('.stamps').children].forEach((c, i) => { if (i < v && !c.classList.contains('on')) { c.className = 'on new'; c.textContent = '抓'; } }); });
    setA('tg', !!sim.target, (v) => $('[data-k=grab]').classList.toggle('idle', !v)); setA('sn', inp.sneak || inp.shift, (v) => { const b = $('[data-k=sneak]'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); });
  } else {
    buildPad(); const f = Math.min(1, sim.fun / (game.live ? LIVE.quota : sim.cfg.goal)); if (game.live) { setA('fn', Math.floor(sim.fun), (v) => { $('.f b').textContent = v; }); setA('wg', sim.me.caught, lives); } setA('f', Math.round(f * 300), (v) => { $('.f s').style.transform = `scaleX(${v / 300})`; }); setA('w', Math.round(sim.work), (v) => { $('.w s').style.transform = `scaleX(${v / 100})`; $('.w').classList.toggle('low', v < 22); });
    const sus = sim.sus; setA('e', sus > 0.02 || (sim.boss.st === 'stare' && (!game.live || sim.boss.who === sim.me)), (v) => { $('#eye').hidden = !v; }); setA('s', Math.round(sus * 40), (v) => { $('#eye').style.setProperty('--p', v / 40); $('#vig').style.opacity = Math.max(0, v / 40 - 0.15); });
    if (padKey === 'sit') for (const k of SEAT_KINDS) { const v = Math.round(((sim.fresh[k] ?? 1) - FEEL.stale) / (1 - FEEL.stale) * 20); setA(`k${k}`, v, () => { $(`[data-hold=${k}] s`).style.transform = `scaleX(${v / 20})`; }); setA(`h${k}`, inp.hold === k, (d) => $(`[data-hold=${k}]`).classList.toggle('down', d)); }
    if (padKey === 'up') { const c = sim.ctxOn || sim.ctx; setA('hm', sim.me.home, (v) => { const b = $('[data-k=home]'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }); setA('ctx', c ? c.kind + c.n : '-', () => { const b = $('[data-k=ctx]'); b.disabled = !c; b.innerHTML = c ? `${icon(c.kind)}${c.n}<kbd>空白鍵</kbd>` : icon('walk'); }); }
    setA('lid', sim.me.state === 'slack' && sim.me.kind === 'nap', (v) => { $('#lids').className = v ? 'on' : ''; });
    // 老闆在畫面外時，邊緣顯示腳步
    const b = sim.boss, d = dist(b, sim.me), p = view.screen(view.people.boss.px, 1.2, view.people.boss.pz), W = $('#warn'), on = d < 7.5 && b.st !== 'sit' && !(p.ok && p.x > 0 && p.x < view.w && p.y > 0 && p.y < view.h);
    setA('wn', on, (v) => { W.hidden = !v; }); if (on) { const at = edge(bearing(b)); W.style.transform = `translate(${at.x}px,${at.y}px) scale(${1.15 - d * 0.05})`; W.style.opacity = clamp(1.3 - d / 8, 0.35, 1); }
  }
}
const buzz = (p) => { try { navigator.vibrate?.(p); } catch { /* 不支援 */ } };
// 連線時別人的事也會傳來，挑和自己有關的顯示。傳回 true 就不用再處理
function live(e, own, emp) {
  if (e.t === 'near') { if (own) toast('好險，收得快'); else if (!emp) { toast(`${labelOf(e.id)}收得好快`); snd.play('grab'); } return true; }
  if (e.t === 'swap') { view.setCone(emp && sim.cfg.cone ? sim.cfg.fov : 0); toast(called('老闆換電腦當了')); return true; }
  if (e.t === 'call' && sim.hunt) { if (own) toast(called('工作沒進度，老闆收到通知了'), 2600); else if (!emp) { snd.play('ring'); toast(`${labelOf(e.who)}工作沒進度`, 2600); } return true; }
  if (!emp) return e.t === 'cough' && !!e.who;
  if (e.t === 'catch') { if (own) caught(`被${labelOf('boss')}抓到`); else toast(`${labelOf(e.id)}被抓了，趁現在`); return true; }
  if (e.t === 'wrong') { if (own) toast(called('老闆冤枉你了')); return true; }
  if (e.t === 'strike' && !own) { toast(`${labelOf(e.who)}被抓了，趁現在`); return true; }
  if (['call', 'lecture'].includes(e.t) || (e.t === 'cough' && e.who)) return !own;
  return e.t === 'cue' || e.t === 'alert';
}
function caught(why) { snd.play('strike'); buzz([80, 50, 120]); view.shake = 1.2; inp.hold = null; inp.ctx = false; lives(); seal('抓到了', why, view.w / 2, view.h * 0.42); }
function onEvents() {
  for (const e of sim.events.splice(0)) {
    if (!game) continue; const emp = game.mode === 'staff', own = emp && (e.who || e.id) === sim.me.id; if (game.live && live(e, own, emp)) continue; const p = e.id && view.people[e.id], s = p && view.screen(p.px, 1.1, p.pz), near = p ? clamp(1.2 - Math.hypot(p.px - sim.me.x, p.pz - sim.me.z) / 9, 0, 1) : 1;
    if (e.t === 'catch') { snd.play('catch', e.combo); buzz(45); view.burst(p.px, p.pz); view.shake = 0.8; scale = 0.25; seal(e.combo > 1 ? `連抓 ${e.combo}` : '抓到', `${esc(labelOf(e.id))}　+${e.pts}`, clamp(s.x, 105, view.w - 105), clamp(s.y, 190, view.h - 220)); }
    if (e.t === 'wrong') { snd.play('wrong'); buzz([30, 40, 30]); view.shake = 0.5; lives(); toast(`${labelOf(e.id)}${e.out ? '只是路過' : '在認真工作'}`); }
    if (e.t === 'cue') cue(e, p);
    if (e.t === 'miss') snd.play('grab');
    if (e.t === 'alert' && near > 0.1) snd.play('alert', near);
    if (e.t === 'cough' && near > 0.1) snd.play('cough');
    if (e.t === 'slack') snd.play('slack');
    if (e.t === 'npc') { snd.play('catch', 1); toast(`${labelOf(e.id)}被抓了，趁現在`); }
    if (e.t === 'strike') caught(e.why === 'away' ? '打分機找不到人' : game.live ? `今天第 ${e.n} 次` : `警告 ${e.n}／3`);
    if (e.t === 'call') { snd.play('ring'); toast(called('工作沒進度，老闆來找你了'), 2600); }
    if (e.t === 'lecture') toast('好險，有在位子上');
    if (e.t === 'sit') { inp.ctx = false; snd.play('hide'); if (e.home) view.aim = sim.me.yaw; }
    if (e.t === 'event') { const T = { tea: ['下午茶來了', '點心收走了'], dark: ['停電了', '電來了'] }[e.type]; toast(T[e.on ? 0 : 1], 2400); snd.play(e.type === 'dark' ? (e.on ? 'dark' : 'light') : 'tea'); }
    if (e.t === 'end') { ended = 1.7; inp.hold = null; inp.ctx = false; snd.play('bell'); }
  }
}

// ── 主迴圈 ──
let stepD = 0, bossD = 0, keyT = 0;
function loop(t) {
  requestAnimationFrame(loop); const gap = (t - last) / 1000 || 0.016, dt = Math.min(0.05, gap); last = t; view.drawFaces(dt); view.drawHairs(); if (paused) { if (!document.hidden) view.r.render(view.scene, view.cam); return; }
  let mx = 0, mz = 0; scale += (1 - scale) * Math.min(1, dt * 4);
  if (bot) { sim.step(dt, bot.input(dt)); sim.events.length = 0; if (sim.over) { sim = new Sim({ mode: 'boss', level: 0, favs: favs() }); bot = new BossBot(sim, 0.7); } view.frame(dt, sim, { demo: true }); return; }
  if (!game) return;
  if (!ended) {
    const K = inp.keys, ix = inp.sx + (K.has('d') ? 1 : 0) - (K.has('a') ? 1 : 0), iy = inp.sy + (K.has('w') ? 1 : 0) - (K.has('s') ? 1 : 0), y = view.rig.yaw; mx = Math.sin(y) * iy - Math.cos(y) * ix; mz = Math.cos(y) * iy + Math.sin(y) * ix; if (K.has('q')) view.rig.yaw += dt * 2.2; if (K.has('e')) view.rig.yaw -= dt * 2.2;
    const i = { mx, mz, sneak: inp.sneak || inp.shift, grab: inp.grab, home: inp.home, hold: inp.hold, ctx: inp.ctx }; inp.grab = inp.home = false;
    if (!game.live) sim.step(dt * scale, i); else for (let d = Math.min(gap, 0.4); d > 0.001 && !sim.over; d -= 0.05) { sim.step(Math.min(d, 0.05), i); i.grab = i.home = false; } // 連線時手機再慢也要跟上時間，不然大家都變慢
    if (game.live) room.step(sim, Math.min(gap, 0.4)); onEvents(); sound(dt); if (game?.live) setA('qt', sim.quiet > 2.5, (v) => { if (v) toast('等開房的人回來', 9e5); else $('#toast').classList.remove('on'); });
  } else if ((ended -= dt) <= 0) { ended = 0.001; paused = true; finish(); return; }
  const auto = sim.me.home && sim.me.v > 0.3; if (auto) { mx = Math.sin(sim.me.yaw); mz = Math.cos(sim.me.yaw); } // 自己走回座位時，鏡頭跟著轉
  view.frame(dt, sim, { mx, mz, auto, moving: Math.min(1, Math.hypot(mx, mz)), zoom: 0.86 + 0.14 * scale, party: ended && sim.over.win && game.mode === 'staff' && (!game.live || sim.board()[0]?.id === sim.me.id) }); if (game) { drawHud(); if (!ended) tips(); }
}
function sound(dt) {
  const me = sim.me, b = sim.boss; if (me.v > 0.4) { stepD += me.v * dt; if (stepD > 0.72) { stepD = 0; snd.play('step', b.crouch ? 0.12 : 0.55); } }
  if (game.mode === 'staff') { const d = dist(b, me); if (b.v > 0.3) { bossD += b.v * dt; if (bossD > 0.7) { bossD = 0; if (d < 9) snd.play('step', 1.5 * (1 - d / 9) + 0.1); } } snd.setTense(clamp(Math.max(sim.sus * 1.4, d < 5 && b.st !== 'sit' ? 0.5 : 0), 0, 1)); } else snd.setTense(sim.left < 14 ? 0.8 : sim.staff.some((e) => e.aware > 0.5 && dist(e, b) < 4) ? 0.45 : 0);
  if ((keyT -= dt) < 0) { keyT = 0.05 + Math.random() * 0.28; snd.play('key', 0.5); }
}

// ── 操作 ──
const goHome = () => { inp.home = true; inp.ctx = false; };
function bindInput() {
  const cv = view.canvas, ptr = new Map(); let pinch = 0;
  const setStick = (p, e) => { let dx = e.clientX - p.x, dy = e.clientY - p.y; const l = Math.hypot(dx, dy), m = 46; if (l > m) { p.x += dx * (1 - m / l) * 0.6; p.y += dy * (1 - m / l) * 0.6; dx *= m / l; dy *= m / l; } inp.sx = Math.abs(dx) < 5 ? 0 : dx / m; inp.sy = Math.abs(dy) < 5 ? 0 : -dy / m; stick.style.cssText = `left:${p.x - 58}px;top:${p.y - 58}px;bottom:auto`; stick.firstChild.style.transform = `translate(${dx}px,${dy}px)`; };
  cv.addEventListener('pointerdown', (e) => { snd.unlock(); if (!game || paused || !sheet.hidden) return; cv.setPointerCapture(e.pointerId); const left = e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.5 && ![...ptr.values()].some((p) => p.k === 's'); const p = { k: left ? 's' : 'l', x: e.clientX, y: e.clientY }; ptr.set(e.pointerId, p); if (left) setStick(p, e); });
  cv.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) return; if (p.k === 's') { setStick(p, e); return; } const g = view.rig, looks = [...ptr.values()].filter((q) => q.k === 'l'), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (looks.length === 2) { const d = Math.hypot(looks[0].x - looks[1].x, looks[0].y - looks[1].y); if (pinch) g.dist = clamp(g.dist * pinch / d, 3, 11); pinch = d; return; } const s = 0.0058; g.yaw = wrap(g.yaw - dx * s * (view.fps ? 0.8 : 1)); g.pitch = clamp(g.pitch + dy * s * 0.7, view.fps ? 0.1 : 0.22, 1.3); g.look = view.time; });
  const up = (e) => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); pinch = 0; if (p.k === 's') { inp.sx = inp.sy = 0; stick.style.cssText = ''; stick.firstChild.style.transform = ''; } }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, up);
  cv.addEventListener('wheel', (e) => { if (game && !paused) view.rig.dist = clamp(view.rig.dist * (1 + Math.sign(e.deltaY) * 0.09), 3, 11); }, { passive: true });
  addEventListener('contextmenu', (e) => { if (!e.target.closest('.field,.code')) e.preventDefault(); });
  pad.addEventListener('pointerdown', (e) => { const b = e.target.closest('.act'); if (!b || b.disabled || paused || ended) return; e.preventDefault(); snd.unlock(); if (b.dataset.k === 'sneak') { inp.sneak = !inp.sneak; return; } if (b.dataset.k === 'home') { goHome(); return; } try { b.setPointerCapture(e.pointerId); } catch { /* 已放開 */ } b.classList.add('down'); if (b.dataset.hold) inp.hold = b.dataset.hold; else if (b.dataset.k === 'grab') inp.grab = true; else inp.ctx = true; });
  const rel = (e) => { const b = e.target.closest?.('.act'); b?.classList.remove('down'); if (b?.dataset.hold && inp.hold === b.dataset.hold) { inp.hold = null; snd.play('hide'); } if (b?.dataset.k === 'ctx') inp.ctx = false; }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, rel); addEventListener('pointerup', () => { if (!inp.keyCtx && padKey === 'up' && !$('.act.down', pad)) inp.ctx = false; });
  const map = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyQ: 'q', KeyE: 'e' };
  addEventListener('keydown', (e) => {
    if (e.target.closest?.('.field,.code') && e.code !== 'Escape') return; if (e.code === 'Escape') { if (state === 'play' && game && !ended && !paused && sheet.hidden) history.back(); else if (game && !sheet.hidden && !sim.over) act('resume'); else if (state !== 'home' || !sheet.hidden) history.back(); return; }
    if (!game || paused || ended || !sheet.hidden) return; root.classList.add('keys'); if (map[e.code]) { inp.keys.add(map[e.code]); e.preventDefault(); return; } if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
    if (e.code.startsWith('Shift')) inp.shift = true; if (e.code === 'KeyC') inp.sneak = !inp.sneak; if (e.code === 'KeyV') toggleView(); if (e.code === 'KeyR' && padKey === 'up') goHome(); if (e.code === 'Space') { e.preventDefault(); if (game.mode === 'boss') inp.grab = true; else { inp.ctx = true; inp.keyCtx = true; } } const n = +e.code.replace('Digit', ''); if (game.mode === 'staff' && n >= 1 && n <= 5) inp.hold = SEAT_KINDS[n - 1];
  });
  addEventListener('keyup', (e) => { if (map[e.code]) inp.keys.delete(map[e.code]); if (e.code.startsWith('Shift')) inp.shift = false; if (e.code === 'Space') { inp.ctx = false; inp.keyCtx = false; } const n = +e.code.replace('Digit', ''); if (n && inp.hold === SEAT_KINDS[n - 1]) { inp.hold = null; snd.play('hide'); } });
  addEventListener('blur', () => { inp.keys.clear(); inp.shift = false; inp.hold = null; inp.ctx = false; });
  document.addEventListener('visibilitychange', () => { snd.sleep(document.hidden); if (game?.live) { if (document.hidden) { inp.hold = null; inp.ctx = false; inp.keys.clear(); inp.sx = inp.sy = 0; if (!ended && !paused) { if (room.hosting()) room.hide(true, away); else { sim.step(0.001, {}); room.step(sim, 2); } } } else room.hide(false); } else if (document.hidden && game && !paused && !ended) { paused = true; history.back(); } });
}
function away(dt) { if (!game?.live || ended || sim.over) return; sim.step(dt, {}); room.step(sim, dt); sim.events = sim.events.filter((e) => e.t === 'end'); } // 開房的人在別的分頁時
function toggleView() { view.fps = !view.fps; const g = view.rig; if (view.fps) { g.pitch = 0.62; g.yaw = sim.me.yaw; } else g.pitch = g.p0; g.look = view.time; }

// ── 按鈕 ──
let edit = null;
function editSeat(id) {
  edit = { ...lookOf(id), id }; nav('edit'); const boss = id === 'boss', who = boss ? '老闆' : `分機 ${id}`;
  openSheet(`${face(id)}<input class="field" maxlength="8" placeholder="${who}" value="${esc(nameOf(id))}" aria-label="${who}的姓名"><div class="who" role="group" aria-label="角色"><button data-who="0">女生</button><button data-who="1">男生</button></div><div class="hair"><span aria-live="polite"></span><button class="ic specs" data-specs="1" aria-label="眼鏡">${icon('glasses')}</button></div><div class="hairs" role="group" aria-label="髮型"></div><div class="tones" role="group" aria-label="髮色">${HAIRC.map((c, i) => `<button data-tone="${i}" aria-label="${HAIRC_NAMES[i]}" style="--c:${c}"></button>`).join('')}</div>${boss ? '' : `<div class="favs"><span>最愛</span>${SEAT_KINDS.map((k) => `<button data-fav="${k}">${icon(k)}${FAV_NAMES[k]}</button>`).join('')}</div>`}<button class="go" data-act="done">儲存</button>`);
  $('.card', sheet).classList.add('edit'); drawEdit(); $('.hairs', sheet).addEventListener('wheel', (e) => { const q = e.currentTarget; if (q.scrollWidth > q.clientWidth && !e.deltaX) { q.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
}
function drawEdit() {
  const on = (sel, f) => $$(sel, sheet).forEach((b) => { const v = f(b.dataset); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }), S = $('.hairs', sheet), L = hairList(edit.m), sex = String(!!edit.m), tint = sex + edit.c, fresh = S.dataset.sex !== sex;
  if (fresh) { S.dataset.sex = sex; S.innerHTML = L.map((h) => `<button data-hair="${h}" aria-label="${HAIR_NAMES[h]}"><canvas width="128" height="128"></canvas></button>`).join(''); } $('.hair span', sheet).textContent = HAIR_NAMES[edit.h];
  on('[data-who]', (d) => (d.who === '1') === !!edit.m); on('[data-hair]', (d) => +d.hair === edit.h); on('[data-tone]', (d) => +d.tone === edit.c); on('[data-specs]', () => !!edit.g); on('[data-fav]', (d) => d.fav === edit.f);
  if (fresh) { const b = $('.on', S); S.scrollLeft = b.offsetLeft - (S.clientWidth - b.offsetWidth) / 2; } // 選到的那個捲到中間
  if (S.dataset.tint !== tint) { S.dataset.tint = tint; const cv = $$('canvas', S); view.setHairs(edit.id, L.map((h, i) => ({ cv: cv[i], look: { m: !!edit.m, h, c: edit.c } })), L.indexOf(edit.h)); }
  view.setFaces([{ cv: $('.face', sheet), id: edit.id, look: { ...edit }, ...(edit.f ? acting(edit.f) : {}) }]);
}
// 密語：輸入一次，這台裝置就會記住
function askPass() {
  nav('pass'); openSheet(`<h2>輸入密語</h2><input class="field" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" aria-label="密語" aria-describedby="no"><p id="no" role="alert"></p><button class="go" data-act="unlock">解鎖</button>`); $('.card', sheet).classList.add('key');
  const f = $('.field', sheet); f.oninput = () => { f.classList.remove('bad'); $('#no').textContent = ''; }; f.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); act('unlock'); } }; f.focus();
}
async function tryPass() {
  const f = $('.field', sheet), b = $('.go', sheet); if (b.disabled) return; if (!f.value.trim()) { f.focus(); return; }
  b.disabled = true; const ok = await unlock(f.value).catch(() => false); b.disabled = false;
  if (ok) { if (!game) view.makePeople(); if (f.isConnected) history.back(); else if (!game) show(state); note('已顯示姓名'); } else if (f.isConnected) { f.classList.remove('bad'); void f.offsetWidth; f.classList.add('bad'); $('#no').textContent = '密語不對'; f.focus(); f.select(); }
}
async function act(a) {
  snd.unlock(); snd.play('tap');
  if (a === 'back' || a === 'quit') { if (a === 'quit') history.go(sim.over ? -2 : -1); else history.back(); }
  if (a === 'sound') { store.sound = !store.sound; save(); snd.setOn(store.sound); show('home'); }
  if (a === 'work' && store.seat) begin('staff', store.lv || 0, store.seat);
  if (a === 'resume') { nav('play'); resume(); }
  if (a === 'again' || a === 'next') { const g = game; if (history.state?.s === 'pause') nav('play'); else history.replaceState({ s: 'play' }, '', '#play'); startGame(g.mode, g.level + (a === 'next' ? 1 : 0), g.seat); }
  if (a === 'done') { setPerson(edit.id, $('.field', sheet).value, edit); view.addPerson(edit.id); history.back(); }
  if (a === 'share') share();
  if (a === 'mkroom') { const b = $('[data-act=mkroom]'); b.disabled = true; $('b', b).textContent = '開房中'; room.make(); }
  if (a === 'invite') room.invite(); if (a === 'send' || a === 'link') room.share(a === 'link');
  if (a === 'live') room.start(); if (a === 'ready') { snd.play('tap'); room.ready(); } if (a === 'lobby') toRoom(); if (a === 'close') { leaving = true; history.go(-2); } if (a === 'exit') { leaving = true; history.go(-2); }
  if (a === 'over') { nav('play'); resume(); sim.finish(true); room.step(sim, 0); }
  if (a === 'pass') askPass();
  if (a === 'unlock') tryPass();
  if (a === 'copy') { const t = exportText(); try { await navigator.clipboard.writeText(t); note('已複製'); } catch { nav('paste'); openSheet(`<h2>名單</h2><textarea class="field" readonly>${esc(t)}</textarea>`); $('.field', sheet).select(); } }
  if (a === 'paste') { nav('paste'); openSheet(`<h2>貼上名單</h2><textarea class="field" placeholder="111 王小明&#10;112 陳小美" aria-label="名單"></textarea><button class="go" data-act="import">套用</button>`); $('.field', sheet).focus(); }
  if (a === 'import') { const n = importText($('.field', sheet).value); if (!n) { $('.field', sheet).focus(); note('每行一位：分機 空格 姓名'); return; } view.makePeople(); history.back(); note(`已更新 ${n} 位`); }
}
let noteT; function note(t) { let e = $('#note'); if (!e) { e = document.createElement('div'); e.id = 'note'; e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 18px 10px;border-radius:13px;z-index:9;white-space:nowrap;pointer-events:none'; document.body.append(e); } e.textContent = t; e.hidden = false; clearTimeout(noteT); noteT = setTimeout(() => { e.hidden = true; }, 2000); }
addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.act) act(d.act); else if (d.go) { snd.unlock(); snd.play('tap'); goTo(d.go); }
  else if (d.lv) { snd.play('tap'); room.level(+d.lv); }
  else if (d.day) begin('boss', +d.day); else if (d.boss) { store.lv = +d.boss; save(); show('staff'); }
  else if (d.seat) { snd.play('tap'); if (state === 'roster') editSeat(d.seat); else if (state === 'room') room.pick(d.seat); else { store.seat = d.seat; save(); show('staff'); } }
  else if (d.who || d.hair || d.tone || d.specs || d.fav) { if (d.who) edit = recast(edit.id, edit, d.who === '1'); if (d.hair) edit.h = +d.hair; if (d.tone) edit.c = +d.tone; if (d.specs) edit.g = !edit.g; if (d.fav) edit.f = d.fav; snd.play('tap'); drawEdit(); }
  else if (b.id === 'bPause') history.back(); else if (b.id === 'bView') toggleView();
});

// ── 更新 ──
// 打開或回到這一頁時問一次有沒有新版。有的話在首頁重新整理換上，遊戲或輸入到一半先不動，回首頁再換
const VER = $('script[src*="?v="]')?.src.split('?v=')[1]; let newer = false;
function renew() { if (!newer || state !== 'home' || game || !sheet.hidden) return; newer = false; try { if (Date.now() - (sessionStorage.moyuRenew || 0) < 2e4) return; sessionStorage.moyuRenew = Date.now(); location.reload(); } catch { /* 無痕模式 */ } }
async function lookNew() { if (location.protocol !== 'https:' || !VER || document.hidden) return; try { const t = await (await fetch('index.html', { cache: 'no-cache' })).text(); if (t.includes('?v=') && !t.includes(`?v=${VER}`)) { newer = true; renew(); } } catch { /* 離線 */ } }

// ── 連線 ──
// 從哪個畫面進遊戲都一樣：房間 → 暫停 → 遊戲
function startLive(s, lv) { const h = history.state?.s; if (['invite', 'close', 'pass'].includes(h)) history.replaceState({ s: 'pause' }, '', '#pause'); else if (h === 'room') nav('pause'); if (h === 'result' || h === 'play') history.replaceState({ s: 'play' }, '', '#play'); else nav('play'); startGame(s.mode, lv, s.me.id, s); }
function toRoom() { const n = { play: -2, result: -2, pause: -1, invite: -1, close: -1, pass: -1 }[history.state?.s]; if (n) history.go(n); }
function gone() { const n = { play: -3, result: -3, pause: -2, invite: -2, close: -2, pass: -2, room: -1 }[history.state?.s]; if (game) { game.live = false; stopGame(); } closeSheet(); note(leaving ? '已離開' : '房間關掉了'); leaving = false; if (n) history.go(n); }
room.setup({ page: (...a) => page(...a), chart, face, esc, note: (t) => note(t), nav, show, sheet: openSheet, start: startLive, toRoom, gone, sim: () => sim, game: () => game, state: () => state });
addEventListener('input', (e) => { const f = e.target; if (!f.classList.contains('code')) return; f.value = f.value.normalize('NFKC').replace(/\D/g, ''); if (f.value.length === 4) { f.blur(); room.enter(f.value, true); } });

// ── 啟動 ──
const localRoster = () => new Promise((res) => { if (location.protocol !== 'file:' && !['localhost', '127.0.0.1'].includes(location.hostname)) return res(); const s = document.createElement('script'); s.src = 'roster.local.js'; s.onload = () => { setLocal(window.MOYU_ROSTER); res(); }; s.onerror = () => res(); document.head.append(s); });
(async () => {
  await localRoster(); await unlockSaved(); snd.setOn(store.sound); $('#bView').innerHTML = icon('view'); $('#bPause').innerHTML = icon('pause');
  try { view = new View(); } catch { scrEl.innerHTML = '<section class="home"><h1>摸魚辦公室</h1><div class="pill">這個瀏覽器無法顯示 3D，請改用 Chrome</div></section>'; return; }
  demo(); bindInput(); const s = history.state?.s || location.hash.slice(1), code = room.codeInUrl();
  if (code && (!history.state?.s || history.state.s === 'home')) { history.replaceState({ s: 'home' }, '', `${location.pathname}#home`); show('home'); room.enter(code, true); } else
  if (history.state?.s && s !== 'home') { if (['play', 'result'].includes(s)) history.go(-2); else if (['pause', 'edit', 'paste', 'pass', 'invite', 'close'].includes(s)) history.back(); else render(s); } else if (['boss', 'staff', 'roster'].includes(s)) { history.replaceState({ s: 'home' }, '', '#home'); goTo(s); } else { history.replaceState({ s: 'home' }, '', '#home'); show('home'); }
  requestAnimationFrame(loop); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  lookNew(); addEventListener('focus', lookNew); document.addEventListener('visibilitychange', lookNew);
  window.__moyu = { get sim() { return sim; }, view, inp, get game() { return game; } };
})();
