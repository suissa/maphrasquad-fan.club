const encoder = new TextEncoder();
let keyPairPromise;

function getCrypto() {
  const cryptoObject = globalThis.crypto;
  if (!cryptoObject?.subtle) {
    throw new Error('WebCrypto indisponivel para gerar DPoP.');
  }

  return cryptoObject;
}

function base64url(input) {
  const bytes = input instanceof ArrayBuffer ? new Uint8Array(input) : input;
  let binary = '';

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64urlJson(value) {
  return base64url(encoder.encode(JSON.stringify(value)));
}

export async function getDpopKeyPair() {
  if (!keyPairPromise) {
    keyPairPromise = getCrypto().subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify'],
    );
  }

  return keyPairPromise;
}

export async function createDpopProof(url, method = 'POST') {
  const cryptoObject = getCrypto();
  const keyPair = await getDpopKeyPair();
  const publicJwk = await cryptoObject.subtle.exportKey('jwk', keyPair.publicKey);
  delete publicJwk.key_ops;
  delete publicJwk.ext;

  const target = new URL(url, window.location.href);
  const header = {
    typ: 'dpop+jwt',
    alg: 'ES256',
    jwk: publicJwk,
  };
  const payload = {
    htm: method.toUpperCase(),
    htu: `${target.origin}${target.pathname}`,
    iat: Math.floor(Date.now() / 1000),
    jti: cryptoObject.randomUUID(),
  };
  const signingInput = `${base64urlJson(header)}.${base64urlJson(payload)}`;
  const signature = await cryptoObject.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    keyPair.privateKey,
    encoder.encode(signingInput),
  );

  return `${signingInput}.${base64url(signature)}`;
}

export async function dpopFetchJson(url, body = {}, options = {}) {
  const method = options.method || 'POST';
  const response = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      DPoP: await createDpopProof(url, method),
      ...(options.headers || {}),
    },
    body: method === 'GET' ? undefined : JSON.stringify(body),
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || 'Falha na chamada protegida por DPoP.');
  }

  return payload;
}
