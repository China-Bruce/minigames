/**
 * ga-views.gs —— 浏览量接口（读 GA4 全期浏览量）。不部署到网站上，只在 Google Apps Script 里运行。
 *
 * 部署步骤：
 *  1. 打开 https://script.google.com 新建项目，把本文件内容粘进去；
 *  2. 左侧「服务」+ → 添加「Google Analytics Data API」（标识符保持 AnalyticsData）；
 *  3. 把下面 PROPERTY_ID 改成你的 GA4 媒体资源 ID（GA4 → 管理 → 媒体资源详情，纯数字）；
 *  4. 部署 → 新建部署 → 类型「网页应用」，执行身份「我」，访问权限「任何人」；
 *     用拥有该 GA4 媒体资源权限的 Google 账号授权；
 *  5. 把得到的 https://script.google.com/macros/s/…/exec 填进 config.js 的 viewsUrl，viewsMode 保持 'ga'。
 *
 * 返回：{ "/minigames/games/pupu-nose/": 1234, ... }  路径 → 全期浏览次数。
 * 首页用路径末尾匹配，所以换域名、子路径变化都不影响。结果缓存 6 小时，避免每次打开首页都调 GA4 API。
 */
const PROPERTY_ID = 'properties/123456789'; // ← 改成你的 GA4 媒体资源 ID

function doGet() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('views');
  const body = hit || JSON.stringify(loadViews_());
  if (!hit) cache.put('views', body, 21600); // 6 小时
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function loadViews_() {
  const res = AnalyticsData.Properties.runReport({
    dateRanges: [{ startDate: '2020-01-01', endDate: 'today' }],
    dimensions: [{ name: 'pagePath' }],
    metrics: [{ name: 'screenPageViews' }],
    limit: 10000,
  }, PROPERTY_ID);
  const out = {};
  (res.rows || []).forEach(row => {
    const path = row.dimensionValues[0].value.replace(/index\.html$/, '');
    const n = Number(row.metricValues[0].value || 0);
    out[path] = (out[path] || 0) + n;
  });
  return out;
}

/** 在编辑器里手动运行一次，确认授权和 PROPERTY_ID 正确。 */
function test() {
  Logger.log(JSON.stringify(loadViews_()).slice(0, 2000));
}
