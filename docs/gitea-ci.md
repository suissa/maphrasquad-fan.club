# CI no Gitea (instância local)

O repositório tem dois workflows com o mesmo conteúdo: `.gitea/workflows/ci.yml`
(que o Gitea executa) e `.github/workflows/ci.yml` (GitHub). Eu mantive a cópia
do Gitea porque o `main` já a tem — **os dois precisam ficar idênticos**; se mudar
um, mude o outro.

| Peça | Onde |
| --- | --- |
| Instância | `http://localhost:3000` (Gitea 1.27.3) |
| Binário | `/usr/local/bin/gitea` |
| Dados (repos, SQLite, logs) | `~/.local/share/gitea` |
| Configuração | `~/.config/gitea/conf/app.ini` |
| Senha do admin | `~/.config/gitea/admin-password` (modo 600, usuário `suissa`) |
| Runner | `~/bin/act_runner` (v0.2.11), estado em `~/gitea-runner` |
| Log do runner | `~/gitea-runner/daemon.log` |
| Repo | `http://localhost:3000/suissa/maphrasquad-fan.club` (privado) |

## Runner

Roda em **modo host**, com o label `ubuntu-latest:host`: os jobs executam na
própria máquina, sem container. Foi a única forma de o clone funcionar — em modo
Docker o job não alcança o Gitea em `127.0.0.1:3000` (o container tem o próprio
`localhost`) e o checkout falha com `git exit 128`.

Duas consequências, já tratadas no workflow:

1. **Sem `sudo` sem senha**: `playwright install --with-deps` chama
   `sudo apt-get` e trava esperando TTY. O workflow agora instala só o navegador
   quando `sudo -n true` falha (no GitHub, com sudo, continua usando
   `--with-deps`).
2. **Portas ocupadas**: a `:8118` e a `:5199` já estão em uso na máquina (container
   do site e Vite do dia a dia). Os testes do front sobem a API em `18118` e o
   Vite em `15199`, com `MAPHRA_API_TARGET` apontando o proxy `/api` para a API do
   job.

```sh
# religar o runner depois de reiniciar a máquina
cd ~/gitea-runner && setsid nohup ~/bin/act_runner daemon >daemon.log 2>&1 &
tail -f ~/gitea-runner/daemon.log
```

## Como o CI é disparado

- `push` na `main` e `pull_request` para a `main`;
- `workflow_dispatch` manual (aba Actions), que aceita escolher a branch e usa o
  workflow **daquele ref**:

```sh
curl -u suissa:SENHA -H 'Content-Type: application/json' -X POST \
  http://127.0.0.1:3000/api/v1/repos/suissa/maphrasquad-fan.club/actions/workflows/ci.yml/dispatches \
  -d '{"ref":"main"}'
```

## Como ler o resultado

```sh
# status dos jobs direto do banco do Gitea (1=ok 2=falha 3=cancelado 5=esperando 6=rodando)
node --input-type=module -e 'import Database from "better-sqlite3";
const db = new Database("/home/suissa/.local/share/gitea/data/gitea.db", { readonly: true });
console.log(db.prepare("select id,job_id,status from action_run_job order by id desc limit 6").all());
db.close();'

# logs completos (comprimidos, zstd) — o Gitea guarda um por task em
# ~/.local/share/gitea/data/actions_log/<owner>/<repo>/<xx>/<task>.log.zst
```

## Diferenças em relação ao GitHub

- sem cache de actions entre runs: `actions/checkout` e `actions/setup-node` são
  baixados do `github.com` a cada job;
- `pull_request` usa o workflow da **base** (a `main`), como no GitHub — por isso
  uma correção de workflow só passa a valer nos PRs depois de chegar na `main`;
- um push na `main` gera run nos dois servidores, se os dois workflows existirem.

## Publicar no GitHub só depois do CI

`npm run publish` (ou `bash scripts/publish-after-ci.sh [branch]`) faz o ciclo:

1. push da branch para o Gitea;
2. dispara o workflow naquele ref;
3. espera o **status combinado do commit** (o mesmo que a aba Actions mostra);
4. se verde, faz o push para o GitHub; se vermelho, para e não publica.

```sh
npm run publish                 # branch atual
npm run publish -- main         # outra branch
TIMEOUT=1800 npm run publish    # espera mais tempo (padrão 1200s)
```

Códigos de saída: `0` publicado (ou já estava verde), `1` CI falhou (lista os
contextos que falharam), `2` erro de ambiente (sem senha, sem git, timeout).
A senha do admin do Gitea vem de `~/.config/gitea/admin-password`; nada de
credencial fica gravado em `.git/config`.
