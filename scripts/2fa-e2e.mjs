/**
 * maphrasquad-br — teste ponta a ponta do fluxo 2FA sem autenticador do sistema.
 *
 * Simula um autenticador de software (attestation "none", ECDSA P-256) para
 * validar o fluxo completo:
 *   request -> options -> verify (registro) -> onboarding -> perfil publico
 *   request -> options -> verify (autenticacao) na segunda entrada
 *
 * Uso: node scripts/2fa-e2e.mjs [baseUrl] [phone] [alias]
 */
import { createHash, generateKeyPairSync, randomBytes, sign } from 'node:crypto';

const BASE = process.argv[2] || 'http://localhost:8338';
const PHONE = process.argv[3] || '5511990000001';
const ALIAS = process.argv[4] || 'teste2fa';
const ORIGIN = (process.argv[6] || BASE).replace(/\/$/, '');
// 'site' (padrao) fala com a API do Maphra; 'gateway' fala direto com o gateway do 2FA
const TARGET = process.argv[5] === 'gateway' ? 'gateway' : 'site';
const PATH_REQUEST = TARGET === 'gateway' ? '/magic-link/request' : '/api/2fa/request';
const PATH_OPTIONS = TARGET === 'gateway' ? '/magic-link/passkey/options' : '/api/2fa/passkey/options';
const PATH_VERIFY = TARGET === 'gateway' ? '/magic-link/passkey/verify' : '/api/2fa/passkey/verify';

let cookie = '';

function b64url(buf) { return Buffer.from(buf).toString('base64url'); }
function sha256(buf) { return createHash('sha256').update(buf).digest(); }

/* ---------- CBOR minimo (attestation "none" + chave COSE) ---------- */

function cborHead(major, value) {
  if (value < 24) return Buffer.from([(major << 5) | value]);
  if (value < 0x100) return Buffer.from([(major << 5) | 24, value]);
  if (value < 0x10000) { const b = Buffer.alloc(3); b[0] = (major << 5) | 25; b.writeUInt16BE(value, 1); return b; }
  const b = Buffer.alloc(5); b[0] = (major << 5) | 26; b.writeUInt32BE(value, 1); return b;
}

function cborBytes(buf) { return Buffer.concat([cborHead(2, buf.length), buf]); }
function cborText(str) { const b = Buffer.from(str, 'utf8'); return Buffer.concat([cborHead(3, b.length), b]); }
function cborInt(n) { return n >= 0 ? cborHead(0, n) : cborHead(1, -n - 1); }

function cborMap(entries) {
  const parts = [cborHead(5, entries.length)];
  for (const e of entries) parts.push(e[0], e[1]);
  return Buffer.concat(parts);
}

/* ---------- autenticador de software ---------- */

const pair = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
const jwk = pair.publicKey.export({ format: 'jwk' });
const credId = randomBytes(32);
let signCount = 0;

function coseKey() {
  return cborMap([
    [cborInt(1), cborInt(2)],
    [cborInt(3), cborInt(-7)],
    [cborInt(-1), cborInt(1)],
    [cborInt(-2), cborBytes(Buffer.from(jwk.x, 'base64url'))],
    [cborInt(-3), cborBytes(Buffer.from(jwk.y, 'base64url'))]
  ]);
}

function authData(rpId, attested) {
  const count = Buffer.alloc(4);
  count.writeUInt32BE(signCount, 0);
  const flags = attested ? 0x45 : 0x05;
  const head = Buffer.concat([sha256(Buffer.from(rpId)), Buffer.from([flags]), count]);
  if (!attested) return head;
  const len = Buffer.alloc(2);
  len.writeUInt16BE(credId.length, 0);
  return Buffer.concat([head, Buffer.alloc(16), len, credId, coseKey()]);
}

function clientData(type, challenge, origin) {
  const payload = { type: type, challenge: challenge, origin: origin, crossOrigin: false };
  return Buffer.from(JSON.stringify(payload), 'utf8');
}

function registrationCredential(challenge, rpId, origin) {
  const cd = clientData('webauthn.create', challenge, origin);
  const ad = authData(rpId, true);
  const attObj = cborMap([
    [cborText('fmt'), cborText('none')],
    [cborText('attStmt'), cborMap([])],
    [cborText('authData'), cborBytes(ad)]
  ]);
  return {
    id: b64url(credId),
    rawId: b64url(credId),
    type: 'public-key',
    authenticatorAttachment: 'platform',
    clientExtensionResults: {},
    response: { clientDataJSON: b64url(cd), attestationObject: b64url(attObj) }
  };
}

function authenticationCredential(challenge, rpId, origin, userId) {
  const cd = clientData('webauthn.get', challenge, origin);
  const ad = authData(rpId, false);
  signCount += 1;
  const signature = sign('sha256', Buffer.concat([ad, sha256(cd)]), pair.privateKey);
  return {
    id: b64url(credId),
    rawId: b64url(credId),
    type: 'public-key',
    clientExtensionResults: {},
    response: {
      clientDataJSON: b64url(cd),
      authenticatorData: b64url(ad),
      signature: b64url(signature),
      userHandle: b64url(userId)
    }
  };
}

/* ---------- http ---------- */

async function call(method, path, body) {
  const res = await fetch(BASE + path, {
    method: method,
    headers: Object.assign({ 'Content-Type': 'application/json' }, cookie ? { Cookie: cookie } : {}),
    body: body ? JSON.stringify(body) : undefined
  });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  const txt = await res.text();
  let data = {};
  try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { raw: txt }; }
  return { status: res.status, data: data };
}

function fail(step, res) {
  console.error('FALHOU em ' + step + ': HTTP ' + res.status + ' ' + JSON.stringify(res.data));
  process.exit(1);
}

/* ---------- fluxo ---------- */

async function requestLink() {
  const res = await call('POST', PATH_REQUEST, { phone: PHONE, country: 'BR' });
  if (res.status !== 200) fail('request', res);
  const link = res.data.devLink || res.data.link || '';
  const token = link.split('#link=')[1] || '';
  if (!token) fail('request (sem devLink)', res);
  return token;
}

async function options(token) {
  const res = await call('POST', PATH_OPTIONS, { token: token });
  if (res.status !== 200) fail('options', res);
  return res.data;
}

const token = await requestLink();
const first = await options(token);
console.log('modo: ' + first.mode + ' | rp: ' + first.options.rp.id);

const reg = registrationCredential(first.options.challenge, first.options.rp.id, ORIGIN);
const regBody = { token: token, credential: reg };
if (TARGET === 'gateway') regBody.mode = 'register';
const verified = await call('POST', PATH_VERIFY, regBody);
if (verified.status !== 200 || !(verified.data.ok || verified.data.verified)) fail('verify (registro)', verified);
console.log('registro ok | created: ' + verified.data.created + ' | needsAlias: ' + verified.data.needsAlias);

if (TARGET === 'gateway') {
  console.log('gateway ok: registro e autenticacao validados direto no gateway.');
  process.exit(0);
}
const onboard = await call('POST', '/api/profile/onboarding', { alias: ALIAS, country: 'BR' });
if (onboard.status !== 200) fail('onboarding', onboard);
console.log('onboarding ok | rota: ' + onboard.data.route);

const pub = await call('GET', '/api/profiles/' + ALIAS);
if (pub.status !== 200) fail('perfil publico', pub);
console.log('perfil publico ok | nick: ' + pub.data.profile.nick + ' | pais: ' + pub.data.profile.country);

const token2 = await requestLink();
const second = await options(token2);
console.log('modo: ' + second.mode);

const auth = authenticationCredential(
  second.options.challenge,
  second.options.rpId || first.options.rp.id,
  ORIGIN,
  Buffer.from(PHONE, 'utf8')
);
const authBody = { token: token2, credential: auth };
if (TARGET === 'gateway') authBody.mode = 'login';
const authed = await call('POST', PATH_VERIFY, authBody);
if (authed.status !== 200 || !(authed.data.ok || authed.data.verified)) fail('verify (autenticacao)', authed);
console.log('autenticacao ok | needsAlias: ' + authed.data.needsAlias);

console.log('FLUXO 2FA COMPLETO: registro, alias, perfil publico e autenticacao.');
