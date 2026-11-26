/*
 * 全站集中配置 —— 只改这一个文件。
 * 留空的项目会自动关闭对应功能（不报错、不显示空广告框）。
 * 本文件必须在每个页面的 <head> 里最先引入，site.js / ad.js / more.js 都从这里读配置。
 */
window.SITE_CONFIG = {
  // 站名（页面标题、分享文案、广告标签语言判断会用到）
  siteName: '指尖小游戏',
  siteNameEn: 'FingerPlay',

  // 站点正式地址，结尾带 /。换自定义域名后改这里，并同步替换 HTML 里的 canonical / og:url（见 README）。
  siteUrl: 'https://china-bruce.github.io/minigames/',

  // ---- Google AdSense ----
  // 发布商编号，形如 'ca-pub-1234567890123456'。留空 = 不加载任何 AdSense 代码。
  adsenseClient: '',
  // 结果画面展示广告单元的 10 位 data-ad-slot。留空 = 游戏结算页不出广告（more.js 互推照常工作）。
  adsenseSlot: '',

  // ---- Google Analytics 4 ----
  // 测量 ID，形如 'G-XXXXXXXXXX'。留空 = 不加载 gtag。
  ga4Id: '',

  // ---- Google Apps Script ----
  // 浏览量接口（apps-script/ga-views.gs 或 counter-views.gs 部署后的 /exec 地址）。留空 = 首页不显示浏览量、「人气」排序保持禁用。
  viewsUrl: '',
  // 'ga'      : 浏览量来自 GA4（ga-views.gs），游戏页不需要额外请求；
  // 'counter' : 用表格计数器（counter-views.gs），游戏页打开时会 GET ?path= 计一次。
  viewsMode: 'ga',
  // 排行榜接口（apps-script/rank.gs 部署后的 /exec 地址）。留空 = 排行榜功能关闭。
  rankUrl: '',

  // ---- 联机 ----
  // PeerJS 地址（只在玩家点「联机」时才加载）。
  peerJsUrl: 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',

  // ---- 联系方式 ----
  // 关于页 / 隐私政策里显示的联系邮箱。留空则只显示 GitHub Issues 链接。
  contactEmail: '',
  issuesUrl: 'https://github.com/China-Bruce/minigames/issues',
};
