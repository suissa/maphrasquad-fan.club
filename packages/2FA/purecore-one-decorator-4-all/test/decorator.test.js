const { test } = require('node:test');
const assert = require('node:assert/strict');
const decorators = require('../dist/index.js');

test('@purecore/one-decorator-4-all: exports all guards and presets', () => {
  assert.equal(typeof decorators.createHandlerDecorator, 'function');
  assert.equal(typeof decorators.wrapHandler, 'function');
  assert.equal(typeof decorators.HelmetGuard, 'function');
  assert.equal(typeof decorators.CSPGuard, 'function');
  assert.equal(typeof decorators.HSTSGuard, 'function');
  assert.equal(typeof decorators.CORSGuard, 'function');
  assert.equal(typeof decorators.PerformanceTimer, 'function');
  assert.equal(typeof decorators.CatchHttpErrors, 'function');
  assert.equal(typeof decorators.MyChappieSentinel, 'function');
});

test('MyChappieSentinel: applies security headers, CORS and response time to pure Node handler', async () => {
  const headers = {};
  const req = { method: 'GET', url: '/test', secure: true, headers: { origin: 'http://localhost:5173' } };
  const res = {
    statusCode: 200,
    setHeader(key, val) { headers[key.toLowerCase()] = val; },
    removeHeader(key) { delete headers[key.toLowerCase()]; },
    status(code) { this.statusCode = code; return this; },
    json(data) { this.body = data; },
  };

  const baseHandler = async (req, res) => {
    res.json({ ok: true });
  };

  const decoratedHandler = decorators.MyChappieSentinel(baseHandler);
  await decoratedHandler(req, res);

  assert.equal(headers['x-content-type-options'], 'nosniff');
  assert.equal(headers['x-frame-options'], 'SAMEORIGIN');
  assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin');
  assert.equal(headers['x-xss-protection'], '0');
  assert.equal(headers['strict-transport-security'], 'max-age=31536000; includeSubDomains');
  assert.equal(headers['access-control-allow-origin'], '*');
  assert.ok(headers['x-response-time']);
  assert.equal(res.body.ok, true);
});

test('CatchHttpErrors: handles thrown errors gracefully without crashing process', async () => {
  const req = { method: 'POST', url: '/fail' };
  let statusCode = 200;
  let jsonBody = null;
  const res = {
    setHeader() {},
    status(code) { statusCode = code; return this; },
    json(data) { jsonBody = data; },
  };

  const faultyHandler = async () => {
    const err = new Error('Invalid telephone format');
    err.statusCode = 400;
    throw err;
  };

  const protectedHandler = decorators.CatchHttpErrors()(faultyHandler);
  await protectedHandler(req, res);

  assert.equal(statusCode, 400);
  assert.equal(jsonBody.error, 'Invalid telephone format');
});
