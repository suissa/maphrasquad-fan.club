#!/usr/bin/env bash
# Sobe a API do Maphra com o Node 24 do nvm (runtime do projeto).
# Uso: scripts/run-api.sh  (a API le o .env da raiz sozinha)
set -e
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
  nvm use 24 >/dev/null 2>&1 || true
fi
cd "${MAPHRA_ROOT:-$(dirname "$0")/..}"
exec node server/dist/index.js
