#!/usr/bin/env bash
#
# Coleta diaria do canal oficial (chamado pelo cron, 1x por dia).
#
# Grava `social/youtube.json` — o snapshot estatico que a API serve em
# `/api/social/youtube`. Falha com exit 1 quando o YouTube recusa a requisicao,
# e nesse caso o snapshot anterior continua sendo servido.
#
# Uso manual: scripts/sync-social.sh
# Cron:       15 7 * * * /bin/bash /mnt/d/www/Freelas/_____suissadev/Maphra/scripts/sync-social.sh

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1

# o cron nao herda o nvm: carrega explicitamente
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" >/dev/null 2>&1
nvm use 24 >/dev/null 2>&1 || true

mkdir -p social
LOG="social/sync.log"
STAMP="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

echo "[$STAMP] inicio (node $(node -v 2>/dev/null || echo '?'))" >>"$LOG"
if npm run sync:social >>"$LOG" 2>&1; then
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] ok" >>"$LOG"
else
  CODE=$?
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] FALHOU (exit $CODE)" >>"$LOG"
  tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
  exit "$CODE"
fi

# o log do cron nao pode crescer sem limite
tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
