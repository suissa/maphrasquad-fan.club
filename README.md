# maphrasquad-br — Fã-clube brasileiro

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

### Login

- Senha guardada com **scrypt** + salt por usuário (`node:crypto`, sem dependência extra).
- Sessão = token aleatório no SQLite, enviado em cookie `HttpOnly` + `SameSite=Lax`
  (`Secure` quando chega por https, atrás do túnel).
- Limite de tentativas: 12 por e-mail/IP a cada 10 minutos.
- Papéis: `visitor` (padrão) e `admin`. O admin cria conta pela CLI.
- Quando o visitante entra, os eventos dele passam a ser gravados com `user_id`
  e o tema/idioma dele voltam em qualquer navegador.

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

## Deploy estático

O site é 100% estático em `dist/`. O CDN serve a versão com **localStorage**;
para ter o SQLite no ar é preciso rodar `npm start` em algum lugar com Node.
Os assets levam hash no nome (`styles.css?v=...`), então cache não é problema.

## Logo

O wordmark é o **logo oficial** fornecido pelo usuário (branco sobre fundo transparente).
A troca de variante é feita por `<picture>` com media query em 720px:

    <picture class="brand__logo">
      <source media="(max-width: 720px)" srcset="assets/logo-mobile.png" />
      <img src="assets/logo-desktop.png" alt="maphrasquad-br — Fã-clube brasileiro" />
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
