/**
 * counter-views.gs —— 起步用的简易浏览量计数器（不接 GA4 时用）。不部署到网站上。
 * 会把刷新、爬虫也算进去，只适合起步；接了 GA4 后建议换成 ga-views.gs。
 *
 * 部署步骤：
 *  1. 新建一个 Google 表格，菜单「扩展程序 → Apps Script」，粘贴本文件；
 *  2. 运行一次 setup()（会建好名为 views 的工作表，A 列路径、B 列次数）；
 *  3. 部署 → 新建部署 → 网页应用，执行身份「我」，访问权限「任何人」；
 *  4. 把 /exec 地址填进 config.js 的 viewsUrl，并把 viewsMode 改成 'counter'。
 * 游戏页打开时（每个浏览器会话一次）会 GET ?path=/games/<slug>/ 计数；首页不带 path，只读取。
 */
function setup() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('views') || ss.insertSheet('views');
  if (sh.getLastRow() === 0) sh.appendRow(['path', 'views']);
}

function doGet(e) {
  const path = String((e && e.parameter.path) || '').slice(0, 200);
  const sh = SpreadsheetApp.getActive().getSheetByName('views');
  if (path && /^\/games\/[a-z0-9-]+\/$/.test(path)) {
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const col = sh.getRange('A:A').getValues().flat();
      const i = col.indexOf(path);
      if (i >= 0) {
        const n = Number(sh.getRange(i + 1, 2).getValue() || 0) + 1;
        sh.getRange(i + 1, 2).setValue(n);
      } else {
        sh.appendRow([path, 1]);
      }
    } finally {
      lock.releaseLock();
    }
  }
  const out = {};
  sh.getDataRange().getValues().slice(1).forEach(([p, n]) => { if (p) out[p] = Number(n || 0); });
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
