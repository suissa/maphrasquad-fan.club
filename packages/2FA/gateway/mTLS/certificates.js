require('reflect-metadata');

const fs = require('node:fs/promises');
const path = require('node:path');
const { randomBytes, webcrypto } = require('node:crypto');
const x509 = require('@peculiar/x509');
const { useLinearMaterialAsync } = require('./linearAutoDestroy');

x509.cryptoProvider.set(webcrypto);

const KEY_ALGORITHM = { name: 'ECDSA', namedCurve: 'P-256' };
const SIGNING_ALGORITHM = { name: 'ECDSA', hash: 'SHA-256' };
const DEFAULT_VALID_DAYS = 365;

function notAfterFromDays(days = DEFAULT_VALID_DAYS) {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}

function serialNumber() {
  return randomBytes(16).toString('hex');
}

function toSubject(commonName) {
  if (!commonName || typeof commonName !== 'string') {
    throw new TypeError('commonName is required');
  }

  return `CN=${commonName}`;
}

function normalizePem(value, label) {
  if (!value || typeof value !== 'string') {
    throw new TypeError(`${label} PEM is required`);
  }

  return value.trimEnd() + '\n';
}

function encodePrivateKey(privateKey) {
  return webcrypto.subtle
    .exportKey('pkcs8', privateKey)
    .then((raw) => useLinearMaterialAsync(
      raw,
      { label: 'exported private key material' },
      (material) => x509.PemConverter.encode(material, 'PRIVATE KEY'),
    ));
}

function decodePem(pem) {
  const [raw] = x509.PemConverter.decode(pem);
  if (!raw) {
    throw new Error('PEM material is empty');
  }

  return raw;
}

async function importPrivateKey(pem) {
  return useLinearMaterialAsync(
    decodePem(pem),
    { label: 'imported private key material' },
    (material) => webcrypto.subtle.importKey(
      'pkcs8',
      material,
      KEY_ALGORITHM,
      true,
      ['sign'],
    ),
  );
}

async function generateSigningKeys() {
  return webcrypto.subtle.generateKey(KEY_ALGORITHM, true, ['sign', 'verify']);
}

async function createCertificateAuthority(options = {}) {
  const commonName = options.commonName || 'AllasCode Gateway CA';
  const keys = await generateSigningKeys();
  const cert = await x509.X509CertificateGenerator.createSelfSigned({
    serialNumber: options.serialNumber || serialNumber(),
    name: toSubject(commonName),
    notBefore: options.notBefore || new Date(),
    notAfter: options.notAfter || notAfterFromDays(options.validDays),
    signingAlgorithm: SIGNING_ALGORITHM,
    keys,
    extensions: [
      new x509.BasicConstraintsExtension(true, 0, true),
      new x509.KeyUsagesExtension(
        x509.KeyUsageFlags.keyCertSign | x509.KeyUsageFlags.cRLSign,
        true,
      ),
      await x509.SubjectKeyIdentifierExtension.create(keys.publicKey, false, webcrypto),
    ],
  }, webcrypto);

  return {
    commonName,
    cert: normalizePem(cert.toString('pem'), 'ca.crt'),
    key: normalizePem(await encodePrivateKey(keys.privateKey), 'ca.key'),
    keys,
  };
}

async function createMtlsCertificateBundle(options = {}) {
  const ca = await createCertificateAuthority({
    commonName: options.caCommonName,
    validDays: options.validDays,
  });
  const server = await issueCertificate(ca, {
    commonName: options.serverCommonName || 'localhost',
    type: 'server',
    dnsNames: options.dnsNames || ['localhost'],
    ipAddresses: options.ipAddresses || ['127.0.0.1'],
    validDays: options.validDays,
  });
  const client = await issueCertificate(ca, {
    commonName: options.clientCommonName || 'browser-client',
    type: 'client',
    validDays: options.validDays,
  });

  return { ca, server, client };
}

function subjectAltNames({ dnsNames = [], ipAddresses = [] }) {
  const names = [
    ...dnsNames.map((value) => ({ type: x509.DNS, value })),
    ...ipAddresses.map((value) => ({ type: x509.IP, value })),
  ];

  return names.length > 0 ? [new x509.SubjectAlternativeNameExtension(names)] : [];
}

function keyUsageForType(type) {
  if (type === 'server') {
    return x509.ExtendedKeyUsage.serverAuth;
  }

  if (type === 'client') {
    return x509.ExtendedKeyUsage.clientAuth;
  }

  throw new TypeError('certificate type must be "server" or "client"');
}

async function issueCertificate(ca, options = {}) {
  if (!ca || !ca.cert || !ca.key) {
    throw new TypeError('ca bundle with cert and key is required');
  }

  const commonName = options.commonName || `${options.type || 'client'}.gateway.local`;
  const type = options.type || 'client';
  const keys = await generateSigningKeys();
  const caCert = new x509.X509Certificate(ca.cert);
  const signingKey = ca.keys?.privateKey || await importPrivateKey(ca.key);
  const cert = await x509.X509CertificateGenerator.create({
    serialNumber: options.serialNumber || serialNumber(),
    subject: toSubject(commonName),
    issuer: caCert.subject,
    notBefore: options.notBefore || new Date(),
    notAfter: options.notAfter || notAfterFromDays(options.validDays),
    publicKey: keys.publicKey,
    signingKey,
    signingAlgorithm: SIGNING_ALGORITHM,
    extensions: [
      new x509.BasicConstraintsExtension(false, undefined, true),
      new x509.KeyUsagesExtension(
        x509.KeyUsageFlags.digitalSignature,
        true,
      ),
      new x509.ExtendedKeyUsageExtension([keyUsageForType(type)]),
      ...subjectAltNames(options),
      await x509.SubjectKeyIdentifierExtension.create(keys.publicKey, false, webcrypto),
    ],
  }, webcrypto);

  return {
    commonName,
    type,
    cert: normalizePem(cert.toString('pem'), `${type}.crt`),
    key: normalizePem(await encodePrivateKey(keys.privateKey), `${type}.key`),
    keys,
  };
}

async function writeBundleFile(directory, fileName, value) {
  if (!value) {
    return;
  }

  await fs.writeFile(path.join(directory, fileName), normalizePem(value, fileName), {
    mode: fileName.endsWith('.key') ? 0o600 : 0o644,
  });
}

async function saveCertificateBundle(directory, bundle) {
  await fs.mkdir(directory, { recursive: true });

  await writeBundleFile(directory, 'ca.crt', bundle.ca?.cert);
  await writeBundleFile(directory, 'ca.key', bundle.ca?.key);
  await writeBundleFile(directory, 'server.crt', bundle.server?.cert);
  await writeBundleFile(directory, 'server.key', bundle.server?.key);
  await writeBundleFile(directory, 'client.crt', bundle.client?.cert);
  await writeBundleFile(directory, 'client.key', bundle.client?.key);
}

async function readOptionalFile(directory, fileName) {
  try {
    return normalizePem(await fs.readFile(path.join(directory, fileName), 'utf8'), fileName);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return undefined;
    }

    throw error;
  }
}

async function loadCertificateBundle(directory) {
  const [caCert, caKey, serverCert, serverKey, clientCert, clientKey] = await Promise.all([
    readOptionalFile(directory, 'ca.crt'),
    readOptionalFile(directory, 'ca.key'),
    readOptionalFile(directory, 'server.crt'),
    readOptionalFile(directory, 'server.key'),
    readOptionalFile(directory, 'client.crt'),
    readOptionalFile(directory, 'client.key'),
  ]);

  return {
    ca: caCert || caKey ? { cert: caCert, key: caKey } : undefined,
    server: serverCert || serverKey ? { cert: serverCert, key: serverKey } : undefined,
    client: clientCert || clientKey ? { cert: clientCert, key: clientKey } : undefined,
  };
}

module.exports = {
  createCertificateAuthority,
  createMtlsCertificateBundle,
  issueCertificate,
  loadCertificateBundle,
  saveCertificateBundle,
};
