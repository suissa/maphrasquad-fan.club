#!/usr/bin/env bash
#
# Atualizacao diaria completa dos dados do maphrasquad-fan.club (1x/dia as 01:00).
#
# Atualiza:
#   1. Analytics do @MaphraMusic (social/maphra-analytics.json)
#   2. Canal @maphrasquad (social/maphrasquad.json)
#   3. Feed social oficial (social/youtube.json)
#   4. Numeros da pagina inicial e covers (data/videos.json, data/reactions-by-song.json, data/site.json)
#   5. Rebuild do site estatico (dist/) e reinicio do pm2 (maphrasquad-site)
#
# Uso manual: scripts/sync-all-daily.sh
# Cron:       0 1 * * * /bin/bash /root/www/maphrasquad-fan.club/scripts/sync-all-daily.sh

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1

LOCK="/tmp/maphra-daily-sync.lock"
exec 9>"$LOCK"
if ! flock -n 9; then
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] outra execucao ja esta ativa, saindo" >>"$ROOT/social/daily-sync.log"
  exit 0
fi

# o cron nao herda o nvm: carrega explicitamente
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" >/dev/null 2>&1
nvm use 24 >/dev/null 2>&1 || true

mkdir -p social
LOG="$ROOT/social/daily-sync.log"
log() {
  echo "[$(date -u +"%Y-%m-%dT%H:%M:%SZ")] $*" >>"$LOG"
}

log "=== inicio sync-all-daily (node $(node -v 2>/dev/null || echo '?')) ==="

STATUS=0

log "1/5 sync-maphra-analytics.sh"
if bash "$ROOT/scripts/sync-maphra-analytics.sh" >>"$LOG" 2>&1; then
  log "1/5 ok"
else
  log "1/5 falhou (continuando)"
  STATUS=1
fi

log "2/5 sync-channel.sh"
if bash "$ROOT/scripts/sync-channel.sh" >>"$LOG" 2>&1; then
  log "2/5 ok"
else
  log "2/5 falhou (continuando)"
  STATUS=1
fi

log "3/5 sync-social.sh"
if bash "$ROOT/scripts/sync-social.sh" >>"$LOG" 2>&1; then
  log "3/5 ok"
else
  log "3/5 falhou (continuando)"
  STATUS=1
fi

log "4/5 refresh-site-data.mjs (home, covers e reacoes)"
if node "$ROOT/scripts/refresh-site-data.mjs" >>"$LOG" 2>&1; then
  log "4/5 ok"
else
  log "4/5 falhou (dados anteriores preservados)"
  STATUS=1
fi

log "5/5 npm run build:site + pm2 restart"
if npm run build:site >>"$LOG" 2>&1; then
  log "build:site ok"
  if command -v pm2 >/dev/null 2>&1; then
    pm2 restart maphrasquad-site --update-env >>"$LOG" 2>&1 || STATUS=1
    log "pm2 restart concluido"
  fi
else
  log "build:site FALHOU"
  STATUS=1
fi

log "=== fim sync-all-daily (status=$STATUS) ==="
tail -n 1000 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
exit "$STATUS"
