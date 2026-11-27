#!/usr/bin/env bash
# 本地开发：生成 dist/，应用本地 D1 迁移，启动 wrangler pages dev（默认 http://localhost:8788）
set -euo pipefail
cd "$(dirname "$0")/.."
bash scripts/build.sh
wrangler d1 migrations apply turnoffbrain --local
exec wrangler pages dev --port "${PORT:-8788}" "$@"
