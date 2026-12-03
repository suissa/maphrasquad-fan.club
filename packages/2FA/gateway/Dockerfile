# ==============================================================================
# Chappie 2FA Passwordless Gateway — Production Dockerfile
# Node.js 22 LTS Alpine com compilação nativa para better-sqlite3
# ==============================================================================

FROM node:22-alpine AS base
WORKDIR /app

# Dependências de sistema necessárias para compilar módulos nativos (better-sqlite3)
RUN apk add --no-cache python3 make g++

FROM base AS dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

# Criação de diretório de dados persistentes com permissão para o usuário node
RUN mkdir -p /app/.runtime && chown -R node:node /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY --chown=node:node . .

USER node

EXPOSE 3001
EXPOSE 3443

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/health || exit 1

CMD ["node", "index.js"]
