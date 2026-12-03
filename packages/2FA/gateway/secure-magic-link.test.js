const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createRouter } = require('./router');
const fs = require('node:fs/promises');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

const { jwkThumbprint } = require('./dpop');
const { createSecureMagicLinkRuntime, sessionCommonName } = require('./secure-magic-link');

function base64urlJson(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function createProof({
  method = 'POST',
  url,
  jti = crypto.randomUUID(),
  keyPair,
}) {
  const pair = keyPair || crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const jwk = pair.publicKey.export({ format: 'jwk' });
  const header = base64urlJson({ typ: 'dpop+jwt', alg: 'ES256', jwk });
  const payload = base64urlJson({
    htm: method,
    htu: url,
    iat: Math.floor(Date.now() / 1000),
    jti,
  });
  const signingInput = `${header}.${payload}`;
  const signature = crypto.sign('sha256', Buffer.from(signingInput), {
    key: pair.privateKey,
    dsaEncoding: 'ieee-p1363',
  }).toString('base64url');

  return `${signingInput}.${signature}`;
}

function startHttp(app) {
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

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, 'localhost', () => {
      const { port } = server.address();
      resolve({
        baseUrl: `https://localhost:${port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

function httpsJson(url, { body, headers, ca, cert, key }) {
  const payload = JSON.stringify(body || {});

  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: 'POST',
      ca,
      cert,
      key,
      servername: 'localhost',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        ...headers,
      },
    }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          json: () => JSON.parse(data),
        });
      });
    });

    req.on('error', reject);
    req.end(payload);
  });
}

test('secure magic-link runtime issues a session-bound client certificate', async () => {
  const certDir = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-secure-magic-link-'));
  const runtime = await createSecureMagicLinkRuntime({ certDir });
  const keyPair = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const publicUrl = 'http://localhost:5173/secure-magic-link/session';
  const app = createRouter();

  app.post('/secure-magic-link/session', runtime.sessionHandler);
  const server = await startHttp(app);

  try {
    const response = await fetch(`${server.baseUrl}/secure-magic-link/session`, {
      method: 'POST',
      headers: {
        DPoP: createProof({ url: publicUrl, keyPair }),
        'X-DPoP-HTU': publicUrl,
      },
    });
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.client.commonName, sessionCommonName(payload.sessionId));
    assert.match(payload.client.cert, /BEGIN CERTIFICATE/);
    assert.match(payload.client.key, /BEGIN PRIVATE KEY/);
    assert.match(payload.ca.cert, /BEGIN CERTIFICATE/);
    assert.equal(runtime.sessions.has(payload.sessionId), true);
    const session = runtime.sessions.get(payload.sessionId);
    assert.equal(Object.hasOwn(session.client, 'key'), false);
    assert.equal(Object.hasOwn(session.client, 'keys'), false);
  } finally {
    await server.close();
  }
});

test('secure magic-link runtime accepts DPoP over a real mTLS request', async () => {
  const certDir = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-secure-mtls-'));
  const runtime = await createSecureMagicLinkRuntime({ certDir });
  const keyPair = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const sessions = runtime.sessions;
  const sessionApp = createRouter();

  sessionApp.post('/secure-magic-link/session', runtime.sessionHandler);
  const sessionServer = await startHttp(sessionApp);
  const sessionPublicUrl = 'http://localhost:5173/secure-magic-link/session';

  const sessionResponse = await fetch(`${sessionServer.baseUrl}/secure-magic-link/session`, {
    method: 'POST',
    headers: {
      DPoP: createProof({ url: sessionPublicUrl, keyPair }),
      'X-DPoP-HTU': sessionPublicUrl,
    },
  });
  const issued = await sessionResponse.json();

  const protectedApp = createRouter();
  protectedApp.post('/magic-link/request', runtime.requireMtlsSession(), (req, res) => {
    res.json({ ok: true, sessionId: req.secureSession.id });
  });

  const mtlsServer = runtime.createMtlsServer(protectedApp);
  const mtls = await listen(mtlsServer);
  const publicRequestUrl = 'http://localhost:5173/secure-magic-link/request';

  try {
    assert.equal(sessions.size, 1);

    const response = await httpsJson(`${mtls.baseUrl}/magic-link/request`, {
      body: { phone: '5515991957645' },
      ca: issued.ca.cert,
      cert: issued.client.cert,
      key: issued.client.key,
      headers: {
        DPoP: createProof({ url: publicRequestUrl, keyPair }),
        'X-DPoP-HTU': publicRequestUrl,
        'X-MTLS-DPOP-Session': issued.sessionId,
      },
    });
    const payload = response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(payload, { ok: true, sessionId: issued.sessionId });
  } finally {
    await mtls.close();
    await sessionServer.close();
  }
});

test('secure magic-link runtime rejects replayed DPoP proofs across gateway transports', async () => {
  const certDir = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-secure-transport-'));
  const runtime = await createSecureMagicLinkRuntime({ certDir });
  const keyPair = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const jwk = keyPair.publicKey.export({ format: 'jwk' });
  const session = {
    id: 'session-transport-123',
    clientCommonName: sessionCommonName('session-transport-123'),
    dpopThumbprint: jwkThumbprint(jwk),
    replayStore: new Set(),
    expiresAt: Date.now() + 60_000,
  };
  const publicWebSocketUrl = 'https://localhost:3443/socket.io/';
  const proof = createProof({
    method: 'GET',
    url: publicWebSocketUrl,
    keyPair,
    jti: 'same-transport-jti',
  });

  runtime.sessions.set(session.id, session);

  const accepted = runtime.verifyTransportSession({
    clientAuthorized: true,
    peerCommonName: session.clientCommonName,
    sessionId: session.id,
    dpopProof: proof,
    method: 'GET',
    url: publicWebSocketUrl,
  });

  assert.equal(accepted.session.id, session.id);
  assert.throws(
    () => runtime.verifyTransportSession({
      clientAuthorized: true,
      peerCommonName: session.clientCommonName,
      sessionId: session.id,
      dpopProof: proof,
      method: 'GET',
      url: publicWebSocketUrl,
    }),
    /DPoP proof replayed/,
  );
});
