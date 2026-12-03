import * as crypto from 'node:crypto';
import { useLinearMaterial } from './mTLS/linearAutoDestroy';

const DEFAULT_CLOCK_TOLERANCE_SECONDS = 60;

function decodeBase64urlJson(value: string, label: string): any {
  try {
    return useLinearMaterial(
      Buffer.from(value, 'base64url'),
      { label: `DPoP ${label}` },
      (material) => JSON.parse(material.toString('utf8')),
    );
  } catch {
    throw new Error(`Invalid DPoP ${label}`);
  }
}

export function normalizeHtu(url: string): string {
  const parsed = new URL(url);
  return `${parsed.origin}${parsed.pathname}`;
}

export function canonicalizeJwk(jwk: any): string {
  if (!jwk || jwk.kty !== 'EC' || jwk.crv !== 'P-256' || !jwk.x || !jwk.y) {
    throw new Error('Invalid DPoP JWK');
  }

  return JSON.stringify({
    crv: jwk.crv,
    kty: jwk.kty,
    x: jwk.x,
    y: jwk.y,
  });
}

export function jwkThumbprint(jwk: any): string {
  return useLinearMaterial(
    canonicalizeJwk(jwk),
    { label: 'DPoP JWK thumbprint material' },
    (material) => crypto
      .createHash('sha256')
      .update(material)
      .digest('base64url'),
  );
}

export interface VerifyDpopProofOptions {
  proof: string | undefined;
  method: string;
  url: string;
  replayStore?: Set<string>;
  now?: number;
  clockToleranceSeconds?: number;
}

export function verifyDpopProof({
  proof,
  method,
  url,
  replayStore = new Set(),
  now = Math.floor(Date.now() / 1000),
  clockToleranceSeconds = DEFAULT_CLOCK_TOLERANCE_SECONDS,
}: VerifyDpopProofOptions) {
  if (!proof || typeof proof !== 'string') {
    throw new Error('Missing DPoP proof');
  }

  const parts = proof.split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid DPoP proof');
  }

  const [encodedHeader, encodedPayload, encodedSignature] = parts;
  const header = decodeBase64urlJson(encodedHeader, 'header');
  const payload = decodeBase64urlJson(encodedPayload, 'payload');

  if (header.typ !== 'dpop+jwt' || header.alg !== 'ES256' || !header.jwk) {
    throw new Error('Invalid DPoP header');
  }

  if (payload.htm !== method.toUpperCase()) {
    throw new Error('DPoP method mismatch');
  }

  if (payload.htu !== normalizeHtu(url)) {
    throw new Error('DPoP URL mismatch');
  }

  if (!payload.jti || replayStore.has(payload.jti)) {
    throw new Error('DPoP proof replayed');
  }

  if (!Number.isInteger(payload.iat) || Math.abs(now - payload.iat) > clockToleranceSeconds) {
    throw new Error('DPoP proof expired');
  }

  const publicKey = crypto.createPublicKey({ key: header.jwk, format: 'jwk' });
  const verified = useLinearMaterial(
    `${encodedHeader}.${encodedPayload}`,
    { label: 'DPoP signing input' },
    (signingInput) => useLinearMaterial(
      Buffer.from(encodedSignature, 'base64url'),
      { label: 'DPoP signature' },
      (signature) => crypto.verify(
        'sha256',
        signingInput,
        { key: publicKey, dsaEncoding: 'ieee-p1363' },
        signature,
      ),
    ),
  );

  if (!verified) {
    throw new Error('Invalid DPoP signature');
  }

  replayStore.add(payload.jti);
  return {
    header,
    payload,
    thumbprint: jwkThumbprint(header.jwk),
  };
}

export function resolveRequestUrl(req: any, { trustProxyDpopUrl = false } = {}): string {
  if (trustProxyDpopUrl && req.get('x-dpop-htu')) {
    return req.get('x-dpop-htu');
  }

  const protocol = req.protocol || (req.socket?.encrypted ? 'https' : 'http');
  const host = req.get('host');
  const path = (req.originalUrl || req.url).split('?')[0];
  return `${protocol}://${host}${path}`;
}

export function verifyDpopRequest(req: any, options: any = {}) {
  return verifyDpopProof({
    proof: req.get('dpop'),
    method: req.method,
    url: resolveRequestUrl(req, options),
    replayStore: options.replayStore,
    now: options.now,
    clockToleranceSeconds: options.clockToleranceSeconds,
  });
}

export function createDpopMiddleware(options: any = {}) {
  const replayStore = options.replayStore || new Set<string>();

  return (req: any, res: any, next: any) => {
    try {
      const result = verifyDpopRequest(req, {
        ...options,
        replayStore,
      });
      req.dpop = result;
      return next();
    } catch (error: any) {
      return res.status(401).json({ error: error.message });
    }
  };
}
