#!/usr/bin/env bash
# Safe production deploy for AlertBrief.
# Next.js is built into .next-new while the live site keeps serving .next.
# Readers stay on the old pages until the new build is ready, then the
# frontend is swapped and restarted.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FRONTEND="$ROOT/frontend"
BACKEND="$ROOT/backend"
DIST_NEW=".next-new"
DIST_OLD=".next-old"
NVM_NODE="/home/secureuser/.nvm/versions/node/v20.20.2/bin"

if [[ -d "$NVM_NODE" ]]; then
  export PATH="$NVM_NODE:$PATH"
fi

healthcheck() {
  local i
  for i in $(seq 1 30); do
    if curl -fsS -o /dev/null "http://127.0.0.1:3010/"; then
      return 0
    fi
    sleep 1
  done
  return 1
}

restore_previous_build() {
  echo "Restoring the previous frontend build."
  sudo systemctl stop govscheme-frontend || true
  rm -rf "$FRONTEND/.next"
  if [[ -d "$FRONTEND/$DIST_OLD" ]]; then
    mv "$FRONTEND/$DIST_OLD" "$FRONTEND/.next"
  fi
  sudo systemctl start govscheme-frontend
}

cd "$ROOT"
git pull

cd "$BACKEND"
# shellcheck disable=SC1091
source venv/bin/activate
python manage.py add_missing_catalog
python manage.py sync_side_headlines

if systemctl is-active --quiet govscheme; then
  sudo systemctl reload govscheme || sudo systemctl restart govscheme
else
  sudo systemctl start govscheme
fi

cd "$FRONTEND"
rm -rf "$DIST_NEW"
NEXT_DIST_DIR="$DIST_NEW" npm run build
# Next may append the temporary distDir to tsconfig.json during the side build.
git -C "$ROOT" checkout -- frontend/tsconfig.json frontend/next-env.d.ts >/dev/null 2>&1 || true

if [[ ! -f "$DIST_NEW/BUILD_ID" ]]; then
  echo "Build finished without $DIST_NEW/BUILD_ID. Live site was left unchanged."
  exit 1
fi

sudo systemctl stop govscheme-frontend
rm -rf "$DIST_OLD"
if [[ -d .next ]]; then
  mv .next "$DIST_OLD"
fi
mv "$DIST_NEW" .next

if ! sudo systemctl start govscheme-frontend; then
  restore_previous_build
  exit 1
fi

if ! healthcheck; then
  restore_previous_build
  exit 1
fi

echo "Deploy finished. Live site is serving the new build."
