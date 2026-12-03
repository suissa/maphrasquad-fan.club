# @purecore/one-config-4-all

> **One-Config-4-All** — Uma biblioteca ultra-leve, independente e com auto-discovery para gerenciamento centralizado de configurações em Node.js/JavaScript.  
> **Zero dependências externas** (utiliza exclusivamente a standard library nativa do Node.js: `fs` e `path`).

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)]()
[![PureCore](https://img.shields.io/badge/PureCore-Zero--Bloat-blue.svg)]()

---

## 🎯 Por que One-Config-4-All?

No ecossistema JavaScript moderno, configurar uma aplicação frequentemente exige somar múltiplos pacotes pesados:
* `dotenv` (~200KB) para variáveis de ambiente (sempre convertidas para string)
* `js-yaml` (~500KB) para parsear YAML
* Pacotes adicionais para merge profundo, interpolação ou auto-discovery

O **`@purecore/one-config-4-all`** faz parte da suíte **One-*-4-All** da iniciativa **PureCore**:
1. **Zero Dependências:** 0KB de dependências externas. Menos risco de vulnerabilidades e bundle minúsculo.
2. **Auto-Discovery Inteligente:** Varre o projeto e localiza automaticamente arquivos `.env` e `.yml` / `.yaml`, respeitando diretórios ignorados (`node_modules`, `.git`, etc.).
3. **Tipagem Automática:** Converte automaticamente `"3000"` para `3000`, `"true"` para `true`, `"null"` para `null`.
4. **Multi-Formato Unificado:** Lê `.env`, YAML, JSON e `process.env` com mesclagem profunda (*deep merge*).
5. **Standalone Single-Build:** Pode ser instalado via npm ou copiado diretamente (`dist/one-config-4-all.js`) para qualquer projeto sem nenhum outro arquivo necessário.

---

## 📦 Instalação

```bash
npm install @purecore/one-config-4-all
# ou
pnpm add @purecore/one-config-4-all
# ou
bun add @purecore/one-config-4-all
```

---

## 🚀 Como Usar

### 1. Auto-Discovery Automático (Recomendado)

Carrega e unifica automaticamente todas as configurações do projeto:

```javascript
const { loadProjectConfig } = require('@purecore/one-config-4-all');

// Varre o projeto a partir da raiz, carrega todos os .env e .yml/.yaml
const config = loadProjectConfig();

console.log(config.all); // Objeto unificado com tipagem correta
console.log(process.env.PORT); // 3000 (disponível no process.env)
```

### 2. Carregar `.env` com Tipagem Automática

```javascript
const { loadEnv } = require('@purecore/one-config-4-all');

// Carrega .env com auto-casting de tipos
const env = loadEnv('.env');

console.log(env.PORT);       // 3000 (number, não "3000")
console.log(env.ENABLE_LOG); // true (boolean, não "true")
```

### 3. Parser YAML Nativo (Zero Dependências)

```javascript
const { loadYaml } = require('@purecore/one-config-4-all');

const appConfig = loadYaml('./config.yml');
console.log(appConfig.server.port);
```

### 4. Acesso Seguro a Propriedades Aninhadas (`getConfig`)

```javascript
const { getConfig } = require('@purecore/one-config-4-all');

const dbPort = getConfig('database.connection.port', 5432);
```

### 5. ES Modules (ESM) / TypeScript

```typescript
import OneConfig4All, { loadProjectConfig, loadEnv } from '@purecore/one-config-4-all';

const config = loadProjectConfig();
```

---

## 🏛️ A Suíte One-*-4-All (PureCore)

Esta biblioteca faz parte do ecossistema **PureCore**:
* `@purecore/one-config-4-all` — Configuração universal e auto-discovery (Zero-Dep)
* `@purecore/one-api-4-all` — Camada universal de APIs
* E outros módulos da suíte focados em zero-bloat e máxima portabilidade.

---

## 📄 Licença

MIT © [Suissa](https://github.com/suissa)
