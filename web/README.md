# web/ — site do maphrasquad em Vite + TypeScript

Duas camadas no mesmo projeto:

1. **Site estático gerado** (`scripts/seo/*`): 1.849 páginas HTML com todo o conteúdo
   escrito no markup — uma por cover, por reação, por análise, por sugestão e por artigo.
   É isto que o Google, o Bing e os agentes de IA leem.
2. **App interativa** (`src/`, TS `strict`): galeria com votos, "minha favorita", busca
   universal, tema e i18n, reaproveitando a mesma API Node/SQLite.

**Nada do que já existe é alterado**: `src/assets`, `server/`, `scripts/`, `data/` e o
`dist/` do site antigo continuam sendo do build atual (`scripts/build-site.mjs`). Este
projeto vive em `web/` e escreve apenas em `web/dist`.

## Comandos

```bash
cd web
npm install
npm run build      # gera rotas + copia dados/assets (+ verificação do Google, se houver token)
npm run preview    # serve web/dist com rotas limpas em http://localhost:4173
npm run generate   # só as páginas/rotas estáticas
npm run assets     # só a cópia de data/, capas, fontes e índice de busca
npm run content    # extrai o HTML antigo -> web/data/content.json (a ponte)
npm run app        # typecheck + build do app React em dist/app/
npm run dev        # dev server da app React (proxy /api -> :8338)
npm run typecheck  # tsc strict da app
npm run test       # Playwright: conteúdo gerado + app React + API real
npm run test:e2e   # build completo e depois os testes
```

Dominio do site publicado: `SITE_URL` (padrão `https://maphrasquad.fan.club`).
Verificação do Search Console: `GOOGLE_SITE_VERIFICATION=<token> npm run build`.

## Rotas

Toda página é **uma rota**, não um arquivo HTML solto. Para a rota `/covers/doomed/` o
gerador escreve dois arquivos:

- `covers/doomed.html` — o conteúdo
- `covers/doomed/index.html` — redirect para a rota (compatibilidade)

O servidor (`scripts/serve.mjs`) e os arquivos `_redirects` / `vercel.json` resolvem a
rota para o arquivo, então na web a URL é sempre limpa:

| Requisição | Resposta |
| --- | --- |
| `/covers/doomed/` | 200 com a página |
| `/covers/doomed` | 301 → `/covers/doomed/` (a barra final é canônica) |
| `/covers/doomed.html` | 301 → `/covers/doomed/` (extensão nunca é indexada) |
| `/covers/doomed/index.html` | 301 → `/covers/doomed/` |
| rota inexistente | **404 real** com `404.html` (nunca devolve a home) |

O `.html` de redirect sai com `X-Robots-Tag: noindex`, e assets com hash saem com
`Cache-Control: immutable`. No servidor atual do repo (`server/index.ts`), diretório
vira `302 → /index.html` e caminho inexistente cai no `index.html` com status 200 — daí o
servidor próprio.

## URLs geradas

| Rota | O que é | Quantidade |
| --- | --- | --- |
| `/` | Home com todos os covers e os totais | 1 |
| `/covers/` | Índice dos covers | 1 |
| `/covers/<cover>/` | Página do cover: stats, embed, **todas as reações** | 10 |
| `/reacoes/` | Índice de reações por views | 1 |
| `/reacoes/<cover>/` | Todas as reações daquele cover | 10 |
| `/reacoes/<cover>/<id>/` | Página da reação: canal, data, views, embed | 1.770 |
| `/analises/` + `/analises/<id>/` | Análises vocais | 46 |
| `/sugestoes/` + `/sugestoes/<id>/` | Músicas para cover | 14 |
| `/blog/` + `/blog/<slug>/` e `/blog/en/<slug>/` | Artigos em PT e EN, com hreflang | 5 |
| `/buscar/` | Índice A–Z | 1 |

## Arquivos de descoberta (SEO técnico)

| Arquivo | Para quê |
| --- | --- |
| `sitemap.xml` | Todas as 1.859 rotas, com `lastmod`, `priority` e **sitemap de imagens** |
| `sitemaps/covers.xml`, `sitemaps/reacoes.xml`, `sitemap-index.xml` | Sitemaps segmentados |
| `robots.txt` | Libera o site e **cada bot de IA nominalmente**; aponta os sitemaps |
| `_redirects`, `vercel.json` | Rota limpa → arquivo, para hospedagem sem servidor próprio |
| `llms.txt` | Guia curto em markdown no formato [llmstxt.org](https://llmstxt.org): fatos, links e dados |
| `llms-full.txt` | Versão longa: todas as reações, análises e sugestões em texto |
| `feed.xml` | RSS dos 50 itens mais recentes |
| `data/index.json` | Índice JSON (URL, título, descrição, tipo, data) |
| `api/search-index.json` | Índice de busca consumo da busca universal (3.640 itens) |
| `404.html` | Página de erro |

## SEO por página

- `<title>` e `<meta description>` únicos, escritos a partir dos dados.
- `<link rel="canonical">` absoluto.
- Open Graph + Twitter Card (com imagem do vídeo), para o link render no WhatsApp/X.
- `robots` com `max-image-preview:large` e `max-snippet:-1`.
- JSON-LD: `WebSite` + `SearchAction` + `ItemList` na home; `VideoObject` +
  `MusicRecording` nos covers; `VideoObject` nas reações e análises; `MusicRecording`
  nas sugestões; `BlogPosting` + `BreadcrumbList` no blog; `BreadcrumbList` em todas.
- `hreflang` PT/EN nos artigos, com `x-default`.
- Links internos contextuais (`veja também`) ligando cover ↔ reações ↔ análises.
- CSS crítico inline: a página abre legível sem baixar nada.

## Ponte com o conteúdo que já existia em HTML

O build antigo (`scripts/build-site.mjs`) escreve conteúdo editorial **direto no HTML** —
biografia, manifesto "Minha visão", marcos, referências, galeria e 209 textos de i18n
PT/EN. Nada disso estava em JSON. `npm run content` (`scripts/extract-content.mjs`) lê o
`dist/` antigo com JSDOM e grava `web/data/content.json` tipado em
`src/types/content.ts`.

| Origem | O que vira JSON |
| --- | --- |
| `dist/biografia.html` | título, lead, 3 stats, marcos (patamar, Kill or Be Killed, Capítulo 1), bloco Wikipédia + discografia, 14 referências |
| `dist/visao.html` | título, blocos do manifesto, citações |
| `images/gallery/<album>/` + `data/gallery.json` | 2 álbuns, 23 fotos, autor e licença |
| `dist/assets/app.js` | dicionário i18n: 209 chaves PT + 209 EN |
| `data/analysis.json` | 45 análises agrupadas por cover |
| `data/suggestions.json` | 13 sugestões |

O front consome a ponte em `/app/` (React):

| Rota do app | Tela |
| --- | --- |
| `/app/` | capas do catálogo |
| `/app/covers/` | lista de covers |
| `/app/biografia/` | biografia completa |
| `/app/visao/` | manifesto |
| `/app/galeria/` | álbuns, filtro e lightbox (teclado + clique) |
| `/app/analises/` | análises agrupadas por cover |
| `/app/sugestoes/` | músicas para cover |

O app é `noindex`: o conteúdo indexável é o HTML gerado. Ele existe para dar interface
(votos, galeria, navegação) ao mesmo conteúdo.

## Funcionalidades do sistema e o que falta portar

Inventário completo da API (79 rotas, com corpo, resposta e exigência de sessão) levantado
com o agente **Bun/TS especialist** em
`C:/Users/Jean Carlo/OpenBot/Shared/maphra-api-rotas-front.md`.

**Decisões que vêm dele e valem para o port:**

- **Compilações e catálogo não têm API** — são build-time (`data/videos.json`,
  `data/site.json`). O front lê JSON, não endpoint.
- **Bun não roda a API neste ambiente**: o `bun` do WSL é o binário Windows e o
  `better-sqlite3` morre em `bindings`. Runtime = Node 24; `bunx tsc` serve só para typecheck.
- **Sessão em teste sem 2FA**: `POST /api/auth/register` devolve `Set-Cookie`
  `maphra_session` (não `Secure` em http) e o `context.request` do Playwright compartilha
  cookie com a `page`.
- **Só `track.js` tem fila offline** (`maphra-queue`). Favoritos e galeria degradam com
  espelho local; comunidade não tem modo offline.

| Grupo | Status no app |
| --- | --- |
| Catálogo, favoritos, galeria, votos, busca | ✅ portado |
| Biografia, manifesto, análises, sugestões | ✅ portado (via `content.json`) |
| Fórum (leitura anônima, escrita com sessão) | ⬜ tipos + cliente prontos |
| Timeline/social, perfil, karma | ⬜ tipos + cliente prontos |
| Rankings, desafios, convites, official-likes | ⬜ documentado, falta tela |
| Conta/2FA, tracking, live-views | ⬜ falta tela |

## MCP sobre HTTP

Os tools do MCP ficam em **um único registro** (`server/mcp-tools.ts`). O stdio
(`server/social-mcp.ts`) e o HTTP (`server/mcp-http.ts`) registram os mesmos tools
com o mesmo `registerTools` — então qualquer tool novo funciona nos dois
transportes sem código extra. `scripts/mcp-http.mjs` é só o lançador de dentro
de `web/` (a implementação é TypeScript e precisa de `npm run build:api`).

| Endpoint | Para quê |
| --- | --- |
| `POST /mcp` | Streamable HTTP (transporte oficial do SDK, com `Mcp-Session-Id`) |
| `GET /sse` + `POST /messages` | SSE legado |
| `GET /api/mcp/tools` | catálogo dos tools em JSON (a interface monta a UI daqui) |
| `POST /api/mcp/call` | atalho REST `{ name, arguments }` |
| `GET /health` | estado, sessões ativas, tools registrados |

```bash
npm run build:api   # na raiz: compila server/mcp-http.ts
cd web
npm run mcp         # MCP HTTP em :8350 — lê o canal real do YouTube
npm run mock        # opcional: Social API mock em :8349 (só com SOCIAL_API_BASE_URL)
```

**Fonte dos dados**: sem `SOCIAL_API_BASE_URL` o MCP lê o canal público
(`server/social-youtube.ts`: página `/about` + feed Atom) — inscritos, vídeos,
views totais, views e likes por vídeo, tudo real e sem API key. Com a variável
definida, fala com a API normalizada (é o caminho do mock nos testes).
Alcance, impressões e comentários exigem OAuth do dono: vêm `null`, nunca
estimados. Instagram e TikTok respondem `SEM_PROVEDOR_PUBLICO_<PLATAFORMA>`
sem `SOCIAL_API_BASE_URL`.

**Snapshot diário**: `npm run sync:social` (cron `15 7 * * *` via
`scripts/sync-social.sh`) grava `social/youtube.json`, e a API serve em
`GET /api/social/youtube` — o front não precisa falar com o MCP nem com o
YouTube. Detalhes do formato em `docs/social-network-mcp.md`.

O painel `/app/mcp/` chama **a mesma origem** (`/api/mcp/*`): em dev o Vite faz
proxy para `:8350`, e em produção o `scripts/serve.mjs` faz o mesmo
(`MAPHRA_MCP_ORIGIN` / `MAPHRA_MCP_TARGET` sobrescrevem). Antes o painel
chamava `127.0.0.1:8350` fixo e, servido de outra máquina, falava com a máquina
do visitante.

`maphra_catalog_summary` lê o `site.json` já gerado (`web/dist/data/site.json`,
com `MCP_SITE_DATA` para apontar outro arquivo) ou, se `MCP_SITE_BASE` estiver
definido, busca `/data/site.json` nessa origem. Sem site gerado ele responde
`catalogo indisponivel` com o caminho tentado — nunca fica mudo.

Tools: `list_official_content`, `get_official_account_analytics` e
`maphra_catalog_summary` (lê o catálogo gerado). A interface fica em
**`/app/mcp/`** — o formulário de cada tool é gerado a partir do `inputSchema`, então
um tool novo aparece sozinho na tela e já funciona por HTTP.

## API do front

O front fala com a API pela **`:8118`** — o container Docker `maphra-watch`, que tem o
proprio banco (volume separado). Em dev, o Vite faz proxy de `/api` para essa origem
(`MAPHRA_API_TARGET` sobrescreve, ex.: `MAPHRA_API_TARGET=http://127.0.0.1:8399`).

O dev server tambem serve `/data/*` e `/images/*` direto do repositorio e entrega o shell
do app em qualquer `/app/<rota>` (ja transformado pelo Vite, com o preamble do
react-refresh). Sem isso, `/data/site.json` caia no fallback do SPA e voltava `app.html`
com `content-type: text/html` — a tela de covers renderizava **0 covers**.

```bash
docker compose up -d maphra-watch          # API em :8118
npm run dev                                # front com proxy para :8118
npm test                                   # usa MAPHRA_API (padrao :8118)
```

**Rate limit em testes:** os recados tem cota de **3 por 5 min por IP** (nao por
visitante). Rodar `npm test` varias vezes seguidas faz a API responder 429; espere a
janela ou reinicie o container. O teste aceita 429 como resposta valida, mas o
caminho feliz e o 201.

## Painel admin

```bash
# na raiz do repo, com Node 24
node server/dist/cli.js create-admin --email admin@local.test --senha 'SuaSenha' --alias admin --pais BR
PORT=8118 node server/dist/index.js   # API local alternativa
```

Painel em `http://127.0.0.1:8118/admin`. As rotas `/api/admin/*` exigem `role=admin`.

O teste de admin usa `admin@local.test` com a senha de `ADMIN_SENHA` (padrao
`AdminLocal123`), **no banco de quem responde a :8118**. Se voce subir uma API local em
outra porta, rode `npm test` com `MAPHRA_API=http://127.0.0.1:<porta>`.

Cuidado com processo antigo: um servidor ja rodando mantem o SQLite aberto no inode
anterior a qualquer restauro de `data/` e so enxerga o banco depois de reiniciar.

```bash
node server/dist/cli.js create-admin --email admin@local.test --senha 'AdminLocal123' --pais BR
node server/dist/cli.js reset-password --email admin@local.test --senha 'AdminLocal123'
```

**Atenção:** o `better-sqlite3` é nativo e amarrado à versão do Node. O `cli` só funciona
com `export PATH=/home/suissa/.nvm/versions/node/v24.16.0/bin:$PATH`; com outro Node dá
`NODE_MODULE_VERSION` divergente. E o banco do **container** (volumes próprios) não é o
mesmo do `data/` local — admin criado num não aparece no outro.

## Curtida e favorita

**Curtida (coração)** usa o componente `ElementalHeartLike` (three + gsap), em
`src/components/ElementalHeartLike/`, portado de `elemental-heart-like` e ajustado ao
`strict` do projeto. Aparece em todos os alvos:

| Onde | Escopo da API | Alvo |
| --- | --- | --- |
| cada reação da página de cover | `reaction` | id da reação |
| cover (topo e página de cover) | `song` | `song.key` |
| post com capa de música | `song` | `post.songId` |
| post com arte do perfil | `gallery` | `post.artId` |
| post só de texto | `blog` | `post:<id>` |

A API só aceita `song | reaction | gallery | blog` — post de timeline não tem escopo
próprio (`POST /api/hearts` com `post` responde `scope invalido`).

**Orçamento de WebGL:** a página de cover monta ~340 corações. Cada um cria um
`WebGLRenderer`, e o navegador derruba contextos ("THREE.WebGLRenderer: Context Lost").
`contextBudget.ts` limita a **12 contextos**; o resto usa o fallback SVG do componente
(mesmo visual parado, clique e `aria-pressed` funcionando) e pede a vez ao ser clicado.

**"Minha favorita"** é exclusiva — e aqui está o estado real do servidor:

- só existe **uma** favorita: `POST /api/favorites` troca o `favoriteId` e subtrai o voto
  anterior, então a interface nunca mostra duas;
- **mas ela é global**: `server/db.ts` guarda `state.favorite_id`, uma linha para o site
  inteiro, sem visitante. O voto de uma pessoa apaga o de outra;
- **não há como desmarcar**: `on:false` é ignorado e votar de novo soma outro voto.

Os dois últimos pontos estão reportados ao especialista Bun/TS e documentados em
`tests/hearts-like.playwright.mjs` (um teste marcado como "bug conhecido" avisa quando a
API mudar). Enquanto isso, clicar na favorita atual mostra um aviso em vez de fingir que
removeu.

## Testes (Playwright)

`npm run test` sobe o próprio `serve.mjs` numa porta livre, abre o Chromium headless e
valida:

| Teste | O que garante |
| --- | --- |
| home gerada | 10+ covers, `canonical`, JSON-LD `WebSite`+`ItemList` |
| página de cover | 100+ reações listadas, `VideoObject`+`MusicRecording`, iframe do YouTube |
| rotas | `/covers/doomed` e `/covers/doomed.html` → 301 para `/covers/doomed/` |
| 404 | rota inexistente responde **404** de verdade |
| descoberta | `sitemap.xml` com 1000+ URLs, `robots.txt` com bots de IA, `llms.txt`, `data/index.json` |
| app React | capas, biografia com referências, manifesto |
| galeria | fotos, filtro por álbum, lightbox abrindo e fechando com `Esc` |
| busca | índice A–Z da página `/buscar/` |
| API real | coração e nota persistem em `/api/hearts` e `/api/ratings` |
| Fórum | categorias e tópicos legíveis sem login |
| Karma | regras e reactions públicas |
| Rankings | top com `visitorId` anônimo |
| Desafios/convites | respostas anônimas e 404 de convite inexistente |
| Sessão | registro cria cookie; `/api/auth/me` reconhece; área privada dá **401** sem cookie |
| Perfil/timeline | com sessão, perfil 200 e criação de post |
| Comunidade | coração, nota e comentário anônimos + resumo |
| official-likes | prova de domínio inválido é recusada (400) |
| Offline | favoritos degradam para `localStorage` com a API abortada |
| MCP HTTP | catálogo de tools, atalho REST, tool inexistente, `initialize` com sessão, SSE |
| Interface MCP | painel `/app/mcp/` lista tools e executa um, resultado renderiza |
| Admin | login local → `role=admin`, rotas `/api/admin/*` 200, 401 sem sessão, painel HTML |

Os testes de app interceptam `/api/**` com `page.route` (determinístico, sem SQLite). O
teste de API bate direto em `http://127.0.0.1:8338` e é **pulado** se a API não estiver no
ar (`npm start` na raiz). Para outra porta: `MAPHRA_API=http://... npm test`.

## Fontes de dados (somente leitura)

| Recurso | Origem |
| --- | --- |
| Catálogo, análises, sugestões, compilações | `../data/*.json` |
| Artigos | `../blog/*.md` (frontmatter + corpo) |
| Capas, fontes, imagens soltas | `../src/assets/` |
| Índice de busca legado | `../dist/assets/search-index.json` |
| API (votos, comentários, perfil) | `/api/*` (proxy em dev) |

## App interativa (`src/`)

```
src/components/UniversalSearch.tsx  busca no cabeçalho (React)
src/types/domain.ts         tipos do domínio (JSON gerado + contratos da API)
src/lib/result.ts           Result<T, E> — sem throw no fluxo principal
src/lib/api.ts              cliente tipado da API + leitor de JSON gerado
src/lib/dom.ts              query/el/all/create/delegate tipados
src/lib/store.ts            store observável imutável
src/lib/storage.ts          localStorage tipado + visitorId
src/lib/i18n.ts             PT-BR / EN
src/lib/format.ts           compact/duration/datePt/timeAgo (igual ao build)
src/lib/escape.ts           esc, norm, hashtags, embed
src/lib/theme.ts            `maphra-theme` (gótico base, cyber por canal de cor)
src/features/catalog.ts     catálogo indexado por songKey
src/features/favorites.ts   "minha favorita"
src/features/community.ts   coração, nota 1..5, comentário (otimista + rollback)
src/features/interactions.ts  hook React (coração/nota) sobre community.ts
src/features/search.ts      regra da busca (índice, filtro, dedupe)
```

Tipagem: `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` +
`noPropertyAccessFromIndexSignature` + `verbatimModuleSyntax`.

Chaves de navegador compartilhadas com o site antigo: `maphra-visitor`,
`maphra-theme`, `maphra-favorites`.

## Ainda não portado para a app

`app.js` (reveal/embeds 3D), `carousel.js` (three.js), `embers.js`, `live-views.js`,
`track.js`, blog, fórum, rankings, timeline, social, perfil, conta/2FA, alias e
`country-select`. Os tipos e chamadas da API já existem em `types/domain.ts` e
`lib/api.ts`.
