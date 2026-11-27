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
 * 错误提示：Rank.message(r.error) 按当前语言返回 en / zh / ja 文案。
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
    en: {
      'rate-limited': 'Too many submissions — please wait a moment and try again',
      'bad-name': 'Please enter a nickname (up to 12 characters)',
      'bad-token': 'This round has already been submitted — play another one!',
      'token-expired': 'This round took too long — play another one to submit',
      'too-fast': 'This round was too short to submit',
      'implausible-score': 'That score looks off and can’t be submitted',
      'network': 'Connection problem — please try again later',
      'disabled': 'Leaderboards aren’t open yet',
      fallback: 'Submission failed — please try again later',
    },
    zh: {
      'rate-limited': '提交太频繁了，稍等一会儿再试',
      'bad-name': '请填写昵称（最多 12 个字）',
      'bad-token': '这局成绩已经登记过了，再玩一局吧',
      'token-expired': '这局太久了，再玩一局再登记吧',
      'too-fast': '这局太短了，无法登记',
      'implausible-score': '成绩异常，无法登记',
      'network': '网络不太好，稍后再试',
      'disabled': '排行榜暂未开放',
      fallback: '登记失败，请稍后再试',
    },
    ja: {
      'rate-limited': '送信が多すぎます。少し待ってからもう一度お試しください',
      'bad-name': 'ニックネームを入力してください（12文字まで）',
      'bad-token': 'このプレイのスコアは登録済みです。もう一回遊ぼう！',
      'token-expired': 'プレイ時間が長すぎます。もう一回遊んでから登録してください',
      'too-fast': 'プレイ時間が短すぎるため登録できません',
      'implausible-score': 'スコアが不自然なため登録できません',
      'network': '通信エラーです。しばらくしてからお試しください',
      'disabled': 'ランキングはまだ公開されていません',
      fallback: '登録に失敗しました。しばらくしてからお試しください',
    },
  };
  const message = e => {
    const d = MSG[window.Site ? Site.lang() : 'en'] || MSG.en;
    return d[e] || d.fallback;
  };

  window.Rank = { start, submit, list, devId, message };
})();
