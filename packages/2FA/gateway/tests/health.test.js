const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createGatewayApp } = require('../index');

test('GET /health returns ok and system metrics', async () => {
  const { app } = createGatewayApp();
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(typeof body.uptime === 'number');
    assert.ok(typeof body.timestamp === 'number');
    assert.ok(typeof body.db === 'string');

    // Security headers
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(res.headers.get('x-powered-by'), null);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
