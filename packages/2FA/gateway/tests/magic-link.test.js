const assert = require('node:assert/strict');
const { test } = require('node:test');
const http = require('node:http');
const { createRouter } = require('../router');

const {
  createChappiePassCallbackPayload,
  normalizeChappiePassRequest,
  createMagicLinkRouter,
  resolvePasskeyOrigin,
} = require('../magic-link');

function startApp(router) {
  const app = createRouter();
  app.use('/magic-link', router);

  const server = http.createServer(app);

  return new Promise((resolve) => {
    server.listen(0, () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

function startAppWithSession(router, secureSession, dpop = { thumbprint: 'dpop-thumbprint-123' }) {
  const app = createRouter();
  app.use((req, _res, next) => {
    req.secureSession = secureSession;
    req.dpop = dpop;
    next();
  });
  app.use('/magic-link', router);

  const server = http.createServer(app);

  return new Promise((resolve) => {
    server.listen(0, () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

test('renders the phone-only entry page', async () => {
  const app = await startApp(createMagicLinkRouter({ sendText: async () => ({ ok: true }) }));

  try {
    const response = await fetch(`${app.baseUrl}/magic-link`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /name="phone"/);
    assert.match(html, />Entrar</);
    assert.doesNotMatch(html, /password/i);
  } finally {
    await app.close();
  }
});

test('creates a signed magic link and sends it to the requested WhatsApp number', async () => {
  const sentMessages = [];
  const app = await startApp(createMagicLinkRouter({
    publicBaseUrl: 'http://app.test',
    sendText: async (payload) => {
      sentMessages.push(payload);
      return { ok: true };
    },
  }));

  try {
    const response = await fetch(`${app.baseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '+55 (99) 91957-645' }),
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.sent, true);
    assert.equal(sentMessages.length, 1);
    assert.equal(sentMessages[0].number, '559991957645');
    assert.match(sentMessages[0].text, /^http:\/\/app\.test\/\?token=/);
    assert.doesNotMatch(sentMessages[0].text, /91957-645/);
  } finally {
    await app.close();
  }
});

test('renders a confirmation page for a valid token with one Confirmar button', async () => {
  let magicLink = '';
  const app = await startApp(createMagicLinkRouter({
    publicBaseUrl: appUrlPlaceholder,
    passkeyPage: 'backend',
    sendText: async ({ text }) => {
      magicLink = text.replace(appUrlPlaceholder, app.baseUrl);
      return { ok: true };
    },
  }));

  try {
    await fetch(`${app.baseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '559991957645' }),
    });

    const response = await fetch(magicLink);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /Toque para Confirmar/);
    assert.equal((html.match(/<button/g) || []).length, 1);
  } finally {
    await app.close();
  }
});

test('renders a custom confirmation page when provided by the caller', async () => {
  let magicLink = '';
  const app = await startApp(createMagicLinkRouter({
    publicBaseUrl: appUrlPlaceholder,
    passkeyPage: 'backend',
    renderConfirmPage: (token) => `<!doctype html><main data-token="${token}">DPoP passkey page</main>`,
    sendText: async ({ text }) => {
      magicLink = text.replace(appUrlPlaceholder, app.baseUrl);
      return { ok: true };
    },
  }));

  try {
    await fetch(`${app.baseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '559991957645' }),
    });

    const response = await fetch(magicLink);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /DPoP passkey page/);
    assert.match(html, /data-token="[^"]+\.[^"]+"/);
  } finally {
    await app.close();
  }
});

test('resolvePasskeyOrigin uses the app (UI) origin in frontend mode, matching where navigator.credentials runs', () => {
  assert.equal(
    resolvePasskeyOrigin({ passkeyPage: 'frontend', origin: 'http://localhost:3001', appBaseUrl: 'http://localhost:5173' }),
    'http://localhost:5173',
  );
});

test('resolvePasskeyOrigin uses the gateway origin in backend mode, matching the server-rendered page', () => {
  assert.equal(
    resolvePasskeyOrigin({ passkeyPage: 'backend', origin: 'http://localhost:3001', appBaseUrl: 'http://localhost:5173' }),
    'http://localhost:3001',
  );
});

test('resolvePasskeyOrigin respects an explicit override regardless of mode', () => {
  assert.equal(
    resolvePasskeyOrigin({
      passkeyPage: 'frontend',
      origin: 'http://localhost:3001',
      appBaseUrl: 'http://localhost:5173',
      passkeyOrigin: 'https://custom.test',
    }),
    'https://custom.test',
  );
});

test('frontend passkey page points the magic link at the UI app base url', async () => {
  const sentMessages = [];
  const app = await startApp(createMagicLinkRouter({
    publicBaseUrl: 'http://gateway.test',
    appBaseUrl: 'http://ui.test',
    sendText: async (payload) => {
      sentMessages.push(payload);
      return { ok: true };
    },
  }));

  try {
    await fetch(`${app.baseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '559991957645' }),
    });

    assert.match(sentMessages[0].text, /^http:\/\/ui\.test\/\?token=/);
    assert.doesNotMatch(sentMessages[0].text, /\/magic-link\/confirm/);
  } finally {
    await app.close();
  }
});

test('first passkey completion starts WhatsApp onboarding and webhook sends privacy notice after the name', async () => {
  const sentMessages = [];
  const app = await startApp(createMagicLinkRouter({
    sendText: async (payload) => {
      sentMessages.push(payload);
      return { ok: true };
    },
  }));

  try {
    const completeResponse = await fetch(`${app.baseUrl}/magic-link/passkey/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '559991957645' }),
    });

    assert.equal(completeResponse.status, 200);
    assert.deepEqual(await completeResponse.json(), { onboarded: false, awaitingName: true });
    assert.equal(sentMessages[0].number, '559991957645');
    assert.equal(sentMessages[0].text, 'Olá, como você gostaria que eu te chamasse?');

    const webhookResponse = await fetch(`${app.baseUrl}/magic-link/whatsapp/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: '559991957645', text: 'Jean' }),
    });

    assert.equal(webhookResponse.status, 200);
    assert.equal(sentMessages[1].number, '559991957645');
    assert.match(sentMessages[1].text, /não pede nenhum dado pessoal/);
    assert.match(sentMessages[1].text, /salvas criptografadas com uma chave que é única sua/);
  } finally {
    await app.close();
  }
});

test('access consume exchanges a one-time access code for the app token', async () => {
  const accessGrants = new Map([[
    'access-123',
    {
      token: 'jwt-token',
      username: 'Jean',
      userId: 'user-1',
      phone: '5515991957645',
      expiresAt: Date.now() + 60_000,
      consumed: false,
    },
  ]]);
  const app = await startApp(createMagicLinkRouter({
    accessGrants,
    sendText: async () => ({ ok: true }),
  }));

  try {
    const response = await fetch(`${app.baseUrl}/magic-link/access/consume`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ access: 'access-123' }),
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, {
      token: 'jwt-token',
      username: 'Jean',
      userId: 'user-1',
    });
    assert.equal(accessGrants.has('access-123'), false);
  } finally {
    await app.close();
  }
});

test('secure access consume requires the same mTLS session that created the grant', async () => {
  const sessionBinding = {
    sessionId: 'session-123',
    deviceId: 'device-123',
    phone: '5515991957645',
    userId: 'user-1',
    username: 'Jean',
    dpopThumbprint: 'dpop-thumbprint-123',
    clientCommonName: 'mtls-dpop-session-session-123',
  };
  const createAccessGrants = () => new Map([[
    'access-bound',
    {
      token: 'jwt-token',
      username: 'Jean',
      userId: 'user-1',
      phone: '5515991957645',
      expiresAt: Date.now() + 60_000,
      consumed: false,
      sessionBinding,
    },
  ]]);

  const unboundApp = await startApp(createMagicLinkRouter({
    accessGrants: createAccessGrants(),
    sendText: async () => ({ ok: true }),
  }));

  try {
    const response = await fetch(`${unboundApp.baseUrl}/magic-link/access/consume`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ access: 'access-bound' }),
    });
    const body = await response.json();

    assert.equal(response.status, 401);
    assert.match(body.error, /sessao mTLS obrigatoria/i);
  } finally {
    await unboundApp.close();
  }

  const boundApp = await startAppWithSession(
    createMagicLinkRouter({
      accessGrants: createAccessGrants(),
      sendText: async () => ({ ok: true }),
    }),
    {
      id: 'session-123',
      deviceId: 'device-123',
      phone: '5515991957645',
      userId: 'user-1',
      username: 'Jean',
      dpopThumbprint: 'dpop-thumbprint-123',
      clientCommonName: 'mtls-dpop-session-session-123',
    },
  );

  try {
    const response = await fetch(`${boundApp.baseUrl}/magic-link/access/consume`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ access: 'access-bound' }),
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, {
      token: 'jwt-token',
      username: 'Jean',
      userId: 'user-1',
      phone: '5515991957645',
      sessionId: 'session-123',
      deviceId: 'device-123',
    });
  } finally {
    await boundApp.close();
  }
});

test('whatsapp webhook queues unauthenticated messages and sends only the auth link first', async () => {
  const sentMessages = [];
  const app = await startApp(createMagicLinkRouter({
    publicBaseUrl: 'http://app.test',
    processWhatsappRequest: async ({ text }) => `processado: ${text}`,
    sendText: async (payload) => {
      sentMessages.push(payload);
      return { ok: true };
    },
  }));

  try {
    const response = await fetch(`${app.baseUrl}/magic-link/whatsapp/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: '5515991957645', text: 'status do pedido' }),
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, { received: true, pendingAuth: true });
    assert.equal(sentMessages.length, 1);
    assert.equal(sentMessages[0].number, '5515991957645');
    assert.match(sentMessages[0].text, /^Confirme sua autenticacao/);
    assert.match(sentMessages[0].text, /http:\/\/app\.test\/\?token=/);
    assert.doesNotMatch(sentMessages[0].text, /processado:/);
  } finally {
    await app.close();
  }
});

test('direct whatsapp webhook processes known users and requests authentication for unknown users', async () => {
  const phone = '5515991957645';
  const users = new Map([[phone, {
    id: 'existing-user',
    phone,
    credentials: [],
    displayName: 'Jean',
    awaitingName: false,
    onboarded: true,
    authenticatedAt: Date.now(),
    pendingRequests: [],
  }]]);
  const sentMessages = [];
  const app = await startApp(createMagicLinkRouter({
    users,
    publicBaseUrl: 'http://app.test',
    processWhatsappRequest: async ({ text }) => `processado: ${text}`,
    sendText: async (payload) => {
      sentMessages.push(payload);
      return { ok: true };
    },
  }));

  try {
    const existingResponse = await fetch(`${app.baseUrl}/magic-link/whatsapp/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: phone, text: 'ver meu estoque' }),
    });
    assert.deepEqual(await existingResponse.json(), { received: true, processed: true });

    const unknownResponse = await fetch(`${app.baseUrl}/magic-link/whatsapp/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: '5511999998888', text: 'consultar pedido' }),
    });
    assert.deepEqual(await unknownResponse.json(), { received: true, pendingAuth: true });

    assert.deepEqual(sentMessages.map(({ number }) => number), [phone, '5511999998888']);
    assert.match(sentMessages[0].text, /^processado: ver meu estoque$/);
    assert.match(sentMessages[1].text, /^Confirme sua autenticacao/);
  } finally {
    await app.close();
  }
});

const appUrlPlaceholder = 'http://app.test';

test('normalizes Chappie Pass callback metadata from a magic-link request body', () => {
  const metadata = normalizeChappiePassRequest({
    site_url: 'https://site.test/page',
    webhook: '/auth/chappie',
    webhook_url: 'https://site.test/auth/chappie',
    listen_url: 'https://site.test/auth/chappie/ABCDEF1234567890ABCDEF',
    session_id: 'ABCDEF1234567890ABCDEF',
  });

  assert.deepEqual(metadata, {
    siteUrl: 'https://site.test',
    webhook: '/auth/chappie',
    webhookUrl: 'https://site.test/auth/chappie',
    listenUrl: 'https://site.test/auth/chappie/ABCDEF1234567890ABCDEF',
    sessionId: 'ABCDEF1234567890ABCDEF',
  });
});

test('creates the Chappie Pass authenticated callback payload', () => {
  assert.deepEqual(
    createChappiePassCallbackPayload({
      sessionId: 'ABCDEF1234567890ABCDEF',
      phone: '5515991957645',
      authenticated: true,
    }),
    {
      session_id: 'ABCDEF1234567890ABCDEF',
      phone: '5515991957645',
      authenticated: true,
    },
  );
});
