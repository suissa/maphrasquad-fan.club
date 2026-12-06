#!/usr/bin/env bash
#
# Publica no GitHub SOMENTE depois que o CI do Gitea passa para aquele commit.
#
# Fluxo: push para o Gitea -> dispara o workflow -> espera o status combinado do
# commit -> se verde, push para o GitHub. Se vermelho, nada vai para o GitHub.
#
# Uso:
#   bash scripts/publish-after-ci.sh              # branch atual
#   bash scripts/publish-after-ci.sh main         # outra branch
#   TIMEOUT=1800 bash scripts/publish-after-ci.sh # mais tempo de espera
#
# Saida: 0 publicado (ou ja estava verde), 1 CI falhou, 2 erro de ambiente.

set -uo pipefail

BRANCH="${1:-$(git rev-parse --abbrev-ref HEAD)}"
GITEA_URL="${GITEA_URL:-http://127.0.0.1:3000}"
REPO_SLUG="${REPO_SLUG:-suissa/maphrasquad-fan.club}"
PASSWORD_FILE="${GITEA_PASSWORD_FILE:-$HOME/.config/gitea/admin-password}"
GITEA_USER="${GITEA_USER:-suissa}"
GITHUB_REMOTE="${GITHUB_REMOTE:-origin}"
WORKFLOW="${WORKFLOW:-ci.yml}"
TIMEOUT="${TIMEOUT:-1200}"

die() { echo "[publish] $*" >&2; exit 2; }

[ -f "$PASSWORD_FILE" ] || die "sem $PASSWORD_FILE (senha do admin do Gitea)"
PASSWORD="$(cat "$PASSWORD_FILE")"
command -v git >/dev/null || die "sem git"

cd "$(git rev-parse --show-toplevel)" || die "fora de um repositorio"

if [ "$BRANCH" = "HEAD" ] || [ -z "$BRANCH" ]; then
  die "branch solta (detached HEAD): informe a branch como argumento"
fi

echo "[publish] branch: $BRANCH"
echo "[publish] 1/3 push para o Gitea"
GITEA_PUSH_URL="http://$GITEA_USER:$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$PASSWORD")@${GITEA_URL#http://}/$REPO_SLUG.git"
# credenciais so na linha de comando: nada fica gravado em .git/config
git push "$GITEA_PUSH_URL" "$BRANCH" >/tmp/publish-push-gitea.log 2>&1 || {
  echo "[publish] push para o Gitea falhou:"; tail -5 /tmp/publish-push-gitea.log; exit 2; }
tail -2 /tmp/publish-push-gitea.log

SHA="$(git rev-parse HEAD)"
echo "[publish] commit: ${SHA:0:7}"

echo "[publish] 2/3 dispara o CI no Gitea"
curl -s -m 20 -u "$GITEA_USER:$PASSWORD" -H 'Content-Type: application/json' -X POST \
  "$GITEA_URL/api/v1/repos/$REPO_SLUG/actions/workflows/$WORKFLOW/dispatches" \
  -d "{\"ref\":\"$BRANCH\"}" -o /dev/null -w '[publish] dispatch http=%{http_code}\n' || exit 2

echo "[publish] 3/3 aguardando o status do commit (timeout ${TIMEOUT}s)"
INICIO=$SECONDS
while :; do
  ESTADO="$(curl -s -m 15 -u "$GITEA_USER:$PASSWORD" \
    "$GITEA_URL/api/v1/repos/$REPO_SLUG/commits/$SHA/status" |
    python3 -c 'import json,sys
try:
    print(json.load(sys.stdin).get("state", "desconhecido"))
except Exception:
    print("desconhecido")')"

  case "$ESTADO" in
    success)
      echo "[publish] CI verde"
      break
      ;;
    failure|error)
      echo "[publish] CI FALHOU — nada foi para o GitHub. Detalhe:"
      curl -s -m 15 -u "$GITEA_USER:$PASSWORD" "$GITEA_URL/api/v1/repos/$REPO_SLUG/commits/$SHA/status" |
        python3 -c 'import json,sys
d=json.load(sys.stdin)
for s in d.get("statuses", []):
    print("  -", s.get("context"), "=", s.get("status"), (s.get("description") or "")[:80])'
      exit 1
      ;;
    *)
      if [ $((SECONDS - INICIO)) -ge "$TIMEOUT" ]; then
        echo "[publish] timeout: CI ainda em '$ESTADO' depois de ${TIMEOUT}s — nada foi para o GitHub"
        exit 2
      fi
      sleep 15
      ;;
  esac
done

echo "[publish] 4/4 push para o GitHub ($GITHUB_REMOTE $BRANCH)"
git push "$GITHUB_REMOTE" "$BRANCH" 2>&1 | tail -3
echo "[publish] pronto: $BRANCH publicado no GitHub depois do CI."
