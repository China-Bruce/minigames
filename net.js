/*
 * net.js —— 可复用的 PeerJS 联机模块（浏览器 WebRTC 直连，不自建服务器）。
 * 只有玩家点「联机」时才去加载 PeerJS（地址在 config.js 的 peerJsUrl；信令服务器参数在 peerOptions，留空用 PeerJS 公共信令）。
 * 联机不经过本站后端（/api），对局数据在两个浏览器之间直连。
 *
 * 用法（游戏页）：
 *   <script src="../../net.js"></script>
 *
 *   // 主机：创建房间，拿到邀请链接
 *   const room = await Net.host({
 *     onOpen: (id, inviteUrl) => showInvite(inviteUrl),
 *     onConnect: peerId => startMatch(),
 *     onData: msg => applyRemoteInput(msg),
 *     onClose: () => toast('对方已离开'),
 *     onError: err => toast(err.message),   // err.message 已是中文提示
 *   });
 *   room.send({ t: 'state', ... });          // 主机定时广播状态
 *
 *   // 客机：打开 ?room=xxx 的链接时自动加入
 *   const id = Net.roomFromUrl();
 *   if (id) { const room = await Net.join(id, { onConnect, onData, onClose, onError }); room.send({ t: 'input', ... }); }
 *
 * 建议：主机计算全部状态并广播，客机只发输入并插值渲染。
 * 注意：公共信令无 SLA；部分网络（含中国大陆）可能连不上，要给玩家明确提示；
 *       联机结果不可当作可信的竞赛数据。
 */
(() => {
  const C = window.SITE_CONFIG || {};
  const PEER_JS = C.peerJsUrl || 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';
  const TIMEOUT = 15000;

  let loading = null;
  function loadPeer() {
    if (window.Peer) return Promise.resolve();
    if (!loading) {
      loading = new Promise((ok, ng) => {
        const s = document.createElement('script');
        s.src = PEER_JS;
        s.onload = ok;
        s.onerror = () => { loading = null; ng(new Error('联机组件加载失败，请检查网络后重试')); };
        document.head.append(s);
      });
    }
    return loading;
  }

  const MSG = {
    'browser-incompatible': '这个浏览器不支持联机（WebRTC），请换用最新版 Chrome / Safari / Edge',
    'peer-unavailable': '房间不存在或主机已离开',
    'network': '连不上联机服务器，可能是网络限制',
    'server-error': '联机服务器暂时不可用，请稍后再试',
    'socket-error': '联机服务器连接中断',
    'socket-closed': '联机服务器连接中断',
    'unavailable-id': '房间号冲突，请重新创建',
    'webrtc': '无法与对方建立直连，可能是网络限制（例如公司网络或部分运营商）',
    'timeout': '连接超时，对方可能不在线或网络受限',
  };
  function friendly(err) {
    const type = (err && err.type) || 'unknown';
    const e = new Error(MSG[type] || ('联机出错：' + ((err && err.message) || type)));
    e.type = type;
    e.cause = err;
    return e;
  }

  function wrap(peer, getConn) {
    return {
      get id() { return peer.id; },
      get connected() { const c = getConn(); return !!(c && c.open); },
      send(msg) { const c = getConn(); if (c && c.open) c.send(msg); },
      close() { try { const c = getConn(); if (c) c.close(); } catch (e) {} try { peer.destroy(); } catch (e) {} },
    };
  }

  function bindConn(conn, h, setConn) {
    setConn(conn);
    conn.on('open', () => h.onConnect && h.onConnect(conn.peer));
    conn.on('data', d => h.onData && h.onData(d));
    conn.on('close', () => h.onClose && h.onClose());
    conn.on('error', err => h.onError && h.onError(friendly(err)));
  }

  function inviteUrl(id) {
    const u = new URL(location.href);
    u.hash = '';
    u.searchParams.set('room', id);
    return u.href;
  }

  async function host(h) {
    h = h || {};
    await loadPeer();
    const peer = (C.peerOptions ? new Peer(C.peerOptions) : new Peer());
    let conn = null;
    const room = wrap(peer, () => conn);
    await new Promise((ok, ng) => {
      const t = setTimeout(() => ng(friendly({ type: 'timeout' })), TIMEOUT);
      peer.on('open', id => { clearTimeout(t); h.onOpen && h.onOpen(id, inviteUrl(id)); ok(); });
      peer.on('error', err => {
        clearTimeout(t);
        const e = friendly(err);
        h.onError && h.onError(e);
        ng(e);
      });
    }).catch(e => { room.close(); throw e; });
    peer.on('connection', c => {
      if (conn && conn.open) { c.on('open', () => c.close()); return; } // 只接一位对手
      bindConn(c, h, x => (conn = x));
    });
    room.inviteUrl = inviteUrl(peer.id);
    return room;
  }

  async function join(roomId, h) {
    h = h || {};
    await loadPeer();
    const peer = (C.peerOptions ? new Peer(C.peerOptions) : new Peer());
    let conn = null;
    const room = wrap(peer, () => conn);
    await new Promise((ok, ng) => {
      const t = setTimeout(() => ng(friendly({ type: 'timeout' })), TIMEOUT);
      peer.on('error', err => { clearTimeout(t); const e = friendly(err); h.onError && h.onError(e); ng(e); });
      peer.on('open', () => {
        const c = peer.connect(roomId, { reliable: true });
        bindConn(c, Object.assign({}, h, {
          onConnect: id => { clearTimeout(t); h.onConnect && h.onConnect(id); ok(); },
        }), x => (conn = x));
      });
    }).catch(e => { room.close(); throw e; });
    return room;
  }

  function roomFromUrl() {
    try { return new URL(location.href).searchParams.get('room'); } catch (e) { return null; }
  }

  window.Net = { loadPeer, host, join, roomFromUrl, inviteUrl, supported: typeof RTCPeerConnection !== 'undefined' };
})();
