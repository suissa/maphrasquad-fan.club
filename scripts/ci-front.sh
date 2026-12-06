#!/usr/bin/env bash
#
# Roda a suíte do front (`web/`) como o CI faz: sobe a API (:8118) e o Vite
# (:5199) na mesma sessão do shell, espera os dois responderem e executa
# `npm test`.
#
# Por que não dois passos no workflow: processo em background precisa continuar
# vivo enquanto os testes rodam, e os logs dos dois servidores têm de aparecer
# quando algo não sobe. Aqui o `trap` mata tudo no fim.
#
# Uso: bash scripts/ci-front.sh  (API_PORT / APP_PORT sobrescrevem as portas)

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
API_PORT="${API_PORT:-8118}"
APP_PORT="${APP_PORT:-5199}"
API_LOG="${API_LOG:-/tmp/maphra-ci-api.log}"
VITE_LOG="${VITE_LOG:-/tmp/maphra-ci-vite.log}"

cd "$ROOT" || exit 1

PORT="$API_PORT" node server/dist/index.js > "$API_LOG" 2>&1 &
API_PID=$!

(cd "$ROOT/web" && exec npx vite --host 127.0.0.1 --port "$APP_PORT" --strictPort) > "$VITE_LOG" 2>&1 &
VITE_PID=$!

parar() {
  kill "$API_PID" "$VITE_PID" 2>/dev/null || true
  wait "$API_PID" "$VITE_PID" 2>/dev/null || true
}
trap parar EXIT INT TERM

pronto=0
for _ in $(seq 1 60); do
  if curl -sf --max-time 2 "http://127.0.0.1:$API_PORT/api/health" >/dev/null &&
    curl -sf --max-time 2 "http://127.0.0.1:$APP_PORT/app/covers/" >/dev/null; then
    pronto=1
    break
  fi
  sleep 2
done

if [ "$pronto" -eq 0 ]; then
  echo "API (:$API_PORT) ou front (:$APP_PORT) nao respondeu em 120s"
  echo -n "health da API: "
  curl -s -o /dev/null -w '%{http_code}\n' --max-time 3 "http://127.0.0.1:$API_PORT/api/health" || echo "sem resposta"
  echo -n "pagina do front: "
  curl -s -o /dev/null -w '%{http_code}\n' --max-time 3 "http://127.0.0.1:$APP_PORT/app/covers/" || echo "sem resposta"
  echo "--- portas ---"
  (ss -ltn || netstat -ltn) 2>/dev/null | head -n 20 || true
  echo "--- $API_LOG ---"
  tail -n 40 "$API_LOG" || true
  echo "--- $VITE_LOG ---"
  tail -n 40 "$VITE_LOG" || true
  exit 1
fi

echo "API (:$API_PORT) e front (:$APP_PORT) prontos"

cd "$ROOT/web" || exit 1
MAPHRA_APP="http://127.0.0.1:$APP_PORT" MAPHRA_API="http://127.0.0.1:$API_PORT" npm test
