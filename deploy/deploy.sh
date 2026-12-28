#!/usr/bin/env bash
# 四站部署脚本：本地构建 → 上传到 ECS → 清理旧构建产物
# 用法：./deploy/deploy.sh [site|blog|news|ainews|all]    不传参数默认部署 news
set -euo pipefail

SERVER="root@8.153.181.249"
KEY="$(cd "$(dirname "$0")" && pwd)/ssh/deploy_ed25519"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:-news}"

declare -A REMOTE_DIRS=(
  [site]="/var/www/mysite/site"
  [blog]="/var/www/mysite/blog"
  [news]="/var/www/mysite/news"
  [ainews]="/var/www/mysite/ainews"
)

deploy_one() {
  local name="$1"
  local remote="${REMOTE_DIRS[$name]}"
  echo "==> [$name] 本地构建"
  (cd "$ROOT/$name" && npm run build)
  echo "==> [$name] 清理旧 _astro 并上传 dist → $remote"
  ssh -i "$KEY" -o StrictHostKeyChecking=no -o BatchMode=yes "$SERVER" \
    "mkdir -p $remote/_astro && find $remote/_astro -mindepth 1 -delete"
  scp -i "$KEY" -o StrictHostKeyChecking=no -r "$ROOT/$name/dist/." "$SERVER:$remote/"
  echo "==> [$name] 完成"
}

case "$TARGET" in
  all) for n in site blog news ainews; do deploy_one "$n"; done ;;
  site|blog|news|ainews) deploy_one "$TARGET" ;;
  *) echo "用法: $0 [site|blog|news|ainews|all]" >&2; exit 1 ;;
esac
