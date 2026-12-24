// 即時合成的音效與背景音樂
let ac, master, sfx, bgm, noise, timer, beat = 0, next = 0, tense = 0, on = true;
const now = () => ac.currentTime;
export function unlock() {
  if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); master = ac.createGain(); master.connect(ac.destination); sfx = ac.createGain(); sfx.gain.value = 0.55; sfx.connect(master); bgm = ac.createGain(); bgm.gain.value = 0.16; bgm.connect(master); const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = b; master.gain.value = on ? 1 : 0; }
  if (ac.state === 'suspended') ac.resume();
}
export const setOn = (v) => { on = v; if (master) master.gain.setTargetAtTime(v ? 1 : 0, now(), 0.02); };
export const sleep = (v) => { if (ac) v ? ac.suspend() : ac.resume(); };
function tone(f, t, d, v, type = 'sine', to = null, out = sfx) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.02); }
function hiss(t, d, v, f, q = 1, type = 'bandpass', out = sfx) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d + 0.02); }
const S = {
  step: (v = 1) => { const t = now(); hiss(t, 0.07, 0.25 * v, 420 + Math.random() * 160, 1.2); tone(110, t, 0.06, 0.16 * v, 'sine', 60); },
  key: (v = 1) => hiss(now(), 0.025, 0.05 * v, 2400 + Math.random() * 1500, 2),
  grab: () => hiss(now(), 0.14, 0.2, 900, 0.8),
  catch: (c = 1) => { const t = now(); tone(150, t, 0.16, 0.7, 'sine', 55); hiss(t, 0.09, 0.5, 700, 0.7); [0, 4, 7, 12].forEach((n, i) => tone(523 * 2 ** ((n + Math.min(c - 1, 5) * 2) / 12), t + 0.07 + i * 0.06, 0.32, 0.17, 'triangle')); },
  wrong: () => { const t = now(); tone(210, t, 0.2, 0.22, 'square', 170); tone(160, t + 0.17, 0.34, 0.22, 'square', 105); },
  alert: (v = 1) => { const t = now(); tone(880, t, 0.09, 0.14 * v, 'triangle', 1320); },
  cough: () => { const t = now(); for (const o of [0, 0.2]) { hiss(t + o, 0.11, 0.55, 850, 1.4); tone(230, t + o, 0.09, 0.16, 'sawtooth', 150); } },
  slack: () => tone(520, now(), 0.08, 0.09, 'sine', 700), hide: () => tone(600, now(), 0.07, 0.07, 'sine', 380),
  strike: () => { const t = now(); tone(140, t, 0.3, 0.8, 'sine', 45); hiss(t, 0.16, 0.6, 500, 0.6); [392, 370, 349, 330].forEach((f, i) => tone(f, t + 0.18 + i * 0.17, i === 3 ? 0.7 : 0.2, 0.17, 'sawtooth')); },
  ring: () => { const t = now(); for (let k = 0; k < 2; k++) for (let i = 0; i < 10; i++) tone(i % 2 ? 1180 : 960, t + k * 0.75 + i * 0.045, 0.045, 0.12, 'square'); },
  dark: () => { const t = now(); tone(200, t, 0.9, 0.3, 'sawtooth', 32); hiss(t, 0.06, 0.5, 1800, 1); }, light: () => { const t = now(); hiss(t, 0.05, 0.4, 2200, 1); tone(120, t, 0.4, 0.12, 'sawtooth', 240); },
  tea: () => { const t = now(); [784, 988, 1175].forEach((f, i) => tone(f, t + i * 0.12, 0.5, 0.15, 'sine')); },
  bell: () => { const t = now(); [659, 523, 587, 392].forEach((f, i) => { tone(f, t + i * 0.42, 1.1, 0.2, 'sine'); tone(f * 2.01, t + i * 0.42, 0.6, 0.05, 'sine'); }); },
  win: () => { const t = now(); [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, 0.35, 0.18, 'triangle')); },
  lose: () => { const t = now(); [440, 392, 349, 294].forEach((f, i) => tone(f, t + i * 0.2, 0.4, 0.16, 'triangle')); },
  // 看不到人時的聲音，pan 左右聲道
  cue: ({ k, v, pan }) => {
    const t = now(), p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (p.pan) p.pan.value = pan; p.connect(sfx);
    if (k === 'snack' || k === 'dessert') for (let i = 0; i < 4; i++) hiss(t + i * 0.12, 0.05, 0.85 * v, 2600 + (i % 2) * 900, 1.6, 'bandpass', p);
    else if (k === 'nap') { hiss(t, 0.5, 0.28 * v, 380, 2.2, 'bandpass', p); tone(92, t, 0.5, 0.2 * v, 'sawtooth', 70, p); hiss(t + 0.7, 0.45, 0.16 * v, 1100, 1.6, 'bandpass', p); }
    else if (k === 'phone') { tone(1319, t, 0.16, 0.16 * v, 'sine', null, p); tone(1047, t + 0.13, 0.3, 0.16 * v, 'sine', null, p); }
    else if (k === 'coffee') for (let i = 0; i < 5; i++) tone(260 + (i % 3) * 70, t + i * 0.09, 0.07, 0.16 * v, 'sine', 420, p);
    else for (let i = 0; i < 4; i++) tone(620 - i * 40, t + i * 0.1, 0.07, 0.2 * v, 'triangle', 760 - i * 40, p);
  },
  tap: () => tone(660, now(), 0.05, 0.08, 'sine', 820),
};
export const play = (k, a) => { if (ac && on && ac.state === 'running') S[k](a); };
// 躡手躡腳的撥弦小曲；tense 越高越緊
const BASS = [0, null, 7, null, 3, null, 7, 10, -2, null, 5, null, 2, null, 5, 8], MEL = [12, null, null, 15, null, 19, null, null, 10, null, 14, null, null, 17, null, 15, null, 12, null, null, 7, null, 10, null, null, 14, null, 10, null, null, 5, null];
export const setTense = (v) => { tense = v; };
export function music(play) {
  clearInterval(timer); timer = null; if (!play || !ac) return; next = now() + 0.1;
  timer = setInterval(() => { if (ac.state !== 'running') return; if (next < now() - 1) next = now() + 0.05; const sp = 0.235 - tense * 0.045; while (next < now() + 0.25) { const b = BASS[beat % 16], m = MEL[beat % 32]; if (b !== null) tone(110 * 2 ** (b / 12), next, 0.24, 0.6, 'triangle', null, bgm); if (m !== null && tense < 0.7) tone(220 * 2 ** (m / 12), next, 0.3, 0.32, 'sine', null, bgm); if (tense > 0.3) hiss(next, 0.03, 0.3 * tense, 6500, 1, 'highpass', bgm); beat++; next += sp * (beat % 2 ? 1.12 : 0.88); } }, 60);
}
