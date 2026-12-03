const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createRouter } = require('./index');

test('PureNodeRouter: handles GET, POST with params and body without express', async () => {
  const router = createRouter();

  router.get('/hello/:name', (req, res) => {
    res.json({ message: `Hello ${req.params.name}`, query: req.query });
  });

  router.post('/echo', (req, res) => {
    res.status(201).json({ received: req.body });
  });

  const server = http.createServer(router);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Test GET with param and query
    const res1 = await fetch(`${baseUrl}/hello/Chappie?role=admin`);
    assert.equal(res1.status, 200);
    const body1 = await res1.json();
    assert.equal(body1.message, 'Hello Chappie');
    assert.equal(body1.query.role, 'admin');

    // 2. Test POST with json body
    const res2 = await fetch(`${baseUrl}/echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '5511999998888', active: true }),
    });
    assert.equal(res2.status, 201);
    const body2 = await res2.json();
    assert.equal(body2.received.phone, '5511999998888');
    assert.equal(body2.received.active, true);

    // 3. Test 404 for unknown route
    const res3 = await fetch(`${baseUrl}/not-found`);
    assert.equal(res3.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('PureNodeRouter: loads declarative routes from YAML with MyChappieSentinel decorator and middlewares', async () => {
  const context = {
    gateway: {
      healthHandler: (_req, res) => res.json({ status: 'healthy', uptime: 100 }),
    },
    auth: {
      login: (req, res) => res.json({ user: req.body.username, token: 'fake_jwt_123' }),
    },
    mockMiddleware: (req, res, next) => {
      req.headers['x-custom-guard'] = 'passed';
      next();
    },
  };

  const router = createRouter();
  router.loadFromYaml(null, context);

  const server = http.createServer(router);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'healthy');

    // Verify MyChappieSentinel security headers applied
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.ok(res.headers.get('x-response-time'));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
