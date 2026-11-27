/* 摇柄八音盒 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
(() => {
'use strict';
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
let CW = 0, CH = 0, DPR = 1;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot, PI = Math.PI;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let dirty = true;

/* ---------- 音频（Web Audio 合成） ---------- */
let AC = null, master = null, noiseBuf = null, sndOn = true, vibOn = true;
try { sndOn = localStorage.getItem('mb_snd') !== '0'; vibOn = localStorage.getItem('mb_vib') !== '0'; } catch (e) {}
function initAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = sndOn ? .85 : 0;
      const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
      master.connect(comp); comp.connect(AC.destination);
      noiseBuf = AC.createBuffer(1, AC.sampleRate * 1, AC.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (typeof onAudio === 'function') onAudio();
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
}
function tone(type, f0, f1, dur, vol, delay, dest) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + .02);
}
function noise(dur, vol, type, f0, f1, q, delay) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = rand(.8, 1.25);
  const f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.Q.value = q || 1;
  f.frequency.setValueAtTime(f0 || 2000, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
}
function vib(ms) { if (vibOn && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
function syncBtns() { $('btnSnd').classList.toggle('off', !sndOn); $('btnSnd').textContent = sndOn ? '🔊' : '🔇'; $('btnVib').classList.toggle('off', !vibOn); }
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('mb_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('mb_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
syncBtns();

/* ---------- 小提示 / 吐司 ---------- */
let toastTimer = 0, hintTimer = 0;
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
}
function hint(key, ms) {
  const h = $('hint'); clearTimeout(hintTimer);
  if (!key) { h.classList.remove('show'); h.dataset.k = ''; return; }
  h.dataset.k = key; h.textContent = tr(key); h.classList.add('show');
  if (ms) hintTimer = setTimeout(() => { h.classList.remove('show'); h.dataset.k = ''; }, ms);
}

/* ---------- 画布尺寸 ---------- */
function resize() {
  const r = cv.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
  DPR = Math.min(2.5, window.devicePixelRatio || 1); CW = r.width; CH = r.height;
  cv.width = Math.round(CW * DPR); cv.height = Math.round(CH * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  onResize(); dirty = true;
}
addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe($('stage'));

/* ---------- 指针 ---------- */
function ptr(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

window.__game = { audio: () => (AC ? AC.state : 'none'), get rec() { return rec; } };

/* ---------- 公共小工具（20 个新游戏共用） ---------- */
const rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const cs = (c, a) => a == null ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const shade = (c, k) => k >= 0 ? mixc(c, [255, 255, 255], k) : mixc(c, [0, 0, 0], -k);
const hexc = h => { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
let SEED = 1;
const hash2 = (x, y) => { let h = (x * 374761393 + y * 668265263 + SEED * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function vnoise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return lerp(lerp(hash2(ix, iy), hash2(ix + 1, iy), u), lerp(hash2(ix, iy + 1), hash2(ix + 1, iy + 1), u), v); }
const fbm = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1, y * 2.1) * .3 + vnoise(x * 4.3, y * 4.3) * .15;
const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3), easeIO = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const elastic = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * 14);

/* 通用回合：names = n1..n3；round 计数；done → 吐司 + 铃声 + 下一轮 */
const NNAMES = 3; let round = 1, count = 0, doneAt = -1, clock = 0;
const nameOf = r => tr('n' + (((r - 1) % NNAMES) + 1));
function setLvl() { $('lvl').textContent = tr('lvl', { n: round, name: nameOf(round) }); }
function setScore() { $('score').innerHTML = tr('score', { s: '<b>' + count + '</b>' }); }
function bump(n) { count += n == null ? 1 : n; setScore(); }
function chime(base) { base = base || 784; [1, 1.26, 1.5, 2].forEach((m, i) => tone('sine', base * m, base * m * 1.002, .5, .11, .08 + i * .09)); vib([15, 30, 15]); }
function finishRound(next) { if (doneAt >= 0) return; doneAt = clock; toast(tr('done')); chime(); setTimeout(() => { if (doneAt < 0) return; doneAt = -1; round++; setLvl(); setScore(); next(); dirty = true; }, 1500); }

/* 粒子 */
let PT = [];
function emit(n, x, y, o) {
  o = o || {};
  for (let i = 0; i < n; i++) {
    const a = (o.ang == null ? rand(0, PI * 2) : o.ang) + rand(-1, 1) * (o.spread == null ? PI : o.spread), v = (o.v || 100) * rand(.4, 1.1);
    PT.push({ x: x + rand(-1, 1) * (o.jit || 0), y: y + rand(-1, 1) * (o.jit || 0), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g == null ? 500 : o.g, drag: o.drag == null ? .5 : o.drag, life: (o.life || .8) * rand(.7, 1.2), t: 0, r: (o.r || 3) * rand(.6, 1.2), col: o.cols ? o.cols[(Math.random() * o.cols.length) | 0] : (o.col || [255, 255, 255]), shape: o.shape || 'c', rot: rand(0, PI * 2), vr: rand(-8, 8), grow: o.grow || 0 });
  }
  if (PT.length > 900) PT.splice(0, PT.length - 900);
}
function updPT(dt) { for (const p of PT) { p.t += dt; p.vy += p.g * dt; const k = Math.max(0, 1 - p.drag * dt); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; } PT = PT.filter(p => p.t < p.life); }
function drawPT(c) {
  c = c || ctx;
  for (const p of PT) {
    const k = p.t / p.life, a = 1 - k * k, r = p.r * (1 + p.grow * k); c.globalAlpha = clamp(a, 0, 1); c.fillStyle = cs(p.col);
    if (p.shape === 'c') { c.beginPath(); c.arc(p.x, p.y, r, 0, PI * 2); c.fill(); }
    else { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); if (p.shape === 'r') c.fillRect(-r, -r * .45, r * 2, r * .9); else { c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .8, r * .6); c.lineTo(-r * .8, r * .6); c.closePath(); c.fill(); } c.restore(); }
  }
  c.globalAlpha = 1;
}

/* 指针：统一 down/move/up；inp.x/y 为画布 CSS 坐标；speed 为平滑后的速度 px/s */
const inp = { x: 0, y: 0, px: 0, py: 0, down: false, speed: 0, vx: 0, vy: 0, id: null, moved: 0 };
function bindInput(h) {
  const el = $('c');
  const upd = e => { const p = ptr(e); inp.px = inp.x; inp.py = inp.y; inp.x = p.x; inp.y = p.y; };
  el.addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); upd(e); inp.px = inp.x; inp.py = inp.y; inp.down = true; inp.id = e.pointerId; inp.moved = 0; try { el.setPointerCapture(e.pointerId); } catch (er) {} hint(''); dirty = true; if (h.down) h.down(inp, e); });
  el.addEventListener('pointermove', e => { upd(e); const d = hyp(inp.x - inp.px, inp.y - inp.py); inp.moved += d; inp.vx = lerp(inp.vx, (inp.x - inp.px) * 60, .35); inp.vy = lerp(inp.vy, (inp.y - inp.py) * 60, .35); inp.speed = hyp(inp.vx, inp.vy); dirty = true; if (h.move && (inp.down || h.hover)) h.move(inp, e); });
  const up = e => { if (!inp.down) return; upd(e); inp.down = false; inp.speed = 0; if (h.up) h.up(inp, e); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

/* 常用声音 */
function thump(f, vol, dur) { f = f || 110; tone('sine', f * 1.8, f, dur || .16, vol || .35); noise((dur || .16) * .6, (vol || .35) * .35, 'lowpass', f * 6, f, .7); }
function tick(vol, f) { noise(.03, vol || .2, 'highpass', f || 3500, f ? f * .6 : 2500, 1); }
function click(vol, f) { tone('square', f || 1900, (f || 1900) * .5, .03, (vol || .1) * .5); noise(.03, vol || .15, 'bandpass', (f || 1900) * 1.4, f || 1900, 3); }
function squish(vol, f) { noise(.16, vol || .22, 'bandpass', (f || 500) * rand(.8, 1.3), (f || 500) * .35, 2.5); tone('sine', (f || 500) * .6, (f || 500) * .3, .14, (vol || .22) * .4); }
function swish(dur, vol, f) { noise(dur || .2, vol || .15, 'bandpass', (f || 1500) * .6, f || 1500, .8); }
function setCount(n) { count = n; setScore(); }
function newGameState() { round = 1; count = 0; doneAt = -1; PT = []; setLvl(); setScore(); }
const G = { ready: true, get count() { return count; }, get round() { return round; }, finish() {} };
window.__game.G = G;

/* 八音盒：绕圈摇曲柄，铜圆筒上的凸点拨动钢梳，叮叮咚咚 */
const NC = 10, SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const SONGS = [
  [4, 5, 6, 5, 4, 3, 2, -1, 3, 4, 5, -1, 4, 3, 2, 1, 2, 3, 4, -1, 3, -1, 2, -1, 4, 5, 6, 7, 6, 5, 4, -1],
  [2, -1, 4, -1, 6, 4, 2, -1, 3, 5, 7, 5, 3, -1, 2, -1, 1, 3, 5, 3, 1, -1, 0, -1, 2, 4, 6, 8, 6, 4, 2, -1],
  [6, 5, 4, 3, 4, 5, 6, 6, 6, 5, 5, 5, 6, 8, 8, -1, 6, 5, 4, 3, 4, 5, 6, 6, 6, 5, 5, 6, 5, 4, 4, -1]];
const BOXC = [[168, 108, 64], [88, 120, 168], [168, 76, 98]];
let ang = 0, lastAng = null, scrollY = 0, STEP = 36, panel = { x: 0, y: 0, w: 0, h: 0 }, combY = 0, crank = { x: 0, y: 0, r: 60 }, teeth = [], pins = [], song = SONGS[0], notesPlayed = 0, lastStep = 0, bgc = null, spinV = 0;
function mkPins() { pins = []; for (let s = 0; s < song.length; s++) if (song[s] >= 0) pins.push({ s, col: song[s] }); }
function layout() {
  panel = { x: 16, y: 100, w: CW - 32, h: CH * .5 - 70 }; combY = panel.y + panel.h - 30; STEP = Math.max(30, Math.min(44, panel.h / 7)); crank = { x: CW / 2, y: CH * .8, r: Math.min(70, CW * .18) };
  teeth = []; for (let i = 0; i < NC; i++) teeth.push({ vib: 0 }); song = SONGS[(round - 1) % 3]; mkPins(); scrollY = 0; lastStep = 0; notesPlayed = 0; setCount(0);
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const base = BOXC[(round - 1) % 3]; const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, cs(shade(base, -.45))); g.addColorStop(1, cs(shade(base, -.65))); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  SEED = 7 + round; for (let y = 0; y < CH; y += 4) for (let x = 0; x < CW; x += 10) { const n = fbm(x * .02, y * .004); b.fillStyle = `rgba(${n > .5 ? '255,220,170' : '0,0,0'},${Math.abs(n - .5) * .22})`; b.fillRect(x, y, 10, 4); }
}
function onResize() { layout(); }
const colX = c => panel.x + 18 + (panel.w - 36) * (c + .5) / NC;
function pluck(col) { const f = 261.63 * Math.pow(2, SCALE[col] / 12 + (round % 3 === 2 ? -.0 : 0)) * 2; tone('sine', f, f, 1.1, .2); tone('sine', f * 2.76, f * 2.76, .22, .05); tone('sine', f * 5.4, f * 5.4, .08, .025); tone('triangle', f * 8, f * 8, .02, .03); teeth[col].vib = 1; notesPlayed++; bump(); emit(3, colX(col), combY + 8, { v: 90, ang: -PI / 2, spread: .8, g: -60, r: 2.4, cols: [[255, 232, 160], [255, 255, 255]], life: .8, drag: 1 }); if (notesPlayed >= 32) G.finish(); }
bindInput({ hover: false, down(i) { lastAng = Math.atan2(i.y - crank.y, i.x - crank.x); }, move(i) { const a = Math.atan2(i.y - crank.y, i.x - crank.x); let d = a - lastAng; if (d > PI) d -= PI * 2; if (d < -PI) d += PI * 2; lastAng = a; if (hyp(i.x - crank.x, i.y - crank.y) < 14) return; addScroll(d * STEP * 1.3); }, up() { lastAng = null; } });
function addScroll(ds) {
  if (doneAt >= 0) return; const old = scrollY; scrollY += ds; ang += ds / (STEP * 1.3); spinV = ds;
  // 凸点跨过梳线触发
  const L = song.length * STEP;
  for (const p of pins) { const yo = ((p.s * STEP + old) % L + L) % L, yn = ((p.s * STEP + scrollY) % L + L) % L; const a = yo - STEP * 3, b2 = yn - STEP * 3; // 梳线在 STEP*3 处
    if ((a < 0 && b2 >= 0 && b2 - a < L / 2) || (a >= 0 && b2 < 0 && a - b2 < L / 2)) pluck(p.col); }
}
G.finish = () => { finishRound(() => layout()); };
function update(dt) { clock += dt; for (const t of teeth) t.vib = Math.max(0, t.vib - dt * 1.6); spinV *= .8; updPT(dt); return true; }
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH); const base = BOXC[(round - 1) % 3], L = song.length * STEP;
  // 铜圆筒
  const g = ctx.createLinearGradient(panel.x, 0, panel.x + panel.w, 0); g.addColorStop(0, '#6a4a22'); g.addColorStop(.22, '#e8c070'); g.addColorStop(.5, '#d6a84e'); g.addColorStop(.8, '#a8782c'); g.addColorStop(1, '#583a18'); ctx.fillStyle = g; rr(ctx, panel.x, panel.y, panel.w, panel.h, 12); ctx.fill();
  ctx.save(); rr(ctx, panel.x, panel.y, panel.w, panel.h, 12); ctx.clip();
  ctx.strokeStyle = 'rgba(70,40,10,.18)'; ctx.lineWidth = 1; for (let c = 0; c < NC; c++) { ctx.beginPath(); ctx.moveTo(colX(c), panel.y); ctx.lineTo(colX(c), panel.y + panel.h); ctx.stroke(); }
  for (const p of pins) { const yy = ((p.s * STEP + scrollY) % L + L) % L - STEP * 3; for (let k = -1; k <= 1; k++) { const y = combY + yy + k * L; if (y < panel.y - 8 || y > panel.y + panel.h + 8) continue; const x = colX(p.col); const pg = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 7); pg.addColorStop(0, '#fff6d8'); pg.addColorStop(1, '#8a5a1c'); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(x + 1.5, y + 2.5, 5.5, 0, PI * 2); ctx.fill(); ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, PI * 2); ctx.fill(); } }
  const sh = ctx.createLinearGradient(0, panel.y, 0, panel.y + panel.h); sh.addColorStop(0, 'rgba(0,0,0,.45)'); sh.addColorStop(.25, 'rgba(0,0,0,0)'); sh.addColorStop(.8, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = sh; ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  ctx.restore();
  // 钢梳
  ctx.fillStyle = '#4a4a52'; rr(ctx, panel.x - 4, combY - 6, panel.w + 8, 12, 4); ctx.fill();
  for (let c = 0; c < NC; c++) { const x = colX(c), len = 120 - c * 7, w = (panel.w - 36) / NC * .62, v = Math.sin(clock * 60) * teeth[c].vib * 4; const tg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); tg.addColorStop(0, '#9aa0aa'); tg.addColorStop(.5, '#e6eaf0'); tg.addColorStop(1, '#7a808a'); ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(x - w / 2 + v * .2, combY + 6); ctx.lineTo(x + w / 2 + v * .2, combY + 6); ctx.lineTo(x + w / 2 + v, combY + 6 + len); ctx.lineTo(x - w / 2 + v, combY + 6 + len); ctx.closePath(); ctx.fill(); }
  // 曲柄
  const c = crank; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(c.x + 3, c.y + 6, c.r + 14, 0, PI * 2); ctx.fill();
  const rg = ctx.createRadialGradient(c.x - 12, c.y - 14, 4, c.x, c.y, c.r + 12); rg.addColorStop(0, '#f4d896'); rg.addColorStop(1, '#8a6024'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(c.x, c.y, c.r + 12, 0, PI * 2); ctx.fill();
  ctx.fillStyle = cs(shade(base, -.3)); ctx.beginPath(); ctx.arc(c.x, c.y, c.r - 6, 0, PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c.x, c.y, c.r - 12, 0, PI * 2); ctx.stroke();
  const hx = c.x + Math.cos(ang) * c.r * .62, hy = c.y + Math.sin(ang) * c.r * .62; ctx.strokeStyle = '#d8dce2'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(hx, hy); ctx.stroke();
  const kg = ctx.createRadialGradient(hx - 4, hy - 5, 2, hx, hy, 16); kg.addColorStop(0, '#ff9a8c'); kg.addColorStop(1, '#b02a22'); ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(hx, hy, 15, 0, PI * 2); ctx.fill();
  drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'crank-music-box',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#f5c889');
  },
}) : { ok: false, start() {}, stop() {}, get: () => ({}) };

/* ---------- 主循环 ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const act = update(dt);
  if (act || dirty || $('stage').classList.contains('rec-on')) { render(); dirty = false; }
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { last = performance.now(); });
// 音频要用户手势才能解锁：第一次触摸 / 点击 / 按键时就解锁（initAudio 可重复调用）
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, initAudio, { capture: true, passive: true }));
window.PK_I18N.onChange(() => { if (typeof onLang === 'function') onLang(); dirty = true; });
resize();
boot();   // 打开就直接进游戏，没有开始页
requestAnimationFrame(t => { last = t; frame(t); });
})();
