/* 柠檬桌上足球 Lemon Foosball —— 单人 vs 电脑（简单 / 普通 / 困难），本机排行榜，三语。
 * 物理 / 电脑对手 / 球场绘制改自小红书小工具版（/workspace/xhs-minitool-foosball），已去掉全部小红书运行时依赖；
 * 窄屏（手机竖屏）球场竖着画，宽屏（电脑 / 横屏）横着画，由画布区域的宽高比决定。 */
(function () {
'use strict';
  const tr = (k, v) => window.LF_I18N.t(k, v);
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const FW = 1000, FH = 560, GOAL = 172, BR = 11, PR = 15, MARGIN = 46;
  // 画面是竖的：物理仍用横向坐标（x = 两个球门之间，0 = 黄队 / 主机自己的球门），画的时候转 90°：
  //   自己的球门在下、对方在上；杆在画面里是横的。对手（镜像）再转 180°，看到的也是自己的球门在下
  // 只做竖版：球场永远竖着画（电脑和手机一样），横向 = 屏幕左右
  const dimW = () => FH + MARGIN * 2, dimH = () => FW + MARGIN * 2;
  function rot(c, s, mir) { if (mir) c.setTransform(0, s, -s, 0, (FH + MARGIN) * s, MARGIN * s); else c.setTransform(0, -s, s, 0, MARGIN * s, (FW + MARGIN) * s); }
  const DEF_RULES = { goals: 5, timeSec: 120, otSec: 30 };
  // 8 根摇杆（从左球门到右球门）：[x 比例, 队, 人数, 间距]；队 0 守左门、往右攻，队 1 反之
  const ROD_DEF = [[0.06, 0, 1, 0], [0.18, 0, 2, 236], [0.30, 1, 3, 172], [0.42, 0, 5, 104], [0.58, 1, 5, 104], [0.70, 0, 3, 172], [0.82, 1, 2, 236], [0.94, 1, 1, 0]];
  const LEVELS = {
    easy: { spd: 250, react: 0.36, err: 32, kp: 0.4, pow: 0.78, aim: 0.25 },
    normal: { spd: 420, react: 0.18, err: 14, kp: 0.75, pow: 0.92, aim: 0.45 },
    hard: { spd: 640, react: 0.08, err: 5, kp: 0.95, pow: 1.02, aim: 0.65 },
  };
  const HUMAN_SPD = 1700, KICK_T = 0.2, KICK_POW = 980, MAXV = 1550;
  const C_ME = ['#F5C518', '#C99C0C', '#FFE27A'], C_OP = ['#4A78B8', '#2F5689', '#8FB1DD'];

  function makeRods() {
    return ROD_DEF.map(([fx, team, n, sp], i) => {
      const R = n === 1 ? 128 : FH / 2 - 34 - (n - 1) * sp / 2;
      return { i, x: fx * FW, team, n, sp, R, off: 0, tgt: 0, vy: 0, kick: 0, hit: false, cd: 0 };
    });
  }
  const pys = r => { const a = []; for (let k = 0; k < r.n; k++) a.push(FH / 2 + r.off + (k - (r.n - 1) / 2) * r.sp); return a; };
  // 让这根杆上离 y 最近的小人对准 y
  function offFor(r, y) {
    let best = 0, bd = 1e9;
    for (let k = 0; k < r.n; k++) {
      const base = FH / 2 + (k - (r.n - 1) / 2) * r.sp, o = clamp(y - base, -r.R, r.R), d = Math.abs(base + o - y) * 4 + Math.abs(o - r.off) * 0.25;
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }
  const dirOf = team => (team === 0 ? 1 : -1);
  // 自动选杆：球前面（自己这边）最近的那根
  function autoRod(rods, team, ball) {
    let best = null, bd = 1e9;
    for (const r of rods) {
      if (r.team !== team) continue;
      const dx = (ball.x - r.x) * dirOf(team), d = dx < -PR - 6 ? 600 - dx : Math.abs(dx);
      if (d < bd) { bd = d; best = r; }
    }
    return best ? best.i : -1;
  }
  function newGame(o) {
    const g = {
      mode: o.mode,  level: LEVELS[o.level] || LEVELS.normal, rules: Object.assign({}, DEF_RULES, o.rules || {}),
      rods: makeRods(), ball: { x: FW / 2, y: FH / 2, vx: 0, vy: 0 }, score: [0, 0], time: (o.rules || DEF_RULES).timeSec || 120, ot: false,
      ph: 'count', phT: 3.2, ev: [], evSeq: 0, stuck: 0, trail: [], ai: { t: 0, py: FH / 2 }, flash: 0, lastGoal: -1, paused: false, cdShown: 4,
      input: [{ y: FH / 2, kick: 0, kickSeen: 0, sel: -1, selT: 0 }, { y: FH / 2, kick: 0, kickSeen: 0, sel: -1, selT: 0 }], active: [-1, -1],
    };
    return g;
  }
  function emit(g, type, extra) { g.evSeq++; g.ev.push({ s: g.evSeq, type, at: performance.now(), ...extra }); if (g.ev.length > 12) g.ev.shift(); }
  function serve(g, toward) {
    const b = g.ball; b.x = FW / 2; b.y = FH / 2 + (Math.random() - 0.5) * 120;
    b.vx = (toward === 0 ? -1 : toward === 1 ? 1 : Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 60); b.vy = (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 120);
    g.trail = [];
  }
  function kickRod(g, ri) { const r = g.rods[ri]; if (!r || r.kick > 0 || r.cd > 0) return; r.kick = KICK_T; r.hit = false; r.cd = 0.08; }
  function control(g, dt) {
    const b = g.ball;
    for (let team = 0; team < 2; team++) {
      const human = g.mode !== 'ai' || team === 0, inp = g.input[team];
      if (human) {
        inp.selT -= dt;
        let a = inp.sel >= 0 && inp.selT > 0 && g.rods[inp.sel] && g.rods[inp.sel].team === team ? inp.sel : autoRod(g.rods, team, b);
        g.active[team] = a;
        if (inp.kick !== inp.kickSeen) { inp.kickSeen = inp.kick; kickRod(g, a); }
        for (const r of g.rods) if (r.team === team) r.tgt = offFor(r, inp.y);
      } else {
        const L = g.level, ai = g.ai; ai.t -= dt;
        if (ai.t <= 0) { // 反应间隔：隔一会儿才「看」一次球，再加一点误差
          ai.t = L.react * (0.7 + Math.random() * 0.6);
          const look = clamp(Math.abs(b.vx) > 40 ? 0.25 : 0.1, 0, 0.4);
          let py = b.y + b.vy * look * (0.6 + Math.random() * 0.4) + (Math.random() - 0.5) * 2 * L.err;
          if (py < 0) py = -py; if (py > FH) py = 2 * FH - py;
          ai.py = py;
          for (const r of g.rods) {
            if (r.team !== team) continue;
            r.tgt = offFor(r, ai.py);
            const dx = (b.x - r.x) * dirOf(team);
            if (dx > -6 && dx < 40 && pys(r).some(y => Math.abs(y - b.y) < 24) && Math.random() < L.kp) kickRod(g, r.i);
          }
        }
      }
    }
    for (const r of g.rods) {
      const spd = g.mode === 'ai' && r.team === 1 ? g.level.spd : HUMAN_SPD;
      const d = clamp(r.tgt - r.off, -spd * dt, spd * dt), was = r.off;
      r.off = clamp(r.off + d, -r.R, r.R); r.vy = (r.off - was) / dt;
      if (r.kick > 0) r.kick = Math.max(0, r.kick - dt); if (r.cd > 0) r.cd -= dt;
    }
  }
  const footX = r => (r.kick > 0 ? Math.sin((1 - r.kick / KICK_T) * Math.PI) * 30 * dirOf(r.team) : 0);
  function physics(g, h) {
    const b = g.ball;
    b.x += b.vx * h; b.y += b.vy * h;
    const sp = Math.hypot(b.vx, b.vy);
    if (sp > 0) { const k = Math.max(0, sp - (22 + sp * 0.12) * h) / sp; b.vx *= k; b.vy *= k; }
    // 边上有一点坡：贴边慢下来的球会滚回场内，不会死在角落
    if (b.y < 34) b.vy += 260 * h; else if (b.y > FH - 34) b.vy -= 260 * h;
    if (b.x < 30 && Math.abs(b.y - FH / 2) > GOAL / 2) b.vx += 200 * h; else if (b.x > FW - 30 && Math.abs(b.y - FH / 2) > GOAL / 2) b.vx -= 200 * h;
    // 上下边
    if (b.y < BR) { b.y = BR; if (b.vy < 0) { if (b.vy < -90) emit(g, 'wall', { p: Math.min(1, -b.vy / 900) }); b.vy = -b.vy * 0.8; } }
    if (b.y > FH - BR) { b.y = FH - BR; if (b.vy > 0) { if (b.vy > 90) emit(g, 'wall', { p: Math.min(1, b.vy / 900) }); b.vy = -b.vy * 0.8; } }
    // 左右边 / 球门
    const inMouth = Math.abs(b.y - FH / 2) < GOAL / 2 - 2;
    for (const side of [0, 1]) {
      const wx = side ? FW : 0, s = side ? 1 : -1;
      if (inMouth) {
        if ((b.x - wx) * s > BR * 1.4) return side === 0 ? 1 : 0; // 进球：返回得分的队
        // 门柱
        for (const py of [FH / 2 - GOAL / 2, FH / 2 + GOAL / 2]) {
          const dx = b.x - wx, dy = b.y - py, d = Math.hypot(dx, dy), m = BR + 5;
          if (d < m && d > 0) { const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; b.x = wx + nx * m; b.y = py + ny * m; if (vn < 0) { b.vx -= 1.75 * vn * nx; b.vy -= 1.75 * vn * ny; if (vn < -150) emit(g, 'post'); } }
        }
      } else if ((b.x - wx) * s > -BR) {
        b.x = wx - s * BR; if (b.vx * s > 0) { if (Math.abs(b.vx) > 90) emit(g, 'wall', { p: Math.min(1, Math.abs(b.vx) / 900) }); b.vx = -b.vx * 0.78; }
      }
    }
    // 小人
    for (const r of g.rods) {
      if (Math.abs(b.x - r.x) > PR + BR + 30) continue;
      const fx = footX(r), dir = dirOf(r.team);
      for (const py of pys(r)) {
        const cx = r.x + fx, dx = b.x - cx, dy = b.y - py, d = Math.hypot(dx, dy), m = PR + BR;
        if (d >= m || d === 0) continue;
        const nx = dx / d, ny = dy / d;
        b.x = cx + nx * m; b.y = py + ny * m;
        const pvx = r.kick > 0 ? Math.cos((1 - r.kick / KICK_T) * Math.PI) * dir * 30 * Math.PI / KICK_T : 0, pvy = r.vy;
        const rvx = b.vx - pvx, rvy = b.vy - pvy, vn = rvx * nx + rvy * ny;
        if (vn < 0) { b.vx -= 1.5 * vn * nx; b.vy -= 1.5 * vn * ny; }
        if (r.kick > 0 && !r.hit && nx * dir > -0.2) { // 踢球：朝对方球门发力，角度随击球点和摇杆移动而变
          r.hit = true;
          const pow = KICK_POW * (g.mode === 'ai' && r.team === 1 ? g.level.pow : 1) * (0.9 + Math.random() * 0.2);
          // 瞄准辅助：方向一部分朝对方球门中间（电脑按难度、真人固定 0.55）
          const aim = g.mode === 'ai' && r.team === 1 ? g.level.aim : 0.55, gx = r.team === 0 ? FW : 0, toG = (FH / 2 + (Math.random() - 0.5) * GOAL * 0.6 - b.y) / Math.max(120, Math.abs(gx - b.x));
          let ax = dir, ay = clamp((ny * 0.75 + r.vy / 2600) * (1 - aim) + toG * aim, -0.9, 0.9); const n = Math.hypot(ax, ay); ax /= n; ay /= n;
          b.vx = ax * pow + b.vx * 0.15; b.vy = ay * pow + b.vy * 0.15;
          emit(g, 'kick', { p: 1 });
        } else if (Math.abs(vn) > 160) emit(g, 'kick', { p: Math.min(0.6, Math.abs(vn) / 1400) });
      }
    }
    const s2 = Math.hypot(b.vx, b.vy); if (s2 > MAXV) { b.vx *= MAXV / s2; b.vy *= MAXV / s2; }
    return -1;
  }
  // 推进一帧（主机 / 单人）。返回 true 表示比赛结束
  function step(g, dt) {
    if (g.paused) return false;
    for (const r of g.rods) r.cd = Math.max(0, r.cd);
    if (g.ph === 'count') {
      g.phT -= dt; control(g, dt);
      const n = Math.ceil(g.phT); if (n < g.cdShown && n >= 0) { g.cdShown = n; emit(g, n > 0 ? 'beep' : 'go'); }
      if (g.phT <= 0) { g.ph = 'play'; serve(g, -1); emit(g, 'whistle'); }
      return false;
    }
    if (g.ph === 'goal') { g.phT -= dt; control(g, dt); if (g.phT <= 0) { g.ph = 'play'; serve(g, g.lastGoal); emit(g, 'whistle'); } return false; }
    if (g.ph === 'over') return true;
    g.time -= dt;
    control(g, dt);
    const H = 1 / 120; let left = dt, scored = -1;
    while (left > 1e-6 && scored < 0) { const h = Math.min(H, left); left -= h; scored = physics(g, h); }
    const b = g.ball; g.trail.push([b.x, b.y]); if (g.trail.length > 9) g.trail.shift();
    // 卡死的球：3 秒没怎么动就轻推一下
    if (Math.hypot(b.vx, b.vy) < 35) { g.stuck += dt; if (g.stuck > 1.5) { g.stuck = 0; b.vx += (FW / 2 - b.x > 0 ? 1 : -1) * (90 + Math.random() * 80); b.vy += (Math.random() - 0.5) * 320; emit(g, 'nudge'); } } else g.stuck = 0;
    if (scored >= 0) {
      g.score[scored]++; g.lastGoal = 1 - scored; g.flash = 1;
      emit(g, 'goal', { team: scored });
      if (g.score[scored] >= g.rules.goals || g.ot) { g.ph = 'over'; emit(g, 'end'); return true; }
      g.ph = 'goal'; g.phT = 1.8; b.vx = b.vy = 0; b.x = scored === 1 ? -40 : FW + 40; b.y = FH / 2;
      return false;
    }
    if (g.time <= 0) {
      if (!g.ot && g.score[0] === g.score[1]) { g.ot = true; g.time = g.rules.otSec; emit(g, 'ot'); }
      else { g.time = 0; g.ph = 'over'; emit(g, 'end'); return true; }
    }
    return false;
  }
  // ---------------- 绘制 ----------------
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  let pitchCache = null;
  function pitch(scale) {
    if (pitchCache && pitchCache.s === scale) return pitchCache.cv;
    const W = FW + MARGIN * 2, Hh = FH + MARGIN * 2, cv = document.createElement('canvas'); cv.width = Math.round(dimW() * scale); cv.height = Math.round(dimH() * scale);
    // 场地上下 / 左右都对称：镜像视角（转 180°）也用同一张底图
    const c = cv.getContext('2d'); rot(c, scale, false); c.translate(-MARGIN, -MARGIN);
    // 木框
    const wg = c.createLinearGradient(0, 0, 0, Hh); wg.addColorStop(0, '#B98352'); wg.addColorStop(0.5, '#9C6A3F'); wg.addColorStop(1, '#7E5432');
    rr(c, 0, 0, W, Hh, 22); c.fillStyle = wg; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(10, 8 + i * Hh / 9); c.bezierCurveTo(W * 0.3, 14 + i * Hh / 9, W * 0.6, i * Hh / 9, W - 10, 10 + i * Hh / 9); c.stroke(); }
    c.translate(MARGIN, MARGIN);
    // 球门凹槽
    c.fillStyle = '#1E1A16'; rr(c, -26, FH / 2 - GOAL / 2, 30, GOAL, 6); c.fill(); rr(c, FW - 4, FH / 2 - GOAL / 2, 30, GOAL, 6); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1;
    for (const [x0, s] of [[-24, 1], [FW + 24, -1]]) for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x0 + s * 3 * i, FH / 2 - GOAL / 2 + 4); c.lineTo(x0 + s * 3 * i, FH / 2 + GOAL / 2 - 4); c.stroke(); }
    // 草坪
    c.save(); rr(c, 0, 0, FW, FH, 10); c.clip();
    c.fillStyle = '#2E8B4E'; c.fillRect(0, 0, FW, FH);
    for (let i = 0; i < 10; i += 2) { c.fillStyle = '#34985A'; c.fillRect(i * FW / 10, 0, FW / 10, FH); }
    const vg = c.createRadialGradient(FW / 2, FH / 2, FH * 0.2, FW / 2, FH / 2, FW * 0.7); vg.addColorStop(0, 'rgba(255,255,255,.06)'); vg.addColorStop(1, 'rgba(0,0,0,.22)'); c.fillStyle = vg; c.fillRect(0, 0, FW, FH);
    c.strokeStyle = 'rgba(255,255,255,.82)'; c.lineWidth = 3;
    c.strokeRect(8, 8, FW - 16, FH - 16); c.beginPath(); c.moveTo(FW / 2, 8); c.lineTo(FW / 2, FH - 8); c.stroke();
    c.beginPath(); c.arc(FW / 2, FH / 2, 70, 0, Math.PI * 2); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(FW / 2, FH / 2, 5, 0, Math.PI * 2); c.fill();
    for (const [x, s] of [[8, 1], [FW - 8, -1]]) { c.strokeRect(Math.min(x, x + s * 120), FH / 2 - 150, 120, 300); c.strokeRect(Math.min(x, x + s * 50), FH / 2 - 80, 50, 160); c.beginPath(); c.arc(x + s * 120, FH / 2, 48, s > 0 ? -Math.PI / 2 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5); c.stroke(); }
    c.restore();
    // 内框阴影
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 4; rr(c, -1, -1, FW + 2, FH + 2, 11); c.stroke();
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.font = '700 12px system-ui, sans-serif'; c.fillStyle = 'rgba(255,255,255,.5)'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('LEMON · FOOSBALL', MARGIN - 6, MARGIN / 2);
    pitchCache = { s: scale, cv };
    return cv;
  }
  function draw(cv, g, view) {
    const c = cv.getContext('2d'), scale = cv.width / dimW(), mir = view.mirror;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    c.drawImage(pitch(scale), 0, 0);
    rot(c, scale, mir);
    const b = view.ball || g.ball, myTeam = view.team;
    const shx = mir ? 5 : -5, shy = mir ? -4 : 4; // 影子在画面里统一往右下偏
    // 球（在杆下面）
    if (g.ph !== 'goal' || Math.abs(b.x - FW / 2) < FW / 2) {
      (view.trail || g.trail).forEach(([x, y], i, a) => { c.fillStyle = `rgba(255,255,255,${0.05 + 0.18 * i / a.length})`; c.beginPath(); c.arc(x, y, BR * (0.4 + 0.5 * i / a.length), 0, Math.PI * 2); c.fill(); });
      c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(b.x + shx, b.y + shy, BR * 0.8, BR, 0, 0, Math.PI * 2); c.fill();
      const bg = c.createRadialGradient(b.x - 4, b.y - 4, 2, b.x, b.y, BR); bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#D9D9D9');
      c.fillStyle = bg; c.beginPath(); c.arc(b.x, b.y, BR, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#3A3A3A'; c.beginPath(); c.arc(b.x + 2, b.y - 1, 3.2, 0, Math.PI * 2); c.fill();
    }
    const rods = view.rods || g.rods, act = view.active;
    for (const r of rods) {
      const mine = r.team === myTeam, C = mine ? C_ME : C_OP, isAct = act === r.i;
      // 杆
      const mg = c.createLinearGradient(r.x - 5, 0, r.x + 5, 0); mg.addColorStop(0, '#8D949B'); mg.addColorStop(0.5, '#F3F5F7'); mg.addColorStop(1, '#7C838A');
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(r.x - 2, -MARGIN + 6, 8, FH + MARGIN * 2 - 12);
      c.fillStyle = mg; c.fillRect(r.x - 4.5, -MARGIN + 2, 9, FH + MARGIN * 2 - 4);
      if (isAct) { c.fillStyle = 'rgba(255,226,122,.28)'; c.fillRect(r.x - 13, -4, 26, FH + 8); }
      // 手柄（各队在自己一侧）
      const hy = r.team === 0 ? FH + MARGIN - 6 : -MARGIN - 18;
      c.fillStyle = '#26221F'; rr(c, r.x - 8, hy, 16, 24, 6); c.fill(); c.fillStyle = C[0]; c.fillRect(r.x - 8, r.team === 0 ? hy : hy + 18, 16, 6);
      for (const py of pys(r)) {
        const fx = footX(r), dir = dirOf(r.team);
        c.fillStyle = 'rgba(0,0,0,.25)'; rr(c, r.x - 11 + shx, py - 15 + shy, 22, 30, 8); c.fill();
        // 腿（踢球时摆出去）
        c.fillStyle = C[1]; rr(c, Math.min(r.x, r.x + fx + dir * 8) - 4, py - 5, Math.abs(fx + dir * 8) + 8, 10, 4); c.fill();
        c.fillStyle = '#2A2A2A'; c.beginPath(); c.arc(r.x + fx + dir * 9, py, 5.5, 0, Math.PI * 2); c.fill();
        // 身体
        const bg = c.createLinearGradient(r.x - 11, 0, r.x + 11, 0); bg.addColorStop(0, C[2]); bg.addColorStop(0.55, C[0]); bg.addColorStop(1, C[1]);
        c.fillStyle = bg; rr(c, r.x - 11, py - 15, 22, 30, 8); c.fill();
        c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.stroke();
        c.fillStyle = '#F1D3B3'; c.beginPath(); c.arc(r.x, py, 6.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#5B3B22'; c.beginPath(); c.arc(r.x - dir * 1.5, py, 6.5, Math.PI * 0.6 * (dir > 0 ? 1 : -1) + (dir > 0 ? 0 : Math.PI), Math.PI * 1.4 * (dir > 0 ? 1 : -1) + (dir > 0 ? 0 : Math.PI)); c.fill();
      }
    }
    c.setTransform(scale, 0, 0, scale, 0, 0); // 下面的字 / 闪光按画面（竖）坐标画
    // 进球闪光 / 倒计时 / 加时
    if (g.flash > 0) { c.fillStyle = `rgba(255,236,150,${0.35 * g.flash})`; c.fillRect(0, 0, dimW(), dimH()); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const fit = (txt, w, size, wt) => { let fs = size; do { c.font = `${wt} ${fs}px system-ui, sans-serif`; } while (c.measureText(txt).width > w && (fs -= 2) > 12); };
    const big = (txt, sub) => {
      const cx = dimW() / 2, cy = dimH() / 2;
      c.fillStyle = 'rgba(20,24,20,.46)'; rr(c, cx - 230, cy - 66, 460, sub ? 132 : 104, 22); c.fill();
      c.fillStyle = '#FFF'; fit(txt, 420, 58, 800); c.fillText(txt, cx, cy - (sub ? 14 : 0));
      if (sub) { fit(sub, 420, 20, 600); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(sub, cx, cy + 38); }
    };
    if (view.overlay) big(view.overlay, view.overlaySub);
    else if (g.ph === 'count') big(g.phT > 0.5 ? String(Math.ceil(g.phT - 0.5) || 1) : tr('go'), g.phT > 2.4 ? view.hint : '');
    else if (g.ph === 'goal') big(tr('goal'), g.lastScorer === myTeam ? tr('nice') : tr('keepgoing'));
  }
  /* ---------------- 音效（Web Audio 合成；总音量节点 master 同时进扬声器和录像） ---------------- */
  let AC = null, master = null, sound = true;
  function ac() {
    if (!sound) return null;
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      if (!AC) { AC = new C(); master = AC.createGain(); master.gain.value = 1; master.connect(AC.destination); }
      if (AC.state === 'suspended') AC.resume().catch(() => {});
      return AC;
    } catch (err) { return null; }
  }
  function beep(freq, dur, type, vol) {
    const c = ac(); if (!c) return;
    try {
      const o = c.createOscillator(), v = c.createGain(), now = c.currentTime;
      o.type = type || 'triangle'; o.frequency.value = freq; v.gain.setValueAtTime(vol || 0.36, now);
      v.gain.exponentialRampToValueAtTime(0.0001, now + (dur || 0.16));
      o.connect(v); v.connect(master); o.start(now); o.stop(now + (dur || 0.16) + 0.01);
      o.addEventListener('ended', () => { o.disconnect(); v.disconnect(); });
    } catch (err) {}
  }
  const cheer = () => [0, 4, 7, 12].forEach((s, i) => setTimeout(() => beep(523 * Math.pow(2, s / 12), 0.2, 'triangle', 0.3), i * 90));

  /* ---------------- 输入：触屏拖动 / 鼠标移动 / 键盘 ---------------- */
  // 竖屏：球场的「横向」= 屏幕左右；宽屏：「横向」= 屏幕上下。键盘：一组键滑动摇杆，另一组选杆（跟着球场方向走）。
  const running = () => !!(G && G.g.ph !== 'over' && screen !== 'menu' && screen !== 'board' && $('stage').contains(G.cv));
  function bindInput(cv, g) {
    const inp = g.input[0], keys = {}, ac_ = new AbortController(), sg = { signal: ac_.signal };
    const toY = e => { const r = cv.getBoundingClientRect(); const y = ((e.clientX - r.left) / r.width) * dimW() - MARGIN; return clamp(y, 0, FH); };
    let downAt = 0, downPos = 0, moved = false, touchBase = null;
    const pos = e => e.clientX;
    cv.addEventListener('pointerdown', e => {
      ac(); try { cv.focus({ preventScroll: true }); } catch (x) {}
      downAt = performance.now(); downPos = pos(e); moved = false;
      if (e.pointerType === 'touch') touchBase = { p0: pos(e), in0: inp.y }; else inp.y = toY(e);
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    }, sg);
    cv.addEventListener('pointermove', e => {
      if (Math.abs(pos(e) - downPos) > 8) moved = true;
      if (e.pointerType === 'touch') { if (touchBase) { const r = cv.getBoundingClientRect(); inp.y = clamp(touchBase.in0 + (pos(e) - touchBase.p0) / r.width * dimW() * 1.25, 0, FH); } }
      else inp.y = toY(e);
    }, sg);
    cv.addEventListener('pointercancel', () => { touchBase = null; }, sg);
    cv.addEventListener('pointerup', e => { if (e.pointerType !== 'touch' || (!moved && performance.now() - downAt < 300)) kick(); touchBase = null; }, sg);
    const norm = k => (k.length === 1 ? k.toLowerCase() : k);
    const kd = e => {
      if (!running() || e.ctrlKey || e.metaKey || e.altKey) return;
      const tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
      const k = norm(e.key);
      if (k === ' ' || k === 'Enter') { if (tg === 'BUTTON') return; e.preventDefault(); if (!e.repeat) kick(); return; }
      if (k === 'p' || k === 'Escape') { e.preventDefault(); if (!e.repeat) togglePause(); return; }
      const moveKeys = /^(ArrowLeft|ArrowRight|a|d)$/;
      const pickKeys = /^(ArrowUp|ArrowDown|w|s)$/;
      if (moveKeys.test(k)) { e.preventDefault(); keys[k] = true; return; }
      if (pickKeys.test(k)) { e.preventDefault(); if (!e.repeat) selectRod(k === 'w' || k === 'ArrowUp'); }
    };
    const ku = e => { delete keys[norm(e.key)]; };
    const blur = () => { Object.keys(keys).forEach(k => delete keys[k]); touchBase = null; };
    window.addEventListener('blur', blur, sg); window.addEventListener('keydown', kd, sg); window.addEventListener('keyup', ku, sg);
    return {
      tick(dt) {
        const plus = keys.d || keys.ArrowRight, minus = keys.a || keys.ArrowLeft;
        const lr = (plus ? 1 : 0) - (minus ? 1 : 0); if (lr) inp.y = clamp(inp.y + lr * 700 * dt, 0, FH);
      },
      off() { ac_.abort(); },
    };
  }
  function kick() { if (!G || G.g.paused) return; ac(); G.g.input[0].kick++; }
  function selectRod(fwd) {
    if (!G) return; const g = G.g;
    const mine = g.rods.filter(r => r.team === 0).map(r => r.i);   // 自己的杆：离自己球门由近到远
    const at = Math.max(0, mine.indexOf(g.active[0]));
    g.input[0].sel = mine[clamp(at + (fwd ? 1 : -1), 0, mine.length - 1)]; g.input[0].selT = 3; g.active[0] = g.input[0].sel;
  }

  /* ---------------- 存档：昵称 / 难度 / 音效 / 本机榜（只在这个浏览器里） ---------------- */
  const PREF_KEY = 'lemon-foosball-prefs', LB_KEY = 'lemon-foosball-board';
  const LV = ['easy', 'normal', 'hard'];
  let playerName = '', lastLevel = 'normal', localBoard = { easy: [], normal: [], hard: [] };
  const cleanName = s => Array.from(String(s || '').trim()).slice(0, 12).join('');
  const defName = () => tr('defname');
  function load() {
    try { const p = JSON.parse(localStorage.getItem(PREF_KEY) || 'null'); if (p) { if (typeof p.sound === 'boolean') sound = p.sound; if (LEVELS[p.level]) lastLevel = p.level; if (typeof p.name === 'string') playerName = cleanName(p.name); } } catch (e) {}
    try { const b = JSON.parse(localStorage.getItem(LB_KEY) || 'null'); if (b && typeof b === 'object') LV.forEach(l => { if (Array.isArray(b[l])) localBoard[l] = b[l].filter(r => r && typeof r.name === 'string' && isFinite(r.w) && isFinite(r.n)).sort(boardSort).slice(0, 20); }); } catch (e) {}
  }
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify({ level: lastLevel, sound, name: playerName })); } catch (e) {} };
  // 排行榜：按「胜场」排（同胜场比净胜球，再比场次少的在前）。只存胜 / 平 / 负和净胜球，不存任何得分。
  const boardSort = (x, y) => y.w - x.w || y.gd - x.gd || x.n - y.n || x.at - y.at;
  function addLocal(level, name, me, ai) {
    const list = localBoard[level] || (localBoard[level] = []);
    let e = list.find(r => r.name === name);
    if (!e) { e = { name, w: 0, d: 0, l: 0, n: 0, gd: 0, at: Date.now() }; list.push(e); }
    e.n++; e.gd += me - ai; if (me > ai) e.w++; else if (me < ai) e.l++; else e.d++; e.at = Date.now();
    list.sort(boardSort); localBoard[level] = list.slice(0, 20);
    try { localStorage.setItem(LB_KEY, JSON.stringify(localBoard)); } catch (x) {}
    return localBoard[level].indexOf(e) + 1;   // 被挤出前 20 名时为 0
  }
  const calcScore = (me, ai, won, secLeft) => me * 100 + (won ? 200 + Math.floor(Math.max(0, secLeft)) : 0) - ai * 10;

  /* ---------------- 界面 ---------------- */
  const cv = $('football-canvas');
  let G = null, idle = newGame({ mode: 'ai', level: 'normal' }), raf = 0, lastRes = null, boardLevel = 'normal', screen = 'menu', resultTimer = 0;
  idle.ph = 'idle';
  const view = { team: 0, hint: '' };
  function show(name) {
    screen = name;
    ['menu', 'board', 'result'].forEach(id => $(id).classList.toggle('show', id === name));
    $('football-name').value = playerName; $('res-name').value = playerName; markLast();
  }
  function markLast() { document.querySelectorAll('[data-level]').forEach(b => b.classList.toggle('last', b.dataset.level === lastLevel)); }
  function sizeCanvas() {
    const w = $('fieldWrap'), r = w.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
    const ratio = dimW() / dimH(), cw = Math.floor(Math.min(r.width - 4, (r.height - 4) * ratio)), ch = Math.floor(cw / ratio);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    if (!G) drawIdle();
  }
  function drawIdle() { view.overlay = ''; view.active = -1; draw(cv, idle, view); }
  addEventListener('resize', sizeCanvas);

  function stopLoop() { if (G) { cancelAnimationFrame(raf); G.controls.off(); } G = null; clearTimeout(resultTimer); }
  // Guide 浮层：打开时暂停比赛，关闭时恢复（如果是我们暂停的）
  let pausedByTips = false;
  function openTips() {
    if (G && G.g.ph !== 'over' && !G.g.paused) { G.g.paused = true; pausedByTips = true; setPauseBtn(); }
    show('menu');
  }
  function closeTips() {
    show(lastRes && G && G.g.ph === 'over' && $('result').dataset.was === '1' ? 'result' : null);
    if (pausedByTips && G && G.g.paused) { G.g.paused = false; setPauseBtn(); }
    pausedByTips = false;
    try { cv.focus({ preventScroll: true }); } catch (e) {}
  }
  function hudLevel(l) { $('aiLbl').textContent = tr('hud.ai') + (l ? ' · ' + tr('lv.' + l) : ''); }
  function setPauseBtn() { const p = $('football-pause'); p.textContent = G && G.g.paused ? tr('resume') : tr('pause'); }
  function togglePause() { if (!G || G.g.ph === 'over') return; G.g.paused = !G.g.paused; setPauseBtn(); }

  function start(level) {
    stopLoop(); ac(); lastLevel = level; savePrefs(); pausedByTips = false; $('result').dataset.was = '';
    const g = newGame({ mode: 'ai', level });
    G = { g, level, cv, controls: bindInput(cv, g), seen: 0 };
    hudLevel(level); view.hint = ''; setPauseBtn();
    show(null); sizeCanvas();
    try { cv.focus({ preventScroll: true }); } catch (e) {}
    let last = performance.now();
    function frame(now) {
      if (!G || G.g !== g) return;
      const dt = Math.max(0.001, Math.min(0.05, (now - last) / 1000)); last = now;
      if (!g.paused) { G.controls.tick(dt); step(g, dt); }
      g.flash = Math.max(0, g.flash - dt * 1.6);
      g.ev.forEach(e => {
        if (e.s <= G.seen) return; G.seen = e.s;
        if (e.type === 'goal') { g.lastScorer = e.team; beep(e.team === 0 ? 1046 : 330, 0.2); if (e.team === 0) { try { navigator.vibrate && navigator.vibrate([30, 40, 60]); } catch (x) {} } }
        else if (e.type === 'kick') beep(170);
        else if (e.type === 'beep' || e.type === 'go') beep(660);
        else if (e.type === 'wall' || e.type === 'post') beep(440);
      });
      $('score-me').textContent = g.score[0]; $('score-ai').textContent = g.score[1];
      const s = Math.max(0, Math.ceil(g.time));
      $('football-time').textContent = (g.ot ? tr('ot') + ' ' : '') + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
      view.hint = tr('hint.team');
      view.active = g.active[0];
      view.overlay = g.paused ? tr('paused') : g.ph === 'over' ? outcomeLabel(g) : '';
      draw(cv, g, view);
      if (g.ph === 'over') { finishGame(level, g); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }
  const outcomeLabel = g => (g.score[0] > g.score[1] ? tr('win') : g.score[0] < g.score[1] ? tr('lose') : tr('draw'));

  function finishGame(level, g) {
    const me = g.score[0], ai = g.score[1], won = me > ai;
    const score = calcScore(me, ai, won, won ? g.time : 0);
    const name = playerName || defName();
    const pos = addLocal(level, name, me, ai);
    lastRes = { level, me, ai, won, score, name, pos, w: ((localBoard[level] || []).find(r => r.name === name) || {}).w || 0, kind: won ? 'win' : me < ai ? 'lose' : 'draw' };
    if (won) cheer();
    G.controls.off(); const keep = G; clearTimeout(resultTimer);
    resultTimer = setTimeout(() => { if (G === keep) { renderResult(); $('result').dataset.was = '1'; show('result'); } }, 1100);
  }
  function renderResult() {
    const r = lastRes; if (!r) return;
    $('resT').textContent = tr('res.' + r.kind) + '  ' + r.me + ' : ' + r.ai;
    $('resTxt').innerHTML = tr('res.points', { name: esc(r.name), s: r.score }) + '<br>' + tr(r.pos ? 'res.rank' : 'res.rank0', { n: r.pos, w: r.w, lv: tr('lv.' + r.level) });
    $('resTxt').dataset.done = '1';
  }
  function renderBoard() {
    const level = boardLevel, rows = localBoard[level] || [];
    document.querySelectorAll('#board [data-lv]').forEach(b => b.classList.toggle('on', b.dataset.lv === level));
    const meIdx = rows.findIndex(r => r.name === playerName);
    $('board-list').innerHTML = rows.length ? rows.map((r, i) => '<li' + (i === meIdx ? ' class="me"' : '') + '><span>' + (i + 1) + '</span><em>' + esc(r.name) + (i === meIdx ? ' ' + tr('rank.me') : '') + '<small>' + tr('rank.rec', { n: r.n, d: r.d, l: r.l, gd: (r.gd > 0 ? '+' : '') + r.gd }) + '</small></em><b>' + r.w + '<i>' + tr('rank.wins') + '</i></b></li>').join('') : '<li class="muted">' + tr('rank.empty') + '</li>';
    $('board-mine').textContent = meIdx >= 0 ? tr('rank.mine', { n: meIdx + 1, name: playerName || defName() }) : tr('rank.none');
  }
  let boardFrom = 'menu';
  function openBoard(level, from) { boardLevel = level || lastLevel; boardFrom = from || 'menu'; renderBoard(); show('board'); }

  // 难度：Guide 浮层和结算页里都能选；点一下就用这个难度重新开局
  document.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
    commit(); const lv = b.dataset.level;
    if (screen === 'menu' && G && G.level === lv && G.g.ph !== 'over') { closeTips(); return; }
    start(lv);
  }));
  const nameInp = $('football-name'), nameInp2 = $('res-name');
  function commit(src) { const n = cleanName((src || (screen === 'result' ? nameInp2 : nameInp)).value); if (n !== playerName) { playerName = n; savePrefs(); } nameInp.value = nameInp2.value = playerName; }
  [nameInp, nameInp2].forEach(inp => {
    inp.addEventListener('change', () => commit(inp)); inp.addEventListener('blur', () => commit(inp));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
  });
  document.querySelectorAll('.js-tips').forEach(b => b.addEventListener('click', openTips));
  $('btnTipsClose').addEventListener('click', () => { commit(); closeTips(); });
  $('menu').addEventListener('click', e => { if (e.target === $('menu')) { commit(); closeTips(); } });
  $('football-rank').addEventListener('click', () => { commit(); openBoard(lastLevel, 'menu'); });
  document.querySelectorAll('#board [data-lv]').forEach(b => b.addEventListener('click', () => { boardLevel = b.dataset.lv; renderBoard(); }));
  $('board-back').addEventListener('click', () => { if (boardFrom === 'result') show('result'); else show('menu'); });
  $('football-again').addEventListener('click', () => { commit(); start(lastRes ? lastRes.level : lastLevel); });
  $('football-board').addEventListener('click', () => { commit(); openBoard(lastRes ? lastRes.level : lastLevel, 'result'); });
  $('football-pause').addEventListener('click', togglePause);
  $('kick').addEventListener('click', kick);
  $('rod-back').addEventListener('click', () => selectRod(false));
  $('rod-front').addEventListener('click', () => selectRod(true));
  function syncSnd() { const b = $('btnSnd'); b.classList.toggle('off', !sound); b.textContent = sound ? '🔊' : '🔇'; }
  $('btnSnd').addEventListener('click', () => { sound = !sound; savePrefs(); if (sound) { ac(); } if (master) master.gain.value = sound ? 1 : 0; syncSnd(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.g.ph !== 'over' && !G.g.paused) { G.g.paused = true; setPauseBtn(); } });
  window.LF_I18N.onChange(() => {
    hudLevel(G ? G.level : null); setPauseBtn(); if (screen === 'board') renderBoard(); if (screen === 'result') renderResult();
    if (!G) drawIdle();
  });

  /* ---------------- 录像（共享 rec.js）：球场画布 + 比分 / 时间 + 水印；音效经 master 同时进扬声器和录像 ---------------- */
  const rec = window.TOBRec ? TOBRec.create({
    stage: $('stage'), canvas: cv, t: tr, lang: () => window.LF_I18N.lang(), onLang: f => window.LF_I18N.onChange(f),
    audio: () => { ac(); return AC && master ? { ctx: AC, node: master } : null; }, file: 'lemon-foosball',
    overlay: (x, W, H, txt) => {
      const g = G ? G.g : idle, s = Math.max(0, Math.ceil(g.time));
      txt(tr('hud.me') + ' ' + g.score[0] + ' : ' + g.score[1] + ' ' + tr('hud.ai') + (G ? ' · ' + tr('lv.' + G.level) : '') + '   ' + (g.ot ? tr('ot') + ' ' : '') + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2), 12, 10, 16, '#26352d');
    },
  }) : { ok: false, start() {}, stop() {}, get: () => ({}) };
  if (rec.ok && $('recBar')) $('sbtns').insertBefore($('recBar'), $('sbtns').firstChild);   // 录像按钮放进右上角那一排，不挡球场
  window.__lf = { start, rec, audio: () => (AC ? AC.state : 'none'), get G() { return G; }, get lastRes() { return lastRes; }, calcScore, board: () => localBoard, finishNow: (me, ai, t) => { if (!G) return; G.g.score = [me, ai]; G.g.time = t == null ? 30 : t; G.g.ph = 'over'; } };

  load(); syncSnd(); if (!sound && master) master.gain.value = 0;
  show(null); sizeCanvas(); requestAnimationFrame(sizeCanvas);
  window.LF_I18N.apply();
  // 键帽 / 鼠标图标：按下时亮起
  const capOf = k => document.querySelector('.kc[data-k="' + (k.length === 1 ? k.toLowerCase() : k === 'ArrowLeft' ? 'a' : k === 'ArrowRight' ? 'd' : k === 'ArrowUp' ? 'w' : k === 'ArrowDown' ? 's' : k) + '"]');
  addEventListener('keydown', e => { const c = capOf(e.key); if (c) c.classList.add('on'); });
  addEventListener('keyup', e => { const c = capOf(e.key); if (c) c.classList.remove('on'); });
  addEventListener('blur', () => document.querySelectorAll('.kc.on,.mouse.on').forEach(x => x.classList.remove('on')));
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') document.querySelector('.mouse').classList.add('on'); });
  addEventListener('pointerup', () => document.querySelector('.mouse').classList.remove('on'));
  // 音频要用户手势才能解锁：第一次触摸 / 点击 / 按键就解锁
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => ac(), { capture: true, passive: true }));
  start(lastLevel);   // 打开就直接开局（默认普通难度），没有开始页
})();
