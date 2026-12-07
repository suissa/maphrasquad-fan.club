# syntax=docker/dockerfile:1

# ---------- 1. build: site estatico + API TypeScript ----------
FROM node:24-bookworm-slim AS build
WORKDIR /app

# ferramentas de compilacao do better-sqlite3 (caso nao haja prebuild da plataforma)
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 make g++ \
 && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY tsconfig.json ./
COPY server ./server
COPY scripts ./scripts
COPY src ./src
# artigos do blog (Markdown): `web/scripts/export-blog.mjs` gera
# `web/data/blog-articles.json` a partir deles, e a rota /blog/ do app consome
# esse JSON. Sem a pasta, o export grava uma lista vazia.
COPY blog ./blog
COPY images/gallery ./images/gallery
COPY data ./data

RUN npx tsc -p tsconfig.json \
 && node scripts/build-site.mjs

# app React (`web/`): build proprio, sai em web/dist. So o bundle do app entra na
# imagem (`web/dist/app`); as paginas geradas continuam vindo de scripts/build-site.mjs.
# Os dados do blog (`web/data/blog-articles.json`) sao gerados a partir de
# `blog/*.md` (copiado acima), entao o texto dos artigos e sempre o do build;
# `web/data` do host nao e usado.
COPY web ./web
RUN cd web && npm install --no-audit --no-fund && npm run build

# ---------- 2. runtime: site + API + SQLite ----------
FROM node:24-bookworm-slim AS runtime
ENV NODE_ENV=production \
    PORT=8338 \
    SITE_JSON=/app/site.json \
    COUNTRIES_JSON=/app/countries.json
WORKDIR /app

RUN groupadd --system maphra \
 && useradd --system --gid maphra --home /app --shell /usr/sbin/nologin maphra \
 && mkdir -p /app/data \
 && chown -R maphra:maphra /app

COPY --from=build --chown=maphra:maphra /app/node_modules ./node_modules
COPY --from=build --chown=maphra:maphra /app/dist ./dist
COPY --from=build --chown=maphra:maphra /app/web/dist/app ./dist/app
COPY --from=build --chown=maphra:maphra /app/web/dist/data ./dist/data
COPY --from=build --chown=maphra:maphra /app/server/dist ./server/dist
COPY --from=build --chown=maphra:maphra /app/data/site.json ./site.json
COPY --from=build --chown=maphra:maphra /app/data/countries.json ./countries.json
COPY --chown=maphra:maphra package.json ./package.json

USER maphra
WORKDIR /app
EXPOSE 8338

# os bancos SQLite ficam no volume; o catalogo de covers fica na imagem
VOLUME ["/app/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8338/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server/dist/index.js"]