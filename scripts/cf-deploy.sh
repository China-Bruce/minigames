#!/usr/bin/env bash
# 一键部署关脑小游戏 Turn Off Brain到 Cloudflare（Pages + Pages Functions + D1），可重复执行。
#
#   export CLOUDFLARE_API_TOKEN=...        # 必需；最小权限见 README「部署到 Cloudflare」
#   bash scripts/cf-deploy.sh
#
# 可选环境变量：
#   CLOUDFLARE_ACCOUNT_ID  不填则按域名所在 zone 自动查出
#   DOMAIN=turnoffbrain.com  PROJECT=turnoffbrain  DB_NAME=turnoffbrain
#   FORCE_DNS=1            已有的 @ / www 记录不是指向 Pages 时也覆盖（默认只提示不改）
#   SKIP_DOMAIN=1          只部署到 *.pages.dev，不动域名 / DNS / 重定向
#
# 步骤：查 zone/account → D1 建库并写入 wrangler.toml → 远程迁移 → Pages 项目 → 构建并部署
#       → 绑定 turnoffbrain.com 与 www → 代理 CNAME → www 301 到裸域 → curl 自检
set -euo pipefail
cd "$(dirname "$0")/.."

DOMAIN="${DOMAIN:-turnoffbrain.com}"
PROJECT="${PROJECT:-turnoffbrain}"
DB_NAME="${DB_NAME:-turnoffbrain}"
API="https://api.cloudflare.com/client/v4"
export WRANGLER_SEND_METRICS=false CI=true

say()  { printf '\n\033[1;35m▶ %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m⚠ %s\033[0m\n' "$*" >&2; }
die()  { printf '\033[1;31m✖ %s\033[0m\n' "$*" >&2; exit 1; }

[ -n "${CLOUDFLARE_API_TOKEN:-}" ] || die "缺少 CLOUDFLARE_API_TOKEN"
for c in curl jq wrangler rsync openssl; do command -v "$c" >/dev/null || die "缺少命令：$c（wrangler 用 npm i -g wrangler 安装）"; done

# cf METHOD PATH [JSON] —— 调 Cloudflare API，输出响应 JSON（失败不退出，由调用方判断 .success）
cf() {
  local m="$1" p="$2" d="${3:-}"
  if [ -n "$d" ]; then
    curl -sS -X "$m" "$API$p" -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json" --data "$d"
  else
    curl -sS -X "$m" "$API$p" -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
  fi
}
ok() { jq -e '.success == true' >/dev/null <<<"$1"; }
errs() { jq -c '.errors' <<<"$1"; }

say "校验 API Token"
r=$(cf GET /user/tokens/verify)
ok "$r" || die "Token 无效：$(errs "$r")"

say "查找 zone：$DOMAIN"
r=$(cf GET "/zones?name=$DOMAIN")
ok "$r" || die "查询 zone 失败（需要 Zone:Read）：$(errs "$r")"
ZONE_ID=$(jq -r '.result[0].id // empty' <<<"$r")
[ -n "$ZONE_ID" ] || die "Token 看不到 $DOMAIN 这个 zone（Zone Resources 里要包含它）"
ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-$(jq -r '.result[0].account.id' <<<"$r")}"
export CLOUDFLARE_ACCOUNT_ID="$ACCOUNT_ID"
echo "zone=$ZONE_ID  account=$ACCOUNT_ID  status=$(jq -r '.result[0].status' <<<"$r")"

say "D1 数据库：$DB_NAME"
r=$(cf GET "/accounts/$ACCOUNT_ID/d1/database?name=$DB_NAME")
ok "$r" || die "查询 D1 失败（需要 Account:D1 Edit）：$(errs "$r")"
DB_ID=$(jq -r --arg n "$DB_NAME" '.result[] | select(.name==$n) | .uuid' <<<"$r" | head -1)
if [ -z "$DB_ID" ]; then
  r=$(cf POST "/accounts/$ACCOUNT_ID/d1/database" "$(jq -nc --arg n "$DB_NAME" '{name:$n}')")
  ok "$r" || die "创建 D1 失败：$(errs "$r")"
  DB_ID=$(jq -r '.result.uuid' <<<"$r")
  echo "已创建 D1：$DB_ID"
else
  echo "复用已有 D1：$DB_ID"
fi
sed -i.bak -E "s/^database_id = \".*\"/database_id = \"$DB_ID\"/" wrangler.toml && rm -f wrangler.toml.bak
grep -q "$DB_ID" wrangler.toml || die "写入 wrangler.toml 失败"

say "应用 D1 迁移（远程）"
wrangler d1 migrations apply "$DB_NAME" --remote

say "Pages 项目：$PROJECT"
r=$(cf GET "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT")
NEW_PROJECT=0
if ! ok "$r"; then
  code=$(jq -r '.errors[0].code // 0' <<<"$r")
  [ "$code" = "8000007" ] || jq -e '.errors[0].message | test("not found";"i")' >/dev/null <<<"$r" || die "查询 Pages 项目失败（需要 Account:Cloudflare Pages Edit）：$(errs "$r")"
  wrangler pages project create "$PROJECT" --production-branch main
  NEW_PROJECT=1
  r=$(cf GET "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT")
  ok "$r" || die "创建后仍查不到 Pages 项目：$(errs "$r")"
fi
SUBDOMAIN=$(jq -r '.result.subdomain' <<<"$r")   # 例如 turnoffbrain.pages.dev（重名时会带后缀）
echo "pages.dev 地址：https://$SUBDOMAIN"

if [ "$NEW_PROJECT" = 1 ]; then
  say "设置 IP_SALT 机密（IP 哈希加盐）"
  openssl rand -hex 24 | wrangler pages secret put IP_SALT --project-name "$PROJECT" || warn "IP_SALT 设置失败，将使用默认盐（可稍后手动设置）"
fi

say "构建并部署"
bash scripts/build.sh
wrangler pages deploy --project-name "$PROJECT" --branch main --commit-dirty=true

if [ "${SKIP_DOMAIN:-0}" != 1 ]; then
  say "绑定自定义域"
  for d in "$DOMAIN" "www.$DOMAIN"; do
    r=$(cf POST "/accounts/$ACCOUNT_ID/pages/projects/$PROJECT/domains" "$(jq -nc --arg n "$d" '{name:$n}')")
    if ok "$r"; then echo "已绑定 $d"
    elif jq -e '.errors[0].message | test("already";"i")' >/dev/null <<<"$r"; then echo "$d 已绑定过"
    else warn "绑定 $d 失败：$(errs "$r")"; fi
  done

  say "DNS：@ 和 www → $SUBDOMAIN（代理）"
  for d in "$DOMAIN" "www.$DOMAIN"; do
    r=$(cf GET "/zones/$ZONE_ID/dns_records?name=$d")
    ok "$r" || die "读取 DNS 失败（需要 Zone:DNS Edit）：$(errs "$r")"
    body=$(jq -nc --arg n "$d" --arg c "$SUBDOMAIN" '{type:"CNAME",name:$n,content:$c,proxied:true,ttl:1,comment:"Cloudflare Pages: turnoffbrain"}')
    cname=$(jq -r '.result[] | select(.type=="CNAME") | .id' <<<"$r" | head -1)
    target=$(jq -r '.result[] | select(.type=="CNAME") | .content' <<<"$r" | head -1)
    others=$(jq -r '[.result[] | select(.type=="A" or .type=="AAAA")] | length' <<<"$r")
    if [ -n "$cname" ] && [ "$target" = "$SUBDOMAIN" ]; then
      echo "$d 已正确指向 $SUBDOMAIN"
      cf PATCH "/zones/$ZONE_ID/dns_records/$cname" '{"proxied":true}' >/dev/null
    elif [ -z "$cname" ] && [ "$others" = 0 ]; then
      r2=$(cf POST "/zones/$ZONE_ID/dns_records" "$body"); ok "$r2" && echo "已创建 $d CNAME" || warn "创建 $d 失败：$(errs "$r2")"
    elif [ "${FORCE_DNS:-0}" = 1 ]; then
      for id in $(jq -r '.result[] | select(.type=="A" or .type=="AAAA" or .type=="CNAME") | .id' <<<"$r"); do cf DELETE "/zones/$ZONE_ID/dns_records/$id" >/dev/null; done
      r2=$(cf POST "/zones/$ZONE_ID/dns_records" "$body"); ok "$r2" && echo "已覆盖 $d CNAME" || warn "覆盖 $d 失败：$(errs "$r2")"
    else
      warn "$d 已有其他记录（$(jq -c '[.result[] | {type,content}]' <<<"$r")），未改动。确认可覆盖后用 FORCE_DNS=1 重跑。"
    fi
  done

  say "重定向规则：www.$DOMAIN → https://$DOMAIN（301）"
  RULE=$(jq -nc --arg d "$DOMAIN" '{
    ref: "www_to_apex",
    description: "www → apex (turnoffbrain)",
    expression: ("(http.host eq \"www." + $d + "\")"),
    action: "redirect",
    action_parameters: { from_value: {
      status_code: 301,
      target_url: { expression: ("concat(\"https://" + $d + "\", http.request.uri.path)") },
      preserve_query_string: true } },
    enabled: true }')
  r=$(cf GET "/zones/$ZONE_ID/rulesets/phases/http_request_dynamic_redirect/entrypoint")
  if ok "$r"; then
    RS_ID=$(jq -r '.result.id' <<<"$r")
    if jq -e '.result.rules // [] | any(.ref == "www_to_apex")' >/dev/null <<<"$r"; then
      echo "重定向规则已存在"
    else
      r2=$(cf POST "/zones/$ZONE_ID/rulesets/$RS_ID/rules" "$RULE"); ok "$r2" && echo "已添加重定向规则" || warn "添加重定向规则失败：$(errs "$r2")"
    fi
  elif [ "$(jq -r '.errors[0].code // 0' <<<"$r")" = "10003" ] || jq -e '.errors[0].message | test("could not find";"i")' >/dev/null <<<"$r"; then
    r2=$(cf PUT "/zones/$ZONE_ID/rulesets/phases/http_request_dynamic_redirect/entrypoint" "$(jq -nc --argjson rule "$RULE" '{rules:[$rule]}')")
    ok "$r2" && echo "已创建重定向规则" || warn "创建重定向规则失败（需要 Zone:Single Redirect Edit）：$(errs "$r2")"
  else
    warn "读取重定向规则失败（需要 Zone:Single Redirect Edit）：$(errs "$r")"
  fi
fi

say "自检"
check() { # check URL 期望码 [最多等待秒数]
  local url="$1" want="$2" wait="${3:-0}" t=0 code
  while :; do
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$url" || echo 000)
    if [ "$code" = "$want" ]; then echo "✓ $code $url"; return 0; fi
    [ "$t" -ge "$wait" ] && { warn "✗ $code $url（期望 $want）"; return 1; }
    sleep 15; t=$((t + 15))
  done
}
FAIL=0
check "https://$SUBDOMAIN/" 200 120 || FAIL=1
check "https://$SUBDOMAIN/games/pupu-nose/" 200 || FAIL=1
check "https://$SUBDOMAIN/api/health" 200 || FAIL=1
curl -s "https://$SUBDOMAIN/api/health"; echo
check "https://$SUBDOMAIN/.apps-script/ga-views.gs" 404 || FAIL=1
if [ "${SKIP_DOMAIN:-0}" != 1 ]; then
  # 自定义域证书首次签发可能要几分钟
  check "https://$DOMAIN/" 200 600 || FAIL=1
  check "https://$DOMAIN/games/pupu-nose/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/pluck-pluck/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/lemon-foosball/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/fidget-spinner/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/ball-pit/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/spray-graffiti/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/newtons-cradle/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/wind-chimes/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/slinky/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/stamp-thud/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/hammer-nails/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/sweep-leaves/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/domino-topple/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/zipper/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/abacus-beads/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/crank-music-box/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/block-snap/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/pin-art/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/pottery-wheel/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/wood-plane/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/lawn-mowing/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/keyboard-clack/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/slime-squish/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/mud-pig-wash/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/soap-cutting/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/bubble-wrap/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/sablune/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/fluid/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/sand-and-ink/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/grain/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/fireworks/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/physics-sandbox/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/stress-relief/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/particle-life/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/suika/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/color-buttons/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/milk-cow/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/high-pressure-wash/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/peel-screen-film/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/peel-orange/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/crush-noodles/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/pull-radish/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/shear-sheep/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/pet-cat/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/bubble-gum/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/poke-jelly/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/swat-mosquito/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/smash-ice/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/fry-egg/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/snow-globe/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/elevator-button/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/rubber-duck-army/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/popcorn-pot/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/peel-egg/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/dog-bubble-bath/" 200 || FAIL=1
  check "https://$DOMAIN/zh/games/toothpaste-art/" 200 || FAIL=1
  check "https://$DOMAIN/api/health" 200 || FAIL=1
  check "https://www.$DOMAIN/games/pupu-nose/" 301 300 || FAIL=1
fi

if ! git diff --quiet -- wrangler.toml 2>/dev/null; then
  warn "wrangler.toml 已写入 D1 ID，记得提交：git commit -am 'Set D1 database id' && git push"
fi
[ "$FAIL" = 0 ] && say "部署完成：https://$DOMAIN  （https://$SUBDOMAIN）" || die "部署完成但有自检未通过，见上面的 ✗"
