#!/usr/bin/env bash
set -euo pipefail
echo '☁️  Preparing the Sinyal cloud sandbox…'
if [ -f package-lock.json ]; then
  npm ci
  npx playwright install --with-deps chromium
elif [ -f package.json ]; then
  npm install
fi
echo '✅ Sandbox ready. Run npm run dev or npm run build.'
