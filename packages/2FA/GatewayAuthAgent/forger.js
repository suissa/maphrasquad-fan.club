const gateway = require('./index');

const PROJECT_NAME = 'Chappie 2FA Passwordless Forger';

const DEFAULT_FORGER_CONFIG = Object.freeze({
  projectName: PROJECT_NAME,
  agentName: 'GatewayAuthAgent',
  host: 'localhost',
  appBaseUrl: 'http://localhost:5173',
  certDir: undefined,
  sessionTtlMs: 15 * 60 * 1000,
  secureOnly: true,
  security: Object.freeze({
    magicLink: true,
    passkey: true,
    mtls: true,
    dpop: true,
    replayRejection: true,
    sessionProof: true,
  }),
  ports: Object.freeze({
    http: 3001,
    mtls: 3443,
  }),
});

function normalizeForgerConfig(config = {}) {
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
    ports: {
      ...DEFAULT_FORGER_CONFIG.ports,
      ...(config.ports || {}),
    },
  };
}

function forger(config = {}) {
  const normalized = normalizeForgerConfig(config);

  function forge(overrides = {}) {
    const nextConfig = normalizeForgerConfig({
      ...normalized,
      ...overrides,
      security: {
        ...normalized.security,
        ...(overrides.security || {}),
      },
      ports: {
        ...normalized.ports,
        ...(overrides.ports || {}),
      },
    });

    return gateway.forge({
      ...nextConfig,
      mtlsHost: nextConfig.host,
    });
  }

  return {
    name: normalized.agentName,
    projectName: PROJECT_NAME,
    config: normalized,
    forge,
    forgeGateway: forge,
  };
}

const GatewayAuthAgent = Object.freeze({
  name: DEFAULT_FORGER_CONFIG.agentName,
  projectName: PROJECT_NAME,
  defaults: DEFAULT_FORGER_CONFIG,
  create: forger,
  async forge(config = {}) {
    const agent = forger(config);
    const forged = await agent.forge();

    agent.gateway = forged;
    return {
      agent,
      gateway: forged,
      forged,
    };
  },
});

module.exports = {
  DEFAULT_FORGER_CONFIG,
  GatewayAuthAgent,
  PROJECT_NAME,
  forger,
  normalizeForgerConfig,
};
