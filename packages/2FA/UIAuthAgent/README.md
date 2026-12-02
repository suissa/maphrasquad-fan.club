# Chappie 2FA Passwordless Forger - UIAuthAgent

`UIAuthAgent` encapsula a UI React/Vite do fluxo 2FA Passwordless. A UI ficou generica: textos, imagens, classes CSS, parametros de runtime e mensagens visiveis saem de `ui.config.yml`.

## Agent API

O Agent da UI tambem usa `.forge()`.

```js
import { UIAuthAgent } from './forger.js';

const { agent, ui } = await UIAuthAgent.forge();

console.log(agent.projectName);
console.log(ui.mode); // secure-ui
console.log(ui.uiConfig.project.name);
```

Sem configuracao, o modo mais seguro fica ativo. Magic-link e passkey nao podem ser desligados pelo normalizador.

```js
const { agent, ui } = await UIAuthAgent.forge({
  security: {
    mtls: false,
    dpop: false,
    magicLink: false,
    passkey: false,
  },
});

console.log(ui.mode); // passwordless-ui
console.log(ui.security.magicLink); // true
console.log(ui.security.passkey); // true
```

## ui.config.yml

`ui.config.yml` centraliza:

- `project`: nome e descricao.
- `runtime`: URLs, storage keys, parametros de URL, WebRTC, TTS e WhatsApp.
- `assets`: caminhos de imagens.
- `classes`: classes usadas pelos componentes React.
- `states`: nomes de estado visual.
- `auth`: textos da tela de autenticacao.
- `app`: textos, alertas, titulos e logs da experiencia de chamada.

Os componentes usam `uiConfig` via `src/config/uiConfig.runtime.js`, que importa o YAML como texto pelo Vite e aplica `loadUiConfig`.

## Arquivos principais

- `forger.js`: Agent da UI.
- `ui.config.yml`: fonte de configuracao visual/runtime.
- `src/config/uiConfig.js`: parser YAML simples usado nos testes e runtime.
- `src/App.jsx`: experiencia de chamada generica baseada no YAML.
- `src/AuthScreen.jsx`: autenticacao por magic-link/passkey baseada no YAML.

## Comandos

Este subprojeto usa **bun** (`bun.lock`).

```bash
bun install
bun run dev
bun run dev:mtls-dpop
bun run build
bun run lint
bun run test
```

Todos os testes (`.test.jsx` e `.test.mjs`) rodam no Vitest. Teste focado:

```bash
bunx vitest run src/config/uiConfig.test.mjs
```

## Defaults

Todos os valores padrao do Agent e do YAML estao em [../docs/DEFAULTS.md](../docs/DEFAULTS.md).
