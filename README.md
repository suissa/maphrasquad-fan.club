# Maphra Reactions

Site gótico com a galeria dos 7 covers vocais da MAPHRA e, para cada cover, a lista
completa das **reações encontradas no YouTube** — do mais visto para o menos visto,
com o total de reações no topo da lista.

A galeria inicial é um **carousel 3D (three.js)** em página cheia, sem barra de rolagem:
o cover atual fica na frente, os laterais entram rotacionados com luz deslizando,
e o mouse wheel / swipe no celular movem a faixa.

Todos os dados são **reais**, extraídos do YouTube por script (busca + página de watch).
Cada reaction tem link, canal, visualizações, data e embed.

## Estrutura

    data/site.json              dataset final (gerado)
    data/favorites.db           SQLite dos votos de "Minha favorita"
    scripts/fetch-youtube.mjs   coleta os 7 covers (views, data, duração)
    scripts/fetch-reactions.mjs busca as reactions por cover + views exatas
    scripts/prepare-data.mjs    filtra, ordena e busca avatares de canal
    scripts/check-thumbs.mjs    checa thumbnails maxresdefault (fallback mqdefault)
    scripts/download-covers.mjs baixa as thumbnails dos covers para src/assets/covers
    scripts/build-site.mjs      gera o site estático em dist/
    server/index.mjs            servidor estático + API de favoritas (SQLite)
    src/assets/styles.css       tema gótico (ametista/violeta + prata)
    src/assets/app.js           i18n PT/EN, reveal-on-scroll, count-up, embeds, filtro
    src/assets/carousel.js      carousel 3D (three.js)
    src/assets/favorites.js     botão "Minha favorita" (API + localStorage)
    src/assets/vendor/          three.js vendorizado (r160)
    src/assets/covers/          thumbnails locais dos 7 covers

## Rodar localmente (com SQLite)

    npm install
    npm run build
    npm start          # http://localhost:8787  (API + site)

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

## Deploy estático

O site é 100% estático em `dist/`. O CDN serve a versão com **localStorage**;
para ter o SQLite no ar é preciso rodar `npm start` em algum lugar com Node.
Os assets levam hash no nome (`styles.css?v=...`), então cache não é problema.

## Logo

O wordmark é o **logo oficial** fornecido pelo usuário (branco sobre fundo transparente).
A troca de variante é feita por `<picture>` com media query em 720px:

    <picture class="brand__logo">
      <source media="(max-width: 720px)" srcset="assets/logo-mobile.png" />
      <img src="assets/logo-desktop.png" alt="Maphra Reactions" />
    </picture>

## Notas

- Os covers listados são do canal **MAPHRA** (UCaUbhZHASlYW9TlrKt1rLYg).
- O filtro de reactions mantém só vídeos que **mencionam MAPHRA** no título/canal —
  isso remove MV oficial e reações ao original (ex.: a collab "End of You" da Sumerian).
- Cada reaction é embutida com iframe do YouTube; o clique na thumbnail troca pelo player.
- Site de fã não oficial. Todos os vídeos pertencem aos seus canais no YouTube.
