const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createRouter } = require('../router');
const http = require('node:http');
const { test } = require('node:test');

const {
  createDpopMiddleware,
  jwkThumbprint,
  verifyDpopProof,
} = require('../dpop');

function base64urlJson(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function createProof({
  method = 'POST',
  url = 'https://localhost:3443/magic-link/passkey/options',
  jti = crypto.randomUUID(),
  keyPair = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' }),
} = {}) {
  const jwk = keyPair.publicKey.export({ format: 'jwk' });
  const header = base64urlJson({ typ: 'dpop+jwt', alg: 'ES256', jwk });
  const payload = base64urlJson({
    htm: method,
    htu: url,
    iat: Math.floor(Date.now() / 1000),
    jti,
  });
  const signingInput = `${header}.${payload}`;
  const signature = crypto.sign('sha256', Buffer.from(signingInput), {
    key: keyPair.privateKey,
    dsaEncoding: 'ieee-p1363',
  }).toString('base64url');

  return { proof: `${signingInput}.${signature}`, jwk };
}

function startApp(app) {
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

test('verifyDpopProof accepts a valid ES256 proof and returns the JWK thumbprint', () => {
  const replayStore = new Set();
  const { proof, jwk } = createProof();

  const result = verifyDpopProof({
    proof,
    method: 'POST',
    url: 'https://localhost:3443/magic-link/passkey/options',
    replayStore,
  });

  assert.equal(result.payload.htm, 'POST');
  assert.equal(result.thumbprint, jwkThumbprint(jwk));
  assert.equal(replayStore.size, 1);
});

test('verifyDpopProof rejects replayed proofs', () => {
  const replayStore = new Set();
  const { proof } = createProof({ jti: 'same-jti' });

  verifyDpopProof({
    proof,
    method: 'POST',
    url: 'https://localhost:3443/magic-link/passkey/options',
    replayStore,
  });

  assert.throws(
    () => verifyDpopProof({
      proof,
      method: 'POST',
      url: 'https://localhost:3443/magic-link/passkey/options',
      replayStore,
    }),
    /DPoP proof replayed/,
  );
});

test('verifyDpopProof rejects method and URL mismatches', () => {
  const { proof } = createProof();

  assert.throws(
    () => verifyDpopProof({
      proof,
      method: 'GET',
      url: 'https://localhost:3443/magic-link/passkey/options',
      replayStore: new Set(),
    }),
    /method mismatch/,
  );
  assert.throws(
    () => verifyDpopProof({
      proof,
      method: 'POST',
      url: 'https://localhost:3443/magic-link/passkey/verify',
      replayStore: new Set(),
    }),
    /URL mismatch/,
  );
});

test('createDpopMiddleware can verify the public URL forwarded by the UI proxy', async () => {
  const app = createRouter();
  app.use(createDpopMiddleware({ trustProxyDpopUrl: true }));
  app.post('/internal/session', (req, res) => {
    res.json({ thumbprint: req.dpop.thumbprint });
  });
  const server = await startApp(app);
  const publicUrl = 'http://localhost:5173/secure-magic-link/session';
  const { proof, jwk } = createProof({ url: publicUrl });

  try {
    const response = await fetch(`${server.baseUrl}/internal/session`, {
      method: 'POST',
      headers: {
        DPoP: proof,
        'X-DPoP-HTU': publicUrl,
      },
    });
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.thumbprint, jwkThumbprint(jwk));
  } finally {
    await server.close();
  }
});
