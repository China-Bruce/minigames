# Turn Off Brain · 关脑小游戏 · 脳オフゲーム · turnoffbrain.com

免下载、免注册的原创解压网页小游戏平台，线上地址 **https://turnoffbrain.com**。

- **Cloudflare Pages 托管静态站**：源码就是网站，没有编译；`scripts/build.sh` 只是把网站文件挑出来复制到 `dist/`（`.apps-script/`、`functions/`、`server/`、`migrations/`、`scripts/`、README 等不会发布）。
- **Pages Functions 做后端**（`functions/api/*`，共享代码在 `server/`）：浏览量 `/api/views`、排行榜 `/api/rank`、自检 `/api/health`，数据在 **Cloudflare D1**。
- 每个游戏一个目录 `games/<slug>/`，首页列表是静态 HTML 卡片（`index.html` 的 `#games`，新游戏放最前面）。构建时按这个列表分页，每页 12 个，生成 `/`、`/page/2/`、`/zh/page/2/`、`/ja/page/2/` 等静态页，并写出 `games.json`。
- 共享前端脚本：`config.js`（集中配置）、`site.js`（多语言 / GA4 / 分享 / 浏览量）、`ad.js`（结算页广告）、`more.js`（最近游玩 / 下一个游戏）、`rank.js`（排行榜客户端）、`net.js`（PeerJS 联机）。
- 成绩默认存 localStorage；联机走 PeerJS（WebRTC 直连，不经过本站后端）；AdSense / GA4 前端逻辑不变。

## 目录结构

```
/
  index.html  about.html  privacy.html  terms.html  404.html
  style.css  icon.png  robots.txt  sitemap.xml  ads.txt  _headers  .nojekyll
  config.js            # ★ 集中配置：AdSense、GA4、API 地址、联系邮箱
  site.js  ad.js  more.js  rank.js  net.js
  games/
    pupu-nose/         # 噗噗鼻（挤黑头）
    lemon-foosball/    # 柠檬桌上足球（单人打电脑，本机榜；源自 xhs-minitool-foosball，已去掉小红书依赖）
    pluck-pluck/       # 拔拔鼻毛（拔鼻毛；逻辑在 game.js，art 用 scripts/make-pluck-art.js 生成）
    bubble-wrap/       # 捏泡泡纸（Canvas 程序化绘制 + 合成音效；页面由 /workspace/newgames 的模板生成）
    soap-cutting/      # 切肥皂（Canvas 程序化纹理 + ASMR 合成音）
    mud-pig-wash/      # 洗猪（真 3D：SDF 生成小猪网格 + three.js 本地打包 three.min.js，MIT；弹性皮肤/泥巴都在着色器里；自研实现）
  functions/api/       # Pages Functions（只有 /api/* 会触发 Functions，静态文件不计调用次数）
    views.js           # GET 浏览量表 / POST 计一次（同 IP 同游戏每天 1 次，每 IP 每分钟 ≤30 次）
    rank.js            # 排行榜：开局令牌 + 分数校验 + 限频
    health.js          # 部署自检
  server/              # 后端共享代码：lib.js（D1 限频、IP 哈希…）、games.js（游戏清单与防刷参数）
  migrations/          # D1 迁移（0001_init.sql）
  scripts/
    build.sh           # 生成 dist/
    dev.sh             # 本地：build + 本地 D1 迁移 + wrangler pages dev
    cf-deploy.sh       # 一键部署到 Cloudflare
  wrangler.toml        # Pages 项目配置（D1 绑定）
  .apps-script/
    ga-views.gs        # 可选：读 GA4 全期浏览量（不发布到站上）
```

## 集中配置（config.js）

| 字段 | 作用 | 留空时 |
| --- | --- | --- |
| `adsenseClient` | AdSense 发布商编号 `ca-pub-…` | 不加载任何 AdSense 代码 |
| `adsenseSlot` | 结算画面广告单元 10 位 ID | 不出广告，不留空框；more.js 照常工作 |
| `ga4Id` | GA4 测量 ID `G-…` | 不加载 gtag |
| `viewsUrl` / `viewsMode` | 浏览量接口（默认 `/api/views`）/ `'counter'` 计数或 `'ga'` 只读 | 首页不显示浏览量，「人气」排序禁用 |
| `rankUrl` | 排行榜接口（默认 `/api/rank`） | 排行榜关闭 |
| `peerOptions` | 自建 PeerServer 参数 | 用 PeerJS 公共信令 |
| `contactEmail` | 联系邮箱 | 只显示 GitHub Issues 链接 |
| `siteUrl` | 正式地址（分享链接用） | — |

## 多语言 + SEO（English / 中文 / 日本語）

- **分语言 URL**：英文 `/`、`/games/<slug>/`、`/about`…；中文 `/zh/…`；日文 `/ja/…`。源文件是英文模板 + 字典，`scripts/build.sh` 调 `scripts/gen-pages.js` 生成三套静态 HTML 到 `dist/`：对应语言的正文、title、description、canonical、hreflang（en / zh-Hans / ja / x-default）、og / twitter（1200×630 分享图 `og/site-*.png`、`games/<slug>/og-*.jpg`）、JSON-LD（WebSite、BreadcrumbList、游戏页 VideoGame）、`sitemap.xml`（带 xhtml:link alternate），并给共享 JS/CSS 加 `?v=内容哈希`。首页游戏多时分页：第 1 页仍是 `/`、`/zh/`、`/ja/`，第 2 页起是 `/page/2/`、`/zh/page/2/`、`/ja/page/2/`（带 title、canonical、hreflang、`rel=prev/next`，并写入 sitemap）。
- 字典：`site.js` 的 `COMMON`、页面里的 `Site.addDict({...})`（含 `title`、`meta.desc`）、游戏页的 `const TX={...}`。元素用 `data-i18n` / `data-i18n-html` / `data-i18n-attr`（游戏里 `data-t` / `data-th` / `data-tt`）；长文页用三个 `<div data-lang="en|zh|ja">`，生成时只保留当前语言。首页卡片 `data-path`、`data-title-zh/ja`、`data-desc-zh/ja`。
- **语言选择**：根路径 `/` 由 `functions/index.js` 按 cookie `tob_lang`（用户主动选过）或 Accept-Language 302 到 `/zh/`、`/ja/`（已知爬虫不跳，带 `Vary`）；`site.js` 再按 `navigator.languages` 兜底。右上角「🌐 语言 ▾」切换会保存 `tob_lang`（localStorage + cookie）并跳到对应语言的 URL。旧的 `lang` 键不再读取。
- 游戏页左上角「← 返回」回当前语言首页（从首页进来时用 `history.back()` 保留滚动位置）。
- 电脑（≥1024px 横屏）游戏页：画布按视口放大居中，两侧是玩法说明 / 常见问题；手机上点开始画面的「📖」打开同一份内容。
- `*.pages.dev` 预览域名通过 `_headers` 返回 `X-Robots-Tag: noindex`；IndexNow 密钥文件在根目录 `<key>.txt`。
- 新的普通页面要加进 `scripts/gen-pages.js` 的 `PAGES`。新游戏只要在首页 `#games` 最前面加了卡片，并且有 `games/<slug>/index.html`，构建时会自动加入 sitemap 和分页（也可仍在 `PAGES` 里手写一条，以便自定义 genre）。新游戏还要有 `og-en/zh/ja.jpg`（`node scripts/make-og.js` 生成）。

## 加一个新游戏

1. 新建 `games/<slug>/`（slug 用小写字母和连字符，例如 `bubble-pop`），放 `index.html`、`icon.png`（512×512，favicon + 分享图）、`thumb.webp`（480×360，首页缩略图）和素材。
2. 在 `server/games.js` 里加一行（浏览量接口只认登记过的游戏）。
   游戏页 `<head>` 里加 SEO / 分享标签和公共脚本（可照抄 `games/pupu-nose/index.html` 开头）：
   ```html
   <link rel="canonical" href="https://turnoffbrain.com/games/<slug>/">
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
5. 需要排行榜：在 `server/games.js` 登记游戏和防刷参数，页面引入 `../../rank.js`，每局开始 `Rank.start(slug)`，玩家点「登记成绩」时 `Rank.submit(slug, {name, score})`。
   本地成绩用 `const store = Site.store('<slug>')`，`store.get('best', 0)` / `store.set('best', n)`。
6. 首页 `index.html` 里把一整段 `<li>` 复制到 `#games` **最前面**，改 `href="games/<slug>/"`、标题、简介、`data-date`、`data-tags`。这是首页唯一的游戏清单：运行 `bash scripts/build.sh` 后会按每页 12 个自动分页（第 1 页 `/`，第 2 页 `/page/2/`，中日文同样），并更新 `sitemap.xml` 和 `games.json`。
7. 生成分享图 `node scripts/make-og.js`。游戏页一般不用再改 `scripts/gen-pages.js` 的 `PAGES`（有首页卡片就会自动加入）；若要自定义 genre，仍可手写一条。
8. 提交并部署：`git add -A && git commit -m "Add <slug>" && git push && bash scripts/cf-deploy.sh`

需要联机的游戏：`<script src="../../net.js"></script>`，用法见 `net.js` 顶部注释（`Net.host()` / `Net.join()` / `Net.roomFromUrl()`）。

## 广告政策（不要改坏）

- 只在**结算画面**出一条展示广告；第一次出结果才加载 adsbygoogle.js；**每次访问只填充一次**。
- 广告不盖游戏画面和按钮，与可点按钮至少 150px，距离不够就不出；窗高 < 600px 不出。
- 不点自己的广告，不写「请点广告」之类的诱导文案。

## 本地开发

```bash
npm i -g wrangler          # 已装可跳过
bash scripts/dev.sh        # http://localhost:8788 ，本地 D1 数据在 .wrangler/
```

## 部署到 Cloudflare（一键）

```bash
export CLOUDFLARE_API_TOKEN=...      # 权限见下
bash scripts/cf-deploy.sh
```

脚本会：按域名查出 zone 和 account id → 创建（或复用）D1 `turnoffbrain` 并把 ID 写进 `wrangler.toml` → 跑远程迁移 → 创建（或复用）Pages 项目 `turnoffbrain` → 构建并部署 `dist/` → 给项目绑定 `turnoffbrain.com` 和 `www.turnoffbrain.com` → 建好两条代理的 CNAME → 加一条重定向规则，把 www 301 到裸域 → 用 curl 自检。可重复执行。

API Token 最小权限（My Profile → API Tokens → Create Custom Token）：

| 范围 | 权限 | 用途 |
| --- | --- | --- |
| Account | Cloudflare Pages：Edit | 创建项目、部署、绑定自定义域 |
| Account | D1：Edit | 创建数据库、跑迁移 |
| Zone（只选 turnoffbrain.com） | Zone：Read | 按域名查 zone id / account id |
| Zone（只选 turnoffbrain.com） | DNS：Edit | 创建 @ 和 www 的 CNAME |
| Zone（只选 turnoffbrain.com） | Single Redirect：Edit | www → 裸域 301 规则 |

可选：在 Pages 项目里设置机密 `IP_SALT`（任意随机串），用于 IP 哈希加盐：`wrangler pages secret put IP_SALT --project-name turnoffbrain`。

## 录像（共享模块 rec.js）

游戏页 `<script src="../../rec.js"></script>` 后调用 `TOBRec.create({stage, canvas, t, lang, onLang, audio, overlay, file})`：自动加「⏺ 录像」按钮和预览弹窗（三语言内置），录制画布 = 游戏画布 + overlay 画的 HUD + 水印 turnoffbrain.com，音效经 `audio()` 返回的总音量节点同时进扬声器和录像。按钮位置用游戏自己的 `#recBar{left:…;bottom:…}` 覆盖。
