# 指尖小游戏 FingerPlay

免下载、免注册的原创解压网页小游戏平台。按《小游戏网站部署方案》复刻参考站 keifurukawafunnych.com 的做法：

- **GitHub Pages 静态托管**，源码就是网站，**没有构建步骤**，推到 `main` 即上线（页面缓存约 10 分钟）。
- 每个游戏一个目录 `games/<slug>/`，首页列表是静态 HTML 卡片，新游戏放最前面。
- 共享脚本：`config.js`（集中配置）、`site.js`（GA4 / 分享 / 浏览量 / 本地存储）、`ad.js`（结算页广告）、`more.js`（最近游玩 / 下一个游戏）、`net.js`（PeerJS 联机）。
- 成绩存 localStorage；浏览量、排行榜走 Google Apps Script；联机走 PeerJS（WebRTC 直连）。
- 所有内部链接都是**相对路径**，同时兼容 `https://<user>.github.io/minigames/` 子路径和以后的自定义域名。

## 目录结构

```
/
  .nojekyll            # 空文件，禁用 Jekyll
  index.html           # 首页：搜索、分类、最新/人气、收藏、最近玩过、随机一个
  style.css            # 首页与说明页共享样式（游戏页自带样式）
  icon.png             # 站点图标 / 默认 OG 图
  config.js            # ★ 集中配置：AdSense、GA4、Apps Script 地址、联系邮箱
  site.js              # 页头公共脚本：GA4、AdSense 验证代码、Site.store / share / 浏览量
  ad.js                # 结算页广告（自动引入 more.js）
  more.js              # 最近游玩 + 结算时推荐下一个游戏
  net.js               # 可复用的 PeerJS 联机模块
  about.html           # 关于 + 联系方式（AdSense 审核需要）
  privacy.html         # 隐私政策（GA4 / AdSense Cookie / 排行榜 / 联机）
  terms.html           # 使用条款
  404.html
  robots.txt  sitemap.xml  ads.txt
  games/
    pupu-nose/         # 噗噗鼻（挤黑头）
      index.html  icon.png  thumb.webp  assets/
  .apps-script/        # Apps Script 源码，只在 script.google.com 里运行，网站不引用
    ga-views.gs        # 浏览量：读 GA4 全期浏览量（推荐）
    counter-views.gs   # 浏览量：表格计数器（起步用）
    rank.gs            # 可选排行榜
```

## 集中配置（config.js）

| 字段 | 作用 | 留空时 |
| --- | --- | --- |
| `adsenseClient` | AdSense 发布商编号 `ca-pub-…` | 不加载任何 AdSense 代码 |
| `adsenseSlot` | 结算画面广告单元 10 位 ID | 不出广告，不留空框；more.js 照常工作 |
| `ga4Id` | GA4 测量 ID `G-…` | 不加载 gtag |
| `viewsUrl` / `viewsMode` | 浏览量接口 / `'ga'` 或 `'counter'` | 首页不显示浏览量，「人气」排序禁用 |
| `rankUrl` | 排行榜接口 | 排行榜关闭 |
| `contactEmail` | 联系邮箱 | 只显示 GitHub Issues 链接 |
| `siteUrl` | 正式地址（分享链接用） | — |

## 加一个新游戏

1. 新建 `games/<slug>/`（slug 用小写字母和连字符，例如 `bubble-pop`），放 `index.html`、`icon.png`（512×512，favicon + 分享图）、`thumb.webp`（480×360，首页缩略图）和素材。
2. 游戏页 `<head>` 里加 SEO / 分享标签和公共脚本（可照抄 `games/pupu-nose/index.html` 开头）：
   ```html
   <link rel="canonical" href="https://china-bruce.github.io/minigames/games/<slug>/">
   <meta property="og:title" content="游戏名"> … <!-- og:url / og:image / twitter:card / schema.org VideoGame -->
   <script src="../../config.js"></script>
   <script src="../../site.js"></script>
   ```
3. 结算面板里预留广告位和「更多游戏 / 分享」：
   ```html
   <div id="result" hidden>
     <div id="adSlot"></div>                 <!-- 放在结果文字上方，离按钮要 ≥150px -->
     …结果文字…
     <button>再玩一次</button>
     <a href="../../" data-home>🏠 更多游戏</a>  <!-- more.js 会在旁边插入「下一个：xxx」 -->
     <button id="btnShare">📤 分享</button>      <!-- 调 Site.share({ text, url: Site.shareUrlFor('games/<slug>/') }) -->
   </div>
   ```
   广告位预留高度（广告开启时 `<html>` 会带 `ads-on` 类，没开时不占位）：
   ```css
   html.ads-on #adSlot { min-height: 82px; }
   @media (max-height: 599px) { html.ads-on #adSlot { display: none; } }
   @media (min-height: 800px) { html.ads-on #adSlot { min-height: 132px; } }
   ```
4. `</body>` 前引入：`<script src="../../ad.js" data-result="#result" data-inline="#adSlot"></script>`
   （没有固定结果节点就省略 `data-result`，由游戏调用 `resultAd(true / false)` 和 `moreGames()`。）
5. 本地成绩用 `const store = Site.store('<slug>')`，`store.get('best', 0)` / `store.set('best', n)`。
6. 首页 `index.html` 里把一整段 `<li>` 复制到 `#games` **最前面**，改 `href="games/<slug>/"`、标题、简介、`data-date`、`data-tags`。
7. `sitemap.xml` 加一条 `<url>`。
8. 提交：`git add games/<slug> index.html sitemap.xml && git commit -m "Add <slug>" && git push`

需要联机的游戏：`<script src="../../net.js"></script>`，用法见 `net.js` 顶部注释（`Net.host()` / `Net.join()` / `Net.roomFromUrl()`）。

## 广告政策（不要改坏）

- 只在**结算画面**出一条展示广告；第一次出结果才加载 adsbygoogle.js；**每次访问只填充一次**。
- 广告不盖游戏画面和按钮，与可点按钮至少 150px，距离不够就不出；窗高 < 600px 不出。
- 不点自己的广告，不写「请点广告」之类的诱导文案。

## 绑定自定义域名后要改的地方

1. 仓库根目录新建 `CNAME`（一行域名），在 GitHub → Settings → Pages 填域名，按 GitHub 文档配 A / AAAA / www CNAME，证书就绪后勾 Enforce HTTPS。
2. 全局替换 `https://china-bruce.github.io/minigames/` 为新域名：
   `grep -rl 'china-bruce.github.io/minigames' --include='*.html' --include='*.js' --include='*.txt' --include='*.xml' . | xargs sed -i 's#https://china-bruce.github.io/minigames/#https://你的域名/#g'`
3. `robots.txt` 和 `ads.txt` 只有在域名根路径才生效，换域名后它们才真正起作用。

## 本地预览

任何静态服务器都行，例如在仓库上一级目录：`python3 -m http.server 8000`，打开 `http://localhost:8000/minigames/`（模拟 github.io 子路径）。
