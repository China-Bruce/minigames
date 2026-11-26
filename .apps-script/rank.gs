/**
 * rank.gs —— 可选排行榜（起步版：开局令牌 + 每设备一条最优 + 限分）。不部署到网站上。
 * 真正防作弊要像参考站那样：客户端提交操作日志，服务端用同一份游戏核心逻辑回放校验分数。
 *
 * 部署步骤：
 *  1. 新建 Google 表格 →「扩展程序 → Apps Script」，粘贴本文件，运行一次 setup()；
 *  2. 部署为网页应用（执行身份「我」，访问权限「任何人」），把 /exec 地址填进 config.js 的 rankUrl。
 *
 * 客户端约定（Content-Type 用 text/plain，避免跨域预检）：
 *   开局：POST { act:'start', game, dev }                         → { ok, tok }
 *   提交：POST { act:'submit', game, tok, name, dev, score }      → { ok }
 *   列表：GET  ?game=<slug>                                        → { today:[…], all:[…] }
 * 隐私政策里已写明：只有玩家主动登记才上传昵称、分数和随机设备串，排行榜公开可见。
 */
const TZ = 'Asia/Shanghai';
const MAX_SCORE = 1e7;

function setup() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('scores') || ss.insertSheet('scores');
  if (sh.getLastRow() === 0) sh.appendRow(['game', 'name', 'score', 'at', 'dev']);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function day_(d) {
  return Utilities.formatDate(new Date(d), TZ, 'yyyy-MM-dd');
}

function doGet(e) {
  const game = String((e && e.parameter.game) || '');
  const sh = SpreadsheetApp.getActive().getSheetByName('scores');
  const rows = sh.getDataRange().getValues().slice(1)
    .filter(r => r[0] === game)
    .map(r => ({ name: r[1], score: Number(r[2]), at: r[3] }))
    .sort((a, b) => b.score - a.score);
  const today = day_(new Date());
  return json_({
    today: rows.filter(r => day_(r.at) === today).slice(0, 50),
    all: rows.slice(0, 50),
  });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return json_({ ok: false, error: 'bad' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (body.act === 'start') {
      const tok = Utilities.getUuid();
      CacheService.getScriptCache().put('tok:' + tok, String(body.dev || ''), 1800); // 30 分钟内有效
      return json_({ ok: true, tok });
    }
    if (body.act === 'submit') {
      const dev = CacheService.getScriptCache().get('tok:' + (body.tok || ''));
      if (!dev || dev !== String(body.dev || '')) return json_({ ok: false, error: 'time' });
      CacheService.getScriptCache().remove('tok:' + body.tok); // 令牌一次性
      const name = String(body.name || '').trim().slice(0, 8);
      if (!name) return json_({ ok: false, error: 'ng' });
      const score = Number(body.score);
      if (!Number.isFinite(score) || score < 0 || score > MAX_SCORE) return json_({ ok: false, error: 'bad' });
      const game = String(body.game || '').slice(0, 40);
      const sh = SpreadsheetApp.getActive().getSheetByName('scores');
      const data = sh.getDataRange().getValues();
      let found = 0;
      for (let i = 1; i < data.length; i++) {
        if (data[i][0] === game && data[i][4] === dev) { found = i + 1; break; }
      }
      if (found) {
        if (score > Number(data[found - 1][2] || 0)) sh.getRange(found, 2, 1, 3).setValues([[name, score, new Date()]]);
        else sh.getRange(found, 2).setValue(name);
      } else {
        sh.appendRow([game, name, score, new Date(), dev]);
      }
      return json_({ ok: true });
    }
    return json_({ ok: false, error: 'bad' });
  } finally {
    lock.releaseLock();
  }
}
