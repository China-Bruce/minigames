/*
 * 全站集中配置 —— 只改这一个文件。
 * 留空的项目会自动关闭对应功能（不报错、不显示空广告框）。
 * 本文件必须在每个页面的 <head> 里最先引入，site.js / ad.js / more.js 都从这里读配置。
 */
window.SITE_CONFIG = {
  // 站名（中文 / 英文 / 日文，页头 logo 和分享文案会用到）
  siteName: '关脑小游戏',
  siteNameEn: 'Turn Off Brain',
  siteNameJa: '脳オフゲーム',

  // 站点正式地址，结尾带 /（canonical / og:url / sitemap 里写的也是这个地址）。
  siteUrl: 'https://turnoffbrain.com/',

  // ---- Google AdSense ----
  // 发布商编号，形如 'ca-pub-1234567890123456'。留空 = 不加载任何 AdSense 代码。
  adsenseClient: '',
  // 结果画面展示广告单元的 10 位 data-ad-slot。留空 = 游戏结算页不出广告（more.js 互推照常工作）。
  adsenseSlot: '',

  // ---- Google Analytics 4 ----
  // 测量 ID，形如 'G-XXXXXXXXXX'。留空 = 不加载 gtag。
  ga4Id: '',

  // ---- 后端 API（Cloudflare Pages Functions，同域） ----
  // 浏览量接口：GET 返回 { 路径: 次数 }，POST {path} 计一次。留空 = 首页不显示浏览量、「人气」排序禁用。
  viewsUrl: '/api/views',
  // 'counter' : 游戏页打开时 POST /api/views 计一次（D1 计数，同 IP 同游戏每天只计 1 次）；
  // 'ga'      : 只读不计（例如把 viewsUrl 换成 .apps-script/ga-views.gs 部署出的 GA4 全期浏览量接口）。
  viewsMode: 'counter',
  // 排行榜接口（D1，带开局令牌、分数校验和限频）。留空 = 排行榜功能关闭。
  rankUrl: '/api/rank',

  // ---- 联机 ----
  // PeerJS 地址（只在玩家点「联机」时才加载）。
  peerJsUrl: 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
  // 传给 new Peer(options) 的参数；留空 = PeerJS 默认公共信令。以后自建 PeerServer 时填 { host, port, path, secure }。
  peerOptions: null,

  // ---- 联系方式 ----
  // 关于页 / 隐私政策里显示的联系邮箱。留空则只显示 GitHub Issues 链接。
  contactEmail: '',
  issuesUrl: 'https://github.com/China-Bruce/minigames/issues',
};
