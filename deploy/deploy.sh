#!/usr/bin/env bash
set -euo pipefail

# One-command static redeploy from Git Bash / WSL / Linux / macOS
# Usage:
#   bash deploy/deploy.sh <VPS_IP> [SSH_PORT]
# Or set env var:
#   VPS_IP=1.2.3.4 bash deploy/deploy.sh

VPS_HOST="${1:-${VPS_IP:-}}"
SSH_PORT="${2:-${VPS_PORT:-22}}"
REMOTE_USER="${VPS_USER:-root}"
REMOTE_BASE="/var/www/gemshine"
ARCHIVE="gemshine-out.tar.gz"

if [[ -z "$VPS_HOST" ]]; then
  echo "Usage: bash deploy/deploy.sh <VPS_IP> [SSH_PORT]"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

cleanup() {
  rm -f "$ARCHIVE"
}
trap cleanup EXIT

echo "1/4 Building Next.js static export..."
npm run build

echo "2/4 Packing ./out into $ARCHIVE..."
tar -czf "$ARCHIVE" -C out .

echo "3/4 Uploading to ${REMOTE_USER}@${VPS_HOST}:${REMOTE_BASE}/..."
scp -P "$SSH_PORT" "$ARCHIVE" "${REMOTE_USER}@${VPS_HOST}:${REMOTE_BASE}/"

echo "4/4 Deploying atomically on VPS..."
ssh -p "$SSH_PORT" "${REMOTE_USER}@${VPS_HOST}" "set -e
  cd '${REMOTE_BASE}'
  rm -rf out_new out_old
  mkdir -p out_new
  tar -xzf '${ARCHIVE}' -C out_new
  rm -f '${ARCHIVE}'
  if [ -d out ]; then mv out out_old; fi
  mv out_new out
  rm -rf out_old
  chown -R www-data:www-data out
"

echo "Deploy complete: https://new.gemshine.tech"
