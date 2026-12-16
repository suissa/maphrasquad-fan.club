#!/usr/bin/env bash
#
# Atualiza o snapshot do canal @maphrasquad (pagina /channel/) 1x por dia.
#
# Grava `social/maphrasquad.json` com os videos, titulos, datas, capas e views
# reais do feed publico do YouTube. A API /api/channel e a pagina /channel/
# leem esse arquivo; se o YouTube falhar, o snapshot anterior continua valendo.
#
# Uso manual: scripts/sync-channel.sh
# Cron:       0 1 * * * /bin/bash /root/www/maphrasquad-fan.club/scripts/sync-channel.sh

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1

# o cron nao herda o nvm: carrega explicitamente
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" >/dev/null 2>&1
nvm use 24 >/dev/null 2>&1 || true

mkdir -p social
LOG="social/channel-sync.log"
STAMP="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

echo "[$STAMP] inicio (node $(node -v 2>/dev/null || echo '?'))" >>"$LOG"
if node server/dist/social-sync.js --handle @maphrasquad --output social/maphrasquad.json >>"$LOG" 2>&1; then
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] ok" >>"$LOG"
else
  CODE=$?
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] FALHOU (exit $CODE)" >>"$LOG"
  tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
  exit "$CODE"
fi

tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
