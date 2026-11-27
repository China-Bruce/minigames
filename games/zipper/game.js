/* 拉链 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('zp_snd') !== '0'; vibOn = localStorage.getItem('zp_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('zp_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('zp_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 拉链：拖动拉头上下，齿一对对咬合/分开，嘶——的声音 */
let ZY0 = 0, ZY1 = 0, zy = 0, tz = 0, TS = 14, gapMax = 60, drag = false, pull = 0, accT = 0, bgc = null, tmot = 0;
const FABS = [[[56, 98, 170], [38, 70, 130]], [[196, 60, 70], [140, 38, 50]], [[88, 150, 96], [56, 106, 66]]];
function layout() { ZY0 = 130; ZY1 = CH - 100; gapMax = Math.min(CW * .17, 80); zy = ZY0; tz = ZY0; accT = 0; setCount(0); mkbg(); }
function mkbg() {
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const hue = [200, 340, 130][(round - 1) % 3];
  const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, `hsl(${hue + 20},70%,22%)`); g.addColorStop(1, `hsl(${hue},70%,12%)`); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  SEED = round * 5; for (let i = 0; i < 40; i++) { const x = rand(0, CW), y = rand(0, CH), r = rand(2, 6); b.fillStyle = `hsla(${hue + rand(-30, 30)},90%,70%,.4)`; b.beginPath(); for (let k = 0; k < 5; k++) { const a = k * PI * 2 / 5 - PI / 2, a2 = a + PI / 5; b.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); b.lineTo(x + Math.cos(a2) * r * .45, y + Math.sin(a2) * r * .45); } b.fill(); }
}
function onResize() { layout(); }
bindInput({ hover: false, down(i) { drag = true; tz = clamp(i.y - 10, ZY0, ZY1); }, move(i) { tz = clamp(i.y - 10, ZY0, ZY1); }, up() { drag = false; } });
G.finish = () => { accT = 99999; finishRound(() => { layout(); }); };
function update(dt) {
  clock += dt; const old = zy;
  if (doneAt < 0) { const d = tz - zy; zy += clamp(d * 14 * dt, -1700 * dt, 1700 * dt); }
  const mv = Math.abs(zy - old); accT += mv; tmot += mv;
  let n = 0; while (tmot >= TS * .5 && n < 6) { tmot -= TS * .5; n++; tick(.1 + Math.random() * .05, 3000 + Math.random() * 1500); if (n % 2) { tone('square', rand(2400, 3000), 1800, .012, .02); } bump(); }
  if (tmot > TS * 3) tmot = 0;
  if (accT > (ZY1 - ZY0) * 6 && doneAt < 0) G.finish();
  pull = lerp(pull, mv / dt, .2); updPT(dt); return true;
}
function drawFabric(side, fcol) {
  const cx = CW / 2, x0 = side < 0 ? 0 : CW;
  // 关闭段（拉头下方）与分开段（拉头上方）：拉头上方为分开
  ctx.beginPath(); ctx.moveTo(x0, 0);
  // 分开部分：上方间隙；越靠上越大（V 形）
  const edge = y => cx + side * (y >= zy ? 2 : Math.min(gapMax, 6 + (zy - y) * .9));
  ctx.lineTo(edge(0), 0); for (let y = 0; y <= CH; y += 8) ctx.lineTo(edge(y), y); ctx.lineTo(edge(CH), CH); ctx.lineTo(x0, CH); ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, CW, 0); const a = fcol[0], b = fcol[1];
  if (side < 0) { g.addColorStop(0, cs(shade(b, -.1))); g.addColorStop(1, cs(a)); } else { g.addColorStop(0, cs(a)); g.addColorStop(1, cs(shade(b, -.1))); }
  ctx.fillStyle = g; ctx.fill();
}
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH); const cx = CW / 2, f = FABS[(round - 1) % 3];
  // 拉链下方（闭合）阴影
  drawFabric(-1, f); drawFabric(1, f);
  // 面料缝线纹理
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1; for (let y = 0; y < CH; y += 5) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke(); } ctx.restore();
  // 链带
  const tape = (side) => { const edge = y => cx + side * (y >= zy ? 2 : Math.min(gapMax, 6 + (zy - y) * .9)); ctx.fillStyle = '#d8d3c4'; ctx.beginPath(); ctx.moveTo(edge(0) , 0); for (let y = 0; y <= CH; y += 8) ctx.lineTo(edge(y), y); ctx.lineTo(edge(CH) + side * 14, CH); ctx.lineTo(edge(0) + side * 14, 0); ctx.closePath(); ctx.fill(); };
  // 齿
  const tapeW = 16; for (const side of [-1, 1]) { const edge = y => cx + side * (y >= zy ? 2 : Math.min(gapMax, 6 + (zy - y) * .9)); ctx.fillStyle = '#c9c4b4'; ctx.beginPath(); ctx.moveTo(edge(0), 0); for (let y = 0; y <= CH; y += 8) ctx.lineTo(edge(y), y); for (let y = CH; y >= 0; y -= 8) ctx.lineTo(edge(y) + side * tapeW, y); ctx.closePath(); ctx.fill(); }
  const mc = '#e8c050', md = '#9a7a1c';
  for (let y = 0; y < CH + TS; y += TS) { const k = Math.round(y / TS) % 2;
    for (const side of [-1, 1]) { const off = ((Math.round(y / TS) + (side > 0 ? 1 : 0)) % 2) ? 0 : TS / 2; const yy = y + (side > 0 ? TS / 2 : 0);
      const e = yy >= zy ? 2 : Math.min(gapMax, 6 + (zy - yy) * .9); const x = cx + side * e, w = 9, h = TS * .46;
      ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(ctx, x - (side < 0 ? w : 0) + 1.5, yy - h / 2 + 2, w, h, 3); ctx.fill(); const g = ctx.createLinearGradient(0, yy - h / 2, 0, yy + h / 2); g.addColorStop(0, '#fff0b0'); g.addColorStop(.5, mc); g.addColorStop(1, md); ctx.fillStyle = g; rr(ctx, x - (side < 0 ? w : 0) + (yy >= zy ? (side < 0 ? 3 : -3) : 0), yy - h / 2, w, h, 3); ctx.fill(); } }
  // 拉头
  const sy = zy; const sg = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0); sg.addColorStop(0, '#9aa0aa'); sg.addColorStop(.5, '#f0f2f6'); sg.addColorStop(1, '#8a909a');
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(cx - 28 + 4, sy - 20 + 6); ctx.lineTo(cx + 28 + 4, sy - 20 + 6); ctx.lineTo(cx + 12 + 4, sy + 34 + 6); ctx.lineTo(cx - 12 + 4, sy + 34 + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(cx - 28, sy - 20); ctx.lineTo(cx + 28, sy - 20); ctx.lineTo(cx + 12, sy + 34); ctx.lineTo(cx - 12, sy + 34); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#5a5f6a'; rr(ctx, cx - 5, sy - 4, 10, 22, 4); ctx.fill();
  const tabY = sy + 34 + Math.sin(clock * 6) * Math.min(pull / 400, 1) * 3; const tg = ctx.createLinearGradient(cx - 16, 0, cx + 16, 0); tg.addColorStop(0, '#b02a22'); tg.addColorStop(.5, '#ff6a5c'); tg.addColorStop(1, '#a02a22'); ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(ctx, cx - 15 + 3, tabY - 6 + 5, 30, 66, 14); ctx.fill(); ctx.fillStyle = tg; rr(ctx, cx - 15, tabY - 6, 30, 66, 14); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, cx - 6, tabY + 36, 12, 16, 6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; rr(ctx, cx - 11, tabY - 2, 5, 40, 3); ctx.fill();
  drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'zipper',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#89b6f5');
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
