# maphrasquad

Site gótico de fã-clube da MAPHRA com a galeria dos 8 covers vocais e, para cada cover, a lista
completa das **reações encontradas no YouTube** — do mais visto para o menos visto,
com o total de reações no topo da lista.

Há também a página **Minha visão** (`visao.html`): um manifesto pessoal do autor sobre
a voz da MAPHRA e o seu top 3 de bandas (Linkin Park, System of a Down, Korn).

E a página **Análise vocal** (`analise-vocal.html`): os vídeos do professor de canto
**Bruno Padovani** analisando a voz da MAPHRA cover a cover, ordenados por
visualizações. Dados em `data/analysis.json`, coletados por `scripts/fetch-analysis.mjs`.

E a página **Músicas para cover** (`musicas-para-cover.html`): curadoria de músicas que
combinam com a voz da MAPHRA (metalcore, alt rock, nu-metal, com vocal clean e raspy),
cada uma com o vídeo oficial, as tags de estilo e o motivo da indicação. Dados em
`data/suggestions.json`, coletados por `scripts/fetch-suggestions.mjs` (a curadoria
está no próprio script; o matcher exige que o **nome da música apareça no título** do
vídeo, senão o vídeo errado entra na lista).

A galeria inicial é um **carousel 3D (three.js)** em página cheia, sem barra de rolagem:
o cover atual fica na frente, os laterais entram rotacionados com luz deslizando,
e o mouse wheel / swipe no celular movem a faixa.

Todos os dados são **reais**, extraídos do YouTube por script (busca + página de watch).
Cada reaction tem link, canal, visualizações, data e embed.

### Visualizações ao vivo (`src/assets/live-views.js`)

O site é hospedado em object storage **estático** — não há backend nem cron. Então o
JSON do build congela o número de visualizações. Para não ficar defasado, o navegador
busca as views em tempo de execução, sem chave de API:

1. **Invidious** — lista pública em `api.invidious.io/instances.json`, filtrada por
   `api=true` + `cors=true`; `/api/v1/videos/{id}` devolve `viewCount` e `published`.
2. **Fallback** — `r.jina.ai` devolve o markdown da página `/watch?v={id}`, onde as views
   são extraídas por regex (usado só se o Invidious falhar).

Cache em `localStorage` (10 min para as views, 24 h para a lista de instâncias) e
requisições em paralelo (5 por vez). Cada elemento com views recebe `data-yt-id`;
somas de totais usam `data-live-sum="id1,id2"`. O carousel 3D escuta o evento
`maphra:liveviews` e se atualiza junto.

## Estrutura

    data/site.json              dataset final (gerado)
    data/analysis.json          videos de analise vocal (gerado)
    data/suggestions.json       musicas sugeridas para cover (gerado)
    data/favorites.db           SQLite dos votos de "Minha favorita"
    data/interactions.db        SQLite das interacoes do site (visitas, buscas, plays...)
    scripts/fetch-youtube.mjs   coleta os 7 covers (views, data, duração)
    scripts/fetch-reactions.mjs busca as reactions por cover + views exatas
    scripts/prepare-data.mjs    filtra, ordena e busca avatares de canal
    scripts/check-thumbs.mjs    checa thumbnails maxresdefault (fallback mqdefault)
    scripts/fetch-analysis.mjs   coleta os videos de analise vocal (Bruno Padovani)
    scripts/fetch-suggestions.mjs curadoria + coleta dos videos oficiais das musicas
    scripts/download-covers.mjs baixa as thumbnails dos covers para src/assets/covers
    scripts/build-site.mjs      gera o site estático em dist/
    server/index.ts             API (TypeScript) + servidor estático
    server/db.ts                SQLite: schema, prepared statements, consultas
    server/auth.ts              senha (scrypt), sessão, cookie, rate limit
    server/cli.ts               CLI: stats, users, export, create-admin...
    server/types.ts             tipos compartilhados da API
    tsconfig.json               build da API (tsc -> server/dist)
    src/assets/conta.html       tela de conta do visitante (login/cadastro)
    src/assets/conta.js         login, cadastro, preferencias da conta
    src/assets/styles.css       tema gótico (violeta noturno + prata)
    src/assets/fonts/           BLACEB__.ttf (blackletter do autor)
    src/assets/app.js           i18n PT/EN, reveal-on-scroll, count-up, embeds, filtro
    src/assets/carousel.js      carousel 3D (three.js)
    src/assets/embers.js        atmosfera de vela (luzes fairy em bokeh + pocos de luz)
    src/assets/favorites.js     botão "Minha favorita" (API + localStorage)
    src/assets/vendor/          three.js vendorizado (r160)
    src/assets/covers/          thumbnails locais dos 7 covers

## Sistema de Karma

O mecanismo de reputação, suas regras, validações, API e relação com os lançamentos autorais da MAPHRA estão documentados em [docs/karma-system.md](docs/karma-system.md).

## Rodar localmente (com SQLite)

    npm install
    npm run build       # site estático em dist/
    npm start          # compila a API (tsc) e sobe em http://localhost:8338

## Atualizar os dados

    npm run collect && npm run build

## "Minha favorita"

Cada página de vídeo tem o botão **Minha favorita**, que mostra o total de cliques.

- **SQLite** (fonte da verdade quando o servidor Node está no ar): GET/POST /api/favorites
  — banco em `data/favorites.db`.
- **localStorage** (espelho local, sempre escrito): chave `maphra-favorites`.
  Em hospedagem estática (sem servidor) ele é a única persistência.

Semântica: clicar soma 1 voto no vídeo; clicar em **outro** vídeo tira 1 voto do
favorito anterior (nunca fica negativo).

## Interações no SQLite

Tudo que o visitante faz no site vira linha em **`data/interactions.db`**
(SQLite via `better-sqlite3`). O front é `src/assets/track.js`:

    src/assets/track.js        manda POST api/track e api/prefs
    server/index.mjs            POST /api/track | GET|POST /api/prefs | GET /api/stats
    data/interactions.db        tabelas visitors, events, preferences
    scripts/db-stats.mjs        resumo no terminal (npm run stats)

Eventos gravados: `pageview` (visita), `cover` (cover em foco no carousel),
`search` (busca), `play` (reação tocada), `open_youtube`, `favorite` (voto),
`theme` e `lang`.

O visitante recebe um id anônimo (`maphra-visitor` no localStorage). O tema e o
idioma escolhidos ficam na tabela `preferences` e voltam em qualquer navegador
(`GET /api/prefs`), porque o servidor é a fonte da verdade. Sem API no ar
(hospedagem estática) os eventos ficam na fila do `localStorage` e são reenviados
assim que a API voltar — nada trava o site.

Para ver os dados:

    npm run stats          # resumo no terminal
    curl localhost:8338/api/stats

> O site publicado no object storage é **estático** e não tem API: para gravar de
> verdade no SQLite é preciso servir o `dist/` pelo `npm start` (Node) e apontar
> um domínio para ele. Hoje o domínio **cognitiveai.digital** (túnel Cloudflare)
> aponta para a porta 8338, então é lá que a API, o login e o SQLite funcionam.

## API (TypeScript) e login

A API é **TypeScript** (`server/*.ts`, compilado com `tsc` para `server/dist/').
Ela é a ponte entre a interface do site e o SQLite: tudo que o visitante faz vira
linha no banco, e o login liga essas interações a uma conta.

    npm run build:api            # tsc -p tsconfig.json
    npm start                    # sobe a API + o site em http://localhost:8338

### Rotas

| rota | o que faz |
|---|---|
| `GET /api/favorites` | votos de "Minha favorita" |
| `POST /api/favorites` | vota (soma 1 no novo, tira 1 do anterior) |
| `POST /api/track` | registra uma interação (visitante, busca, play, tema...) |
| `GET\|POST /api/prefs` | preferencias do visitante (tema, idioma) |
| `POST /api/auth/register` | cria conta de visitante |
| `POST /api/auth/login` | entra e devolve cookie de sessão |
| `POST /api/auth/logout` | sai |
| `GET /api/auth/me` | quem sou eu + minhas preferencias |
| `GET /api/admin/stats` | resumo dos dados (só admin) |
| `GET /api/admin/users` | contas cadastradas (só admin) |
| `GET /api/admin/events` | eventos com filtros (só admin) |
| `GET /api/admin/export.csv` | exporta os eventos em CSV (só admin) |
| `GET\|PUT /api/profile` | perfil do visitante logado (nome de exibição, bio) |
| `PUT /api/profile/ranking` | salva a ordem do ranking de covers |
| `GET\|POST /api/profile/arts` | lista / sobe uma arte (upload) |
| `GET\|DELETE /api/profile/arts/:id` | apaga uma arte |
| `GET /api/profile/arts/:id/img` | bytes da imagem da arte |
| `GET\|POST /api/profile/moments` | lista / cria um momento |
| `PATCH\|DELETE /api/profile/moments/:id` | troca a música ou apaga o momento |
| `GET /api/profiles/:nick` | perfil **público** por nick (sem login): ranking, artes, momentos |
| `GET /api/profiles/:nick/arts/:id/img` | imagem da arte no perfil público |
| `GET /api/countries` | lista de países (nome no idioma de origem) |
| `GET /api/alias/check?alias=x` | diz se o alias está livre (verde/vermelho no front) |
| `POST /api/profile/onboarding` | primeira entrada: alias + país de origem |
| `POST /api/2fa/request` | pede o magic link (WhatsApp) do login sem senha |
| `POST /api/2fa/passkey/options` | desafio WebAuthn (registro ou autenticação) |
| `POST /api/2fa/passkey/verify` | valida a passkey, cria a conta e abre a sessão |

### Login

- Senha guardada com **scrypt** + salt por usuário (`node:crypto`, sem dependência extra).
- Sessão = token aleatório no SQLite, enviado em cookie `HttpOnly` + `SameSite=Lax`
  (`Secure` quando chega por https, atrás do túnel).
- Limite de tentativas: 12 por e-mail/IP a cada 10 minutos.
- Papéis: `visitor` (padrão) e `admin`. O admin cria conta pela CLI.
- Quando o visitante entra, os eventos dele passam a ser gravados com `user_id`
  e o tema/idioma dele voltam em qualquer navegador.



#### Deploy (Docker)

O `docker-compose.yml` da raiz sobe a API + SQLite (volume `maphra_maphra-data`)
e tem perfis opcionais (`2fa-gateway`, `tunnel`):

```
docker compose build maphra
docker compose up -d maphra
docker compose --profile 2fa-gateway up -d      # gateway 2FA do projeto packages/2FA
```

Depois do deploy, a conta admin do servidor se cria dentro do container (o volume
do servidor é outro, então a conta local não existe lá):

```
docker exec maphra node server/dist/cli.js create-admin \\
  --email suissa@cognitiveai.digital --senha <senha> --alias suissa --pais BR
```

O runtime do projeto é o **Node 24** (Dockerfile em `node:24-bookworm-slim`).

#### WhatsApp: evolution-go

O envio do magic link usa o **evolution-go** (imagem `evoapicloud/evolution-go`).
Requisitos na maquina:

- **versão 0.7.3 ou mais nova** — a 0.7.2 era rejeitada pelo WhatsApp
  (erro `Client outdated (405)`) e toda instância caída ao reconectar.
- A instância do WhatsApp precisa estar **pareada** (QR code pelo manager).
- A chave usada é o **token da instância** (coluna `Instances.token` no
  Postgres da evolution-go), não a `GLOBAL_API_KEY` (que é só admin).

Variáveis (no `.env` da raiz do projeto — a API carrega esse arquivo
sozinha, sem sobrescrever o que já vem do ambiente):

```
EVOLUTION_GO_URL=http://localhost:24000
EVOLUTION_GO_API_KEY=<token da instância>
EVOLUTION_GO_TIMEOUT_MS=5000
```

Dentro do Docker a URL muda de ponto de vista: `localhost` seria o próprio
container. Por isso o `docker-compose.yml` usa uma variável separada:

```
EVOLUTION_GO_DOCKER_URL=http://host.docker.internal:24000   # instância rodando no host
# outra máquina/rede: use a URL publica da instância (ex.: https://wa.seudominio.com)
```

O compose do Maphra **não** sobe a evolution-go: ele só aponta para uma instância
que já exista (no host, em outro compose ou na rede). Para o servidor de produção
o caminho é ter uma instância de evolution-go rodando por perto e apontar
`EVOLUTION_GO_DOCKER_URL` para ela.

Sem a evolution-go no ar a API cai no `devLink` (o link aparece na tela).

#### Testes do fluxo

```
npm run audit:db   # confere se todo stmt* tem a mesma contagem de parametros
npm run test:2fa   # fluxo 2FA inteiro com um autenticador de software
```

O `test:2fa` simula um autenticador WebAuthn (attestation `none`, ECDSA P-256)
e percorre o caminho real: request → options → verify (registro) → onboarding
→ perfil público → verify (autenticação). Serve para validar o
fluxo em máquina sem Windows Hello:

```
node scripts/2fa-e2e.mjs http://localhost:8338 5511990000001 meu-alias
node scripts/2fa-e2e.mjs http://127.0.0.1:3001 5511990000001 x gateway  # direto no gateway
```

### Login 2FA passwordless (WhatsApp → magic link → passkey)

O login/criação de conta em `/conta.html` não usa senha: o fã informa o
**país de origem** (obrigatório) e o **WhatsApp**, recebe um **magic link** por
WhatsApp, abre o link e confirma a identidade com uma **passkey** (WebAuthn).

- `POST /api/2fa/request` — `{ phone, country }` cria o link (10 min) e envia
  a mensagem pelo evolution-go. Sem evolution-go configurado a resposta traz
  `devLink` (o link direto na tela, só para desenvolvimento).
- `POST /api/2fa/passkey/options` — `{ token }` devolve o desafio WebAuthn
  (`registration` na primeira vez, `authentication` depois).
- `POST /api/2fa/passkey/verify` — `{ token, credential }` valida a passkey,
  cria/atualiza a conta, abre a sessão (cookie `HttpOnly`) e devolve
  `needsAlias` na primeira entrada.
- Na primeira entrada o modal de alias pede o apelido (borda verde = livre,
  vermelha = já existe) e o backend grava alias + país, devolvendo a rota
  pública `/{alias}`.
- A cerimônia de passkey só roda a partir de um clique do usuário (o Chrome
  exige gesto do usuário no WebAuthn).
- Variáveis: `EVOLUTION_GO_URL` (padrão `http://localhost:24000`),
  `EVOLUTION_GO_API_KEY`, `EVOLUTION_GO_TIMEOUT_MS` (5000),
  `MAGIC_LINK_DEV=1` (devolve sempre o `devLink`) e `RP_ID` (domínio do
  passkey em produção; local use `localhost`, não `127.0.0.1`, senão o Chrome
  recusa o domínio).

#### Modo gateway (o projeto de packages/2FA)

O fluxo tambem pode ser feito pelo **gateway do proprio projeto 2FA**
(`packages/2FA/gateway`), que roda separado e a API so faz a ponte:

| variavel | padrao | para que |
|---|---|---|
| `TWOFA_MODE` | `native` | `gateway` delega o magic-link/passkey ao gateway |
| `GATEWAY_URL` | `http://127.0.0.1:3001` | endereco do gateway |
| `GATEWAY_TIMEOUT_MS` | `15000` | timeout das chamadas ao gateway |

No modo gateway o front e **o mesmo**: a API traduz `/api/2fa/*` para
`/magic-link/*`, guarda o telefone e o tipo de desafio por token e abre a
sessao do site (cookie `HttpOnly`) no banco local - o alias, o pais e o
perfil continuam no SQLite do Maphra.

**Rodar o gateway localmente (WSL):**

    cd packages/2FA/gateway
    npm install
    node maphra-server.js       # http://localhost:3001/health

O `maphra-server.js` e um runner **passwordless** (so WhatsApp -> magic link ->
passkey). O `index.js` original sobe o runtime seguro de mTLS/DPoP, que carrega
`@peculiar/x509` e **estoura com segfault no WSL** - por isso o runner separado.

**Rodar o gateway no Docker:**

    docker compose --profile 2fa-gateway up -d
    # e na API: TWOFA_MODE=gateway

Ajustes aplicados na copia local do projeto (documentados para nao se perder):

- `packages/2FA/gateway/package.json` - `better-sqlite3` fixado em `^11.7.0`
  (a v13 exige Node 22 e da segfault com Node 20).
- `packages/2FA/gateway/{auth.js,magic-link/index.js,packages/decorators/observability.js}`
  - caminho do `one-eventsourcing-4-all` apontado para `packages/Tools` (no
  monorepo original ele vinha de outro repositorio).
- `packages/Tools/one-eventsourcing-4-all` - copia do modulo usado pelo
  gateway (so o `dist/` compilado).
### CLI

    npm run cli -- stats                       # resumo dos dados
    npm run cli -- users                       # contas
    npm run cli -- events --days 7             # eventos da semana
    npm run cli -- export --days 30 > ev.csv   # CSV
    npm run admin -- --email X --senha Y       # cria admin
    npm run cli -- reset-password --email X --senha Y
    npm run cli -- promote --email X           # vira admin
    npm run cli -- api stats --email X --senha Y   # stats via HTTP (API)

A tela de conta do visitante fica em `/conta.html` (link **Conta** no cabecalho).

## Perfil do visitante (`/perfil.html`) e rota publica (`/{nick}`)

Quem entra na conta ganha um perfil pessoal (sem foto), com quatro abas:

- **Perfil** — nome de exibição, bio e **nick** (o endereco publico do perfil).
  O nick vira a rota `{dominio}/{nick}`: 2 a 32 caracteres, minusculos, so letras,
  numeros, `-` e `_`; unico no site (a API devolve 409 se ja estiver em uso) e
  palavras reservadas (`api`, `assets`, `perfil`, `admin`...) sao bloqueadas.
  Quem cria conta ja recebe um nick derivado do nome.
- **Pagina publica** — `GET /{dominio}/{nick}` mostra o perfil de qualquer pessoa,
  sem login: nome, bio, ranking, artes e momentos. O dono ve o atalho
  *Editar meu perfil*. O servidor serve `dist/perfil-public.html` para qualquer
  caminho de um segmento que case o formato de nick.
- **Ranking** — ordenação dos 8 covers da MAPHRA (▲/▼ + *Salvar ordem*).
  A ordem default é a do site; a API só aceita ids de covers existentes.
- **Artes** — upload de imagens feitas sobre a Maphra. A imagem é **redimensionada
  no navegador** (JPEG, lado maior 1600px, qualidade 0.85) e guardada como **BLOB
  no SQLite** (limite 6 MB), então a galeria é autocontida.
- **Momentos** — rótulo livre (*para dormir*, *para treinar*...) + a música que
  ele ouve nesse momento, escolhida num **select customizado** (`.pselect`) com
  thumb dos covers.

Todas as rotas exigem **sessão** (cookie HttpOnly); sem login a página manda para
`/conta.html`. Tabelas no SQLite: `profiles`, `profile_covers`, `profile_arts`,
`profile_moments` (todas com `user_id`).

    src/assets/perfil.html      editor (o build injeta o catalogo de covers)
    src/assets/perfil.js        abas, ranking, upload e select de musica
    src/assets/perfil.css       estilo do perfil e do select
    src/assets/perfil-public.html  pagina publica (rota /{nick})
    src/assets/perfil-public.js    le o nick da URL e chama /api/profiles/:nick
    scripts/build-site.mjs      gera dist/perfil.html + dist/perfil-public.html

> Detalhe do select: o listener de *clique fora* e registrado no `document` no
> proximo tick (`setTimeout`), senao o mesmo clique que abre a lista a fecha de
> imediato e o select parece quebrado.

## Alias, país de origem e privacidade

- **Alias** — o endereço público do fã: `{dominio}/{alias}`. Regras: 3 a 32
  caracteres, **só letras** (sem números), `-` e `_` permitidos, minúsculo e
  único. A API `GET /api/alias/check?alias=` responde se o nome está livre; no
  front a borda do input fica **verde** enquanto livre e **vermelha** quando já
  existe (ou quando viola as regras).
- **País de origem** — campo obrigatório. A lista vem de `data/countries.json`
  (gerado por `node scripts/countries.mjs`): 246 países com o **nome no idioma
  de origem** (Deutschland, Japan, Brasil, India...), com bandeira. O select
  filtra a cada letra digitada e casa nome nativo, português, inglês e código ISO.
- **Privacidade** — `profiles.is_private`: com o perfil privado, a rota pública
  `/{alias}` responde 404 para todo mundo menos o próprio dono (que continua
  vendo o editor).
- **Primeira entrada** — depois do login, quem ainda não escolheu alias recebe o
  modal (`src/assets/alias.js`) com a verificação ao vivo; ao salvar, o backend
  grava alias + país e devolve a rota pública.

### Perfis de exemplo

    npm run cli -- seed-profiles

Cria 3 fãs de países diferentes com perfil completo (ranking, artes, momentos):
`aurora` (BR), `yuki` (JP) e `sven` (DE, **privado**). Senha: `Maphra#2026`.

## Docker (tudo em um container)

O site, a API e o SQLite cabem em **um** container. O build compila o TypeScript
e gera o `dist/`; em runtime a imagem carrega so `dist/`, `server/dist/` e o
catalogo de covers.

    docker compose up -d --build          # sobe em http://localhost:8338
    docker compose logs -f maphra
    docker compose down                   # para (mantem os dados)

- `Dockerfile` — duas etapas: builder com `python3/make/g++` (compila o
  `better-sqlite3`) e runtime minimo rodando como usuario sem privilegio `maphra`.
- `docker-compose.yml` — servico `maphra` (porta 8338) + perfil opcional `tunnel`.
- `.dockerignore` — nao manda `node_modules`, `dist`, bancos `.db`, `clip/`, `images/`.
- `SITE_JSON=/app/site.json` — o catalogo de covers fica **na imagem** (fora do
  volume), entao atualizar os dados do YouTube e rebuildar nao mexe nos bancos.
- Os bancos (`favorites.db`, `interactions.db`, `community.db`) ficam no volume
  nomeado `maphra-data` (`/app/data`).

**Tunel (opcional):** copie `.env.example` para `.env` e ponha o token do tunel
(Cloudflare > Zero Trust > Tunnels > meu-site > Configurar):

    cp .env.example .env
    docker compose --profile tunnel up -d

**Migrando do servico systemd:** `maphra-server.service` tambem ocupa a porta 8338.
Para o Docker assumir:

    sudo systemctl disable --now maphra-server.service

**Migrar os dados atuais (do servidor local) para o volume do Docker:**

    # 1. snapshot consistente dos bancos atuais
    node -e "const D=require('better-sqlite3');(async()=>{for(const f of ['favorites.db','interactions.db','community.db']){const db=new D('data/'+f,{readonly:true});await db.backup('data/seed-'+f);db.close();}})()"

    # 2. parar o container e trocar os bancos dentro do volume (com a posse certa)
    docker compose stop maphra
    docker run --rm -v maphra_maphra-data:/data alpine sh -c "rm -f /data/*.db /data/*.db-shm /data/*.db-wal"
    docker run --rm -v maphra_maphra-data:/data -v \"$PWD/data:/seed:ro\" alpine sh -c \
      "cp /seed/seed-favorites.db /data/favorites.db && cp /seed/seed-interactions.db /data/interactions.db && cp /seed/seed-community.db /data/community.db && chown -R 999:999 /data"

    # 3. subir de novo
    docker compose up -d

O `chown 999:999` importa: o container roda como usuario `maphra` (uid 999) e o
SQLite recusa escrita em arquivo de root (`attempt to write a readonly database`).

**CLI dentro do container:**

    docker compose exec maphra node server/dist/cli.js users
    docker compose exec maphra node server/dist/cli.js create-admin --email X --senha Y

## Deploy estático

O site é 100% estático em `dist/`. O CDN serve a versão com **localStorage**;
para ter o SQLite no ar é preciso rodar `npm start` em algum lugar com Node.
Os assets levam hash no nome (`styles.css?v=...`), então cache não é problema.

## Logo

O wordmark é o **logo oficial** fornecido pelo usuário (branco sobre fundo transparente).
A troca de variante é feita por `<picture>` com media query em 720px:

    <picture class="brand__logo">
      <source media="(max-width: 720px)" srcset="assets/logo-mobile.png" />
      <img src="assets/logo-desktop-thrash-flat.png" alt="maphrasquad" />
    </picture>

## Direcao visual (violeta noturno)

O layout e a atmosfera vieram do cover **BAD OMENS - Impose**:
preto absoluto, luz de vela com bloom, luzes fairy em bokeh flutuando, rim light frio
a direita, emblema circular com o M, vinheta de camera e push-in lento.

A **paleta**, porem, e violeta noturno (decisao do autor): nada de ambar/marrom.

- Paleta: `--candle #b18cff`, `--candle-deep #6b3fa0`, `--amethyst-deep #3a1d63`,
  `--teal #46d3cb` (accent frio de contorno), tinta #05040a.
- `src/assets/embers.js` desenha as luzes fairy e os pocos de luz (canvas fixo).
- `src/assets/carousel.js` usa key violeta a esquerda + rim teal a direita, brasas
  em 3D (THREE.Points) e push-in lento no cover ativo.
- **Iluminacao do cover (reveal, nao wash):** o cover nao usa `MeshStandardMaterial`.
  Ele usa um `ShaderMaterial` proprio em que a foto comeca escura (`uDark`) e o facho
  da vela apenas **revela** a imagem original (multiplicativo, sem brilho somado por
  cima); o resto do quadro fica escuro. A textura e lida como sRGB crua
  (`NoColorSpace`) para que a area iluminada saia pixel a pixel igual ao arquivo.
- A pagina de video reproduz a composicao do quadro: coluna escura a esquerda
  (emblema + vela + canal + favorita) e player a direita.

### Blackletter

O titulo do video e o texto "Reacoes" usam a fonte **`font/blackletter_ds/BLACEB__.TTF`**
(fonte do autor, familia "Blackletter" no `@font-face`). Ela cobre os acentos
usados em portugues (c-cedilha, a-tilde), entao "Reacoes" renderiza sem fallback.

    src/assets/fonts/BLACEB__.ttf   copia buildada da fonte (build copia a pasta)

## Temas (escolha do visitante)

O `<html>` nasce com `data-theme="gothic"` — o visual atual (violeta noturno) **não muda**.
O visitante escolhe o tema no controle **TEMA** do cabeçalho (`Gótico` | `Cyberpunk`):

    src/assets/styles.css        html[data-theme="cyber"] { ...tokens + ajustes... }
    src/assets/app.js            initTheme()/setTheme(): localStorage + evento "themechange"
    scripts/build-site.mjs       <html data-theme="gothic"> + script anti-flash no <head>
    src/assets/carousel.js       rim light e brasas 3D seguem o tema
    src/assets/embers.js         paleta das luzes fairy/pocos segue o tema

- **Gótico** — violeta noturno (padrao, exatamente como esta hoje).
- **Cyberpunk gótico** — magenta `#ff2d95` + ciano `#22f0ff`, grade + scanlines,
  cantos retos, labels em mono (JetBrains Mono), rim light e brasas recoloridos.
- A escolha fica salva em `localStorage` (`maphra-theme`) e e aplicada **antes do
  primeiro paint** pelo script inline do `<head>` (sem flash de tema).
- No celular (<=560px) o controle mostra so o tema atual e o clique alterna entre os dois.

## Notas

- Os 8 covers são do canal **MAPHRA** (UCaUbhZHASlYW9TlrKt1rLYg), do mais novo para o mais antigo.
- As listas de reacoes continuam ordenadas por mais visualizacoes; a galeria e por data.
- O filtro de reactions mantém só vídeos que **mencionam MAPHRA** no título/canal —
  isso remove MV oficial e reações ao original (ex.: a collab "End of You" da Sumerian).
- Cada reaction é embutida com iframe do YouTube; o clique na thumbnail troca pelo player.
- Site de fã não oficial. Todos os vídeos pertencem aos seus canais no YouTube.
