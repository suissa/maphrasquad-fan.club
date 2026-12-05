#!/bin/sh
# Watch de desenvolvimento do Maphra (container `maphra-watch`).
#
# O codigo-fonte e montado em /app, entao este script recompila a API e reinicia
# o processo quando algum `server/**/*.ts` (ou tsconfig/package.json) muda. Tambem
# regenera o site estatico quando `src/` ou o gerador mudam.
#
# O acompanhamento e por polling de mtime (nao inotify): bind mount de Windows no
# Docker nao entrega eventos de filesystem de forma confiavel.
set -eu

APP_DIR="${APP_DIR:-/app}"
WATCH_INTERVAL="${WATCH_INTERVAL:-2}"
TSC="$APP_DIR/node_modules/.bin/tsc"

cd "$APP_DIR"

# /app/data e um volume (bancos isolados do ambiente de dev). Os JSON de catalogo
# ficam na imagem em /seed e sao copiados na primeira subida.
mkdir -p data
for seed in /seed/*; do
  [ -e "$seed" ] || continue
  target="data/$(basename "$seed")"
  [ -e "$target" ] || cp "$seed" "$target"
done

child=""
stop_child() {
  if [ -n "$child" ] && kill -0 "$child" 2>/dev/null; then
    kill -TERM "$child" 2>/dev/null || true
    wait "$child" 2>/dev/null || true
  fi
  child=""
}
trap 'stop_child; exit 0' INT TERM

sources_stamp() {
  { find server -type f -name '*.ts'; echo tsconfig.json; echo package.json; } \
    | sort | xargs stat -c '%Y %s %n' | md5sum
}

site_stamp() {
  { find src -type f; echo scripts/build-site.mjs; echo data/site.json; } \
    | sort | xargs stat -c '%Y %s %n' | md5sum
}

build_api() {
  echo "[watch] compilando API (tsc)"
  if "$TSC" -p tsconfig.json; then
    return 0
  fi
  echo "[watch] compilacao falhou: corrija o erro e salve de novo"
  return 1
}

build_site() {
  echo "[watch] gerando site em dist/"
  node scripts/build-site.mjs >/dev/null 2>&1 || echo "[watch] falha ao gerar o site"
}

start_api() {
  node server/dist/index.js &
  child=$!
  echo "[watch] API no ar (pid $child) na porta ${PORT:-8338}"
}

[ -d dist ] || build_site

api_stamp=$(sources_stamp)
site_stamp_value=$(site_stamp)
if build_api; then start_api; fi

while :; do
  sleep "$WATCH_INTERVAL"

  new_api_stamp=$(sources_stamp)
  if [ "$new_api_stamp" != "$api_stamp" ]; then
    api_stamp="$new_api_stamp"
    echo "[watch] mudanca em server/: reiniciando"
    stop_child
    if build_api; then start_api; fi
  fi

  new_site_stamp=$(site_stamp)
  if [ "$new_site_stamp" != "$site_stamp_value" ]; then
    site_stamp_value="$new_site_stamp"
    build_site
  fi

  if ! kill -0 "$child" 2>/dev/null; then
    echo "[watch] processo da API caiu: subindo de novo"
    start_api
    sleep 1
  fi
done
