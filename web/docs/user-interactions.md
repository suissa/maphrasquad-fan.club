# Interações do front-end — maphrasquad

Documento vivo do front React + TypeScript (`web/`), na branch `vite`.
Descreve **tudo que já está implementado**, **como funciona**, **o que falta** e
**sugestões de melhoria**.

- Última verificação: suíte Playwright **40/40** e `npm run build` (1.859 rotas).
- `main.ts` e `features/gallery.ts` foram aposentados: a galeria e a busca vivem no React.
- Escopo: nada fora de `web/` foi alterado. `server/`, `src/assets/`, `scripts/` e
  `dist/` do site atual seguem intactos.
- API de referência: `:8118` (container Docker `maphra-watch`).

---

## 1. Contexto rápido

O site existe em dois modos, com o **mesmo conteúdo**:

| Modo | O que é | Entrada | Indexável |
| --- | --- | --- | --- |
| **HTML gerado** | 1.859 rotas estáticas com todo o texto no HTML | `/covers/doomed/`, `/reacoes/...` | sim (SEO) |
| **App React** | interface interativa sobre o mesmo conteúdo | `/app/covers/doomed/` | não (`noindex`) |

O app nunca inventa URL que o HTML não tenha, e as páginas de conteúdo delegam ao
HTML gerado (SEO continua sendo do estático).

**Arquitetura em uma linha:** `data/*.json` (build-time) + `/api/*` (runtime) →
`features/` (estado) → `pages/` (tela) → `lib/router` (navegação sem reload).

```
web/src
├── app.tsx                 rotas + Nav + boot do React
├── pages/                  index (covers, bio, visão, galeria, análises, sugestões)
│                           cover.tsx, timeline.tsx, mcp.tsx
├── components/             HeartLike, UserPost, ElementalHeartLike/ (three + gsap)
├── features/               catalog, content, favorite(s), heart, gallery, search, community
├── lib/                    api, router, storage, result, theme, i18n, format, escape, store
└── types/                  domain.ts (API), content.ts (conteúdo editorial)
```

---

## 2. Inventário completo de interações

Legenda: **✅ implementado** · **⚙️ só no HTML gerado (front legado)** · **❌ não existe**

### 2.1 Navegação

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 1 | Menu principal (9 itens) | `<a href="/rota/">`; `RouterProvider` intercepta o clique, faz `pushState` e troca a view sem recarregar | ✅ |
| 2 | Voltar/avançar do navegador | evento `popstate` → recalcula a rota | ✅ |
| 3 | Rota de detalhe (`/covers/x/`, `/reacoes/...`) | o app mostra um aviso e um link para a versão estática | ✅ (por design) |
| 4 | Rota inexistente | tela "Página não encontrada" com atalhos | ✅ |
| 5 | Breadcrumb | `/` › `/covers/` › título, na página de cover | ✅ |
| 6 | Links externos (YouTube) | `target="_blank" rel="noopener noreferrer"` | ✅ |
| 7 | Voltar ao topo ao navegar | `window.scrollTo({top:0})` no clique interno | ✅ |

### 2.2 Capas / catálogo

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 8 | Listar os 10 covers | `loadCatalog()` lê `data/site.json` (10 songs, 1.770 reações, 115M views) | ✅ |
| 9 | Abrir a capa | link para `/app/covers/<key>/` (app) ou `/covers/<key>/` (HTML) | ✅ |
| 10 | Imagem quebrada | fallback automático para `thumbFallback` | ✅ |
| 11 | Ver contagem do catálogo | `[data-count="songs"]` preenchido no boot | ✅ |
| 12 | Favoritar (estrela) na lista | botão `aria-pressed`; voto otimista + API `/api/favorites` | ✅ (ver §4) |
| 13 | Ordenar/filtrar covers | não implementado | ❌ |

### 2.3 Página de cover

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 14 | Ver player da reação | `<iframe>` da reação selecionada | ✅ |
| 15 | Listar reações (até 339) | `<ul data-reactions>` com título, canal, views, duração | ✅ |
| 16 | Trocar a reação no player | botão ▶ por reação (`aria-pressed`), muda o `iframe` | ✅ |
| 17 | Curtir uma reação | coração (escopo `reaction`) por reação | ✅ |
| 18 | Curtir o cover | coração (escopo `song`), tamanho 52 | ✅ |
| 19 | Favoritar o cover | estrela (escopo global, 1 por vez) | ✅ |
| 20 | Comentar no cover | `POST /api/comments` + `GET /api/community` (cliente pronto) | ❌ na UI |
| 21 | Dar nota 1–5 | `POST /api/ratings` (cliente pronto) | ❌ na UI |
| 22 | Ir para a página da reação | link `/reacoes/<cover>/<id>/` | ✅ |

### 2.4 Biografia, visão, análises, sugestões (conteúdo editorial)

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 23 | Ler biografia (3 marcos, Wikipédia, discografia, 14 referências, stats) | `data/content.json` → `BiographyPage` | ✅ |
| 24 | Ler o manifesto (3 blocos + citações) | `VisionPage` | ✅ |
| 25 | Ler análises agrupadas (45 em 9 covers) | `AnalysesPage`, links para `/analises/<id>/` | ✅ |
| 26 | Ler sugestões de cover (13) | `SuggestionsPage` | ✅ |
| 27 | Abrir fonte externa de referência | `<a rel="noopener">` | ✅ |

### 2.5 Galeria

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 28 | Ver 23 fotos em 2 álbuns | `data/content.json` → `GalleryPage` | ✅ |
| 29 | Filtrar por álbum | botões `aria-pressed` ("Todos" + 2 álbuns) | ✅ |
| 30 | Ampliar foto (lightbox) | `role="dialog" aria-modal`, clique na foto | ✅ |
| 31 | Fechar lightbox | botão ×, clique no fundo ou tecla `Esc` | ✅ |
| 32 | Curtir e dar nota na foto | `HeartLike` + `useInteractions` (`gallery`), no card e no lightbox | ✅ |
| 33 | Navegar entre fotos no lightbox | botões ‹ ›, teclas ← →, contador "n de N" | ✅ |
| 34 | Focar o foco no lightbox ao abrir | não implementado (aria-modal existe, foco não é preso) | ❌ |

### 2.6 Busca

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 35 | Buscar no índice gerado (3.650 itens) | `UniversalSearch` no cabeçalho do app + regra em `features/search.ts` | ✅ |
| 36 | Buscar posts da comunidade | `GET /api/search/posts?q=` combinado ao índice | ✅ (HTML) |
| 37 | Atalhos: `Enter` abre o primeiro resultado, `Esc` limpa | `keydown` no input | ✅ (HTML) |
| 38 | Fechar o painel ao clicar fora | listener no `document` | ✅ (HTML) |
| 39 | Buscar dentro do app React | `UniversalSearch` no cabeçalho: índice + posts + `Enter`/`Esc` | ✅ |

### 2.7 Posts de usuário (timeline) e comunidade

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 40 | Listar posts públicos | `GET /api/timeline/feed` → `TimelinePage` → `UserPost` | ✅ |
| 41 | Distinguir os 3 tipos (texto, capa, arte) | `postKind()` por `songId`/`artId` | ✅ |
| 42 | Curtir post com capa | coração escopo `song`, alvo = `songId` | ✅ |
| 43 | Curtir post com arte | coração escopo `gallery`, alvo = `artId` | ✅ |
| 44 | Curtir post de texto | coração escopo `blog`, alvo = `post:<id>` | ✅ |
| 45 | Hashtags clicáveis | `#tag` → `/buscar.html?q=%23tag` | ✅ |
| 46 | Compartilhar post | `GET /api/timeline/:id/share` → copia a legenda (`navigator.clipboard`) e avisa | ✅ |
| 47 | Publicar post | `POST /api/timeline` pelo `SessionBox` na tela de Posts | ✅ |
| 48 | Editar/excluir post | `PUT`/`DELETE` existem na API; sem UI | ❌ |
| 49 | Visibilidade do post | seletor público/amigos/privado na publicação; badge no card | ✅ |
| 50 | Fórum (ler/criar tópico, responder) | cliente tipado pronto; sem tela | ❌ |
| 51 | Perfil público | `/app/perfil/<nick>/`: favorita (capa, contagem, links), músicas e artes com coração | ✅ |
| 51b | Perfil próprio / edição | `GET /api/profile`; sem tela de edição | ❌ |
| 52 | Amizades / feed de amigos | cliente pronto; sem tela | ❌ |

### 2.8 Curtida (coração) — componente `ElementalHeartLike`

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 53 | Curtir/descurtir | `onChange` → `useHeart.toggle` → otimista + `POST /api/hearts` | ✅ |
| 54 | Estado vindo do servidor | `GET /api/community?scope&target&visitorId` no primeiro render | ✅ |
| 55 | Rollback em falha | se a API recusa, volta ao estado anterior e mostra aviso | ✅ |
| 56 | Animação (fogo ao curtir, gelo/derretimento ao descurtir) | WebGL + GSAP; `hover` só em ponteiro fino | ✅ |
| 57 | Respeitar `prefers-reduced-motion` | cai no SVG estático | ✅ |
| 58 | Orçamento de contextos WebGL | máximo 12; os demais usam fallback SVG e pedem a vez ao clicar | ✅ |
| 59 | Acessibilidade | `aria-pressed`, `aria-label` com alvo e contagem | ✅ |
| 60 | Contador visível | número ao lado do coração | ✅ |

### 2.8b Sessão (entrar, sair, publicar)

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 52a | Verificar sessão ao abrir | `GET /api/auth/me`; cookie `maphra_session` (httpOnly) | ✅ |
| 52b | Entrar | formulário → `POST /api/auth/login`; erro 401 → "e-mail ou senha inválidos" | ✅ |
| 52c | Sair | `POST /api/auth/logout` | ✅ |
| 52d | Publicar post | textarea + visibilidade → `POST /api/timeline`; recarrega a lista | ✅ |
| 52e | Registrar conta nova | `POST /api/auth/register` (existe na API) | ❌ na UI |

### 2.9 Tema e idioma

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 61 | Alternar tema `gothic`/`cyber` | `lib/theme.ts`, atributo em `<html>`, chave `maphra-theme` | ✅ (API interna; **sem botão**) |
| 62 | Trocar PT/EN | `setLang()` + `applyStatic()` em `[data-i18n]`; 209 chaves por idioma | ✅ (API interna; **sem botão**) |
| 63 | Formatar números no idioma | `formatNumber()` pt-BR/en-US | ✅ |

### 2.10 Painel MCP (interface HTTP)

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 64 | Listar tools | `GET :8350/api/mcp/tools` | ✅ |
| 65 | Selecionar tool | botões `aria-pressed` | ✅ |
| 66 | Formulário gerado do `inputSchema` | campos por `type` (string/integer), `*` nos obrigatórios | ✅ |
| 67 | Executar tool | `POST :8350/api/mcp/call` e mostra o JSON | ✅ |
| 68 | Erro de servidor MCP fora do ar | mensagem com o comando para subir | ✅ |
| 69 | Histórico de execuções | não implementado | ❌ |

### 2.11 Área administrativa

| # | Interação | Como funciona | Estado |
| --- | --- | --- | --- |
| 70 | Painel `/admin` | HTML servido pela API (não é React) | ⚙️ |
| 71 | Login/sessão `maphra_session` | `POST /api/auth/login` (cookie httpOnly) | ⚙️ |
| 72 | 2FA / passkeys | rotas existem; dependem de evolution-go e autenticador real | ❌ funcional |

### 2.12 Funcionalidades do front legado ainda não portadas

Estas existem hoje em `src/assets/*.js` e continuam atendidas pelo HTML gerado:

| Recurso | Módulo legado | Estado no React |
| --- | --- | --- |
| Aliases / conta | `alias.js`, `conta.js` | ❌ |
| 2FA (WhatsApp) e passkeys | `conta.js` | ❌ |
| Perfil e perfil público | `perfil.js`, `perfil-public.js` | ❌ |
| Amizades / social | `social.js` | ❌ |
| Timeline própria (escrever) | `timeline.js` | ❌ |
| Fórum | `forum.js` | ❌ |
| Rankings | `rankings.js` | ❌ |
| Desafios | `challenges.js` | ❌ |
| Convites | `invites.js` | ❌ |
| Novidades oficiais | `official-updates.js` | ❌ |
| Blog | `blog.js` | ❌ |
| Karma | (API) | ❌ |
| `maphra-like`, `embers`, `carousel`, `live-views` (efeitos) | vários | ❌ |
| Seletor de país | `country-select.js` | ❌ |
| Tracking offline com fila | `track.js` | ⚠️ só no HTML |

---

## 3. Como as coisas funcionam por dentro

### 3.1 Estado e dados

- **`Result<T,E>`** em vez de `throw`: toda chamada devolve `{ok:true,value}` ou
  `{ok:false,error:{kind,status,message}}`. Nenhuma tela precisa de `try/catch`.
- **`lib/storage.ts`**: chaves do contrato antigo (`maphra-visitor`,
  `maphra-favorites`, `maphra-theme`, `maphra-lang`) — os votos antigos continuam
  valendo.
- **`visitorId()`**: criado uma vez e persistido. É a identidade anônima usada por
  curtida, favorita, galeria e comentário.

### 3.2 Curtida

```
clique → useHeart.toggle()
  ├─ projeta local (otimista)
  ├─ POST /api/hearts {scope,target,on,visitorId}
  ├─ ok  → adota a resposta (fonte da verdade)
  └─ erro→ rollback + aviso acessível
```

### 3.3 Favorita

```
clique → useFavorite.toggle(videoId)
  ├─ toggleFavorite() local (mesma regra do servidor) + localStorage
  └─ POST /api/favorites {videoId, visitorId, on}
        on=true  → marca (tirando o voto do anterior)
        on=false → desmarca
```

**Contrato atual (verificado na `:8118`, commit `bb3051a`):**

- A favorita é **uma por identidade** (`picks(who, cover_id)`), com `who` =
  `u:<userId>` para conta e `v:<visitorId>` para anônimo.
- **A identidade é a chave do cover** (`cover.key`, ex. `take-me-back-to-eden`),
  nunca o id do YouTube. `POST /api/favorites` exige `coverId`; id de vídeo
  responde 400 `cover desconhecido` e o campo antigo `videoId` não existe mais.
- `votes` é a contagem agregada do site inteiro, com chave = id do cover.
- Clicar na favorita atual **desmarca**.
- O perfil entrega a favorita pronta: `favorite = {id, title, artist, song,
  page, youtubeUrl, image, votes}`. Use `image` para a capa e `page` para
  navegar; **não monte URL de imagem a partir do id** — o arquivo é nomeado pelo
  id do vídeo e esse é detalhe do servidor.

### 3.4 Orçamento de WebGL

`contextBudget.ts` limita a **12** `WebGLRenderer` simultâneos. A página de cover
monta ~340 corações; sem o limite o navegador derruba os contextos
("THREE.WebGLRenderer: Context Lost"). Quem não entra usa o SVG do próprio
componente — mesmo visual, mesmo `aria-pressed`, e ao ser clicado pede prioridade.

### 3.5 Dev server

`vite.config.ts` tem um plugin que (a) serve `/data/*` e `/images/*` direto do
repositório e (b) entrega o shell do app em qualquer `/app/<rota>`, já
transformado pelo Vite. Sem isso, `/data/site.json` caía no fallback do SPA e a
tela mostrava "0 covers".

---

## 4. Bugs encontrados e situação

| # | Problema | Situação |
| --- | --- | --- |
| B1 | `FavoritePayload` declarava `{state:{…}}`, mas a API devolve o estado direto | **corrigido** no cliente |
| B2 | `heart.ts` quebrava com `ok(null)` quando a resposta vinha sem corpo | **corrigido** (validação de forma) |
| B3 | ~340 corações abriam 340 contextos WebGL e o navegador derrubava todos | **corrigido** (orçamento de 12) |
| B4 | `/data/site.json` caía no fallback do SPA e a tela mostrava "0 covers" | **corrigido** (plugin no Vite) |
| B5 | `SearchPost` não declarava `createdAt`, que a API devolve | **corrigido** no tipo |
| B6 | Favorita era global (uma linha para o site) e não havia desmarcar | **corrigido no servidor** pelo Bun/TS especialist; o front foi adaptado e testado |
| B9 | Front usava `videoId` como identidade de favorita | **corrigido**: tudo passa a usar `coverId` (chave do catálogo); helper de capa por id removido |
| B10 | Fallback de capa montava `/assets/covers/<chave>.jpg` (404) | **corrigido**: usa `song.thumb` / `favorite.image` do servidor |
| B11 | `syncFavorite` invertia o sinal: `on: state.favoriteId !== coverId` depois do toggle otimista | **corrigido**: `on: state.favoriteId === coverId`; marcar envia `true`, desmarcar `false` |
| B12 | `#fav-btn` do HTML antigo só gravava em `localStorage`, nunca no servidor | **corrigido**: `main.ts` chama `syncFavorite`; variável renomeada para `coverId` |
| B13 | O gerador passou a emitir `data-cover-id` (antes `data-video`) | **corrigido**: `main.ts` lê `dataset['coverId'] ?? dataset['video']` (o fallback cobre HTML em cache) |
| B7 | Crash `Cannot read properties of null (reading 'hearts')` | **corrigido** junto com B2 |
| B8 | Timeline mostrando "carregando" para sempre | **corrigido**: estado vazio explícito por origem de dados |

### Limitações que permanecem (do servidor, não do front)

| # | Limitação | Efeito |
| --- | --- | --- |
| L1 | `GET /api/timeline/feed` faz `JOIN friendships` (só amigos) | logado sem amigos, o feed volta vazio — a tela completa com posts públicos |
| L2 | `GET /api/search/posts` não devolve `songId`/`artId` | por isso a timeline busca a timeline de cada perfil (`/api/profiles/:nick/timeline`) |
| L3 | Timeline própria e feed exigem sessão (401) | sem login a página explica e mostra só o que é público |
| L4 | 2FA depende do `evolution-go` (em restart loop) | login por WhatsApp indisponível |
| L5 | Integrações oficiais sem credenciais | MCP roda contra o mock |

## 5. Testes

`npm test` → **40 testes**, todos passando, Playwright + `node:test`.

| Arquivo | Cobre | Nº |
| --- | --- | --- |
| `site.playwright.mjs` | HTML gerado, rotas 301/404, sitemap/robots/llms, app, galeria+lightbox, busca, `/data/*` no dev | 10 |
| `features.playwright.mjs` | API real: fórum, karma, rankings, desafios/convites, sessão 401 vs 200, curtida/nota/comentário, degradação offline | 11 |
| `hearts-like.playwright.mjs` | coração no cover e nos posts, persistência, favorita por visitante, desmarcar, favorita no perfil, id de vídeo recusado, `#fav-btn` (com `data-cover-id` e fallback `data-video`) | 10 |
| `mcp-admin.playwright.mjs` | MCP por HTTP (REST, Streamable HTTP, SSE), painel MCP na UI, login admin e recusa de não-admin | 9 |

Comandos:

```bash
cd web
npm test            # suíte completa (usa MAPHRA_API, padrão :8118)
npm run dev         # app em :5173 com proxy para a API
npm run build       # typecheck + app + 1.859 rotas + assets
```

---

## 6. O que falta (priorizado)

### P0 — fecha buracos de produto já visível

1. **Comentário e nota no app** — pontos 20/21. Cliente pronto (`api.comment`,
   `api.setRating`), falta a UI na página de cover.
2. **Busca dentro do app** (ponto 39) — hoje só existe no HTML.
3. **Curtir fotos da galeria** (ponto 32) e navegação ← → no lightbox (33).
4. **Botões de tema e idioma** (61/62) — a lógica existe, falta o controle.
5. **Registro de conta** no app (52e) — só login hoje.

### P1 — completa a comunidade

6. **Editar/excluir post** (48) e exibir o autor/nick no card.
7. **Perfil público e próprio** (51), com artes, capas e momentos.
8. **Fórum** (50): listar categorias, abrir tópico, responder.
9. **Paginação/infinite scroll** na timeline (hoje carrega até ~100 posts).

### P2 — o que diferencia o produto

9. Rankings, desafios, convites, karma, novidades oficiais, blog.
10. Tracking com fila offline no app (hoje só no HTML).
11. Aliases e seletor de país.

### P3 — refinamento

12. Histórico de execuções no painel MCP (69).
13. Efeitos legados: `maphra-like`, `embers`, `carousel`, `live-views`.

---

## 7. Sugestões de melhoria

### Experiência

- **Curtida com contexto de sessão**: com login, a chave passa a ser `u:<userId>`
  (a API já prioriza a conta). Basta o app ter sessão e o estado deixa de depender
  de `localStorage` — o botão fica consistente entre dispositivos.
- **Feedback de carregamento por card**: hoje o app inteiro espera o catálogo.
  Skeletons por seção reduzem a sensação de travamento em 3G.
- **Lightbox**: setas ← →, contador "3 de 23", foco preso (`inert`) e `Esc` já
  funcionando.
- **Nav ativa** já usa `is-active`; vale `aria-current="page"` para leitores de tela.

### Acessibilidade

- O coração tem `aria-pressed` e rótulo com contagem ✅. Falta **anunciar a
  mudança** (`aria-live="polite"` no contador) para quem usa leitor de tela.
- Lightbox: prender o foco e devolvê-lo ao botão que abriu.
- Navegação por teclado nos cards de cover (hoje são links, funciona; os botões de
  favorita/coração não têm ordem explícita de tabulação).

### Performance

- **Code-splitting por rota**: `cover.tsx` (com three + gsap) só deveria carregar
  onde há coração; hoje o bundle do app carrega junto. Sugestão: `lazy()` na rota
  de cover, como já é feito em galeria/análises.
- **`preload` do primeiro cover** na lista melhora o LCP.
- **Imagens**: `<img loading="lazy" decoding="async">` já existe; adicionar
  `srcset` para as thumbs reduziria ~4 MB por página de capa.
- O orçamento de WebGL poderia considerar **`IntersectionObserver`**: só mantém
  contexto para corações visíveis, liberando o resto ao rolar.

### Arquitetura

- **Unificar `features/community.ts` e `features/heart.ts`**: hoje há duas
  implementações de estado de curtida (a do store legado e a do hook React). A do
  React é a que o app usa; o store antigo atende `main.ts` do HTML.
- **Testes de unidade puros** (`toggleFavorite`, `normalize` do router,
  projeção de curtida) com `node:test` — sem browser, rodam em milissegundos.
- **Contratos**: gerar os tipos de `domain.ts` a partir de um `openapi`/`zod` do
  servidor evitaria o K3 (tipo prometendo `{state}` quando a API devolve direto).
- **Regressão de contrato**: um teste que compare as chaves da resposta real com o
  tipo do cliente pegaria esse tipo de drift antes do usuário.
- **`noindex` explícito**: manter o app `noindex` e garantir que cada página
  gerada tenha `canonical` — já acontece; vale um teste que percorra 20 rotas
  aleatórias verificando `canonical` único.

### Produto (ideias de adição)

- **"Sua favorita" no topo do app**, com link direto para o cover.
- **Continuar de onde parou**: guardar a última reação vista (`localStorage`).
- **Playlist "as mais comentadas"**: a API já devolve contagem por alvo.
- **Compartilhar cover** com imagem (`/api/timeline/:id/share` existe para posts;
  um endpoint equivalente para covers fecharia o ciclo).
- **Modo escuro/claro** além de `gothic`/`cyber`.
- **PWA**: manifest + service worker para o app abrir offline com o catálogo
  embutido (o catálogo é build-time, então funciona sem rede).

---

## 8. Referências

- Guia de rotas da API: `C:/Users/Jean Carlo/OpenBot/Shared/maphra-api-rotas-front.md`
- README do front: `web/README.md` (portas, telas, testes, MCP)
- Componente portado: `web/src/components/ElementalHeartLike/`
