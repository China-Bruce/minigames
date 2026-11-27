/* 刨木头 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('wp_snd') !== '0'; vibOn = localStorage.getItem('wp_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('wp_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('wp_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 刨木头：拖动刨子，粗糙木板变光滑，刨花卷曲飞出，沙沙声 */
let LS = 1, R = null, S = null, M = null, Cc = null, Cx = null, Mx = null, BX = 0, BY = 0, BW = 0, BH = 0, pw = 90, cells = null, CC = 0, CR = 0, covered = 0, tot = 1, maskDirty = true, shav = [], pl = { x: 0, y: 0, vx: 0, vy: 0 }, aud = null, target = null, benchc = null;
const CELL = 16, WOODS = [[226, 190, 134], [200, 150, 96], [122, 82, 56]];
function wood(ctx2, w, h, base, rough) {
  const b = rough ? mixc(base, [120, 112, 104], .22) : shade(base, .06);
  for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 3) { const n = fbm(x * .06 + 3, y * .0045), m = vnoise(x * .5, y * .02); ctx2.fillStyle = cs(shade(b, (n - .5) * .55 + (m - .5) * .06)); ctx2.fillRect(x, y, 3, 4); }
  ctx2.strokeStyle = cs(shade(b, -.3), .5); ctx2.lineWidth = 1;
  for (let i = 0; i < 2; i++) { const kx = rand(.2, .8) * w, ky = rand(.15, .85) * h; for (let k = 5; k > 0; k--) { ctx2.beginPath(); ctx2.ellipse(kx, ky, k * 5, k * 9, 0, 0, PI * 2); ctx2.stroke(); } ctx2.fillStyle = cs(shade(b, -.45), .7); ctx2.beginPath(); ctx2.ellipse(kx, ky, 4, 7, 0, 0, PI * 2); ctx2.fill(); }
  if (rough) { for (let i = 0; i < w * h / 160; i++) { const x = rand(0, w), y = rand(0, h); ctx2.strokeStyle = Math.random() < .5 ? 'rgba(40,25,10,.35)' : 'rgba(255,240,210,.25)'; ctx2.lineWidth = rand(.8, 1.8); ctx2.beginPath(); ctx2.moveTo(x, y); ctx2.lineTo(x + rand(8, 26), y + rand(-4, 4)); ctx2.stroke(); } }
  else { const g = ctx2.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,.0)'); g.addColorStop(.28, 'rgba(255,255,255,.2)'); g.addColorStop(.42, 'rgba(255,255,255,0)'); g.addColorStop(.8, 'rgba(255,255,255,.09)'); g.addColorStop(1, 'rgba(0,0,0,.08)'); ctx2.fillStyle = g; ctx2.fillRect(0, 0, w, h); }
}
function genBoard() {
  SEED = 11 + round * 17; const base = WOODS[(round - 1) % 3];
  BX = 16; BW = CW - 32; BY = 104; BH = CH - BY - 86; pw = Math.max(70, Math.min(110, BW / 3.3));
  const w = Math.round(BW * LS), h = Math.round(BH * LS);
  R = mkc(w, h); let c = R.getContext('2d'); c.scale(LS, LS); wood(c, BW, BH, base, true);
  S = mkc(w, h); c = S.getContext('2d'); c.scale(LS, LS); wood(c, BW, BH, base, false);
  M = mkc(w, h); Mx = M.getContext('2d'); Mx.scale(LS, LS); Mx.lineCap = 'butt'; Mx.fillStyle = '#fff';
  Cc = mkc(w, h); Cx = Cc.getContext('2d');
  CC = Math.ceil(BW / CELL); CR = Math.ceil(BH / CELL); cells = new Uint8Array(CC * CR); covered = 0; tot = CC * CR; shav = [];
  pl.x = CW / 2; pl.y = BY + BH * .75; maskDirty = true; setCount(0);
  benchc = mkc(CW, CH); const b = benchc.getContext('2d'); const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#4a3322'); g.addColorStop(1, '#2e1f14'); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  for (let y = 0; y < CH; y += 3) for (let x = 0; x < CW; x += 12) { b.fillStyle = `rgba(${vnoise(x * .02, y * .1) > .5 ? '255,220,170' : '0,0,0'},.05)`; b.fillRect(x, y, 12, 3); }
}
function onResize() { LS = Math.min(DPR, 1.5); genBoard(); }
function onAudio() {
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .9; const g = AC.createGain(); g.gain.value = 0; s.connect(bp); bp.connect(g); g.connect(master); s.start();
  const s2 = AC.createBufferSource(); s2.buffer = noiseBuf; s2.loop = true; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300; const g2 = AC.createGain(); g2.gain.value = 0; s2.connect(lp); lp.connect(g2); g2.connect(master); s2.start();
  aud = { g, bp, g2 };
}
bindInput({ hover: false, down(i) { target = { x: i.x, y: i.y - 60 }; }, move(i) { target = { x: i.x, y: i.y - 60 }; }, up() { target = null; } });
G.finish = () => { cells.fill(1); covered = tot; Mx.fillRect(0, 0, BW, BH); maskDirty = true; finishRound(genBoard); };
function addShaving(x, y, dir) { if (shav.length > 36) shav.shift(); shav.push({ x, y, vx: dir * rand(70, 150), vy: rand(-230, -120), rot: rand(0, PI * 2), vr: rand(-5, 5), r: rand(7, 13), turns: rand(1.4, 2.4), t: 0, rest: 0, sq: rand(.5, .8) }); }
function update(dt) {
  clock += dt; let sp = 0;
  if (target && doneAt < 0) {
    const ox = pl.x, oy = pl.y; const tx = clamp(target.x, BX + pw / 2, BX + BW - pw / 2), ty = clamp(target.y, BY - 20, BY + BH + 40);
    pl.x += (tx - pl.x) * Math.min(1, dt * 14); pl.y += (ty - pl.y) * Math.min(1, dt * 14); pl.vx = (pl.x - ox) / dt; pl.vy = (pl.y - oy) / dt; sp = hyp(pl.vx, pl.vy);
    if (sp > 12) {
      const x0 = ox - BX, y0 = oy - BY, x1 = pl.x - BX, y1 = pl.y - BY; Mx.fillStyle = '#fff'; const sh = 22;
      const L = Math.min(x0, x1) - pw / 2, Rr = Math.max(x0, x1) + pw / 2, T = Math.min(y0, y1) - sh / 2, Bt = Math.max(y0, y1) + sh / 2; Mx.fillRect(L, T, Rr - L, Bt - T); maskDirty = true;
      const c0 = covered, c0i = clamp(Math.floor(L / CELL), 0, CC - 1), c1i = clamp(Math.floor(Rr / CELL), 0, CC - 1), r0 = clamp(Math.floor(T / CELL), 0, CR - 1), r1 = clamp(Math.floor(Bt / CELL), 0, CR - 1);
      for (let j = r0; j <= r1; j++) for (let i = c0i; i <= c1i; i++) if (!cells[j * CC + i]) { cells[j * CC + i] = 1; covered++; }
      if (covered > c0 && Math.random() < .5 + sp / 1500) { addShaving(pl.x + pw * .5, pl.y, 1); tick(.14, 3000); }
      const pct = Math.min(100, Math.floor(covered / tot * 100)); if (pct !== count) setCount(pct); if (covered / tot > .96) G.finish();
    }
  } else { pl.vx *= .8; pl.vy *= .8; }
  if (aud) { const t = AC.currentTime; aud.g.gain.setTargetAtTime(target ? Math.min(sp, 700) / 700 * .2 : 0, t, .05); aud.bp.frequency.setTargetAtTime(1800 + Math.min(sp, 700) * 3, t, .08); aud.g2.gain.setTargetAtTime(target ? Math.min(sp, 700) / 700 * .35 : 0, t, .08); }
  for (const s of shav) { s.t += dt; if (s.rest > 0) { s.rest += dt; continue; } s.vy += 700 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vr * dt; if (s.y > CH - 34 && s.vy > 0) { if (Math.abs(s.vy) > 120) { s.vy *= -.35; s.vx *= .5; s.vr *= .5; tone('triangle', rand(800, 1200), 500, .05, .05); } else { s.rest = .001; s.vx = s.vy = s.vr = 0; } } }
  shav = shav.filter(s => s.rest < 9); updPT(dt); return true;
}
function drawShaving(s) {
  ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.scale(1, s.sq); const a = s.rest > 0 ? clamp(1 - s.rest / 9, 0, 1) : 1; ctx.globalAlpha = a;
  const col = WOODS[(round - 1) % 3];
  for (const [w2, c2, off] of [[5, cs(shade(col, -.15)), 1.5], [3.5, cs(shade(col, .2)), 0]]) { ctx.strokeStyle = c2; ctx.lineWidth = w2; ctx.lineCap = 'round'; ctx.beginPath(); for (let th = 0; th <= s.turns * PI * 2; th += .25) { const r = s.r * (1 - .72 * th / (s.turns * PI * 2)) + 1; const x = Math.cos(th) * r + off, y = Math.sin(th) * r + off; th ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.restore();
}
function drawPlane() {
  const x = pl.x, y = pl.y, w = pw, L = 168; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, -w / 2 + 6, -L / 2 + 8, w, L, 12); ctx.fill();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#2f6f8f'); g.addColorStop(.5, '#4aa0c4'); g.addColorStop(1, '#2a6283'); ctx.fillStyle = g; rr(ctx, -w / 2, -L / 2, w, L, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1b2a33'; ctx.fillRect(-w / 2 + 6, -L * .1, w - 12, 10); ctx.fillStyle = '#d6dde2'; ctx.fillRect(-w / 2 + 8, -L * .1 + 2, w - 16, 3);
  ctx.fillStyle = '#b5543a'; ctx.beginPath(); ctx.arc(0, -L * .32, w * .15, 0, PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(-w * .04, -L * .35, w * .05, 0, PI * 2); ctx.fill();
  const g2 = ctx.createLinearGradient(-w * .2, 0, w * .2, 0); g2.addColorStop(0, '#8a4a22'); g2.addColorStop(.5, '#c8873f'); g2.addColorStop(1, '#8a4a22'); ctx.fillStyle = g2; rr(ctx, -w * .2, L * .12, w * .4, L * .34, 14); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; rr(ctx, -w * .12, L * .16, w * .06, L * .24, 4); ctx.fill();
  ctx.restore();
}
function render() {
  if (maskDirty) { Cx.globalCompositeOperation = 'source-over'; Cx.clearRect(0, 0, Cc.width, Cc.height); Cx.drawImage(S, 0, 0); Cx.globalCompositeOperation = 'destination-in'; Cx.drawImage(M, 0, 0); maskDirty = false; }
  ctx.drawImage(benchc, 0, 0, CW, CH);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = '#000'; rr(ctx, BX, BY, BW, BH, 8); ctx.fill(); ctx.restore();
  ctx.save(); rr(ctx, BX, BY, BW, BH, 8); ctx.clip(); ctx.drawImage(R, BX, BY, BW, BH); ctx.drawImage(Cc, BX, BY, BW, BH); ctx.restore();
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; rr(ctx, BX, BY, BW, BH, 8); ctx.stroke();
  for (const s of shav) drawShaving(s);
  drawPT(); drawPlane();
}
function boot() { newGameState(); LS = Math.min(DPR, 1.5); genBoard(); setCount(0); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'wood-plane',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#f5c389');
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
