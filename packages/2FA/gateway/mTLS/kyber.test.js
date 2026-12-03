const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const { test } = require('node:test');

const {
  LinearAutoDestroy,
  createKyberEnvelope,
  generateKyberKeyPair,
  openKyberEnvelope,
  useLinearMaterial,
} = require('./index');

function isZeroized(buffer) {
  return Array.from(buffer).every((byte) => byte === 0);
}

test('LinearAutoDestroy allows one use and zeroizes the original buffer', async () => {
  const raw = Buffer.from('secret-session-key');
  const key = new LinearAutoDestroy(raw, { label: 'test-key' });

  const value = await key.use((material) => Buffer.from(material).toString('utf8'));

  assert.equal(value, 'secret-session-key');
  assert.equal(key.destroyed, true);
  assert.equal(isZeroized(raw), true);
  await assert.rejects(
    () => key.use(() => 'reused'),
    /test-key has already been destroyed/,
  );
});

test('LinearAutoDestroy allows synchronous one-shot use', () => {
  const raw = Buffer.from('sync-session-key');
  const key = new LinearAutoDestroy(raw, { label: 'sync-key' });

  const value = key.useSync((material) => Buffer.from(material).toString('utf8'));

  assert.equal(value, 'sync-session-key');
  assert.equal(key.destroyed, true);
  assert.equal(isZeroized(raw), true);
  assert.throws(
    () => key.useSync(() => 'reused'),
    /sync-key has already been destroyed/,
  );
});

test('useLinearMaterial zeroizes temporary Buffer material after consumption', () => {
  const raw = Buffer.from('temporary-buffer-secret');

  const value = useLinearMaterial(raw, { label: 'temporary-key' }, (material) => (
    Buffer.from(material).toString('utf8')
  ));

  assert.equal(value, 'temporary-buffer-secret');
  assert.equal(isZeroized(raw), true);
});

test('useLinearMaterial can consume strings without exposing reusable buffers', () => {
  const value = useLinearMaterial('temporary-string-secret', { label: 'temporary-string' }, (material) => (
    material.toString('utf8')
  ));

  assert.equal(value, 'temporary-string-secret');
});

test('LinearAutoDestroy destroys unused material after ttl', async () => {
  const raw = Buffer.from('short-lived');
  const key = new LinearAutoDestroy(raw, { label: 'ttl-key', ttlMs: 15 });

  await delay(30);

  assert.equal(key.destroyed, true);
  assert.equal(isZeroized(raw), true);
  await assert.rejects(
    () => key.use(() => 'late'),
    /ttl-key has already been destroyed/,
  );
});

test('LinearAutoDestroy rejects concurrent reuse while a consumer is running', async () => {
  const key = new LinearAutoDestroy(Buffer.from('single-flight'), { label: 'flight-key' });
  const firstUse = key.use(async () => {
    await delay(30);
    return 'done';
  });

  await assert.rejects(
    () => key.use(() => 'second'),
    /flight-key has already been destroyed/,
  );
  assert.equal(await firstUse, 'done');
});

test('encrypts and opens a Kyber ML-KEM envelope with linear private key use', async () => {
  const { algorithm, publicKey, privateKey } = await generateKyberKeyPair();
  const aad = Buffer.from('gateway-mtls-context');

  const envelope = await createKyberEnvelope(
    publicKey,
    Buffer.from('payload protegido por mTLS e Kyber'),
    { aad },
  );
  const plaintext = await openKyberEnvelope(privateKey, envelope, { aad });

  assert.equal(algorithm, 'ML-KEM-768');
  assert.equal(envelope.algorithm, 'ML-KEM-768');
  assert.equal(envelope.cipher, 'aes-256-gcm');
  assert.ok(Buffer.isBuffer(envelope.encapsulatedKey));
  assert.ok(Buffer.isBuffer(envelope.iv));
  assert.ok(Buffer.isBuffer(envelope.tag));
  assert.ok(Buffer.isBuffer(envelope.ciphertext));
  assert.equal(plaintext.toString('utf8'), 'payload protegido por mTLS e Kyber');
  assert.equal(privateKey.destroyed, true);
  await assert.rejects(
    () => openKyberEnvelope(privateKey, envelope, { aad }),
    /ML-KEM private key has already been destroyed/,
  );
});
