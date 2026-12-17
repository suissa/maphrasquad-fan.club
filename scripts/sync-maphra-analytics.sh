#!/usr/bin/env bash
#
# Atualiza o snapshot mensal de analytics do canal @MaphraMusic 1x por dia.
#
# Preserva toda a serie historica em `social/maphra-analytics.json` e atualiza
# o mes atual com os dados reais do YouTube. A API `/api/analytics/maphra` e a
# pagina `/analytics/` leem esse arquivo.
#
# Uso manual: scripts/sync-maphra-analytics.sh
# Cron:       10 1 * * * /bin/bash /root/www/maphrasquad-fan.club/scripts/sync-maphra-analytics.sh

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1

export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" >/dev/null 2>&1
nvm use 24 >/dev/null 2>&1 || true

mkdir -p social
LOG="social/analytics-sync.log"
STAMP="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

echo "[$STAMP] inicio (node $(node -v 2>/dev/null || echo '?'))" >>"$LOG"
if node server/dist/analytics-sync.js --output social/maphra-analytics.json >>"$LOG" 2>&1; then
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] ok" >>"$LOG"
else
  CODE=$?
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] FALHOU (exit $CODE)" >>"$LOG"
  tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
  exit "$CODE"
fi

tail -n 500 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
