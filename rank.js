/*
 * rank.js —— 排行榜客户端（后端：/api/rank，Cloudflare D1）。需要排行榜的游戏才引入：
 *   <script src="../../rank.js"></script>
 *
 *   await Rank.start('my-game');                 // 每局开始时调用（领开局令牌）
 *   const r = await Rank.submit('my-game', { name: '小明', score: 1234 });  // 玩家主动「登记成绩」时调用
 *   // r = { ok:true, best, rank } 或 { ok:false, error }
 *   const list = await Rank.list('my-game');      // { today:[{name,score}], all:[…] }
 *
 * config.js 的 rankUrl 留空时，所有方法都返回 { ok:false, error:'disabled' }，不发请求。
 * 后端校验：令牌一次性、分数上限、每秒得分上限、最短耗时、限频（参数在 server/games.js）。
 */
(() => {
  const C = window.SITE_CONFIG || {};
  const URL_ = C.rankUrl || '';
  const tokens = {};

  function devId() {
    let id = '';
    try { id = localStorage.getItem('site:dev') || ''; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
      id = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^A-Za-z0-9_-]/g, '');
      try { localStorage.setItem('site:dev', id); } catch (e) {}
    }
    return id;
  }

  async function post(body, tries = 2) {
    for (let i = 0; ; i++) {
      try {
        const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
        return await r.json();
      } catch (e) {
        if (i + 1 >= tries) return { ok: false, error: 'network' };
        await new Promise(ok => setTimeout(ok, 800 * (i + 1)));
      }
    }
  }

  async function start(game) {
    if (!URL_) return { ok: false, error: 'disabled' };
    const r = await post({ act: 'start', game, dev: devId() });
    if (r && r.ok) tokens[game] = r.tok;
    return r;
  }

  async function submit(game, { name, score }) {
    if (!URL_) return { ok: false, error: 'disabled' };
    const tok = tokens[game];
    if (!tok) return { ok: false, error: 'no-token' };
    delete tokens[game]; // 令牌一次性
    return post({ act: 'submit', game, tok, dev: devId(), name, score: Math.round(score) }, 1);
  }

  async function list(game) {
    if (!URL_) return { ok: false, error: 'disabled', today: [], all: [] };
    try { return await (await fetch(URL_ + '?game=' + encodeURIComponent(game))).json(); }
    catch (e) { return { ok: false, error: 'network', today: [], all: [] }; }
  }

  const MSG = {
    'rate-limited': '提交太频繁了，稍等一会儿再试',
    'bad-name': '请填写昵称（最多 12 个字）',
    'bad-token': '这局成绩已经登记过了，再玩一局吧',
    'token-expired': '这局太久了，再玩一局再登记吧',
    'too-fast': '这局太短了，无法登记',
    'implausible-score': '成绩异常，无法登记',
    'network': '网络不太好，稍后再试',
    'disabled': '排行榜暂未开放',
  };

  window.Rank = { start, submit, list, devId, message: e => MSG[e] || '登记失败，请稍后再试' };
})();
