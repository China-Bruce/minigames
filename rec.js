/*
 * rec.js —— 游戏录像共享模块（关脑小游戏）。
 *   canvas.captureStream(30) + Web Audio MediaStreamDestination（音效同时进扬声器和录像）→ MediaRecorder。
 *   录制画布 = 游戏画布 + 游戏自己画的 HUD（overlay 回调）+ 右下角水印 turnoffbrain.com。
 *   自动插入「⏺ 录像」按钮（#recBar，放在 stage 里，位置用游戏自己的 CSS 覆盖 #recBar）和预览弹窗（#recOv）。
 *   预览弹窗：分享到 X / 保存视频 / 重录。优先录 MP4（H.264 + AAC，X 只收 MP4），最长 140 秒（X 的上限）。
 *   不支持 MediaRecorder / captureStream 的浏览器什么都不显示。
 *
 *   const rec = TOBRec.create({
 *     stage, canvas,                    // 游戏舞台元素、主画布（可以在同源 iframe 里）
 *     t: (k) => '…',                   // 可选：游戏字典（name、rec.title / rec.xtext 等可覆盖内置文案）
 *     lang: () => 'zh', onLang: fn => {},
 *     audio: () => ({ ctx, node }),     // 可选：AudioContext 和总音量节点（已连到扬声器）。
 *                                       // 不传时自动抓：本文件加载时给 AudioNode.connect 打了补丁，记下所有连到
 *                                       // destination 的节点（window.__tobTap），录像时把它们也接进录音。
 *     overlay: (x, W, H, txt) => {},    // 在录制帧上画 HUD；坐标是 CSS 像素；txt(文字, x, y, 字号, 颜色[, 对齐])
 *     file: 'pop-pop-nose',             // 下载文件名中段
 *   });
 *   rec.ok / rec.start() / rec.stop() / rec.get() / rec.close()
 *   其他页面（例如 iframe 里的游戏）也可以只引入本文件来装上音频抓取补丁。
 */
(() => {
  /* ---------- 通用音频抓取：记下连到 AudioDestinationNode 的节点 ---------- */
  function installTap(w) {
    try {
      if (!w || w.__tobTap || !w.AudioNode || !w.AudioNode.prototype.connect) return;
      const orig = w.AudioNode.prototype.connect, reg = w.__tobTap = { list: [], orig };
      w.AudioNode.prototype.connect = function (t) {
        const r = orig.apply(this, arguments);
        try {
          if (t && w.AudioDestinationNode && t instanceof w.AudioDestinationNode) {
            const ctx = t.context; let e = reg.list.find(x => x.ctx === ctx);
            if (!e) { e = { ctx, nodes: new Set(), dest: null }; reg.list.push(e); }
            e.nodes.add(this); if (e.dest) orig.call(this, e.dest);
          }
        } catch (err) {}
        return r;
      };
    } catch (e) {}
  }
  installTap(window);

  const L = {
    en: { btn: '⏺ Record', stop: 'Stop', title: 'Your clip 🎬', x: 'Share to X', save: '⬇ Save video', redo: '↺ Record again', close: '✕', fail: 'Recording isn’t available in this browser',
      xhint: 'Video saved. In the X post window that just opened, tap 🖼 (Media) and attach the downloaded video.', saved: 'Saved ✓',
      webm: 'This browser records WebM, which X may not accept. To post on X, record in Safari or Chrome (phone or desktop, up to date).',
      opus: 'Heads-up: this browser saved the sound as Opus. If X rejects the upload, record in Safari, or Chrome/Edge on Windows or Mac.',
      xtext: 'Playing {name} on Turn Off Brain 🎬 #turnoffbrain' },
    zh: { btn: '⏺ 录像', stop: '停止', title: '你的录像 🎬', x: '分享到 X', save: '⬇ 保存视频', redo: '↺ 重录', close: '✕', fail: '这个浏览器暂不支持录像',
      xhint: '视频已保存。在刚打开的 X 发帖页点 🖼（媒体），把刚下载的视频加进去就能发了。', saved: '已保存 ✓',
      webm: '这个浏览器只能录 WebM 格式，X 可能不接受。想发到 X，建议用最新版 Safari 或 Chrome（手机电脑都行）来录。',
      opus: '提示：这个浏览器把声音存成了 Opus 格式。如果 X 上传失败，换 Safari，或 Windows / Mac 上的 Chrome、Edge 来录。',
      xtext: '我在关脑小游戏玩「{name}」🎬 #turnoffbrain' },
    ja: { btn: '⏺ 録画', stop: '停止', title: 'あなたの録画 🎬', x: 'X でシェア', save: '⬇ 動画を保存', redo: '↺ 撮り直す', close: '✕', fail: 'このブラウザでは録画できません',
      xhint: '動画を保存しました。開いた X の投稿画面で 🖼（メディア）をタップして、保存した動画を添付してください。', saved: '保存しました ✓',
      webm: 'このブラウザは WebM で録画するため、X で受け付けられない場合があります。X に投稿するなら最新の Safari か Chrome で録画してください。',
      opus: 'ご注意：このブラウザは音声を Opus で保存しました。X でアップロードできない場合は Safari か、Windows / Mac の Chrome・Edge で録画してください。',
      xtext: '脳オフゲームで「{name}」をプレイ 🎬 #turnoffbrain' },
  };
  const CSS = `#recBar{position:absolute;left:8px;bottom:158px;z-index:4;pointer-events:auto}
.recbtn{min-width:40px;height:34px;padding:0 10px;border-radius:12px;border:2px solid #fff;background:#fffc;font:inherit;font-weight:900;font-size:13px;cursor:pointer;color:#5a2d3a;box-shadow:0 2px 6px #0002;line-height:1;white-space:nowrap}
.recbtn:active{transform:translateY(1px)}
.recbtn.recon{display:flex;align-items:center;gap:5px;color:#c4002c;border-color:#ff9aa8;background:#fff}
.recbtn[hidden]{display:none}
.rdot{width:10px;height:10px;border-radius:50%;background:#e8002d;animation:rblink 1s infinite}
.rmax{opacity:.55;font-weight:800}
@keyframes rblink{50%{opacity:.25}}
.rec-on #recBar{z-index:7}
#recOv{position:fixed;inset:0;z-index:80;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
#recOv[hidden]{display:none}
.recbox{position:relative;background:#fff7f9;border-radius:20px;padding:14px;width:min(440px,100%);max-height:100%;overflow-y:auto;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 40px #0008;font-family:inherit}
.rech{font-weight:900;font-size:17px;color:#b81d55;text-align:center;padding:0 30px}
#recX{position:absolute;right:10px;top:10px;width:30px;height:30px;border-radius:50%;border:2px solid #ffb3c6;background:#fff;color:#5a2d3a;font:inherit;font-weight:900;font-size:14px;line-height:1;cursor:pointer;padding:0}
#recVid{width:100%;max-height:56vh;background:#000;border-radius:12px;display:block}
.recbtns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.rb{font:inherit;font-size:14px;font-weight:800;color:#5a2d3a;text-decoration:none;background:#fff;border:2px solid #ffb3c6;border-radius:999px;padding:8px 16px;cursor:pointer;line-height:1.2}
.rb.xb{background:#000;color:#fff;border-color:#000;display:inline-flex;align-items:center;gap:7px;font-size:15px;padding:9px 20px}
.rb.xb svg{width:15px;height:15px;fill:#fff}
.recnote{font-size:12.5px;line-height:1.5;font-weight:700;color:#6d5560;text-align:center;background:#fff;border-radius:12px;padding:8px 10px}
.recnote[hidden]{display:none}
.recnote.warn{color:#9a4a00;background:#fff4e0}
@media (hover:hover){.rb:hover{filter:brightness(1.05)}.rb.xb:hover{filter:none;background:#222}.recbtn:hover{background:#fff;border-color:#ff8fb1}}`;
  const XLOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L.1 1.2h7.6l5.2 6.9 6-6.9Zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3Z"/></svg>';
  // 优先真 H.264 + AAC 的 MP4（Safari、Chrome/Edge 126+）；否则 webm（Chromium 的 vp9-in-mp4 在 iOS / X 上不认）
  const FPS = 30, VBR = 2e6, ABR = 128e3; // 约 2.1 Mbps ≈ 16 MB/分钟
  const MIMES = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4;codecs=avc1', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  const MAX_SEC = 140;   // X 视频上限 140 秒
  const supported = !!(window.MediaRecorder && window.HTMLCanvasElement && HTMLCanvasElement.prototype.captureStream && window.MediaStream);
  const pickMime = () => { for (const m of MIMES) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} } return ''; };
  const fmt = s => { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const FONT = '"PingFang SC","Hiragino Sans","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif';
  const isPhone = () => matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  function create(o) {
    const R = { on: false, c: null, x: null, dest: null, destFor: null, mr: null, chunks: [], t0: 0, timer: 0, raf: 0, url: '', blob: null, file: null, ext: 'webm', mime: '', audio: false, src: null, name: '' };
    const api = { ok: supported, start, stop, get: () => R, close };
    if (!supported || !o || !o.stage || !o.canvas) { api.ok = false; return api; }
    const lang = () => { const l = o.lang ? o.lang() : 'en'; return L[l] ? l : 'en'; };
    const tx = k => { const v = o.t ? o.t('rec.' + k) : undefined; return v && v !== 'rec.' + k ? v : L[lang()][k]; };
    const maxSec = MAX_SEC;

    if (!document.getElementById('tob-rec-css')) {
      const st = document.createElement('style'); st.id = 'tob-rec-css'; st.textContent = CSS;
      document.head.prepend(st);   // 放最前：游戏自己的 #recBar 规则可以覆盖位置
    }
    const bar = document.createElement('div');
    bar.id = 'recBar';
    bar.innerHTML = '<button class="recbtn" id="btnRec" type="button"></button><button class="recbtn recon" id="btnRecStop" type="button" hidden><i class="rdot"></i><span id="recTime">0:00</span><span class="rmax">/' + fmt(MAX_SEC) + '</span> <span id="recStopLbl"></span></button>';
    o.stage.appendChild(bar);
    const ov = document.createElement('div');
    ov.id = 'recOv'; ov.hidden = true;
    ov.innerHTML = '<div class="recbox" role="dialog" aria-modal="true" aria-labelledby="recH"><button type="button" id="recX" aria-label="Close">✕</button><div class="rech" id="recH"></div>'
      + '<video id="recVid" controls playsinline loop></video><div class="recnote warn" id="recWarn" hidden></div>'
      + '<div class="recbtns"><button class="rb xb" id="recXShare" type="button">' + XLOGO + '<span id="recXLbl"></span></button></div>'
      + '<div class="recbtns"><a class="rb" id="recDl" href="#" download></a><button class="rb" id="recRedo" type="button"></button></div>'
      + '<div class="recnote" id="recHint" hidden></div></div>';
    document.body.appendChild(ov);
    const $ = id => document.getElementById(id);
    function label() {
      $('btnRec').textContent = tx('btn'); $('recStopLbl').textContent = tx('stop'); $('recH').textContent = tx('title');
      $('recXLbl').textContent = tx('x'); $('recDl').textContent = tx('save'); $('recRedo').textContent = tx('redo'); $('recX').setAttribute('aria-label', tx('close'));
      $('recWarn').textContent = tx($('recWarn').dataset.k || 'webm');
      if (!$('recHint').hidden) $('recHint').textContent = tx($('recHint').dataset.k || 'xhint');
    }
    label();
    if (o.onLang) o.onLang(label);

    // WebGL 画布没开 preserveDrawingBuffer 时，直接 drawImage 可能是空帧：改为先 captureStream 到一个 <video>，再从 video 画
    function needsVideoSrc(cv) {
      try {
        if (cv.__tobRecVid !== undefined) return cv.__tobRecVid;
        let gl = null;
        for (const k of ['webgl2', 'webgl', 'experimental-webgl']) { try { gl = cv.getContext(k); } catch (e) {} if (gl) break; }
        cv.__tobRecVid = !!(gl && gl.getContextAttributes && !(gl.getContextAttributes() || {}).preserveDrawingBuffer);
        return cv.__tobRecVid;
      } catch (e) { return false; }
    }
    function draw() {
      const c = R.c, x = R.x; if (!c) return;
      const W = c.width, H = c.height, cw = o.canvas.clientWidth || W, ch = o.canvas.clientHeight || H, k = W / cw;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.shadowBlur = 0;
      try {
        if (R.src) { if (R.src.readyState >= 2) x.drawImage(R.src, 0, 0, W, H); }
        else x.drawImage(o.canvas, 0, 0, W, H);
      } catch (e) {}
      x.save(); x.scale(k, k); x.textBaseline = 'top'; x.lineJoin = 'round';
      const txt = (t, X, Y, size, col, align) => {
        x.font = '900 ' + size + 'px ' + FONT; x.textAlign = align || 'left';
        x.lineWidth = 4; x.strokeStyle = 'rgba(255,255,255,.92)'; x.strokeText(t, X, Y); x.fillStyle = col; x.fillText(t, X, Y);
        x.textAlign = 'left';
      };
      try { if (o.overlay) o.overlay(x, cw, ch, txt); } catch (e) {}
      x.globalAlpha = 1;
      x.font = '800 13px ' + FONT; x.textAlign = 'right'; x.textBaseline = 'bottom'; x.fillStyle = 'rgba(255,255,255,.85)';
      x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 4;
      x.fillText('turnoffbrain.com', cw - 10, ch - 8);
      x.restore();
    }
    // 最多 30 帧/秒：高刷屏不多画，省电也省体积
    function loop(t) { if (!R.on) return; if (!R.lt || !t || t - R.lt >= 1000 / FPS - 2) { R.lt = t || 0; draw(); } R.raf = requestAnimationFrame(loop); }
    function ui() { $('btnRec').hidden = R.on; $('btnRecStop').hidden = !R.on; o.stage.classList.toggle('rec-on', R.on); }

    // 音频：游戏给了 audio() 就用；否则用 __tobTap 自动抓（画布所在窗口优先，例如同源 iframe）
    function audioTracks() {
      try {
        const a = o.audio && o.audio();
        if (a && a.ctx && a.node && a.ctx.createMediaStreamDestination) {
          if (!R.dest || R.destFor !== a.node) { R.dest = a.ctx.createMediaStreamDestination(); a.node.connect(R.dest); R.destFor = a.node; }
          return R.dest.stream.getAudioTracks();
        }
      } catch (e) {}
      const wins = [];
      try { const w = o.canvas.ownerDocument.defaultView; if (w) { installTap(w); wins.push(w); } } catch (e) {}
      if (!wins.includes(window)) wins.push(window);
      for (const w of wins) {
        const reg = w.__tobTap; if (!reg) continue;
        const live = reg.list.filter(e => e.nodes.size && e.ctx.state !== 'closed').sort((a, b) => (b.ctx.state === 'running') - (a.ctx.state === 'running') || b.nodes.size - a.nodes.size);
        const e = live[0]; if (!e) continue;
        try {
          if (!e.dest) { e.dest = e.ctx.createMediaStreamDestination(); e.nodes.forEach(n => { try { reg.orig.call(n, e.dest); } catch (err) {} }); }
          return e.dest.stream.getAudioTracks();
        } catch (err) {}
      }
      return [];
    }

    function start() {
      if (R.on) return;
      close();
      const cw = o.canvas.clientWidth, ch = o.canvas.clientHeight;
      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      // 控制文件大小：横屏最大 1280×720，竖屏最大 720 宽（高不超过 1280）
      const sc = Math.min(dpr, 1280 / Math.max(cw, ch), 720 / Math.min(cw, ch));
      const c = document.createElement('canvas');
      c.width = Math.round(cw * sc / 2) * 2; c.height = Math.round(ch * sc / 2) * 2;
      R.src = null;
      if (needsVideoSrc(o.canvas)) {
        try { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = o.canvas.captureStream(FPS); v.play().catch(() => {}); R.src = v; } catch (e) { R.src = null; }
      }
      R.c = c; R.x = c.getContext('2d'); draw();
      const tracks = [...c.captureStream(FPS).getVideoTracks()];
      const at = audioTracks(); if (at.length) tracks.push(at[0]);
      R.audio = at.length > 0;
      const ms = new MediaStream(tracks), mime = pickMime();
      let mr;
      try { mr = new MediaRecorder(ms, mime ? { mimeType: mime, videoBitsPerSecond: VBR, audioBitsPerSecond: ABR } : undefined); }
      catch (e) { try { mr = new MediaRecorder(ms); } catch (e2) { alert(tx('fail')); R.c = R.x = null; return; } }
      R.chunks = []; R.mr = mr; R.mime = mr.mimeType || mime || '';
      mr.ondataavailable = e => { if (e.data && e.data.size) R.chunks.push(e.data); };
      mr.onstop = () => {
        ms.getVideoTracks().forEach(t => t.stop());
        if (R.src) { try { R.src.srcObject.getTracks().forEach(t => t.stop()); } catch (e) {} R.src = null; }
        const type = (mr.mimeType || mime || 'video/webm').split(';')[0];
        R.ext = type.includes('mp4') ? 'mp4' : 'webm';
        R.opus = R.ext === 'mp4' && R.audio && /opus/i.test(mr.mimeType || mime || '');
        R.blob = new Blob(R.chunks, { type }); R.c = R.x = null;
        preview();
      };
      mr.start(250); R.on = true; R.lt = 0; R.t0 = performance.now(); $('recTime').textContent = '0:00'; ui(); loop();
      R.timer = setInterval(() => { const s = (performance.now() - R.t0) / 1000; $('recTime').textContent = fmt(Math.min(s, maxSec)); if (s >= maxSec) stop(); }, 250);
    }
    function stop() {
      if (!R.on) return;
      R.on = false; clearInterval(R.timer); cancelAnimationFrame(R.raf); ui();
      try { R.mr.requestData(); R.mr.stop(); } catch (e) {}
    }
    function preview() {
      if (!R.blob || !R.blob.size) return;
      if (R.url) URL.revokeObjectURL(R.url);
      R.url = URL.createObjectURL(R.blob);
      const d = new Date(), p = n => String(n).padStart(2, '0');
      R.name = 'turnoffbrain-' + (o.file || 'game') + '-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + '.' + R.ext;
      R.file = null; try { R.file = new File([R.blob], R.name, { type: R.blob.type }); } catch (e) {}
      const v = $('recVid'); v.src = R.url;
      const dl = $('recDl'); dl.href = R.url; dl.download = R.name;
      const wk = R.ext !== 'mp4' ? 'webm' : (R.opus ? 'opus' : ''); $('recWarn').dataset.k = wk; if (wk) $('recWarn').textContent = tx(wk); $('recWarn').hidden = !wk;
      $('recHint').hidden = true;
      label(); ov.hidden = false; v.play().catch(() => {});
    }
    function close() { ov.hidden = true; try { $('recVid').pause(); } catch (e) {} }
    function gameName() {
      let n = o.t ? o.t('name') : '';
      if (!n || n === 'name') n = (document.title || '').split(/ [·|] /)[0];
      return n || 'Turn Off Brain';
    }
    function gameUrl() {
      const c = document.querySelector('link[rel="canonical"]');
      return (c && c.href) || (location.origin + location.pathname);
    }
    function showHint(k) { const h = $('recHint'); h.dataset.k = k; h.textContent = tx(k); h.hidden = false; }
    function download() {
      const a = document.createElement('a'); a.href = R.url; a.download = R.name; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    }
    function intent(text, url) {
      const u = 'https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
      // 注意：带 'noopener' 时 window.open 永远返回 null，所以这里不用它，打开后手动断开 opener
      let w = null; try { w = window.open(u, '_blank'); } catch (e) {}
      if (w) { try { w.opener = null; } catch (e) {} return true; }
      return u; // 被拦截：返回链接，让用户手动点（不跳走，免得丢掉录像）
    }
    $('recXShare').addEventListener('click', async () => {
      if (!R.blob) return;
      const text = tx('xtext').replace('{name}', gameName()), url = gameUrl();
      const canFiles = R.file && navigator.canShare && (() => { try { return navigator.canShare({ files: [R.file] }); } catch (e) { return false; } })();
      if (canFiles && isPhone()) {
        // 手机：系统分享面板（选 X）里直接带上视频文件
        try { await navigator.share({ files: [R.file], text: text + ' ' + url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      // 电脑（或分享失败）：先保存视频，再打开 X 发帖页，提示把刚下载的视频加进去
      download(); const r = intent(text, url); showHint('xhint');
      if (r !== true) { const h = $('recHint'), a = document.createElement('a'); a.href = r; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' → x.com'; a.style.cssText = 'color:inherit;font-weight:700'; h.appendChild(a); }
    });
    $('recDl').addEventListener('click', () => { setTimeout(() => showHint('saved'), 50); });
    $('recRedo').addEventListener('click', () => { close(); start(); });
    $('recX').addEventListener('click', close);
    ['pointerdown', 'touchstart', 'mousedown'].forEach(ev => bar.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
    ['pointerdown', 'touchstart', 'mousedown'].forEach(ev => ov.addEventListener(ev, e => e.stopPropagation()));
    ov.addEventListener('keydown', e => { if (e.key === 'Escape') close(); e.stopPropagation(); });
    $('btnRec').addEventListener('click', e => { e.stopPropagation(); start(); });
    $('btnRecStop').addEventListener('click', e => { e.stopPropagation(); stop(); });
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) close(); });
    return api;
  }
  window.TOBRec = { create, supported, installTap };
})();
