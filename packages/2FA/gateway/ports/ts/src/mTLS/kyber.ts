import {
  createCipheriv,
  createDecipheriv,
  hkdfSync,
  randomBytes,
} from 'node:crypto';
import { createMlKem768 } from 'mlkem';
import { LinearAutoDestroy } from './linearAutoDestroy';

const ALGORITHM = 'ML-KEM-768';
const CIPHER = 'aes-256-gcm';
const DEFAULT_INFO = Buffer.from('allascode:gateway:mTLS:kyber:v1');
const DEFAULT_TTL_MS = 30_000;

let kemInstancePromise: Promise<any>;

export function getKem(): Promise<any> {
  if (!kemInstancePromise) {
    kemInstancePromise = createMlKem768();
  }
  return kemInstancePromise;
}

export function asBuffer(value: any, label: string): Buffer {
  if (Buffer.isBuffer(value)) {
    return value;
  }

  if (value instanceof Uint8Array) {
    return Buffer.from(value);
  }

  if (typeof value === 'string') {
    return Buffer.from(value, 'utf8');
  }

  throw new TypeError(`${label} must be a Buffer, Uint8Array or string`);
}

export function deriveAesKey(sharedSecret: Buffer, salt: Buffer, info: Buffer = DEFAULT_INFO): Buffer {
  return Buffer.from(hkdfSync('sha256', sharedSecret, salt, info, 32));
}

export async function generateKyberKeyPair(options: any = {}): Promise<any> {
  const kem = await getKem();
  const [publicKey, privateKey] = await kem.generateKeyPair();

  return {
    algorithm: ALGORITHM,
    publicKey: Buffer.from(publicKey),
    privateKey: new LinearAutoDestroy(Buffer.from(privateKey), {
      label: 'ML-KEM private key',
      ttlMs: options.privateKeyTtlMs || DEFAULT_TTL_MS,
    }),
  };
}

export async function createKyberEnvelope(publicKey: any, plaintext: any, options: any = {}): Promise<any> {
  const kem = await getKem();
  const [encapsulatedKey, sharedSecret] = await kem.encap(asBuffer(publicKey, 'publicKey'));
  const aad = options.aad ? asBuffer(options.aad, 'aad') : undefined;
  const shared = new LinearAutoDestroy(Buffer.from(sharedSecret), {
    label: 'ML-KEM shared secret',
    ttlMs: options.sharedSecretTtlMs || DEFAULT_TTL_MS,
  });

  return shared.useSync((material) => {
    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const key = deriveAesKey(material, salt, options.info || DEFAULT_INFO);

    try {
      const cipher = createCipheriv(CIPHER, key, iv);
      if (aad) {
        cipher.setAAD(aad);
      }

      const ciphertext = Buffer.concat([
        cipher.update(asBuffer(plaintext, 'plaintext')),
        cipher.final(),
      ]);

      return {
        algorithm: ALGORITHM,
        cipher: CIPHER,
        encapsulatedKey: Buffer.from(encapsulatedKey),
        salt,
        iv,
        tag: cipher.getAuthTag(),
        ciphertext,
      };
    } finally {
      key.fill(0);
    }
  });
}

export async function openKyberEnvelope(privateKey: any, envelope: any, options: any = {}): Promise<any> {
  if (!(privateKey instanceof LinearAutoDestroy)) {
    throw new TypeError('privateKey must be a LinearAutoDestroy instance');
  }

  if (!envelope || envelope.algorithm !== ALGORITHM || envelope.cipher !== CIPHER) {
    throw new TypeError('unsupported Kyber envelope');
  }

  const kem = await getKem();
  const aad = options.aad ? asBuffer(options.aad, 'aad') : undefined;

  return privateKey.use(async (privateKeyMaterial: Buffer) => {
    const sharedSecret = await kem.decap(
      asBuffer(envelope.encapsulatedKey, 'encapsulatedKey'),
      privateKeyMaterial,
    );
    const shared = new LinearAutoDestroy(Buffer.from(sharedSecret), {
      label: 'ML-KEM shared secret',
      ttlMs: options.sharedSecretTtlMs || DEFAULT_TTL_MS,
    });

    return shared.useSync((material) => {
      const key = deriveAesKey(
        material,
        asBuffer(envelope.salt, 'salt'),
        options.info || DEFAULT_INFO,
      );

      try {
        const decipher = createDecipheriv(CIPHER, key, asBuffer(envelope.iv, 'iv'));
        if (aad) {
          decipher.setAAD(aad);
        }
        decipher.setAuthTag(asBuffer(envelope.tag, 'tag'));

        return Buffer.concat([
          decipher.update(asBuffer(envelope.ciphertext, 'ciphertext')),
          decipher.final(),
        ]);
      } finally {
        key.fill(0);
      }
    });
  });
}
