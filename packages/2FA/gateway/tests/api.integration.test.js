const assert = require('node:assert/strict');
const { test } = require('node:test');
const http = require('node:http');
const { createRouter } = require('../router');
const { createChannelRouter } = require('../api');

function startApp(router) {
  const app = createRouter();
  app.use('/api', router);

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

// Simula o evolution-go real (POST /send/text, header apikey, body { number, text }).
function startMockEvolutionGo() {
  const requests = [];

  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      requests.push({
        method: req.method,
        url: req.url,
        headers: req.headers,
        body: body ? JSON.parse(body) : null,
      });

      if (req.method === 'POST' && req.url === '/send/text') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true }));
      }

      res.writeHead(404);
      return res.end();
    });
  });

  return new Promise((resolve) => {
    server.listen(0, () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        requests,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

test('POST /api/send delivers a whatsapp message to evolution-go in its expected shape', async () => {
  const mockEvolutionGo = await startMockEvolutionGo();
  const app = await startApp(createChannelRouter({
    evolutionGoUrl: mockEvolutionGo.baseUrl,
    evolutionGoApiKey: 'test-evolution-go-key',
  }));

  try {
    const response = await fetch(`${app.baseUrl}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: '+55 15 99195-7645',
        message: 'Seu magic link: http://localhost:5173/?token=abc',
        channel: 'whatsapp',
      }),
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, { sent: true, channel: 'whatsapp', result: { ok: true } });

    assert.equal(mockEvolutionGo.requests.length, 1);
    const evolutionGoRequest = mockEvolutionGo.requests[0];
    assert.equal(evolutionGoRequest.method, 'POST');
    assert.equal(evolutionGoRequest.url, '/send/text');
    assert.equal(evolutionGoRequest.headers.apikey, 'test-evolution-go-key');
    assert.deepEqual(evolutionGoRequest.body, {
      number: '5515991957645',
      text: 'Seu magic link: http://localhost:5173/?token=abc',
    });
  } finally {
    await app.close();
    await mockEvolutionGo.close();
  }
});

test('POST /api/send rejects an unsupported channel without calling evolution-go', async () => {
  const mockEvolutionGo = await startMockEvolutionGo();
  const app = await startApp(createChannelRouter({ evolutionGoUrl: mockEvolutionGo.baseUrl }));

  try {
    const response = await fetch(`${app.baseUrl}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: '5515991957645', message: 'oi', channel: 'sms' }),
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.match(body.error, /Canal "sms" não suportado/);
    assert.equal(mockEvolutionGo.requests.length, 0);
  } finally {
    await app.close();
    await mockEvolutionGo.close();
  }
});

test('POST /api/send returns 400 when id or message is missing', async () => {
  const app = await startApp(createChannelRouter({ evolutionGoUrl: 'http://unused.test' }));

  try {
    const response = await fetch(`${app.baseUrl}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ channel: 'whatsapp' }),
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.match(body.error, /id e message são obrigatórios/);
  } finally {
    await app.close();
  }
});

test('POST /api/send returns 400 when evolution-go itself fails', async () => {
  const failingEvolutionGo = http.createServer((_req, res) => {
    res.writeHead(503);
    res.end();
  });

  await new Promise((resolve) => failingEvolutionGo.listen(0, resolve));
  const { port } = failingEvolutionGo.address();

  const app = await startApp(createChannelRouter({ evolutionGoUrl: `http://127.0.0.1:${port}` }));

  try {
    const response = await fetch(`${app.baseUrl}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: '5515991957645', message: 'oi', channel: 'whatsapp' }),
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.match(body.error, /Falha ao enviar mensagem via evolution-go: HTTP 503/);
  } finally {
    await app.close();
    await new Promise((done) => failingEvolutionGo.close(done));
  }
});
