# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Idioma

Responda sempre em português (pt-BR). Comentários, mensagens de commit, descrições de PR e documentação também em português — o repositório inteiro é pt-BR.

## Estrutura

Repositório multi-pacote (sem `package.json` raiz, sem workspaces). Três subprojetos independentes:

- `GatewayAuthAgent/` — backend Node.js (CommonJS, `node:test`). Auth 2FA passwordless: magic-link via WhatsApp, WebAuthn/passkey, mTLS, DPoP, envelopes ML-KEM-768. Tem `package.json` + `package-lock.json` (usa **npm**), mas ainda **não builda isolado** (ver Gotchas).
- `UIAuthAgent/` — SPA React 19 + Vite 8 (ESM). UI genérica dirigida por `ui.config.yml`. **Use `bun`** (`bun.lock` é o lockfile canônico).
- `examples/` — demo Express 5 que faz `GatewayAuthAgent.forge()` + página estática. Usa `npm`.

API preferida de cada agente: `const { agent, gateway } = await GatewayAuthAgent.forge(config)` / `const { agent, ui } = await UIAuthAgent.forge(config)`.

## Comandos

**UIAuthAgent/** (rodar de dentro da pasta):
- `bun install`, `bun run dev`, `bun run build`
- `bun run lint` — `eslint .` (única config de lint do repo: `UIAuthAgent/eslint.config.js`)
- `bun run test` — `vitest run` (config fica em `vite.config.js`, chave `test:`)
- Teste focado: `bunx vitest run src/config/uiConfig.test.mjs`

**GatewayAuthAgent/** (rodar de dentro da pasta):
- `npm install` && `node --test` (o `test` script é `node --test`). **Hoje a suíte inteira falha ao carregar** (ver Gotchas) e `node --test` no diretório trava. Rode arquivos individuais com timeout. Variáveis obrigatórias: `MAGIC_LINK_SECRET`, `WHATSAPP_API_KEY` (ver `.env.example`); testes já injetam valores fake.

Um runner por subprojeto: **todos** os testes do UIAuthAgent (`*.test.jsx` e `*.test.mjs`) rodam no **Vitest** — apesar da extensão `.mjs`, eles fazem `import ... from 'vitest'` e falham sob `node --test`. **Todos** os testes do GatewayAuthAgent (`*.test.js`) usam `node:test` / `node:assert/strict`.

CI em `.github/workflows/ci.yml` cobre só o UIAuthAgent (lint + testes). Não há Makefile, tsconfig nem formatter (prettier/biome) no repo.

## Fluxo de trabalho git

Nunca commitar direto em `main`. Criar feature branch (`feature/...` ou `fix/...`) e abrir PR.

## Gotchas

- **GatewayAuthAgent não builda isolado (confirmar com o mantenedor).** `index.js`/`auth.js`/`magic-link/` fazem `require('./secure-magic-link')` e `require('./sessionProof')`, módulos que não estão no repo. As demais deps já estão declaradas no `package.json` novo. Todo teste que carrega `forger.js`/`index.js` (incl. `forger.test.js`) morre com `MODULE_NOT_FOUND`. Não tentar "consertar" criando esses módulos sem confirmar (são privados/WIP). Documentado em `README.md` (Limitações conhecidas).
- **Certificados de runtime.** `GatewayAuthAgent/.runtime/` é gerado na 1ª execução e agora é gitignored. O commit `aa8031f` versionou CA/server self-signed de `localhost` (descartáveis) — ver `SECURITY.md`. `MAGIC_LINK_SECRET` e `WHATSAPP_API_KEY` são obrigatórios (sem default no código).
- `security.magicLink` e `security.passkey` são forçados a `true` nos normalizadores e não podem ser desligados; só `mtls` e `dpop` são desativáveis.
- UI: `ui.config.yml` é lido como texto e parseado por um parser YAML feito à mão em `src/config/uiConfig.js` (não é lib YAML real — sintaxe limitada).
- `config.yml` da raiz parece ser spec de design; não é consumido por nenhum código.

## Referência

Todos os valores default (env vars, portas, storage keys) estão em @docs/DEFAULTS.md
