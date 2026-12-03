const assert = require('node:assert/strict');
const { createRouter } = require('./router');
const http = require('node:http');
const jwt = require('jsonwebtoken');
const { test } = require('node:test');
const grpc = require('@grpc/grpc-js');

const {
  bindSecureSessionToUser,
  createSessionBoundClaims,
  verifySessionBoundClaims,
} = require('./sessionProof');
const {
  verifyGrpcMetadata,
  verifySocketToken,
} = require('./authMiddleware');

const JWT_SECRET = 'session-proof-test-secret';

function startAuthApp(router) {
  const app = createRouter();
  app.use('/auth', router);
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

function createBoundSession(overrides = {}) {
  const session = {
    id: 'session-123',
    clientCommonName: 'mtls-dpop-session-session-123',
    dpopThumbprint: 'dpop-thumbprint-123',
    replayStore: new Set(),
    ...overrides,
  };

  bindSecureSessionToUser({
    session,
    user: {
      id: 'user-1',
      phone: '5515991957645',
      displayName: 'Jean',
    },
  });

  return session;
}

test('bindSecureSessionToUser correlates the mTLS session with device, phone and user', () => {
  const session = createBoundSession();

  assert.equal(session.phone, '5515991957645');
  assert.equal(session.userId, 'user-1');
  assert.equal(session.username, 'Jean');
  assert.match(session.deviceId, /^[A-Za-z0-9_-]{43}$/);
});

test('verifySessionBoundClaims accepts only the same mTLS session and DPoP key', () => {
  const session = createBoundSession();
  const claims = createSessionBoundClaims({
    user: { id: 'user-1', phone: '5515991957645', displayName: 'Jean' },
    session,
  });

  assert.doesNotThrow(() => verifySessionBoundClaims(claims, {
    session,
    dpop: { thumbprint: 'dpop-thumbprint-123' },
  }));

  assert.throws(
    () => verifySessionBoundClaims(claims, {
      session: { ...session, id: 'other-session' },
      dpop: { thumbprint: 'dpop-thumbprint-123' },
    }),
    /sessao mTLS diferente/i,
  );
  assert.throws(
    () => verifySessionBoundClaims(claims, {
      session,
      dpop: { thumbprint: 'other-thumbprint' },
    }),
    /DPoP nao corresponde/i,
  );
});

test('Socket.IO token verifier enforces session-bound proof of possession', () => {
  const session = createBoundSession();
  const token = jwt.sign(
    createSessionBoundClaims({
      user: { id: 'user-1', phone: '5515991957645', displayName: 'Jean' },
      session,
    }),
    JWT_SECRET,
    { expiresIn: '1h' },
  );

  const accepted = verifySocketToken(token, JWT_SECRET, {
    session,
    dpop: { thumbprint: 'dpop-thumbprint-123' },
  });
  const looseToken = verifySocketToken(token, JWT_SECRET);
  const rejected = verifySocketToken(token, JWT_SECRET, {
    session: { ...session, id: 'other-session' },
    dpop: { thumbprint: 'dpop-thumbprint-123' },
  });

  assert.equal(accepted.userId, 'user-1');
  assert.equal(accepted.sid, 'session-123');
  assert.equal(looseToken, null);
  assert.equal(rejected, null);
});

test('gRPC metadata verifier enforces the same session-bound proof of possession', () => {
  const session = createBoundSession();
  const token = jwt.sign(
    createSessionBoundClaims({
      user: { id: 'user-1', phone: '5515991957645', displayName: 'Jean' },
      session,
    }),
    JWT_SECRET,
    { expiresIn: '1h' },
  );
  const metadata = new grpc.Metadata();
  metadata.set('authorization', `Bearer ${token}`);

  const accepted = verifyGrpcMetadata(metadata, JWT_SECRET, {
    session,
    dpop: { thumbprint: 'dpop-thumbprint-123' },
  });
  const rejected = verifyGrpcMetadata(metadata, JWT_SECRET, {
    session,
    dpop: { thumbprint: 'other-thumbprint' },
  });

  assert.equal(accepted.userId, 'user-1');
  assert.equal(accepted.deviceId, session.deviceId);
  assert.equal(rejected, null);
});

test('legacy HTTP /auth/me rejects a session-bound token without mTLS proof', async () => {
  const { router, JWT_SECRET: realJwtSecret } = require('./auth');
  const session = createBoundSession();
  const token = jwt.sign(
    createSessionBoundClaims({
      user: { id: 'user-1', phone: '5515991957645', displayName: 'Jean' },
      session,
    }),
    realJwtSecret,
    { expiresIn: '1h' },
  );
  const app = await startAuthApp(router);

  try {
    const response = await fetch(`${app.baseUrl}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await response.json();

    assert.equal(response.status, 401);
    assert.match(body.error, /mTLS/i);
  } finally {
    await app.close();
  }
});
