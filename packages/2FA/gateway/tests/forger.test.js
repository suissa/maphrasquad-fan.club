const assert = require('node:assert/strict');
const { test } = require('node:test');

test('forger exposes the Chappie project identity and locked passwordless factors', () => {
  const { PROJECT_NAME, normalizeForgerConfig } = require('../forger');
  const config = normalizeForgerConfig({
    security: {
      mtls: false,
      dpop: false,
      magicLink: false,
      passkey: false,
    },
  });

  assert.equal(PROJECT_NAME, 'Chappie 2FA Passwordless Forger');
  assert.equal(config.projectName, PROJECT_NAME);
  assert.equal(config.security.mtls, false);
  assert.equal(config.security.dpop, false);
  assert.equal(config.security.magicLink, true);
  assert.equal(config.security.passkey, true);
});

test('forger wraps gateway behavior as a GatewayAuthAgent', () => {
  const { forger } = require('../forger');
  const agent = forger({
    security: {
      mtls: false,
      dpop: false,
    },
  });

  assert.equal(agent.name, 'GatewayAuthAgent');
  assert.equal(agent.projectName, 'Chappie 2FA Passwordless Forger');
  assert.equal(agent.config.security.magicLink, true);
  assert.equal(agent.config.security.passkey, true);
  assert.equal(agent.config.security.mtls, false);
  assert.equal(agent.config.security.dpop, false);
  assert.equal(typeof agent.forge, 'function');
  assert.equal(typeof agent.forgeGateway, 'function');
});

test('GatewayAuthAgent exposes the preferred static forge pattern', async () => {
  const { GatewayAuthAgent } = require('../forger');
  const { agent, gateway } = await GatewayAuthAgent.forge({
    security: {
      mtls: false,
      dpop: false,
    },
  });

  assert.equal(agent.name, 'GatewayAuthAgent');
  assert.equal(agent.projectName, 'Chappie 2FA Passwordless Forger');
  assert.equal(agent.config.security.magicLink, true);
  assert.equal(agent.config.security.passkey, true);
  assert.equal(agent.gateway, gateway);
  assert.equal(gateway.mode, 'passwordless');
});

test('forger can disable mTLS and DPoP without disabling magic-link or passkey', async () => {
  const { forger } = require('../forger');
  const agent = forger({
    security: {
      mtls: false,
      dpop: false,
    },
  });
  const forged = await agent.forge();

  assert.equal(forged.mode, 'passwordless');
  assert.equal(forged.security.magicLink, true);
  assert.equal(forged.security.passkey, true);
  assert.equal(forged.security.mtls, false);
  assert.equal(forged.security.dpop, false);
  assert.equal(typeof forged.server.listen, 'function');
  assert.equal(forged.mtlsServer, undefined);
});
