const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createMagicLinkRateLimiter } = require('./rateLimiter');

test('RateLimiter: allows request within limits', () => {
  const limiter = createMagicLinkRateLimiter({
    cooldownMs: 1000,
    maxPerPhone: 3,
    maxPerIp: 5,
  });

  let nextCalled = false;
  const req = { ip: '127.0.0.1', body: { phone: '5511999999999' } };
  const res = {
    headers: {},
    setHeader(name, val) { this.headers[name] = val; },
    status() { return this; },
    json() { return this; },
  };

  limiter(req, res, () => { nextCalled = true; });
  assert.equal(nextCalled, true);
  assert.equal(res.headers['RateLimit-Limit'], 5);
  assert.equal(res.headers['RateLimit-Remaining'], 4);
});

test('RateLimiter: enforces cooldown between requests for same phone', () => {
  const limiter = createMagicLinkRateLimiter({
    cooldownMs: 5000,
    maxPerPhone: 3,
    maxPerIp: 10,
  });

  const req = { ip: '127.0.0.1', body: { phone: '5511999999999' } };
  let statusCode = 200;
  let jsonBody = null;
  const res = {
    headers: {},
    setHeader(name, val) { this.headers[name] = val; },
    status(code) { statusCode = code; return this; },
    json(body) { jsonBody = body; return this; },
  };

  // First call succeeds
  limiter(req, res, () => {});
  assert.equal(statusCode, 200);

  // Immediate second call should hit cooldown (429)
  limiter(req, res, () => { assert.fail('Should not call next() on cooldown'); });
  assert.equal(statusCode, 429);
  assert.match(jsonBody.error, /Aguarde \d+ segundo/);
  assert.ok(res.headers['Retry-After'] > 0);
});

test('RateLimiter: enforces max per phone window', () => {
  const limiter = createMagicLinkRateLimiter({
    cooldownMs: 0, // Sem cooldown para testar o limite total da janela
    windowMs: 10000,
    maxPerPhone: 2,
    maxPerIp: 10,
  });

  const req = { ip: '127.0.0.1', body: { phone: '5511888888888' } };
  let statusCode = 200;
  let jsonBody = null;
  const res = {
    headers: {},
    setHeader(name, val) { this.headers[name] = val; },
    status(code) { statusCode = code; return this; },
    json(body) { jsonBody = body; return this; },
  };

  limiter(req, res, () => {});
  assert.equal(statusCode, 200);

  limiter(req, res, () => {});
  assert.equal(statusCode, 200);

  // 3rd call exceeds maxPerPhone
  limiter(req, res, () => { assert.fail('Should not call next()'); });
  assert.equal(statusCode, 429);
  assert.match(jsonBody.error, /Limite de solicitações para este número atingido/);
});

test('RateLimiter: enforces max per IP window', () => {
  const limiter = createMagicLinkRateLimiter({
    cooldownMs: 0,
    windowMs: 10000,
    maxPerPhone: 10,
    maxPerIp: 2,
  });

  let statusCode = 200;
  let jsonBody = null;
  const res = {
    headers: {},
    setHeader(name, val) { this.headers[name] = val; },
    status(code) { statusCode = code; return this; },
    json(body) { jsonBody = body; return this; },
  };

  // Different phone numbers from the same IP
  limiter({ ip: '10.0.0.1', body: { phone: '5511111111111' } }, res, () => {});
  assert.equal(statusCode, 200);

  limiter({ ip: '10.0.0.1', body: { phone: '5511222222222' } }, res, () => {});
  assert.equal(statusCode, 200);

  limiter({ ip: '10.0.0.1', body: { phone: '5511333333333' } }, res, () => {
    assert.fail('Should not call next()');
  });
  assert.equal(statusCode, 429);
  assert.match(jsonBody.error, /Muitas tentativas a partir deste endereço IP/);
});

test('RateLimiter: can be disabled via options or env', () => {
  const limiter = createMagicLinkRateLimiter({ enabled: false });
  let nextCalled = false;
  limiter({ ip: '127.0.0.1', body: { phone: '5511999999999' } }, {}, () => { nextCalled = true; });
  assert.equal(nextCalled, true);
});
