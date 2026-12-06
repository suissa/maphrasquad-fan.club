# CI no Gitea (instância local)

O Gitea roda nesta máquina e executa o **mesmo workflow do GitHub**:
`.github/workflows/ci.yml`. Não existe cópia em `.gitea/workflows/` de propósito —
uma fonte só, sem divergência. (O Gitea lê `.github/workflows` e
`.gitea/workflows`; se um dia for preciso um workflow exclusivo do Gitea, é ali.)

| Peça | Onde |
| --- | --- |
| Instância | `http://localhost:3000` (Gitea 1.27.3) |
| Binário | `/usr/local/bin/gitea` |
| Dados (repos, SQLite, logs) | `~/.local/share/gitea` |
| Configuração | `~/.config/gitea/conf/app.ini` |
| Runner | `~/bin/act_runner` (v0.2.11), estado em `~/gitea-runner` |
| Log do runner | `~/gitea-runner/daemon.log` |
| Repo | `http://localhost:3000/suissa/maphrasquad-fan.club` (privado) |

## Runner

Roda em **modo Docker**, com o label
`ubuntu-latest:docker://catthehacker/ubuntu:act-latest`. Motivo: o workflow usa
`playwright install --with-deps`, que chama `sudo apt-get` — em modo *host* (jobs
direto na máquina) isso trava esperando senha. No container o job roda como root
e o comportamento é o mesmo do GitHub Actions.

```sh
# subir de novo (se a máquina reiniciar)
cd ~/gitea-runner && setsid nohup ~/bin/act_runner daemon >daemon.log 2>&1 &

# conferir
tail -f ~/gitea-runner/daemon.log
```

## Como o CI é disparado

- `push` na `main` e `pull_request` para a `main` (igual ao GitHub);
- `workflow_dispatch` manual na aba Actions do repositório.

## Diferenças em relação ao GitHub

- Não há cache de actions entre runs (o act_runner baixa `actions/checkout` e
  `actions/setup-node` a cada job, do `github.com`);
- os tempos são maiores: cada job faz `npm install` do zero dentro do container;
- o Gitea também agenda o `.github/workflows/ci.yml` em pushes da `main`, então
  um push na `main` gera run nos dois servidores.
