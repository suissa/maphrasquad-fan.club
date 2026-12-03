# Chappie 2FA Passwordless Forger

Autenticação **2FA passwordless** para que um fluxo WebAuthn/passkey não termine em
token solto. O fluxo padrão emite uma sessão e protege as chamadas sensíveis com
**mTLS**, **DPoP**, rejeição de replay e prova de posse no gateway. Também há
magic-link entregue por WhatsApp e envelopes pós-quânticos ML-KEM-768 (Kyber).

> ⚠️ **Status:** early / v0.0.1. Veja [Limitações conhecidas](#limitações-conhecidas)
> antes de tentar rodar o `GatewayAuthAgent` isolado.

## Estrutura

Repositório multi-pacote (sem workspaces). Três partes independentes:

| Pasta | O que é | Runtime |
|-------|---------|---------|
| [`GatewayAuthAgent/`](GatewayAuthAgent) | Backend do gateway: magic-link, WebAuthn/passkey, mTLS, DPoP, anti-replay, binding de sessão, ML-KEM-768. Transportes HTTP, HTTPS/mTLS, Socket.IO, gRPC e WebSocket. | Node.js ≥ 20 (CommonJS) |
| [`UIAuthAgent/`](UIAuthAgent) | SPA React 19 + Vite. UI genérica dirigida por `ui.config.yml` (textos, classes, URLs). | Node.js ≥ 20, **bun** |
| [`examples/`](examples) | Demo Express que faz `GatewayAuthAgent.forge()` + página de login estática. | Node.js ≥ 20, npm |

Cada parte expõe um Agent com o padrão preferido:

```js
const { agent, gateway } = await GatewayAuthAgent.forge(config);
const { agent, ui }      = await UIAuthAgent.forge(config);
```

Sem configuração, o modo mais seguro fica ativo. `magicLink` e `passkey` **não
podem** ser desligados; só `mtls` e `dpop` são desativáveis para dev local.

## Rodando

### UIAuthAgent

```bash
cd UIAuthAgent
bun install
bun run dev            # http://localhost:5173
bun run dev:mtls-dpop  # dev com proxy mTLS/DPoP para o gateway
```

### examples (demo do gateway)

```bash
cd examples
npm install
node forger.js         # login page em http://localhost:3001/
```

Requer as variáveis de ambiente do gateway — veja
[`GatewayAuthAgent/.env.example`](GatewayAuthAgent/.env.example) e
[`docs/DEFAULTS.md`](docs/DEFAULTS.md).

## Testes

```bash
cd UIAuthAgent && bun run test    # Vitest (inclui os .test.mjs)
cd GatewayAuthAgent && node --test # node:test
```

Teste focado na UI: `bunx vitest run src/config/uiConfig.test.mjs`.

## Documentação

- [`docs/passwordless-mtls-forge.md`](docs/passwordless-mtls-forge.md) — guia de uso dos Agents (HTTP, WebSocket, gRPC).
- [`docs/DEFAULTS.md`](docs/DEFAULTS.md) — todos os valores padrão.

## Limitações conhecidas

- **`GatewayAuthAgent` ainda não builda isolado.** `index.js`/`auth.js`/`magic-link/`
  fazem `require('./secure-magic-link')` e `require('./sessionProof')`, módulos que
  não estão neste repositório. Enquanto não forem publicados, `examples/forger.js`,
  `forge.test.js` e `e2e.test.js` falham com `MODULE_NOT_FOUND`. O `package.json`
  declara as demais dependências (`express`, `mlkem`, `@peculiar/x509`, …).
- **`e2e.test.js`** espera uma linha de log e portas que não batem com o `index.js`
  atual — precisa de revisão.
- **`ui.config.yml`** é lido por um parser YAML mínimo escrito à mão
  (`src/config/uiConfig.js`), não por uma lib — sintaxe limitada.

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md) e o
[Código de Conduta](CODE_OF_CONDUCT.md). Vulnerabilidades: [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE) © AllasCode
