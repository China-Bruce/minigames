/* 拔拔鼻毛 Pluck Pluck —— 卡通鼻孔特写，按住鼻毛匀速往外拉：太快/太猛会断，粗毛要蓄力更久。纯 Canvas 矢量绘制，音效 Web Audio 合成。 */
(() => {
'use strict';
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const DW = 360, DH = 640;
let CW = 0, CH = 0, DPR = 1, S = 1, OX = 0, OY = 0;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot;

/* ---------- 关卡 ---------- */
const NOSES = [
  { key: 'n.button', skin: '#ffd9c2', skin2: '#f7b99c', blush: '#ff9fb0', n: 6, thick: [0, .35], curly: 0, white: 0, scale: .92 },
  { key: 'n.big', skin: '#f9caa8', skin2: '#eba882', blush: '#ff94a6', n: 8, thick: [.1, .7], curly: 0, white: 0, scale: 1.05 },
  { key: 'n.curly', skin: '#f0bf98', skin2: '#dc9c74', blush: '#ff8f9e', n: 9, thick: [.15, .8], curly: .5, white: 0, scale: 1 },
  { key: 'n.grandpa', skin: '#f6cdb1', skin2: '#e3a98a', blush: '#ffa0ae', n: 10, thick: [.3, .9], curly: .25, white: .5, scale: 1.04, brows: '#d9d4cc' },
];
const nostrilsFor = sc => [
  { x: 180 - 54 * sc, y: 418, rx: 40 * sc, ry: 27 * sc, rot: -.28 },
  { x: 180 + 54 * sc, y: 418, rx: 40 * sc, ry: 27 * sc, rot: .28 },
];
const LO = .42, HI = .86;   // 拉力绿区

const G = {
  phase: 'menu', level: 1, score: 0, levelScore: 0, combo: 0, lastPluck: -9, time: 0,
  hairs: [], flyers: [], parts: [], pops: [], tears: [], confetti: [],
  nose: NOSES[0], nostrils: nostrilsFor(.92), grab: null, ptr: { x: 180, y: 470, on: false, hover: false },
  plucked: 0, snaps: 0, perfects: 0, total: 0, shake: 0, twitch: 0, wince: 0, mouthO: 0, ouch: 0, blinkT: 2, blink: 0,
  sneeze: 0, sneezeFired: false, clearT: -1, hintT: 0, T: 0, lastHint: '',
};
window.__pk = { G };

/* ---------- 画布尺寸 ---------- */
function resize() {
  const r = $('stage').getBoundingClientRect();
  CW = r.width; CH = r.height; DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(CW * DPR); cv.height = Math.round(CH * DPR);
  // 手机：按宽度铺满（上限 1.2）；电脑：按高度放大，鼻子居中
  S = CW >= 500 ? Math.min(CW / DW, (CH - 40) / 600, 2.2) : Math.min(CW / DW, CH / 600, 1.2);
  OX = (CW - DW * S) / 2;
  OY = (CH - DH * S) / 2 + (CW >= 500 ? 10 : 0);
  if (G.phase !== 'play') render();
}
addEventListener('resize', resize);
const toD = (x, y) => ({ x: (x - OX) / S, y: (y - OY) / S });
const toScr = (x, y) => ({ x: OX + x * S, y: OY + y * S });

/* ---------- 鼻毛 ---------- */
function inNostril(n, x, y) {
  const c = Math.cos(-n.rot), s = Math.sin(-n.rot), dx = x - n.x, dy = y - n.y;
  const u = dx * c - dy * s, v = dx * s + dy * c;
  return (u * u) / (n.rx * n.rx) + (v * v) / (n.ry * n.ry) < 1;
}
function genHairs(level) {
  const N = NOSES[(level - 1) % NOSES.length], loop = Math.floor((level - 1) / NOSES.length);
  const count = N.n + loop * 2;
  const hs = [];
  const per = [Math.ceil(count / 2), Math.floor(count / 2)];
  G.nostrils.forEach((n, ni) => {
    const k = per[ni];
    for (let i = 0; i < k; i++) {
      const u = -.68 + 1.36 * (i + .5) / k + rand(-.06, .06);
      const v = rand(.05, .45);
      const rx = n.x + Math.cos(n.rot) * u * n.rx * .82 - Math.sin(n.rot) * v * n.ry;
      const ry = n.y + Math.sin(n.rot) * u * n.rx * .82 + Math.cos(n.rot) * v * n.ry;
      const a = Math.PI / 2 + u * .95 + (ni ? .12 : -.12) + rand(-.18, .18);
      const dx = Math.cos(a), dy = Math.sin(a);
      let dIn = 0; while (dIn < 80 && inNostril(n, rx + dx * dIn, ry + dy * dIn)) dIn += 1;
      let th = clamp(rand(N.thick[0], N.thick[1]) + loop * .08, 0, 1);
      const white = Math.random() < N.white;
      if (white) th = Math.max(th, .7);
      const out = rand(30, 46) + th * 14;
      hs.push({
        id: hs.length, ni, rx, ry, dx, dy, dIn, L: dIn + out, th, white,
        curl: rand(-.32, .32), wav: Math.random() < N.curly ? rand(.6, 1) : 0, ph: rand(0, 6.28),
        p: 0, need: .55 + 1.3 * th, D: 52 + 58 * th, out: false, snapped: 0,
      });
    }
  });
  // 第 4 关（及以后每轮）来一根「老大」：又粗又长的白毛
  if (N.white && hs.length) { const b = hs[Math.floor(hs.length / 2)]; b.th = 1; b.white = true; b.L = b.dIn + 52; b.need = 2.1; b.D = 115; b.boss = true; }
  return hs;
}
// 鼻毛折线（设计坐标）
function hairPts(h, out) {
  const N = 16, pts = out || [];
  pts.length = 0;
  const g = G.grab && G.grab.h === h ? G.grab : null;
  if (g) {
    const P = g.P, k = clamp(h.p / h.need, 0, 1);
    const ux = P.x - h.rx, uy = P.y - h.ry, ul = hyp(ux, uy) || 1;
    const rootLen = 6 + 12 * h.th;
    const R = { x: h.rx + ux / ul * rootLen * k, y: h.ry + uy / ul * rootLen * k };
    const mx = (R.x + P.x) / 2, my = (R.y + P.y) / 2, len = hyp(P.x - R.x, P.y - R.y);
    const bend = h.curl * len * (1 - clamp(G.T, 0, 1)) * .8;
    const cx = mx - uy / ul * bend, cy = my + ux / ul * bend;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      pts.push({ x: a * R.x + b * cx + c * P.x, y: a * R.y + b * cy + c * P.y });
    }
    const rest = Math.max(0, h.L - g.s0);   // 夹住点之外剩下的一截，顺着拉的方向垂下来
    for (let i = 1; i <= 5; i++) { const t = i / 5; pts.push({ x: P.x + ux / ul * rest * t, y: P.y + uy / ul * rest * t + rest * t * t * .25 }); }
    return pts;
  }
  const sway = Math.sin(G.time * 2.2 + h.ph) * .045 + (G.sneeze > 0 ? Math.sin(G.time * 30 + h.ph) * .2 * G.sneeze : 0);
  const ca = Math.cos(sway), sa = Math.sin(sway);
  const dx = h.dx * ca - h.dy * sa, dy = h.dx * sa + h.dy * ca;
  const px = -dy, py = dx;
  for (let i = 0; i <= N; i++) {
    const t = i / N, s = t * h.L;
    const bend = h.curl * h.L * 4 * t * (1 - t) * .5 * t;
    const w = h.wav ? Math.sin(t * Math.PI * 3.2 + h.ph) * 3.2 * h.wav * t : 0;
    pts.push({ x: h.rx + dx * s + px * (bend + w), y: h.ry + dy * s + py * (bend + w) + t * t * 3 });
  }
  return pts;
}
const tmpPts = [];
function hitHair(p) {
  let best = null, bd = 1e9;
  for (const h of G.hairs) {
    if (h.out) continue;
    const pts = hairPts(h, tmpPts);
    const from = Math.floor(pts.length * Math.min(.55, h.dIn / h.L * .7));
    for (let i = from; i < pts.length; i++) {
      const d = hyp(pts[i].x - p.x, pts[i].y - p.y) - (i === pts.length - 1 ? 2 : 0);
      if (d < bd) { bd = d; best = { h, s: h.L * i / (pts.length - 1) }; }
    }
  }
  return best && bd < 20 + 3 * best.h.th ? best : null;
}

/* ---------- 音效（Web Audio 合成） ---------- */
let AC = null, master = null, noiseBuf = null, sndOn = true, vibOn = true, crOsc = null, crG = null, crLfo = null;
try { sndOn = localStorage.getItem('pkp_snd') !== '0'; vibOn = localStorage.getItem('pkp_vib') !== '0'; } catch (e) {}
function initAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = sndOn ? .7 : 0; master.connect(AC.destination);
      noiseBuf = AC.createBuffer(1, AC.sampleRate * .5, AC.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // 拉扯时的「吱——」：三角波 + 颤音，音高随拉力升高
      crOsc = AC.createOscillator(); crOsc.type = 'triangle'; crOsc.frequency.value = 160;
      crLfo = AC.createOscillator(); crLfo.frequency.value = 9; const lg = AC.createGain(); lg.gain.value = 10; crLfo.connect(lg); lg.connect(crOsc.frequency);
      const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200;
      crG = AC.createGain(); crG.gain.value = 0; crOsc.connect(lp); lp.connect(crG); crG.connect(master); crOsc.start(); crLfo.start();
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
}
function tone(type, f0, f1, dur, vol, delay) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .02);
}
function noise(dur, vol, type, freq, q, delay) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const s = AC.createBufferSource(); s.buffer = noiseBuf;
  const f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 2000; f.Q.value = q || 1;
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .02);
}
const SFX = {
  pop(c) { const k = 1 + Math.min(c, 8) * .06; tone('sine', 320 * k, 980 * k, .09, .55); tone('sine', 900 * k, 1500 * k, .06, .18, .03); noise(.05, .25, 'highpass', 3000, .7); },
  perfect() { [0, 4, 7, 12].forEach((s, i) => tone('triangle', 660 * Math.pow(2, s / 12), 660 * Math.pow(2, s / 12), .14, .16, .05 + i * .05)); },
  snap() { noise(.07, .5, 'bandpass', 2400, 2); tone('sine', 260, 70, .25, .45); tone('square', 120, 60, .12, .08, .02); },
  ouch() { tone('square', 820, 520, .1, .07); tone('square', 640, 420, .12, .06, .1); },
  grab() { tone('sine', 1500, 1900, .04, .12); noise(.02, .12, 'highpass', 5000, 1); },
  combo(n) { tone('triangle', 523 * Math.pow(2, Math.min(n, 10) / 12), 1046, .12, .12); },
  clear() { [0, 4, 7, 12, 16].forEach((s, i) => tone('triangle', 523 * Math.pow(2, s / 12), 523 * Math.pow(2, s / 12), .22, .2, i * .1)); },
  ah() { tone('sine', 380, 520, .35, .1); tone('sine', 420, 600, .35, .1, .4); },
  choo() { noise(.35, .6, 'bandpass', 1400, .8); tone('sawtooth', 300, 90, .3, .12); },
};
function vib(p) { if (vibOn && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} }
function creak(T, on) {
  if (!AC || !crG) return; const t = AC.currentTime;
  crG.gain.setTargetAtTime(on ? .03 + .08 * clamp(T, 0, 1.1) : 0, t, .04);
  crOsc.frequency.setTargetAtTime(140 + 320 * clamp(T, 0, 1.2), t, .05);
}

/* ---------- 反馈 ---------- */
function popup(text, x, y, col, size) { G.pops.push({ text, x, y, col: col || '#ff5c8a', size: size || 24, t: 0 }); }
function sparkle(x, y, n, cols) {
  cols = cols || ['#fff', '#ffd36e', '#ff8fb1', '#8fe3ff'];
  for (let i = 0; i < n; i++) {
    const a = rand(0, 6.28), sp = rand(60, 220);
    G.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, t: 0, life: rand(.5, .9), r: rand(2.5, 5.5), col: cols[i % cols.length], kind: Math.random() < .35 ? 'heart' : 'star', rot: rand(0, 6) });
  }
}
let hintTimer = 0;
function hint(k, sec) {
  const el = $('hint'); el.dataset.k = k; el.textContent = tr(k); el.classList.add('show');
  clearTimeout(hintTimer); hintTimer = setTimeout(() => el.classList.remove('show'), (sec || 2.6) * 1000);
}
function showCombo(n) {
  const el = $('combo'); el.textContent = tr('combo', { n }); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
}
function hud() {
  $('lvl').textContent = tr('lvl', { n: G.level, name: tr(G.nose.key) });
  $('score').textContent = tr('score', { s: G.score });
  $('doneN').textContent = G.plucked; $('leftN').textContent = G.hairs.filter(h => !h.out).length;
}
function meter() {
  const g = G.grab, T = g ? G.T : 0;
  const f = $('pfill');
  f.style.width = clamp(T, 0, 1) * 100 + '%';
  f.style.background = !g ? '#8ecbff' : T > HI ? 'linear-gradient(90deg,#ffb36b,#ff4d6d)' : T >= LO ? 'linear-gradient(90deg,#7be0b3,#37d67a)' : 'linear-gradient(90deg,#8ecbff,#6fb6ff)';
  let w = '—';
  if (g) w = g.fast ? tr('pw.fast') : T > HI ? tr('pw.hard') : T >= LO ? tr('pw.good') : tr('pw.pull');
  else if (G.phase === 'play') w = tr('pw.grab');
  const pw = $('pword'); if (pw.textContent !== w) pw.textContent = w;
}
$('pzone').style.left = LO * 100 + '%'; $('pzone').style.width = (HI - LO) * 100 + '%';

/* ---------- 拔出 / 拉断 ---------- */
function pluck(h) {
  const g = G.grab; G.grab = null; creak(0, false);
  h.out = true; G.plucked++;
  const pts = hairPts(h, []).map(p => ({ ...p }));
  // 拔出时整根带着白色毛囊飞出去
  const P = g.P, ux = P.x - h.rx, uy = P.y - h.ry, ul = hyp(ux, uy) || 1;
  G.flyers.push({ pts, h, x: 0, y: 0, vx: ux / ul * 260 + rand(-40, 40), vy: uy / ul * 200 - 260, rot: 0, vr: rand(-6, 6), cx: P.x, cy: P.y, t: 0 });
  const perfect = g.offT < .12 && !g.wasFast;
  G.combo = G.time - G.lastPluck < 2.4 ? G.combo + 1 : 1; G.lastPluck = G.time;
  const mult = 1 + Math.min(G.combo - 1, 8) * .25;
  const base = Math.round((80 + 120 * h.th + (h.boss ? 200 : 0)) * (perfect ? 1.5 : 1) * mult);
  G.score += base; G.levelScore += base; if (perfect) G.perfects++;
  popup(tr('p.pop') + ' +' + base, P.x, P.y - 18, '#ff5c8a', 24 + h.th * 6);
  if (perfect) popup(tr('p.perfect'), P.x, P.y - 46, '#2bb673', 18);
  if (G.combo >= 2) { showCombo(G.combo); SFX.combo(G.combo); }
  SFX.pop(G.combo); if (perfect) SFX.perfect();
  vib(h.th > .6 ? [25, 30, 40] : 30);
  sparkle(h.rx, h.ry + 6, 14 + Math.round(h.th * 10));
  G.twitch = 1; G.wince = .45 + h.th * .3; G.mouthO = .5; G.shake = 3 + h.th * 5;
  if (h.th > .55 || h.boss) for (let i = 0; i < 2 + (h.boss ? 3 : 0); i++) tearDrop(i * .18);
  if (G.combo > 0 && G.combo % 5 === 0) { G.sneeze = 1.2; G.sneezeFired = false; popup(tr('p.ah'), 180, 300, '#8a5a68', 22); SFX.ah(); }
  hud();
  if (!G.hairs.some(x => !x.out)) { G.clearT = 1.1; hint('h.clear', 2); }
}
function snap(h, why) {
  const g = G.grab; G.grab = null; creak(0, false);
  G.snaps++; G.combo = 0;
  const lost = Math.min(G.levelScore, 30); G.levelScore -= lost; G.score = Math.max(0, G.score - lost);
  // 断掉的一截飞走，剩一小截短毛（根还在，还能再拔，但更难夹）
  const pts = hairPts(h, []).map(p => ({ ...p }));
  const cut = Math.floor(pts.length * .55);
  G.flyers.push({ pts: pts.slice(cut), h, x: 0, y: 0, vx: rand(-80, 80), vy: -160, rot: 0, vr: rand(-8, 8), cx: g.P.x, cy: g.P.y, t: 0, broken: true });
  h.L = h.dIn + Math.max(9, (h.L - h.dIn) * .45); h.p = 0; h.snapped++; h.curl *= .5; h.wav *= .5;
  popup(tr('p.snap') + (lost ? ' −' + lost : ''), g.P.x, g.P.y - 20, '#e8384f', 22);
  popup(tr('p.ouch'), 180, 250, '#b81d55', 20);
  SFX.snap(); SFX.ouch(); vib([20, 40, 20]);
  G.wince = .8; G.ouch = .8; G.shake = 7; G.twitch = .7; tearDrop(0);
  hint('h.snap', 2.4); hud();
}
function tearDrop(delay) {
  const side = Math.random() < .5 ? 0 : 1;
  G.tears.push({ x: side ? 262 : 98, y: 118, vy: 0, t: -(delay || 0), side });
}

/* ---------- 输入 ---------- */
function ptrPos(e) { const r = cv.getBoundingClientRect(); return toD(e.clientX - r.left, e.clientY - r.top); }
cv.addEventListener('pointerdown', e => {
  if (G.phase !== 'play') return;
  initAudio();
  const p = ptrPos(e); G.ptr.x = p.x; G.ptr.y = p.y; G.ptr.on = true;
  const hit = hitHair(p);
  if (hit) {
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    G.grab = { h: hit.h, P0: { ...p }, P: { ...p }, s0: hit.s, lastD: 0, v: 0, offT: 0, fast: 0, wasFast: false, t: 0, id: e.pointerId };
    G.T = 0; SFX.grab(); vib(8);
    if (hit.h.boss) hint('h.white', 2.4); else if (hit.h.th > .6 && !G.thickHinted) { G.thickHinted = true; hint('h.thick', 2.4); }
  }
  e.preventDefault();
});
cv.addEventListener('pointermove', e => {
  const p = ptrPos(e); G.ptr.x = p.x; G.ptr.y = p.y; G.ptr.hover = e.pointerType === 'mouse';
  if (G.grab && e.pointerId === G.grab.id) { G.grab.P.x = p.x; G.grab.P.y = p.y; }
});
function release(e) {
  G.ptr.on = false;
  if (G.grab && (!e || e.pointerId === G.grab.id)) { G.grab = null; G.T = 0; creak(0, false); }
}
cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') G.ptr.hover = false; });
['gesturestart', 'dblclick', 'contextmenu'].forEach(ev => document.addEventListener(ev, e => { if (e.target === cv) e.preventDefault(); }));

/* ---------- 流程 ---------- */
function startLevel(lv) {
  G.level = lv; G.nose = NOSES[(lv - 1) % NOSES.length];
  G.nostrils = nostrilsFor(G.nose.scale);
  G.hairs = genHairs(lv); G.flyers = []; G.parts = []; G.pops = []; G.tears = []; G.confetti = [];
  G.plucked = 0; G.snaps = 0; G.perfects = 0; G.levelScore = 0; G.combo = 0; G.grab = null; G.clearT = -1; G.T = 0;
  G.phase = 'play'; G.t0 = G.time;
  $('start').classList.remove('show'); $('result').classList.remove('show');
  hud(); meter();
  if (lv === 1) hint('h.start', 3.2);
}
function finish() {
  G.phase = 'result';
  const stars = G.snaps === 0 ? 3 : G.snaps <= 2 ? 2 : 1;
  const ratio = G.plucked ? G.perfects / G.plucked : 0;
  const rank = stars === 3 && ratio >= .5 ? 'S' : stars === 3 ? 'A' : stars === 2 ? 'B' : 'C';
  const bonus = stars * 100; G.score += bonus; G.levelScore += bonus;
  let best = 0; try { best = +localStorage.getItem('pkp_best') || 0; } catch (e) {}
  const rec = G.score > best; if (rec) { try { localStorage.setItem('pkp_best', G.score); } catch (e) {} }
  G.res = { stars, rank, rec };
  renderResult(); hud();
  $('result').classList.add('show');
  SFX.clear(); vib([30, 50, 30, 50, 60]);
  for (let i = 0; i < 90; i++) G.confetti.push({ x: rand(0, CW), y: rand(-CH * .5, 0), vx: rand(-30, 30), vy: rand(60, 180), r: rand(4, 8), rot: rand(0, 6), vr: rand(-6, 6), col: ['#ff8fb1', '#ffd36e', '#7be0b3', '#8fd3ff', '#c9a3ff'][i % 5] });
}
function renderResult() {
  if (!G.res) return;
  $('resT').textContent = tr('res.title', { n: G.level });
  $('resStars').textContent = '⭐'.repeat(G.res.stars) + '☆'.repeat(3 - G.res.stars);
  $('resRank').innerHTML = '<b>' + G.res.rank + '</b>' + tr('rank.' + G.res.rank);
  $('resTxt').innerHTML = tr('res.body', { n: G.plucked, s: G.snaps, p: G.perfects, ls: G.levelScore, score: G.score }) + (G.res.rec ? tr('res.record') : '');
}
$('btnStart').addEventListener('click', () => { initAudio(); G.score = 0; startLevel(1); });
$('btnNext').addEventListener('click', () => { initAudio(); startLevel(G.level + 1); });
$('btnAgain').addEventListener('click', () => { initAudio(); G.score = Math.max(0, G.score - G.levelScore); startLevel(G.level); });
function syncBtns() { $('btnSnd').classList.toggle('off', !sndOn); $('btnSnd').textContent = sndOn ? '🔊' : '🔇'; $('btnVib').classList.toggle('off', !vibOn); }
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('pkp_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .7 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('pkp_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
syncBtns();
window.PK_I18N.onChange(() => {
  hud(); meter(); renderResult();
  const b = $('best'); if (b.dataset.v) b.textContent = tr('best', { b: b.dataset.v });
  const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k);
  if (G.phase !== 'play') render();
});

/* ---------- 更新 ---------- */
function update(dt) {
  G.time += dt;
  const g = G.grab;
  if (g && G.phase === 'play') {
    const h = g.h; g.t += dt;
    const dr = hyp(g.P.x - h.rx, g.P.y - h.ry) - hyp(g.P0.x - h.rx, g.P0.y - h.ry);
    const d = Math.max(0, dr);
    const T = d / h.D; G.T = T;
    const inst = (d - g.lastD) / Math.max(dt, 1 / 120); g.lastD = d;
    g.v = lerp(g.v, inst, .22);
    const vmax = 560 - 270 * h.th;
    g.fast = g.v > vmax * .8 ? .4 : Math.max(0, g.fast - dt);
    if (g.v > vmax * .8) g.wasFast = true;
    creak(T, true);
    if (T >= 1.02) return snap(h, 'hard');
    if (g.v > vmax && T > .3) return snap(h, 'fast');
    if (T >= LO && T <= HI) h.p += dt * (.85 + .5 * (T - LO) / (HI - LO));
    else if (T > HI) g.offT += dt;
    if (h.p >= h.need) pluck(h);
  }
  for (const h of G.hairs) if (!h.out && (!g || g.h !== h)) h.p = Math.max(0, h.p - dt * 1.6);
  for (const f of G.flyers) { f.t += dt; f.vy += 900 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt; }
  G.flyers = G.flyers.filter(f => f.t < 1.6);
  for (const p of G.parts) { p.t += dt; p.vy += 300 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 4; }
  G.parts = G.parts.filter(p => p.t < p.life);
  for (const p of G.pops) p.t += dt;
  G.pops = G.pops.filter(p => p.t < 1.1);
  for (const t of G.tears) { t.t += dt; if (t.t > 0) { t.vy += 260 * dt; t.y += t.vy * dt; } }
  G.tears = G.tears.filter(t => t.y < 330);
  for (const c of G.confetti) { c.y += c.vy * dt; c.x += c.vx * dt + Math.sin(G.time * 3 + c.rot) * 20 * dt; c.rot += c.vr * dt; }
  G.confetti = G.confetti.filter(c => c.y < CH + 20);
  G.shake = Math.max(0, G.shake - dt * 22); G.twitch = Math.max(0, G.twitch - dt * 2.4);
  G.wince = Math.max(0, G.wince - dt); G.mouthO = Math.max(0, G.mouthO - dt); G.ouch = Math.max(0, G.ouch - dt);
  G.blinkT -= dt; if (G.blinkT < 0) { G.blink = .14; G.blinkT = rand(2.2, 4.5); } G.blink = Math.max(0, G.blink - dt);
  if (G.sneeze > 0) {
    G.sneeze -= dt;
    if (G.sneeze < .25 && !G.sneezeFired) { G.sneezeFired = true; G.shake = 12; popup(tr('p.choo'), 180, 330, '#ff5c8a', 34); SFX.choo(); vib([40, 30, 80]); sparkle(180, 440, 22, ['#fff', '#cfefff', '#a7e3ff']); }
  }
  if (G.clearT > 0) { G.clearT -= dt; if (G.clearT <= 0 && G.phase === 'play') finish(); }
  meter();
}

/* ---------- 绘制 ---------- */
function ell(x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot || 0, 0, Math.PI * 2); }
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = k < 0 ? 0 : 255, a = Math.abs(k);
  r = Math.round(r + (f - r) * a); g = Math.round(g + (f - g) * a); b = Math.round(b + (f - b) * a);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
function drawFace() {
  const N = G.nose, sc = N.scale;
  // 背景肤色（铺满整个舞台）
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const bg = ctx.createRadialGradient(CW / 2, CH * .55, 10, CW / 2, CH * .55, Math.max(CW, CH) * .8);
  bg.addColorStop(0, shade(N.skin, .12)); bg.addColorStop(.6, N.skin); bg.addColorStop(1, N.skin2);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, CW, CH);
  const sx = G.shake ? rand(-G.shake, G.shake) : 0, sy = G.shake ? rand(-G.shake, G.shake) : 0;
  ctx.setTransform(DPR * S, 0, 0, DPR * S, DPR * (OX + sx), DPR * (OY + sy));
  // 腮红
  ctx.fillStyle = N.blush; ctx.globalAlpha = .35 + G.wince * .3;
  ell(40, 300, 46, 26); ctx.fill(); ell(320, 300, 46, 26); ctx.fill(); ctx.globalAlpha = 1;
  drawEyes();
  // 嘴
  const my = 548;
  ctx.strokeStyle = '#a3485c'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  if (G.ouch > 0 || G.mouthO > 0) {
    ctx.fillStyle = '#a3485c'; ell(180, my + 4, 14 + G.ouch * 6, 10 + G.mouthO * 14 + G.ouch * 4); ctx.fill();
    ctx.fillStyle = '#ff7b93'; ell(180, my + 10 + G.mouthO * 5, 8, 4); ctx.fill();
  } else if (G.grab) {
    ctx.beginPath(); const T = clamp(G.T, 0, 1);
    for (let i = 0; i <= 12; i++) { const x = 156 + i * 4, y = my + Math.sin(i * 1.3 + G.time * 12) * 2.5 * T + (1 - T) * 3 * Math.sin(i / 12 * Math.PI); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  } else { ctx.beginPath(); ctx.arc(180, my - 8, 18, .25 * Math.PI, .75 * Math.PI); ctx.stroke(); }
  // 鼻子（抽动时轻微缩放）
  const tw = G.twitch ? Math.sin(G.time * 46) * .035 * G.twitch : 0;
  ctx.save(); ctx.translate(180, 400); ctx.scale(1 + tw, 1 - tw * .6); ctx.translate(-180, -400);
  const nose = ctx.createLinearGradient(0, 150, 0, 470);
  const rgba = (c, a) => c.replace('rgb(', 'rgba(').replace(')', ',' + a + ')');
  nose.addColorStop(0, rgba(shade(N.skin, .1), 0)); nose.addColorStop(.25, rgba(shade(N.skin, .16), .85)); nose.addColorStop(.6, shade(N.skin, .2)); nose.addColorStop(1, shade(N.skin2, .1));
  ctx.fillStyle = nose;
  // 鼻梁 + 鼻头 + 鼻翼
  ctx.beginPath();
  ctx.moveTo(180 - 26 * sc, 150); ctx.quadraticCurveTo(180 - 34 * sc, 260, 180 - 92 * sc, 330);
  ctx.quadraticCurveTo(180 - 150 * sc, 380, 180 - 120 * sc, 440); ctx.quadraticCurveTo(180 - 90 * sc, 470, 180, 462);
  ctx.quadraticCurveTo(180 + 90 * sc, 470, 180 + 120 * sc, 440); ctx.quadraticCurveTo(180 + 150 * sc, 380, 180 + 92 * sc, 330);
  ctx.quadraticCurveTo(180 + 34 * sc, 260, 180 + 26 * sc, 150); ctx.closePath(); ctx.fill();
  const edge = ctx.createLinearGradient(0, 200, 0, 330); edge.addColorStop(0, rgba(shade(N.skin2, -.12), 0)); edge.addColorStop(1, rgba(shade(N.skin2, -.12), .5));
  ctx.strokeStyle = edge; ctx.lineWidth = 2.5; ctx.stroke();
  const tip = ctx.createRadialGradient(175, 345, 10, 180, 360, 120 * sc); tip.addColorStop(0, 'rgba(255,255,255,.22)'); tip.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = tip; ctx.fill();
  // 鼻翼弧线
  ctx.strokeStyle = shade(N.skin2, -.15); ctx.lineWidth = 3; ctx.globalAlpha = .5;
  ctx.beginPath(); ctx.arc(180 - 104 * sc, 405, 34 * sc, -1.6, .9); ctx.stroke();
  ctx.beginPath(); ctx.arc(180 + 104 * sc, 405, 34 * sc, 2.24, 4.74); ctx.stroke(); ctx.globalAlpha = 1;
  // 鼻头高光
  ctx.fillStyle = '#fff'; ctx.globalAlpha = .55; ell(160, 330, 22 * sc, 13 * sc, -.4); ctx.fill(); ctx.globalAlpha = .8; ell(150, 322, 6, 4, -.4); ctx.fill(); ctx.globalAlpha = 1;
  // 鼻孔
  for (const n of G.nostrils) {
    const strain = G.grab && G.nostrils[G.grab.h.ni] === n ? clamp(G.T, 0, 1.1) : 0;
    ctx.fillStyle = shade(N.skin2, -.08); ell(n.x, n.y - 3, n.rx + 5, n.ry + 5, n.rot); ctx.fill();
    const ng = ctx.createRadialGradient(n.x, n.y - 4, 2, n.x, n.y, n.rx);
    ng.addColorStop(0, '#3a1520'); ng.addColorStop(.65, '#6e3040'); ng.addColorStop(1, '#a5596a');
    ctx.fillStyle = ng; ell(n.x, n.y, n.rx * (1 - strain * .05), n.ry * (1 + strain * .12), n.rot); ctx.fill();
    if (strain > 0) { ctx.fillStyle = '#ff5c7a'; ctx.globalAlpha = strain * .18; ell(n.x, n.y + 4, n.rx + 12, n.ry + 12, n.rot); ctx.fill(); ctx.globalAlpha = 1; }
  }
  ctx.restore();
}
function drawEyes() {
  const N = G.nose;
  const T = G.grab ? clamp(G.T, 0, 1.1) : 0;
  const lookX = clamp((G.ptr.x - 180) / 180, -1, 1) * 6, lookY = clamp((G.ptr.y - 110) / 400, -1, 1) * 5;
  // 眉毛
  ctx.strokeStyle = N.brows || '#7a4a3a'; ctx.lineWidth = N.brows ? 7 : 5; ctx.lineCap = 'round';
  const bw = G.wince > 0 || T > .5 ? 1 : 0;
  ctx.beginPath(); ctx.moveTo(72, 64 - bw * 4); ctx.quadraticCurveTo(98, 50 + bw * 10, 126, 60 + bw * 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(288, 64 - bw * 4); ctx.quadraticCurveTo(262, 50 + bw * 10, 234, 60 + bw * 6); ctx.stroke();
  for (const [x, side] of [[98, -1], [262, 1]]) {
    const y = 110;
    if (G.wince > .05 || G.blink > 0) {
      // 「> <」闭眼
      ctx.strokeStyle = '#4a2a30'; ctx.lineWidth = 5;
      ctx.beginPath();
      if (G.blink > 0 && G.wince <= .05) { ctx.moveTo(x - 20, y); ctx.quadraticCurveTo(x, y + 10, x + 20, y); }
      else { ctx.moveTo(x + side * 14, y - 12); ctx.lineTo(x - side * 14, y); ctx.lineTo(x + side * 14, y + 12); }
      ctx.stroke(); continue;
    }
    const ry = 26 * (1 - T * .45);
    ctx.fillStyle = '#fff'; ell(x, y, 23, ry); ctx.fill();
    ctx.strokeStyle = '#4a2a30'; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ell(x, y, 23, ry); ctx.clip();
    ctx.fillStyle = '#3b2230'; ell(x + lookX, y + lookY, 13, 15); ctx.fill();
    ctx.fillStyle = '#fff'; ell(x + lookX - 5, y + lookY - 6, 5, 5); ctx.fill(); ell(x + lookX + 4, y + lookY + 5, 2, 2); ctx.fill();
    ctx.restore();
    if (T > .6) { ctx.fillStyle = '#8fd3ff'; ctx.globalAlpha = (T - .6) * 1.5; ell(x + side * 22, y + 16, 4, 6); ctx.fill(); ctx.globalAlpha = 1; }
  }
  // 眼泪
  for (const t of G.tears) {
    if (t.t < 0) continue;
    ctx.fillStyle = '#8fd3ff'; ctx.globalAlpha = .9;
    ctx.beginPath(); ctx.moveTo(t.x, t.y - 9); ctx.quadraticCurveTo(t.x + 6, t.y, t.x, t.y + 5); ctx.quadraticCurveTo(t.x - 6, t.y, t.x, t.y - 9); ctx.fill();
    ctx.fillStyle = '#fff'; ell(t.x - 1.5, t.y - 1, 1.5, 2); ctx.fill(); ctx.globalAlpha = 1;
  }
}
function strokeHair(pts, h, alpha, red) {
  const w = 2 + 3.8 * h.th;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  if (h.white) { ctx.strokeStyle = 'rgba(90,70,60,' + .55 * alpha + ')'; ctx.lineWidth = w + 1.6; ctx.stroke(); }
  ctx.strokeStyle = h.white ? 'rgba(246,242,234,' + alpha + ')' : red ? 'rgba(120,30,30,' + alpha + ')' : 'rgba(43,26,20,' + alpha + ')';
  ctx.lineWidth = w; ctx.stroke();
  if (h.th > .35) { ctx.strokeStyle = 'rgba(255,255,255,' + .25 * alpha + ')'; ctx.lineWidth = w * .3; ctx.stroke(); }
}
function drawHairs() {
  const g = G.grab;
  for (const h of G.hairs) {
    if (h.out) continue;
    const pts = hairPts(h, tmpPts);
    // 被拉的那根：毛根处皮肤被拉起一个小包
    if (g && g.h === h) {
      const T = clamp(G.T, 0, 1.1), a = pts[0];
      ctx.fillStyle = shade(G.nose.skin, .05); ctx.globalAlpha = .9;
      const ux = g.P.x - h.rx, uy = g.P.y - h.ry, ul = hyp(ux, uy) || 1;
      ctx.beginPath(); ctx.moveTo(a.x - uy / ul * 5, a.y + ux / ul * 5); ctx.lineTo(a.x + ux / ul * (4 + 9 * T), a.y + uy / ul * (4 + 9 * T)); ctx.lineTo(a.x + uy / ul * 5, a.y - ux / ul * 5); ctx.fill(); ctx.globalAlpha = 1;
      strokeHair(pts, h, 1, T > HI);
      // 毛囊慢慢露出来（白色小球）
      const k = clamp(h.p / h.need, 0, 1);
      if (k > .15) { ctx.fillStyle = '#fff6ee'; ell(a.x, a.y, (1.2 + 2 * h.th) * (.6 + k * .6), (2 + 3 * h.th) * k, Math.atan2(uy, ux) + Math.PI / 2); ctx.fill(); }
    } else strokeHair(pts, h, 1, false);
  }
  for (const f of G.flyers) {
    const a = clamp(1.4 - f.t, 0, 1);
    ctx.save(); ctx.translate(f.cx + f.x, f.cy + f.y); ctx.rotate(f.rot); ctx.translate(-f.cx, -f.cy);
    strokeHair(f.pts, f.h, a, false);
    if (!f.broken) { const r = f.pts[0]; ctx.fillStyle = 'rgba(255,246,238,' + a + ')'; ell(r.x, r.y, 2 + 2.4 * f.h.th, 3 + 3.6 * f.h.th); ctx.fill(); }
    ctx.restore();
  }
}
function star(x, y, r, rot) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
}
function heart(x, y, r) {
  ctx.beginPath(); ctx.moveTo(x, y + r * .9);
  ctx.bezierCurveTo(x - r * 1.4, y - r * .2, x - r * .6, y - r * 1.2, x, y - r * .4);
  ctx.bezierCurveTo(x + r * .6, y - r * 1.2, x + r * 1.4, y - r * .2, x, y + r * .9); ctx.fill();
}
function drawFx() {
  for (const p of G.parts) {
    ctx.globalAlpha = 1 - p.t / p.life; ctx.fillStyle = p.col;
    p.kind === 'heart' ? heart(p.x, p.y, p.r) : star(p.x, p.y, p.r, p.rot);
  }
  ctx.globalAlpha = 1;
  // 镊子
  const g = G.grab;
  if (g || (G.ptr.hover && G.phase === 'play')) {
    const P = g ? g.P : G.ptr, open = g ? 0 : 5;
    ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(-.65);
    const grd = ctx.createLinearGradient(-8, 0, 8, 0); grd.addColorStop(0, '#f4f7fa'); grd.addColorStop(.5, '#aab3bd'); grd.addColorStop(1, '#6b737c');
    ctx.fillStyle = grd; ctx.strokeStyle = '#4a5158'; ctx.lineWidth = 1;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * (1 + open), 0); ctx.lineTo(s * (9 + open * .6), -96); ctx.lineTo(s * (3 + open * .6), -98); ctx.lineTo(s * (0 + open), -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#ff8fb1'; ctx.fillRect(-9, -82, 18, 14); ctx.restore();
    // 进度圈
    if (g) {
      const k = clamp(g.h.p / g.h.need, 0, 1);
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(P.x, P.y, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = G.T > HI ? '#ff4d6d' : '#37d67a'; ctx.beginPath(); ctx.arc(P.x, P.y, 15, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke();
    }
  }
  for (const p of G.pops) {
    const a = p.t < .15 ? p.t / .15 : 1 - (p.t - .15) / .95, sc = p.t < .15 ? .6 + p.t / .15 * .5 : 1.1 - Math.min(.1, (p.t - .15));
    ctx.globalAlpha = clamp(a, 0, 1); ctx.font = '900 ' + Math.round(p.size * sc) + 'px "PingFang SC","Hiragino Sans","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.strokeText(p.text, p.x, p.y - p.t * 34); ctx.fillStyle = p.col; ctx.fillText(p.text, p.x, p.y - p.t * 34);
  }
  ctx.globalAlpha = 1;
}
function drawConfetti() {
  if (!G.confetti.length) return;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  for (const c of G.confetti) { ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.col; ctx.fillRect(-c.r / 2, -c.r / 4, c.r, c.r / 2); ctx.restore(); }
}
function render() {
  if (!CW) return;
  drawFace(); drawHairs(); drawFx(); drawConfetti();
}

/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'pluck-pluck',
  overlay: (x, W, H, txt) => {
    txt($('lvl').textContent, 12, 12, 15, '#5a2d3a');
    txt(tr('plucked') + ' ' + G.plucked + tr('unit') + '  /  ' + tr('left') + ' ' + G.hairs.filter(h => !h.out).length + tr('unit') + '   ' + $('score').textContent, 12, 34, 17, '#ff3d7a');
    const cb = $('combo'); if (cb.classList.contains('pop') && +getComputedStyle(cb).opacity > .05) { x.globalAlpha = +getComputedStyle(cb).opacity; txt(cb.textContent, W / 2, H * .22, 34, '#ff5c8a', 'center'); x.globalAlpha = 1; }
  },
}) : { ok: false, start() {}, stop() {}, get: () => ({}) };
window.__pk.rec = rec;

/* ---------- 主循环 ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  // 开始画面静止：不重画（省电，主线程空闲）；结算后继续画彩带
  if (G.phase === 'play' || G.confetti.length || G.flyers.length || G.parts.length) { update(dt); render(); }
  requestAnimationFrame(frame);
}
// 测试/自动化用：某根鼻毛的屏幕坐标（夹取点、毛根）
window.__pk.start = lv => { G.score = 0; startLevel(lv || 1); };
window.__pk.hairScreen = i => {
  const h = G.hairs[i]; if (!h || h.out) return null;
  const pts = hairPts(h, []), tip = pts[pts.length - 2], r = cv.getBoundingClientRect();
  const a = toScr(tip.x, tip.y), b = toScr(h.rx, h.ry);
  return { x: r.left + a.x, y: r.top + a.y, rx: r.left + b.x, ry: r.top + b.y, S, D: h.D, need: h.need, th: h.th };
};
document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) release(); });
resize();
G.hairs = genHairs(1);
render();
try { const b = +localStorage.getItem('pkp_best') || 0; if (b) { $('best').dataset.v = b; $('best').textContent = tr('best', { b }); } } catch (e) {}
requestAnimationFrame(frame);
})();
