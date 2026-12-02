const assert = require('node:assert/strict');
const express = require('express');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

const gateway = require('./index');
const auth = require('./authMiddleware');
const magicLink = require('./magic-link');
const mtls = require('./mTLS');
const secureMagicLink = require('./secure-magic-link');
const sessionProof = require('./sessionProof');

function startRouter(router) {
  const app = express();
  app.use(express.json());
  app.use('/magic-link', router);
  const server = http.createServer(app);

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

test('gateway forge defaults to secure-only mTLS and DPoP mode', async () => {
  const certDir = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-forge-gateway-'));
  const forged = await gateway.forge({ certDir, mtlsHost: 'localhost' });

  try {
    assert.equal(forged.mode, 'secure');
    assert.equal(forged.secureOnly, true);
    assert.equal(forged.security.mtls, true);
    assert.equal(forged.security.dpop, true);
    assert.equal(forged.security.sessionProof, true);
    assert.equal(typeof forged.server.listen, 'function');
    assert.equal(typeof forged.mtlsServer.listen, 'function');
    assert.equal(typeof forged.secureRuntime.verifyTransportSession, 'function');
  } finally {
    forged.secureIo.close();
  }
});

test('gateway parts expose forge helpers with secure defaults', async () => {
  const certDir = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-forge-runtime-'));
  const secureRuntime = await secureMagicLink.forge({ certDir, host: 'localhost' });
  const authKit = auth.forge();
  const mtlsKit = mtls.forge();
  const sessionKit = sessionProof.forge();

  assert.equal(typeof gateway.forge, 'function');
  assert.equal(typeof gateway.createGateway.forge, 'function');
  assert.equal(typeof secureMagicLink.createSecureMagicLinkRuntime.forge, 'function');
  assert.equal(typeof magicLink.createMagicLinkRouter.forge, 'function');
  assert.equal(secureRuntime.forgeConfig.mode, 'secure');
  assert.equal(authKit.requireSessionProof, true);
  assert.equal(sessionKit.requireSessionProof, true);
  assert.equal(mtlsKit.security.rejectUnauthorized, true);
});

test('magic-link forge rejects unbound requests by default', async () => {
  const router = magicLink.forge({
    sendText: async () => ({ ok: true }),
  });
  const app = await startRouter(router);

  try {
    const response = await fetch(`${app.baseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '5515991957645' }),
    });
    const body = await response.json();

    assert.equal(response.status, 401);
    assert.match(body.error, /mTLS.*DPoP/i);
  } finally {
    await app.close();
  }
});
