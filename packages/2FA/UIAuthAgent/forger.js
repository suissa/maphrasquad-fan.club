import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadUiConfig } from './src/config/uiConfig.js';

export const PROJECT_NAME = 'Chappie 2FA Passwordless Forger';

export const DEFAULT_FORGER_CONFIG = Object.freeze({
  projectName: PROJECT_NAME,
  agentName: 'UIAuthAgent',
  configPath: './ui.config.yml',
  secureOnly: true,
  security: Object.freeze({
    magicLink: true,
    passkey: true,
    mtls: true,
    dpop: true,
    replayRejection: true,
    sessionProof: true,
  }),
});

const moduleDir = dirname(fileURLToPath(import.meta.url));

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function deepMerge(base, override) {
  const output = { ...base };

  for (const [key, value] of Object.entries(override || {})) {
    if (isPlainObject(value) && isPlainObject(output[key])) {
      output[key] = deepMerge(output[key], value);
    } else {
      output[key] = value;
    }
  }

  return output;
}

export function normalizeForgerConfig(config = {}) {
  return {
    ...DEFAULT_FORGER_CONFIG,
    ...config,
    projectName: PROJECT_NAME,
    agentName: config.agentName || DEFAULT_FORGER_CONFIG.agentName,
    security: {
      ...DEFAULT_FORGER_CONFIG.security,
      ...(config.security || {}),
      magicLink: true,
      passkey: true,
    },
  };
}

function loadConfigFile(configPath) {
  return loadUiConfig(readFileSync(resolve(moduleDir, configPath), 'utf8'));
}

export function forger(config = {}) {
  const normalized = normalizeForgerConfig(config);

  function forge(overrides = {}) {
    const nextConfig = normalizeForgerConfig(deepMerge(normalized, overrides));
    const fileConfig = loadConfigFile(nextConfig.configPath);
    const uiConfig = deepMerge(fileConfig, nextConfig.ui || {});

    return {
      name: nextConfig.agentName,
      projectName: PROJECT_NAME,
      mode: nextConfig.security.mtls && nextConfig.security.dpop ? 'secure-ui' : 'passwordless-ui',
      secureOnly: nextConfig.secureOnly,
      security: nextConfig.security,
      uiConfig,
    };
  }

  return {
    name: normalized.agentName,
    projectName: PROJECT_NAME,
    config: normalized,
    forge,
  };
}

export const UIAuthAgent = Object.freeze({
  name: DEFAULT_FORGER_CONFIG.agentName,
  projectName: PROJECT_NAME,
  defaults: DEFAULT_FORGER_CONFIG,
  create: forger,
  async forge(config = {}) {
    const agent = forger(config);
    const forged = agent.forge();

    agent.ui = forged;
    return {
      agent,
      ui: forged,
      forged,
    };
  },
});
