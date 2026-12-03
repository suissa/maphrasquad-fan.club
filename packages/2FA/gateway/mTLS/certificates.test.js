const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
require('reflect-metadata');
const {
  ExtendedKeyUsage,
  ExtendedKeyUsageExtension,
  KeyUsageFlags,
  KeyUsagesExtension,
  SubjectAlternativeNameExtension,
  X509Certificate,
} = require('@peculiar/x509');

const {
  createCertificateDeliveryHandler,
  createCertificateAuthority,
  createMtlsCertificateBundle,
  issueCertificate,
  loadCertificateBundle,
  saveCertificateBundle,
} = require('./index');

test('creates a CA and issues server and client certificates with PEM material', async () => {
  const ca = await createCertificateAuthority({ commonName: 'AllasCode Test CA' });
  const server = await issueCertificate(ca, {
    commonName: 'gateway.local',
    type: 'server',
    dnsNames: ['gateway.local', 'localhost'],
    ipAddresses: ['127.0.0.1'],
  });
  const client = await issueCertificate(ca, {
    commonName: 'gateway-client',
    type: 'client',
  });

  assert.match(ca.cert, /-----BEGIN CERTIFICATE-----/);
  assert.match(ca.key, /-----BEGIN PRIVATE KEY-----/);
  assert.match(server.cert, /-----BEGIN CERTIFICATE-----/);
  assert.match(server.key, /-----BEGIN PRIVATE KEY-----/);
  assert.match(client.cert, /-----BEGIN CERTIFICATE-----/);
  assert.match(client.key, /-----BEGIN PRIVATE KEY-----/);

  const serverCert = new X509Certificate(server.cert);
  const clientCert = new X509Certificate(client.cert);
  const serverSan = serverCert.extensions.find(
    (extension) => extension instanceof SubjectAlternativeNameExtension,
  );
  const serverEku = serverCert.extensions.find(
    (extension) => extension instanceof ExtendedKeyUsageExtension,
  );
  const serverKeyUsage = serverCert.extensions.find(
    (extension) => extension instanceof KeyUsagesExtension,
  );
  const clientEku = clientCert.extensions.find(
    (extension) => extension instanceof ExtendedKeyUsageExtension,
  );
  const clientKeyUsage = clientCert.extensions.find(
    (extension) => extension instanceof KeyUsagesExtension,
  );

  assert.equal(serverCert.issuer, 'CN=AllasCode Test CA');
  assert.equal(clientCert.issuer, 'CN=AllasCode Test CA');
  assert.deepEqual(
    serverSan.names.items.map((name) => `${name.type}:${name.value}`).sort(),
    ['dns:gateway.local', 'dns:localhost', 'ip:127.0.0.1'],
  );
  assert.deepEqual(Array.from(serverEku.usages), [ExtendedKeyUsage.serverAuth]);
  assert.deepEqual(Array.from(clientEku.usages), [ExtendedKeyUsage.clientAuth]);
  assert.equal(serverKeyUsage.usages, KeyUsageFlags.digitalSignature);
  assert.equal(clientKeyUsage.usages, KeyUsageFlags.digitalSignature);
});

test('saves and loads certificate bundles from disk', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'allascode-mtls-'));
  const ca = await createCertificateAuthority({ commonName: 'Persisted CA' });
  const server = await issueCertificate(ca, {
    commonName: 'persisted.gateway',
    type: 'server',
    dnsNames: ['persisted.gateway'],
  });

  await saveCertificateBundle(directory, { ca, server });
  const loaded = await loadCertificateBundle(directory);

  assert.equal(loaded.ca.cert, ca.cert);
  assert.equal(loaded.ca.key, ca.key);
  assert.equal(loaded.server.cert, server.cert);
  assert.equal(loaded.server.key, server.key);
});

test('creates a complete mTLS bundle and delivers the client certificate material over HTTP', async () => {
  const bundle = await createMtlsCertificateBundle({
    caCommonName: 'Delivery CA',
    serverCommonName: 'localhost',
    clientCommonName: 'browser-client',
    dnsNames: ['localhost'],
    ipAddresses: ['127.0.0.1'],
  });
  const server = http.createServer(createCertificateDeliveryHandler(bundle));

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/client-bundle.json`);
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.match(payload.ca.cert, /BEGIN CERTIFICATE/);
    assert.match(payload.client.cert, /BEGIN CERTIFICATE/);
    assert.match(payload.client.key, /BEGIN PRIVATE KEY/);
    assert.equal(payload.client.commonName, 'browser-client');
    assert.equal(payload.server.commonName, 'localhost');
    assert.equal(Object.hasOwn(payload.ca, 'key'), false);
    assert.equal(Object.hasOwn(payload.server, 'key'), false);
    assert.equal(Object.hasOwn(payload.client, 'keys'), false);
    assert.equal(Object.hasOwn(payload.server, 'keys'), false);

    const missing = await fetch(`http://127.0.0.1:${port}/missing`);
    assert.equal(missing.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
