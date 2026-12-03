# gateway/ — API (GatewayAuthAgent)

Módulo de API do ChappiePass. `GatewayAuthAgent` encapsula o gateway HTTP, WebSocket/Socket.IO, gRPC helpers, magic-link, passkey, mTLS, DPoP, rejeicao de replay e prova de posse.

> A tela "Entrar" + passkey (depois de abrir o magic link) é renderizada na `ui/`
> por padrão. Para servir a página HTML pela própria API, use
> `MAGIC_LINK_PASSKEY_PAGE=backend` (ou `magicLink.passkeyPage: backend` em
> `../config.yml`) — nesse modo `GET /magic-link/confirm` volta a ser o destino do link.

## `api/` — envio por canal

`api/` recebe `{ id, message, channel }` e traduz para o formato de cada canal.
Hoje só `whatsapp`, via **evolution-go** (`POST {EVOLUTION_GO_URL}/send/text`
com header `apikey`, default `http://localhost:24000`). É o transporte usado
por `magic-link/` para enviar o link — ver `../README.md#envio-pelo-whatsapp-evolution-go`.
Exposto também como endpoint HTTP: `POST /api/send`.

O comportamento principal fica no Agent exportado por `forger.js`. Sem JSON de configuracao, `GatewayAuthAgent.forge()` sobe o modo mais seguro e retorna `{ agent, gateway, forged }`.

```js
const { GatewayAuthAgent } = require('./forger');

async function main() {
  const { agent, gateway } = await GatewayAuthAgent.forge();

  console.log(agent.projectName);
  console.log(gateway.mode); // secure
}

main();
```

## Defaults seguros

Por padrao:

- `magicLink: true` e `passkey: true` ficam travados.
- `mtls: true` cria canal HTTPS com certificado cliente.
- `dpop: true` exige prova de posse por chamada sensivel.
- `replayRejection: true` rejeita `jti` DPoP reutilizado.
- `sessionProof: true` vincula JWT a `sid`, `deviceId`, telefone e `cnf`.
- `secureOnly: true` deixa o HTTP como bootstrap e move o fluxo sensivel para mTLS.

Os defaults completos estao em [../docs/DEFAULTS.md](../docs/DEFAULTS.md).

## Desligando mTLS/DPoP

mTLS e DPoP podem ser desligados para uso local ou compatibilidade, mas magic-link e passkey continuam ativos.

```js
const { GatewayAuthAgent } = require('./forger');

const { agent, gateway } = await GatewayAuthAgent.forge({
  security: {
    mtls: false,
    dpop: false,
    magicLink: false,
    passkey: false,
  },
});

console.log(gateway.mode); // passwordless
console.log(agent.config.security.magicLink); // true
console.log(agent.config.security.passkey); // true
```

## Superficies protegidas

- HTTP bootstrap: `POST /secure-magic-link/session` cria a sessao mTLS/DPoP.
- HTTP seguro: `/magic-link/*` e `/auth/me` no servidor mTLS.
- WebSocket/Socket.IO: handshake valida token, sessao mTLS e prova DPoP.
- gRPC: `authMiddleware.forge().verifyGrpcMetadata()` valida metadata com a mesma prova de posse.
- Session proof: `sessionProof.forge()` cria e valida binding de telefone, dispositivo, sessao e DPoP.

## Exemplo

O exemplo principal fica em [../examples/forger.js](../examples/forger.js).

```bash
node ../examples/forger.js
```

Para desligar mTLS ou DPoP no exemplo:

```bash
CHAPPIE_MTLS=0 CHAPPIE_DPOP=0 node ../examples/forger.js
```

## Comandos

```bash
npm install
npm test
npm run start:mtls-dpop
```

Testes focados do Agent:

```bash
node --test --test-concurrency=1 forger.test.js forge.test.js dpop.test.js magic-link.test.js secure-magic-link.test.js session-proof.test.js mTLS/transport.test.js
```
