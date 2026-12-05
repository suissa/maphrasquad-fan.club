# AGENTS.md

Site gótico de fã-clube da MAPHRA (maphrasquad): site estático gerado em `dist/` + API TypeScript/SQLite que serve o site em `http://localhost:8338`.

## Comandos

- Instalar dependências: `npm install`
- Build do site: `npm run build` (gera `dist/` a partir de `data/site.json`)
- Build da API: `npm run build:api` (`tsc -p tsconfig.json` -> `server/dist/`)
- Subir site + API: `npm start` (compila a API e serve em `http://localhost:8338`) — com o Node 24 ativo
- Subir com Bun: `npm run start:bun` (`bun run server/index.ts`). Funciona porque `tsconfig.json` mapeia `better-sqlite3` para `server/sqlite-bun-compat.ts`, que implementa a mesma API sobre `bun:sqlite`.
- Testes: `npm test` (Node 24, `node --test`) e `npm run test:bun` (`bun test`) — os dois rodam os mesmos 130 casos
- Atualizar dados do YouTube: `npm run collect && npm run build`
- CLI: `npm run cli -- stats` | `npm run cli -- events --days 7` | `npm run admin -- --email X --senha Y`
- Lint: não há linter configurado (sem ESLint/Prettier)
- Typecheck: `npm run build:api` (tsc em modo `strict`)

## Ambiente

- O terminal de trabalho é o **WSL Ubuntu**: `wsl -- bash -c "..."`. Lá o projeto fica em `/mnt/d/www/Freelas/_____suissadev/Maphra/`. Rode os scripts no WSL.
- **Runtime do projeto: Node 24** (nvm): `source ~/.nvm/nvm.sh && nvm use 24`. O `better-sqlite3` é nativo e precisa ser compilado para a mesma versão do Node em uso — se o binário estiver para outra ABI, a API nem sobe (`ERR_DLOPEN_FAILED`). Para recompilar: `nvm use 24 && npm rebuild better-sqlite3 --build-from-source`.
- **A API roda em Docker, não em systemd.** O antigo `maphra-server.service` foi removido em 05/12/2025 (backup do unit em `~/maphra-backups/20261205-pre-docker/`). Quem publica a porta 8338 é o container `maphra` (`docker compose up -d maphra`), com `restart: unless-stopped`. O `scripts/run-api.sh` continua no repo apenas como atalho de desenvolvimento local.
- Serviço systemd restante no WSL: `cloudflared-meu-site.service` (túnel `meu-site` -> `:8338`). O túnel não muda: continua apontando para `localhost:8338`, agora servida pelo container.
- O ingress do túnel é **catch-all** (sem hostname fixo): qualquer domínio apontando para o túnel é servido pelo app — assim trocar de domínio não exige mexer no túnel.
- Rota pública de perfil: `{dominio}/{nick}` (servida por `server/index.ts` -> `dist/perfil-public.html`).
- Alias público: 3+ letras, sem números, minúsculo e único (`GET /api/alias/check`). País de origem obrigatório (`users.country`; lista em `data/countries.json`, gerada por `scripts/countries.mjs`). `profiles.is_private` faz a rota pública responder 404 para os outros.
- Perfis de exemplo: `npm run cli -- seed-profiles` (aurora/BR, yuki/JP, sven/DE privado).
- O login 2FA passwordless tem duas implementações: **nativa** na API do Maphra (`/api/2fa/*`, padrão) e **gateway** (o projeto `packages/2FA/gateway`, completo, copiado da versão em produção de `Apps/Lucy-mae/src/auth/2FA-passwordless`). `TWOFA_MODE=gateway` + `GATEWAY_URL` faz a API delegar o magic-link/passkey ao gateway, mantendo sessão e base local. O front é o mesmo nos dois modos.
- O gateway local sobe com `node packages/2FA/gateway/maphra-server.js` (runner passwordless). O `index.js` original sobe mTLS/DPoP e carrega `@peculiar/x509`, que dá **segfault no WSL**. O gateway depende de `packages/Tools/one-eventsourcing-4-all` e de `packages/2FA/purecore-one-*` (caminhos relativos do monorepo original). `better-sqlite3` está fixado em `^11.7.0` no gateway (a v13 exige Node 22 e dá segfault com Node 20). No Docker: `docker compose --profile 2fa-gateway up -d`.
- **Docker:** `Dockerfile` + `docker-compose.yml` empacotam site, API e SQLite em um container (`maphra`, porta 8338) — runtime Node 24 (`node:24-bookworm-slim`). Perfil opcional `2fa-gateway` sobe o gateway 2FA (`maphra-2fa-gateway`, porta 3001). **Os bancos vivem no volume `maphra_maphra-data` (`/app/data`), não em `data/*.db` do repo** — os `.db` do repo ficaram congelados no corte de 05/12/2025; para ler/editar dados reais use `docker exec maphra` ou monte o volume. O catálogo de covers fica na imagem (`SITE_JSON=/app/site.json`). Nome do volume fixado no compose (`name: maphra_maphra-data`) para um rename do projeto não criar banco vazio.
- **Docker em modo watch (desenvolvimento):** `docker compose up -d --build maphra-watch` sobe `Dockerfile.watch` na porta **8118**, com o repo montado em `/app`. `scripts/watch-dev.sh` recompila (`tsc`) e reinicia a API quando algo em `server/` muda, e regenera `dist/` quando `src/` muda (polling de mtime: bind mount de Windows não entrega inotify). Ele usa volume próprio (`maphra_maphra-watch-data`) e `node:24-alpine`, então roda **junto** com `maphra` (8338) e com a API local sem disputar porta nem banco.
- **Bun:** o `better-sqlite3` não carrega no Bun (`'better-sqlite3' is not yet supported in Bun`). O suporte vem de `server/sqlite-bun-compat.ts` (driver `bun:sqlite` com a API do better-sqlite3) ligado pelo `paths` do `tsconfig.json` — o `tsc` não reescreve import, então `server/dist/*.js` continua importando `better-sqlite3` e o Node segue usando o binário nativo.
- **Páginas de comunidade:** `desafios.html` (#33, `src/assets/challenges.js`), `convites.html` (#34, `invites.js`) e `maphra-like.html` (#35, `maphra-like.js`), geradas em `scripts/pages/` e estilizadas por `src/assets/hub.css`. Consomem `/api/challenges`, `/api/invites` e `/api/official-likes` (GET devolve só os envios da própria identidade).
- **Teste e2e real:** `npm run test:live` abre navegador contra a API rodando em `http://127.0.0.1:8338` (não mocka nada) e cobre catálogo, compilações, galeria, comunidade, timeline, rankings, desafios, convites e MAPHRA LIKE. Exige um admin de e2e no volume: `docker exec maphra node server/dist/cli.js create-admin --email <email> --senha <senha>`; configure `MAPHRA_E2E_ADMIN_EMAIL`/`MAPHRA_E2E_ADMIN_PASSWORD` se usar outro. Ele cria conta, post, comentário, desafio, convite e like de teste — limpe depois se rodar em produção.
- `EVOLUTION_GO_URL` é a URL da evolution-go vista de fora do container; dentro do compose vale `EVOLUTION_GO_DOCKER_URL` (`host.docker.internal:24000` = instância no host, ou a URL pública de uma instância em outra rede). O compose do Maphra não sobe a evolution-go: só aponta para uma instância existente. A chave é o token da instância, não a `GLOBAL_API_KEY`.
- `sudo` pede senha; pela sessão Windows dá para entrar como root com `wsl -d Ubuntu -u root -- <cmd>`. Para publicar código novo na API: `docker compose build maphra && docker compose up -d --force-recreate maphra` (o build roda `tsc` e o site dentro da imagem). `docker compose restart` não recompila nada.
- Rode o build como o usuário `suissa`, nunca com `sudo`: com root, `dist/` e `data/` ficam com owner root e o próximo build falha com EACCES.

## Estrutura

- `server/` — API TypeScript (`*.ts` -> `server/dist/`): `index.ts` (rotas + estático), `db.ts` (SQLite), `auth.ts` (scrypt/sessão), `community.ts` (comentários/likes), `social.ts` (timeline/amigos/bloqueios), `cli.ts`, `types.ts`
- `src/assets/` — front do site (HTML/CSS/JS); `src/assets/vendor/` traz o three.js vendorizado (r160)
- `scripts/` — coleta (`fetch-*.mjs`) e o gerador do site (`build-site.mjs`)
- `data/` — JSONs gerados (`site.json`, `analysis.json`, `suggestions.json`) e SQLite (`favorites.db`, `interactions.db`, `community.db`)
- `dist/` — site estático buildado (**fora do git**, ignorado; os assets levam hash no nome). Gerado por `npm run build`.
- `kob-clip/` — projeto HyperFrames independente, com `package.json` e `AGENTS.md` próprios
- `font/`, `images/`, `clip/media/` — fonte blackletter do autor, logos/imagens e mídia do clipe
- `docs/superpowers/specs/` — specs de design

## Estilo de código

- TypeScript `strict` (`tsconfig.json`), ESM em tudo (`"type": "module"`); imports do `server/` usam extensão `.js` (`from './db.js'`)
- Front em JS ES5 dentro de IIFE com `'use strict'` (`var`, sem módulos)
- 2 espaços de indentação, aspas simples, ponto e vírgula no fim das linhas
- Comentários do código sem acentos; textos de interface com acentuação correta (PT-BR)

## Testes

- Suíte da API: `npm test` (Node 24) e `npm run test:bun` (Bun) — mesmos 130 casos em `tests/*.test.mjs`
- Navegador (API mockada): `npm run test:e2e` (compilações, fórum, rankings)
- Navegador contra API real: `npm run test:live` com `MAPHRA_BASE` (padrão `http://127.0.0.1:8338`) — 9 cenários, cria dados de teste
- Antes de entregar: `npm run build:api` (typecheck) e `npm run build` (build do site) têm de passar.
- Smoke test da API: `npm start` + `curl localhost:8338/api/stats`.
- Mudança no front só vale depois do rebuild — `dist/` é o que o CDN serve.

## Regras do projeto

- Título das reações: o sufixo "(MAPHRA Vocal Cover)" é removido na fonte (`scripts/fetch-youtube.mjs`, `scripts/prepare-data.mjs` — `stripCoverLabel()`). `data/site.json` é gerado: não edite à mão.
- Tema novo: escopo em `html[data-theme="..."]` + `localStorage` `maphra-theme`; não altere o gótico existente. O gótico é a base (`:root`) e é monocromático: qualquer cor nova entra por canal, não literal.
- Paleta do tema gótico (padrão): **preto e branco, sem matiz**. As cores passam por canais (`--a1`..`--a7`, `--t1`, `--t2`) definidos em `:root` com tons neutros; o cyberpunk redefine esses mesmos canais com magenta/ciano dentro de `html[data-theme="cyber"]`. Nada de âmbar/marrom.
- Fonte do título: use `font/blackletter_ds/BLACEB__.TTF` via `@font-face` (cobre os acentos de PT) — não troque por Google Fonts.
- Logo: use os arquivos de `images/` (`logo-reactions-*.png`); não redesenhe em SVG.
- O object storage/CDN serve `dist/` (só estático). API, login e SQLite só funcionam em `cognitiveai.digital` (porta 8338).

## Rede social e timeline

- `server/social.ts` — timeline, amizades e bloqueios (tabelas `timeline_posts`, `friendships`, `blocks` em `data/interactions.db`).
- Post: texto + anexo opcional (música/capa, arte ou momento) e visibilidade `public | friends | private` (`private` = só o dono).
- Amizade: pedido (`pending`) → aceite → `accepted` nos dois lados. Bloquear derruba a amizade e esconde o perfil e os posts.
- A lista de amigos é pública ou privada por usuário (`profiles.friends_visibility`); privada só o dono vê.
- Rotas: `/api/timeline*`, `/api/social/*`, `/api/profiles/:nick/timeline`, `/api/profiles/:nick/friends`.
- Compartilhamento: X e Facebook usam o intent oficial; Instagram e TikTok copiam a legenda (não aceitam link de web) — o botão avisa o usuário.
- CLI: `npm run cli -- create-admin --email X --senha Y --alias a --pais BR`, `npm run cli -- admins`, `npm run cli -- only-admin --email X`.

## Favorita (uma por pessoa)

- **Id do cover**: é a chave do catálogo (`key`, ex. `take-me-back-to-eden`) — `server/covers.ts` (`asCoverId`, `coverView`, `findCover`). O id do YouTube é **só um campo** do registro (`url` em `data/site.json`); nunca identifica cover em rota, banco ou histórico.
- Cada identidade escolhe **um** cover: conta (`u:<userId>`) ou visitante (`v:<visitorId>`, mesma chave `maphra-visitor` do `track.js`). Tabela `picks` em `data/favorites.db`, `PRIMARY KEY (who)`; `votes` guarda só a contagem agregada do site (quantas pessoas escolheram cada cover).
- `POST /api/favorites {coverId, visitorId?, on?}`: `on:true` marca (idempotente), `on:false` desmarca, sem `on` alterna. `coverId` precisa existir no catálogo; id de YouTube volta 400, e `videoId` não existe mais.
- `GET /api/favorites?visitorId=` devolve `{favoriteId, votes}` daquela identidade; sem identidade, `favoriteId: null` e a contagem do site.
- O perfil entrega a favorita: campo `favorite` (`{id, title, artist, song, page, youtubeUrl, image, votes}` ou `null`) em `GET /api/profile` e `GET /api/profiles/:nick`; a página `/{nick}` renderiza em `#pub-favorite`.
- Store testável: `createFavoritePicker(db)` em `server/db.ts` (testes em `tests/favorite-per-user.test.mjs` e `tests/covers.test.mjs`).

## Histórico imutável de interações

- `server/interaction-history.ts` — tabela `interaction_log` em `data/interactions.db`: toda requisição que muda estado (`POST/PUT/PATCH/DELETE` em `/api/*`) feita por uma identidade entra na hora em que a resposta termina (`res.on('finish')` no `server/index.ts`).
- Imutável de verdade: só existe `INSERT`; gatilhos `interaction_log_no_update` / `interaction_log_no_delete` abortam `UPDATE` e `DELETE` no próprio SQLite; cada linha tem `hash` SHA-256 encadeado ao `prev_hash` (`verify()` recalcula e aponta a primeira linha quebrada).
- Privacidade: o corpo nunca é gravado — só o hash. Do corpo só vão para `meta` identificadores da lista fechada (`videoId`, `target`, `scope`, `stars`, `on`, …); `/api/auth/*` e `/api/2fa/*` gravam `[redacted]` e nenhum campo.
- Rotas: `GET /api/history?limit&offset` (a própria conta, mais recente primeiro), `GET /api/history/verify` (total + integridade da cadeia), `GET /api/admin/history?who=u:<userId>` (admin).
- Store testável: `createInteractionHistory(db)`; testes em `tests/interaction-history.test.mjs`.

## PR & commit

- Branch a partir de `main`; nunca commite direto nela.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`), mensagem em português.
- `dist/` **não é versionado** (está no `.gitignore`): rode `npm run build` antes de publicar. Docker e CI geram o `dist/` sozinhos; não commite artefatos de build.
- Este clone não tem remote configurado — o push é feito pelo usuário.

## Segurança

- Nunca commite segredos: `.env` está no `.gitignore`.
- Senhas usam scrypt + salt por usuário (`server/auth.ts`), nunca em texto puro. Sessão em cookie `HttpOnly` + `SameSite=Lax` (`Secure` sob https). Limite: 12 tentativas de login por e-mail/IP a cada 10 min.
- Comunidade: 3 posts / 5 min e 20 / dia; painel em `/admin`.
- Bancos SQLite (`data/*.db`, `data/community.db`) são gitignored — dados de visitante não vão para o repo.
