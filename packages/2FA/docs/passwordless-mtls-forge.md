# Chappie 2FA Passwordless Forger

Este guia mostra como usar os Agents do projeto para que WebAuthn/passkey nao termine em token solto. O fluxo padrao cria sessao e protege chamadas por mTLS, DPoP, rejeicao de replay e prova de posse no gateway.

## GatewayAuthAgent

Use o Agent exportado por `forger.js`. O padrao recomendado e chamar `{Agent}.forge(config)` e receber `{ agent }` no retorno.

```js
const { GatewayAuthAgent } = require('../GatewayAuthAgent/forger');

async function listen(server, port, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve(server.address());
    });
  });
}

async function main() {
  const { agent, gateway } = await GatewayAuthAgent.forge();

  await listen(gateway.server, agent.config.ports.http);
  await listen(gateway.mtlsServer, agent.config.ports.mtls, agent.config.host);

  console.log('Bootstrap HTTP:', 'http://localhost:3001/secure-magic-link/session');
  console.log('Gateway seguro:', 'https://localhost:3443');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

Sem configuracao, o modo e `secure`: HTTP expõe o bootstrap de sessao e o servidor mTLS expoe o fluxo sensivel de magic-link, `/auth/me` protegido e Socket.IO protegido.

## UIAuthAgent

A UI tambem e um Agent e carrega seus textos, imagens, classes e parametros de runtime a partir de `ui.config.yml`.

```js
import { UIAuthAgent } from '../UIAuthAgent/forger.js';

const { agent, ui } = await UIAuthAgent.forge();

console.log(ui.mode); // secure-ui
console.log(ui.uiConfig.project.name);
```

## Configuracao JSON

`.forge(overrides)` aceita JSON, mas magic-link e passkey ficam sempre ligados.

```js
const { agent, gateway } = await GatewayAuthAgent.forge({
  certDir: './GatewayAuthAgent/.runtime/mtls-dpop',
  host: 'localhost',
  appBaseUrl: 'http://localhost:5173',
  sessionTtlMs: 15 * 60 * 1000,
});
```

Para desenvolvimento local sem mTLS/DPoP:

```js
const { agent, gateway } = await GatewayAuthAgent.forge({
  security: {
    mtls: false,
    dpop: false,
  },
});

console.log(gateway.mode); // passwordless
```

## Partes forjaveis

Cada parte principal tambem tem `.forge()`:

```js
const auth = require('../GatewayAuthAgent/authMiddleware').forge();
const magicLinkRouter = require('../GatewayAuthAgent/magic-link').forge();
const mtls = require('../GatewayAuthAgent/mTLS').forge();
const secureRuntime = await require('../GatewayAuthAgent/secure-magic-link').forge();
const sessionProof = require('../GatewayAuthAgent/sessionProof').forge();
```

Por padrao:

- `auth.forge()` exige prova de sessao em HTTP, Socket.IO e gRPC.
- `magic-link.forge()` recusa chamadas sem `req.secureSession` e `req.dpop`.
- `mTLS.forge()` usa `requestCert: true`, `rejectUnauthorized: true` e `TLSv1.2`.
- `secure-magic-link.forge()` cria runtime com mTLS, DPoP, anti-replay e binding de sessao.
- `sessionProof.forge()` entrega helpers de binding e validacao com `requireSessionProof: true`.

## HTTP

Depois de consumir o access grant no gateway seguro, use o token somente no mesmo canal mTLS/DPoP:

```js
const { JWT_SECRET } = require('../GatewayAuthAgent/auth');
const authKit = require('../GatewayAuthAgent/authMiddleware').forge();

secureApp.get(
  '/profile',
  secureRuntime.requireMtlsSession({ requireDpop: () => true }),
  authKit.http(JWT_SECRET),
  (req, res) => {
    res.json({
      userId: req.user.userId,
      phone: req.user.phone,
      sessionId: req.user.sid,
      deviceId: req.user.deviceId,
    });
  },
);
```

## WebSocket

O gateway mTLS valida token, sessao e DPoP no handshake:

```js
const socket = io('https://localhost:3443', {
  auth: {
    token,
    sessionId,
    dpop,
    dpopHtu: 'https://localhost:3443/socket.io/',
  },
});
```

O gateway valida:

- certificado cliente da mesma sessao;
- DPoP com `htu` e `htm` corretos;
- `jti` nao reutilizado;
- JWT com `sid`, `deviceId` e `cnf` compativeis com a sessao.

## gRPC

Use as credenciais mTLS do forge e valide metadata antes de executar o handler:

```js
const authKit = require('../GatewayAuthAgent/authMiddleware').forge();
const mtls = require('../GatewayAuthAgent/mTLS').forge();
const { JWT_SECRET } = require('../GatewayAuthAgent/auth');

const credentials = mtls.createGrpcServerCredentials(material);

function secureUnary(call, callback) {
  const user = authKit.verifyGrpcMetadata(call.metadata, JWT_SECRET, {
    session: call.secureSession,
    dpop: call.dpop,
  });

  if (!user) {
    return callback(new Error('Token sem prova de posse valida.'));
  }

  return callback(null, { userId: user.userId, deviceId: user.deviceId });
}
```

O transporte gRPC continua responsavel por preencher `call.secureSession` e `call.dpop` a partir do certificado cliente e da prova DPoP recebida na metadata.

## Defaults

Consulte [DEFAULTS.md](./DEFAULTS.md) para todos os valores padrao de gateway, UI, runtime, transporte e YAML.
