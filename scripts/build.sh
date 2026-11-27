#!/usr/bin/env bash
# 把网站文件复制到 dist/（Cloudflare Pages 的发布目录），再用 scripts/gen-pages.js 生成中/英/日三套静态页面。
# 不发布：.git .apps-script functions server migrations scripts dist .wrangler node_modules 以及配置/说明文件。
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist
rsync -a \
  --exclude '.git/' --exclude '.github/' --exclude '.apps-script/' \
  --exclude 'functions/' --exclude 'server/' --exclude 'migrations/' --exclude 'scripts/' \
  --exclude 'dist/' --exclude '.wrangler/' --exclude 'node_modules/' \
  --exclude 'wrangler.toml' --exclude 'README.md' --exclude 'package.json' --exclude 'package-lock.json' \
  --exclude '.gitignore' --exclude '.dev.vars' --include 'LICENSE.md' --include 'NOTICE.md' --exclude '*.md' --exclude '.DS_Store' \
  --exclude 'og-src/' --exclude 'sitemap.xml' \
  ./ dist/
# 三种语言的静态页面 + sitemap.xml + 共享脚本版本号（覆盖 dist 里复制过去的英文模板）
node scripts/gen-pages.js
echo "dist/ 已生成：$(find dist -type f | wc -l) 个文件"
