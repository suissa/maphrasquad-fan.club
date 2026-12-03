/**
 * @purecore/one-config-4-all v1.0.0
 * **One-Config-4-All** - Uma biblioteca ultra-leve, independente e com auto-discovery para gerenciamento centralizado de configurações em Node.js/JavaScript (Zero Dependencies)
 * 
 * Standalone Single Build - Zero Dependencies
 * Author: suissa
 * License: MIT
 * 
 * Este arquivo é 100% autocontido. Pode ser copiado e utilizado diretamente
 * em qualquer projeto Node.js sem necessidade de outros arquivos ou dependências.
 */

/**
 * @purecore/one-config-4-all
 * Biblioteca ultra-leve, independente e com auto-discovery para gerenciamento
 * centralizado de configurações em Node.js/JavaScript (Zero Dependencies).
 * Utiliza exclusivamente módulos nativos do Node.js (fs, path).
 */

const fs = require('fs');
const path = require('path');

/**
 * Diretórios técnicos que devem ser sempre ignorados na varredura recursiva
 */
const DEFAULT_IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  '.jj',
  '.runtime',
  'dist',
  'build',
  '.cache',
  'coverage',
  '.coverage',
  'temp',
  'tmp',
  '.turbo',
  '.next',
  '.nuxt',
  '.agents'
]);

/**
 * Converte valor em formato string para seu tipo primitivo correspondente
 * @param {string} value 
 * @returns {string|number|boolean|null|undefined}
 */
function parseValue(value) {
  if (typeof value !== 'string') return value;

  const trimmed = value.trim();

  // Preserva strings com aspas
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || 
      (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }

  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed === 'null') return null;
  if (trimmed === 'undefined') return undefined;

  // Numérico (inteiro ou decimal)
  if (!isNaN(Number(trimmed)) && trimmed !== '') {
    return Number(trimmed);
  }

  return trimmed;
}

/**
 * Carrega variáveis de ambiente de um ou mais arquivos .env para o process.env
 * @param {string|string[]} [filePath='.env'] - Caminho ou lista de caminhos do(s) arquivo(s) .env
 * @param {boolean} [override=true] - Se true, substitui variáveis já existentes no process.env
 * @returns {Record<string, string>} Objeto com as variáveis lidas
 */
function loadEnv(filePath = '.env', override = true) {
  if (Array.isArray(filePath)) {
    const combined = {};
    for (const p of filePath) {
      if (p) {
        Object.assign(combined, loadEnv(p, override));
      }
    }
    return combined;
  }

  const result = {};

  try {
    const absolutePath = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(process.cwd(), filePath);

    if (!fs.existsSync(absolutePath)) {
      return result;
    }

    const content = fs.readFileSync(absolutePath, 'utf8');

    content.split(/\r?\n/).forEach((line) => {
      const cleanLine = line.trim();
      if (!cleanLine || cleanLine.startsWith('#')) return;

      const separatorIndex = cleanLine.indexOf('=');
      if (separatorIndex === -1) return;

      const key = cleanLine.substring(0, separatorIndex).trim();
      let value = cleanLine.substring(separatorIndex + 1).trim();

      if ((value.startsWith('"') && value.endsWith('"')) || 
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      result[key] = value;

      if (override || process.env[key] === undefined) {
        process.env[key] = value;
      }
    });

    return result;
  } catch (error) {
    console.error(`[@purecore/one-config-4-all] Erro ao ler .env em ${filePath}:`, error.message);
    return result;
  }
}

/**
 * Converte string YAML simplificada para Objeto JSON (Sem dependências)
 * Suporta: Chave: Valor, Aninhamento (Indentação), Listas escalares e Listas de Objetos
 * @param {string} yamlString
 * @returns {Record<string, any>}
 */
function parseYaml(yamlString) {
  if (!yamlString || typeof yamlString !== 'string') return {};

  const lines = yamlString.split(/\r?\n/);
  const root = {};
  const stack = [{ indent: -1, obj: root }];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Ignora comentários e linhas vazias
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const indent = line.search(/\S/);
    const trimmed = line.trim();

    // Ajusta a pilha baseada na indentação (voltar níveis se necessário)
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }

    const currentParent = stack[stack.length - 1].obj;

    // Item de lista: - valor ou - chave: valor
    if (trimmed.startsWith('- ')) {
      const itemContent = trimmed.substring(2).trim();

      if (!Array.isArray(currentParent)) {
        continue;
      }

      if (itemContent.includes(':') && !itemContent.startsWith('{')) {
        const colonIdx = itemContent.indexOf(':');
        const k = itemContent.substring(0, colonIdx).trim();
        const v = itemContent.substring(colonIdx + 1).trim();
        const newObj = {};
        newObj[k] = v === '' ? {} : parseValue(v);
        currentParent.push(newObj);

        if (v === '') {
          stack.push({ indent: indent + 2, obj: newObj[k] });
        }
      } else {
        currentParent.push(parseValue(itemContent));
      }
      continue;
    }

    // Par Chave: Valor
    const colonIndex = trimmed.indexOf(':');
    if (colonIndex !== -1) {
      const key = trimmed.substring(0, colonIndex).trim();
      let value = trimmed.substring(colonIndex + 1).trim();

      // Remove comentários inline que não estejam dentro de aspas
      if (value.includes('#') && !value.startsWith('"') && !value.startsWith("'")) {
        const commentIdx = value.indexOf('#');
        value = value.substring(0, commentIdx).trim();
      }

      if (value === '') {
        // Verifica se a próxima linha é uma lista (- item)
        let isNextList = false;
        for (let j = i + 1; j < lines.length; j++) {
          const nextLine = lines[j];
          if (!nextLine.trim() || nextLine.trim().startsWith('#')) continue;
          const nextIndent = nextLine.search(/\S/);
          if (nextIndent > indent && nextLine.trim().startsWith('- ')) {
            isNextList = true;
          }
          break;
        }

        const newContainer = isNextList ? [] : {};
        if (Array.isArray(currentParent)) {
          const wrapper = {};
          wrapper[key] = newContainer;
          currentParent.push(wrapper);
        } else {
          currentParent[key] = newContainer;
        }

        stack.push({ indent, obj: newContainer });
      } else {
        const parsedVal = parseValue(value);
        if (Array.isArray(currentParent)) {
          const wrapper = {};
          wrapper[key] = parsedVal;
          currentParent.push(wrapper);
        } else {
          currentParent[key] = parsedVal;
        }
      }
    }
  }

  return root;
}

/**
 * Carrega e analisa arquivo YAML
 * @param {string} filePath 
 * @returns {Record<string, any>|null}
 */
function loadYaml(filePath) {
  try {
    const absolutePath = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(process.cwd(), filePath);

    if (!fs.existsSync(absolutePath)) {
      return null;
    }

    const content = fs.readFileSync(absolutePath, 'utf8');
    return parseYaml(content);
  } catch (error) {
    console.error(`[@purecore/one-config-4-all] Erro ao ler YAML em ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Carrega e analisa arquivo JSON
 * @param {string} filePath 
 * @returns {Record<string, any>|null}
 */
function loadJson(filePath) {
  try {
    const absolutePath = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(process.cwd(), filePath);

    if (!fs.existsSync(absolutePath)) {
      return null;
    }

    const content = fs.readFileSync(absolutePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`[@purecore/one-config-4-all] Erro ao ler JSON em ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Mescla recursivamente múltiplos objetos preservando propriedades aninhadas
 * @param {Record<string, any>} target 
 * @param  {...Record<string, any>} sources 
 * @returns {Record<string, any>}
 */
function deepMerge(target, ...sources) {
  if (!sources.length) return target;
  const source = sources.shift();

  if (source && typeof source === 'object' && !Array.isArray(source)) {
    for (const key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        const sourceVal = source[key];
        if (sourceVal && typeof sourceVal === 'object' && !Array.isArray(sourceVal)) {
          if (!target[key] || typeof target[key] !== 'object' || Array.isArray(target[key])) {
            target[key] = {};
          }
          deepMerge(target[key], sourceVal);
        } else {
          target[key] = sourceVal;
        }
      }
    }
  }

  return deepMerge(target, ...sources);
}

/**
 * Obtém valor de configuração usando notação de ponto (ex: 'app.port')
 * @param {string} keyPath - Caminho separado por pontos (ex: 'database.host')
 * @param {any} [defaultValue=undefined] - Valor padrão caso não encontre
 * @param {Record<string, any>} [source] - Objeto alvo (padrão: global.CONFIG?.all || global.CONFIG)
 * @returns {any}
 */
function getConfig(keyPath, defaultValue = undefined, source = undefined) {
  if (!keyPath || typeof keyPath !== 'string') return defaultValue;

  const target = source || global.CONFIG?.all || global.CONFIG;
  if (!target || typeof target !== 'object') return defaultValue;

  const keys = keyPath.split('.');
  let current = target;

  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return defaultValue;
    }
  }

  return current !== undefined ? current : defaultValue;
}

/**
 * Determina o diretório do projeto subindo 1 nível a partir da pasta do pacote
 * @param {string} [fromDir] - Diretório de referência (padrão: raiz do pacote)
 * @returns {string} Caminho absoluto do diretório do projeto
 */
function resolveProjectRoot(fromDir) {
  let current = fromDir ? path.resolve(fromDir) : __dirname;
  const baseName = path.basename(current);
  if (baseName === 'src' || baseName === 'dist') {
    current = path.resolve(current, '..');
  }

  // Sobe 1 pasta em relação à pasta do pacote
  return path.resolve(current, '..');
}

/**
 * Varre recursivamente todas as pastas dentro do projeto a partir do diretório-alvo,
 * localizando todos os arquivos .env e .yml (excluindo docker-compose e pastas técnicas).
 * 
 * @param {object} [options={}]
 * @param {string} [options.rootDir] - Diretório raiz da varredura (padrão: sobe 1 pasta)
 * @param {Set<string>} [options.ignoredDirs] - Conjunto de nomes de pastas a ignorar
 * @returns {{ rootDir: string, envFiles: string[], yamlFiles: string[] }}
 */
function scanProject(options = {}) {
  const rootDir = options.rootDir ? path.resolve(options.rootDir) : resolveProjectRoot(options.fromDir);
  const ignoredDirs = options.ignoredDirs || DEFAULT_IGNORED_DIRS;

  const envFiles = [];
  const yamlFiles = [];

  function traverse(currentDir) {
    let entries;
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      return;
    }

    // Ordenar entradas para previsibilidade
    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        if (!ignoredDirs.has(entry.name)) {
          traverse(fullPath);
        }
        continue;
      }

      if (!entry.isFile()) continue;

      const fileName = entry.name;
      const lowerName = fileName.toLowerCase();

      // 1. Arquivos .env (ignora templates como .example, .sample)
      const isEnv = (fileName === '.env' || fileName.startsWith('.env.')) &&
        !lowerName.endsWith('.example') &&
        !lowerName.endsWith('.sample') &&
        !lowerName.endsWith('.template') &&
        !lowerName.endsWith('.md');

      if (isEnv) {
        envFiles.push(fullPath);
        continue;
      }

      // 2. Arquivos YAML (.yml e .yaml), excluindo qualquer um com "docker-compose"
      const isYaml = (lowerName.endsWith('.yml') || lowerName.endsWith('.yaml')) &&
        !lowerName.includes('docker-compose');

      if (isYaml) {
        yamlFiles.push(fullPath);
      }
    }
  }

  if (fs.existsSync(rootDir)) {
    traverse(rootDir);
  }

  return { rootDir, envFiles, yamlFiles };
}

/**
 * Varre o projeto (subindo 1 pasta), importa todos os .env, todos os .yml (menos docker-compose)
 * e mescla em um objeto de configuração único centralizado.
 * 
 * @param {object} [options={}]
 * @param {string} [options.rootDir] - Diretório raiz do projeto (padrão: sobe 1 pasta do pacote)
 * @param {Record<string, any>} [options.defaults={}] - Configurações padrão
 * @param {boolean} [options.asGlobal=true] - Se true, registra em global.CONFIG e global.getConfig
 * @param {boolean} [options.overrideEnv=true] - Se true, variáveis de .env sobrescrevem process.env
 * @returns {{ env: NodeJS.ProcessEnv, envLoaded: Record<string, string>, scannedFiles: { rootDir: string, envFiles: string[], yamlFiles: string[] }, yaml: Record<string, any>, all: Record<string, any> }}
 */
function loadProjectConfig(options = {}) {
  const {
    rootDir = undefined,
    defaults = {},
    asGlobal = true,
    overrideEnv = true
  } = options;

  // 1. Executa a varredura subindo 1 pasta
  const scanResult = scanProject({ rootDir, fromDir: options.fromDir });
  const { envFiles, yamlFiles } = scanResult;

  // 2. Carrega todos os arquivos .env encontrados
  const envLoaded = {};
  for (const envFile of envFiles) {
    const loaded = loadEnv(envFile, overrideEnv);
    Object.assign(envLoaded, loaded);
  }

  // 3. Carrega e analisa todos os arquivos .yml encontrados
  // Ordena para que arquivos mais genéricos/principais (como core.yml) sejam lidos antes de arquivos de subpastas
  const sortedYamls = [...yamlFiles].sort((a, b) => {
    const aIsCore = path.basename(a).toLowerCase().includes('core');
    const bIsCore = path.basename(b).toLowerCase().includes('core');
    if (aIsCore && !bIsCore) return -1;
    if (!aIsCore && bIsCore) return 1;
    return a.length - b.length;
  });

  const mergedYamls = {};
  for (const yamlPath of sortedYamls) {
    const parsed = loadYaml(yamlPath);
    if (parsed && typeof parsed === 'object') {
      deepMerge(mergedYamls, parsed);
    }
  }

  // 4. Mescla: defaults <- yamls
  const merged = deepMerge({}, defaults, mergedYamls);

  // 5. Sobrescritas automáticas por variáveis de ambiente
  if (merged.server) {
    if (process.env.PORT) merged.server.port = Number(process.env.PORT);
    if (process.env.UI_ORIGIN) merged.server.uiOrigin = process.env.UI_ORIGIN;
    if (process.env.ORIGIN) merged.server.gatewayOrigin = process.env.ORIGIN;
  }
  if (merged.mtls) {
    if (process.env.MTLS_DPOP_PORT) merged.mtls.port = Number(process.env.MTLS_DPOP_PORT);
    if (process.env.MTLS_DPOP_HOST) merged.mtls.host = process.env.MTLS_DPOP_HOST;
    if (process.env.MTLS_DPOP_CERT_DIR) merged.mtls.certDir = process.env.MTLS_DPOP_CERT_DIR;
  }
  if (merged.magicLink) {
    if (process.env.MAGIC_LINK_SECRET) merged.magicLink.secret = process.env.MAGIC_LINK_SECRET;
    if (process.env.MAGIC_LINK_PASSKEY_PAGE) merged.magicLink.passkeyPage = process.env.MAGIC_LINK_PASSKEY_PAGE;
    if (process.env.RP_ID && merged.magicLink.rp) merged.magicLink.rp.id = process.env.RP_ID;
    if (process.env.MAGIC_LINK_RP_NAME && merged.magicLink.rp) merged.magicLink.rp.name = process.env.MAGIC_LINK_RP_NAME;
  }
  if (merged.channels?.whatsapp) {
    if (process.env.EVOLUTION_GO_URL) merged.channels.whatsapp.url = process.env.EVOLUTION_GO_URL;
    if (process.env.EVOLUTION_GO_API_KEY) merged.channels.whatsapp.apiKey = process.env.EVOLUTION_GO_API_KEY;
  }

  const configResult = {
    env: process.env,
    envLoaded,
    scannedFiles: scanResult,
    yaml: mergedYamls,
    all: merged
  };

  if (asGlobal) {
    global.CONFIG = configResult;
    global.getConfig = (p, d) => getConfig(p, d, global.CONFIG.all);
    global.ONE_CONFIG = configResult;
  }

  return configResult;
}

/**
 * Carrega configurações de arquivos específicos ou delega para varredura automática do projeto
 * @param {object} [options={}]
 * @param {boolean} [options.autoScan=false] - Se true, ativa o auto-discovery no projeto
 * @param {string|string[]|boolean} [options.envPath='.env'] - Caminho(s) do .env ou false
 * @param {string|boolean} [options.yamlPath] - Caminho do YAML específico
 * @param {string|boolean} [options.jsonPath] - Caminho do JSON específico
 * @param {Record<string, any>} [options.defaults={}] - Configurações padrão
 * @param {boolean} [options.asGlobal=true] - Se true, disponibiliza em global.CONFIG
 * @returns {{ env: Record<string, any>, yaml: Record<string, any>|null, json: Record<string, any>|null, all: Record<string, any> }}
 */
function loadConfig(options = {}) {
  // Se explicitamente solicitado autoScan ou se nenhum caminho específico foi passado e scanUp habilitado
  if (options.autoScan) {
    return loadProjectConfig(options);
  }

  const {
    envPath = '.env',
    yamlPath = undefined,
    jsonPath = undefined,
    defaults = {},
    asGlobal = true
  } = options;

  // 1. Carrega variáveis de ambiente
  let envData = {};
  if (envPath !== false) {
    if (typeof envPath === 'string' || Array.isArray(envPath)) {
      envData = loadEnv(envPath);
    }
  }

  // 2. Carrega YAML
  let yamlData = null;
  if (yamlPath && typeof yamlPath === 'string') {
    yamlData = loadYaml(yamlPath);
  } else if (yamlPath === undefined) {
    if (fs.existsSync(path.resolve(process.cwd(), 'config.yml'))) {
      yamlData = loadYaml('config.yml');
    } else if (fs.existsSync(path.resolve(process.cwd(), 'config.yaml'))) {
      yamlData = loadYaml('config.yaml');
    }
  }

  // 3. Carrega JSON
  let jsonData = null;
  if (jsonPath && typeof jsonPath === 'string') {
    jsonData = loadJson(jsonPath);
  } else if (jsonPath === undefined) {
    if (fs.existsSync(path.resolve(process.cwd(), 'config.json'))) {
      jsonData = loadJson('config.json');
    }
  }

  // 4. Mescla: defaults <- yaml <- json
  const merged = deepMerge({}, defaults, yamlData || {}, jsonData || {});

  // 5. Sobrescritas automáticas comuns
  if (merged.server) {
    if (process.env.PORT) merged.server.port = Number(process.env.PORT);
    if (process.env.UI_ORIGIN) merged.server.uiOrigin = process.env.UI_ORIGIN;
    if (process.env.ORIGIN) merged.server.gatewayOrigin = process.env.ORIGIN;
  }
  if (merged.channels?.whatsapp) {
    if (process.env.EVOLUTION_GO_URL) merged.channels.whatsapp.url = process.env.EVOLUTION_GO_URL;
    if (process.env.EVOLUTION_GO_API_KEY) merged.channels.whatsapp.apiKey = process.env.EVOLUTION_GO_API_KEY;
  }

  const configResult = {
    env: process.env,
    envLoaded: envData,
    yaml: yamlData,
    json: jsonData,
    all: merged
  };

  if (asGlobal) {
    global.CONFIG = configResult;
    global.getConfig = (p, d) => getConfig(p, d, global.CONFIG.all);
    global.ONE_CONFIG = configResult;
  }

  return configResult;
}

/**
 * Atalho conveniente para carregar com registro global forçado
 * @param {object} [options={}]
 * @returns {ReturnType<typeof loadProjectConfig>}
 */
function loadGlobalConfig(options = {}) {
  return loadProjectConfig({ ...options, asGlobal: true });
}

// Objeto de exportação principal
const OneConfig4All = {
  scanProject,
  loadProjectConfig,
  resolveProjectRoot,
  loadEnv,
  parseYaml,
  parseValue,
  loadYaml,
  loadJson,
  deepMerge,
  getConfig,
  loadConfig,
  loadGlobalConfig
};

module.exports = OneConfig4All;
module.exports.default = OneConfig4All;


// Execução direta via CLI para inspeção rápida
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  console.log('@purecore/one-config-4-all v1.0.0 (Standalone Build Único)');
  console.log('Zero Dependencies - Auto-discovery ativado.');
  console.log('Funções disponíveis:', Object.keys(OneConfig4All).join(', '));
}

