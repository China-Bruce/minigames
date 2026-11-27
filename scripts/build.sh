#!/usr/bin/env bash
# 把网站文件复制到 dist/（Cloudflare Pages 的发布目录）。没有编译，只是挑文件。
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
  --exclude '.gitignore' --exclude '.dev.vars' --exclude '*.md' --exclude '.DS_Store' \
  ./ dist/
echo "dist/ 已生成：$(find dist -type f | wc -l) 个文件"
