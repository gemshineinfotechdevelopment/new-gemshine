#!/usr/bin/env bash
set -euo pipefail

# Run this script directly ON THE VPS inside /var/www/gemshine
# Usage:
#   bash deploy/deploy.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
BRANCH="${DEPLOY_BRANCH:-main}"

cd "$APP_DIR"

OLD_HEAD="$(git rev-parse HEAD)"

echo "1/3 Pulling latest changes from origin/$BRANCH..."
git pull --ff-only origin "$BRANCH"

NEW_HEAD="$(git rev-parse HEAD)"

if [[ ! -d node_modules ]] || git diff --name-only "$OLD_HEAD" "$NEW_HEAD" | grep -Eq '^(package\.json|package-lock\.json)$'; then
  echo "2/3 Installing dependencies (npm ci)..."
  npm ci
else
  echo "2/3 Dependencies unchanged, skipping npm ci."
fi

echo "3/3 Building static export (./out)..."
npm run build

if id www-data >/dev/null 2>&1; then
  chown -R www-data:www-data "$APP_DIR/out"
fi

echo "Deploy complete: https://new.gemshine.tech"
