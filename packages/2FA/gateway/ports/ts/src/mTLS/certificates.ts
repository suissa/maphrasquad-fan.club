import 'reflect-metadata';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { randomBytes, webcrypto } from 'node:crypto';
import * as x509 from '@peculiar/x509';
import { LinearAutoDestroy, useLinearMaterial, useLinearMaterialAsync } from './linearAutoDestroy';

x509.cryptoProvider.set(webcrypto as any);

const KEY_ALGORITHM = { name: 'ECDSA', namedCurve: 'P-256' };
const SIGNING_ALGORITHM = { name: 'ECDSA', hash: 'SHA-256' };
const DEFAULT_VALID_DAYS = 365;

export function notAfterFromDays(days: number = DEFAULT_VALID_DAYS): Date {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}

export function serialNumber(): string {
  return randomBytes(16).toString('hex');
}

export function toSubject(commonName: string): string {
  if (!commonName || typeof commonName !== 'string') {
    throw new TypeError('commonName is required');
  }
  return `CN=${commonName}`;
}

export function normalizePem(value: any, label: string): string {
  if (!value || typeof value !== 'string') {
    throw new TypeError(`${label} PEM is required`);
  }
  return value.trimEnd() + '\n';
}

export function encodePrivateKey(privateKey: any): Promise<string> {
  return (webcrypto as any).subtle
    .exportKey('pkcs8', privateKey)
    .then((raw: any) => useLinearMaterial(
      raw,
      { label: 'exported private key material' },
      (material: any) => x509.PemConverter.encode(material, 'PRIVATE KEY'),
    ));
}

export function decodePem(pem: string): ArrayBuffer {
  const [raw] = x509.PemConverter.decode(pem);
  if (!raw) {
    throw new Error('PEM material is empty');
  }
  return raw;
}

export async function importPrivateKey(pem: string): Promise<any> {
  return useLinearMaterial(
    decodePem(pem),
    { label: 'imported private key material' },
    (material: any) => (webcrypto as any).subtle.importKey(
      'pkcs8',
      material,
      KEY_ALGORITHM,
      true,
      ['sign'],
    ),
  );
}

export async function generateSigningKeys(): Promise<any> {
  return (webcrypto as any).subtle.generateKey(KEY_ALGORITHM, true, ['sign', 'verify']);
}

export async function createCertificateAuthority(options: any = {}): Promise<any> {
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
      await x509.SubjectKeyIdentifierExtension.create(keys.publicKey, false, webcrypto as any),
    ],
  }, webcrypto as any);

  return {
    commonName,
    cert: normalizePem(cert.toString('pem'), 'ca.crt'),
    key: normalizePem(await encodePrivateKey(keys.privateKey), 'ca.key'),
    keys,
  };
}

export async function createMtlsCertificateBundle(options: any = {}): Promise<any> {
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

export function subjectAltNames({ dnsNames = [], ipAddresses = [] }: any): any[] {
  const names = [
    ...dnsNames.map((value: string) => ({ type: x509.DNS, value })),
    ...ipAddresses.map((value: string) => ({ type: x509.IP, value })),
  ];
  return names.length > 0 ? [new x509.SubjectAlternativeNameExtension(names)] : [];
}

export function keyUsageForType(type: string): any {
  if (type === 'server') {
    return x509.ExtendedKeyUsage.serverAuth;
  }
  if (type === 'client') {
    return x509.ExtendedKeyUsage.clientAuth;
  }
  throw new TypeError('certificate type must be "server" or "client"');
}

export async function issueCertificate(ca: any, options: any = {}): Promise<any> {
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
      await x509.SubjectKeyIdentifierExtension.create(keys.publicKey, false, webcrypto as any),
    ],
  }, webcrypto as any);

  return {
    commonName,
    type,
    cert: normalizePem(cert.toString('pem'), `${type}.crt`),
    key: normalizePem(await encodePrivateKey(keys.privateKey), `${type}.key`),
    keys,
  };
}

export async function writeBundleFile(directory: string, fileName: string, value?: string): Promise<void> {
  if (!value) {
    return;
  }
  await fs.writeFile(path.join(directory, fileName), normalizePem(value, fileName), {
    mode: fileName.endsWith('.key') ? 0o600 : 0o644,
  });
}

export async function saveCertificateBundle(directory: string, bundle: any): Promise<void> {
  await fs.mkdir(directory, { recursive: true });

  await writeBundleFile(directory, 'ca.crt', bundle.ca?.cert);
  await writeBundleFile(directory, 'ca.key', bundle.ca?.key);
  await writeBundleFile(directory, 'server.crt', bundle.server?.cert);
  await writeBundleFile(directory, 'server.key', bundle.server?.key);
  await writeBundleFile(directory, 'client.crt', bundle.client?.cert);
  await writeBundleFile(directory, 'client.key', bundle.client?.key);
}

export async function readOptionalFile(directory: string, fileName: string): Promise<string | undefined> {
  try {
    return normalizePem(await fs.readFile(path.join(directory, fileName), 'utf8'), fileName);
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return undefined;
    }
    throw error;
  }
}

export async function loadCertificateBundle(directory: string): Promise<any> {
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
