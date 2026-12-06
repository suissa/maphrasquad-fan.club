#!/usr/bin/env bash
#
# Envia a branch para o Gitea e deixa o CI de lá publicar no GitHub.
#
# O gate é um job do workflow (`Publish to GitHub (after CI)`): ele só roda depois
# de `quality` e `web` passarem, e faz o push para o GitHub usando a chave SSH da
# máquina do runner. Ou seja: se o CI falhar, nada chega ao GitHub.
#
# Uso:
#   bash scripts/publish-after-ci.sh              # branch atual
#   bash scripts/publish-after-ci.sh main         # outra branch
#
# Saída: 0 enviado para o Gitea (o CI decide se publica), 2 erro de ambiente.

set -uo pipefail

BRANCH="${1:-$(git rev-parse --abbrev-ref HEAD)}"
GITEA_URL="${GITEA_URL:-http://127.0.0.1:3000}"
REPO_SLUG="${REPO_SLUG:-suissa/maphrasquad-fan.club}"
PASSWORD_FILE="${GITEA_PASSWORD_FILE:-$HOME/.config/gitea/admin-password}"
GITEA_USER="${GITEA_USER:-suissa}"
WORKFLOW="${WORKFLOW:-ci.yml}"

die() { echo "[publish] $*" >&2; exit 2; }

[ -f "$PASSWORD_FILE" ] || die "sem $PASSWORD_FILE (senha do admin do Gitea)"
PASSWORD="$(cat "$PASSWORD_FILE")"

cd "$(git rev-parse --show-toplevel)" || die "fora de um repositório"
[ "$BRANCH" = "HEAD" ] && die "branch solta (detached HEAD): informe a branch"

echo "[publish] 1/2 push para o Gitea: $BRANCH"
# credenciais só nesta linha: nada fica gravado em .git/config
GITEA_PUSH_URL="http://$GITEA_USER:$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$PASSWORD")@${GITEA_URL#http://}/$REPO_SLUG.git"
git push "$GITEA_PUSH_URL" "$BRANCH" || die "push para o Gitea falhou"
SHA="$(git rev-parse HEAD)"
echo "[publish] commit ${SHA:0:7}"

# Pushes em branch de feature não disparam workflow (o filtro é a main), então o
# dispatch garante que o CI rode para este commit já.
if [ "$BRANCH" != "main" ]; then
  echo "[publish] 2/2 dispara o CI no Gitea"
  curl -s -m 20 -u "$GITEA_USER:$PASSWORD" -H 'Content-Type: application/json' -X POST \
    "$GITEA_URL/api/v1/repos/$REPO_SLUG/actions/workflows/$WORKFLOW/dispatches" \
    -d "{\"ref\":\"$BRANCH\"}" -o /dev/null -w '[publish] dispatch http=%{http_code}\n'
else
  echo "[publish] 2/2 push na main já dispara o CI"
fi

cat <<FIM

[publish] acompanhe em $GITEA_URL/$REPO_SLUG/actions
[publish] o job "Publish to GitHub (after CI)" faz o push para o GitHub
          somente se "quality" e "web" passarem.
FIM
