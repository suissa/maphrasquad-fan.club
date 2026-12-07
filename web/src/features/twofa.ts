/**
 * Fluxo 2FA passwordless (WhatsApp -> magic link -> passkey) e WebAuthn nativo.
 *
 * Cobre extracao de token tanto de `?token=` (gateway) quanto de `#link=`
 * (nativo) ou de link/token colado manualmente, limpando a URL em seguida
 * com `history.replaceState`.
 */
import type {
  CountryCode,
  MagicLinkToken,
  PhoneNumber,
  TwoFaPasskeyMode,
  UserAlias,
  WebAuthnCreationOptionsJSON,
  WebAuthnCredentialPayload,
  WebAuthnDescriptorJSON,
  WebAuthnRequestOptionsJSON,
} from '../types/domain.js';

export type TwoFaErrorCode =
  | 'no_token'
  | 'link_expired'
  | 'link_used'
  | 'link_invalid'
  | 'passkey_cancelled'
  | 'passkey_unsupported'
  | 'unknown';

export class PasskeyCeremonyError extends Error {
  readonly code: TwoFaErrorCode;

  constructor(code: TwoFaErrorCode, message: string) {
    super(message);
    this.name = 'PasskeyCeremonyError';
    this.code = code;
  }
}

const TOKEN_RE = /^[A-Za-z0-9._-]{8,512}$/;

/** Teto da cerimônia: sem isso o botão pode ficar em "Waiting…" para sempre. */
export const DEFAULT_CEREMONY_TIMEOUT_MS = 45_000;
const HASH_LINK_RE = /(?:^|[#&])link=([A-Za-z0-9._-]+)/;
const QUERY_TOKEN_RE = /[?&]token=([A-Za-z0-9._-]+)/;
const ALIAS_RE = /^[a-z]{3,32}$/;

export function parsePhoneNumber(raw: string): PhoneNumber | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  return digits as PhoneNumber;
}

export function parseCountryCode(raw: string): CountryCode | null {
  const code = raw.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return code as CountryCode;
}

export function parseUserAlias(raw: string): UserAlias | null {
  const alias = raw.trim().toLowerCase();
  if (!ALIAS_RE.test(alias)) return null;
  return alias as UserAlias;
}

/**
 * Extrai o token de:
 * - URL completa ou parcial com `?token=<token>`
 * - URL completa ou hash com `#link=<token>`
 * - Token bruto colado pelo usuario
 */
export function extractMagicToken(raw: string): MagicLinkToken | null {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return null;

  const queryMatch = trimmed.match(QUERY_TOKEN_RE);
  if (queryMatch?.[1] && TOKEN_RE.test(queryMatch[1])) {
    return queryMatch[1] as MagicLinkToken;
  }

  const hashMatch = trimmed.match(HASH_LINK_RE);
  if (hashMatch?.[1] && TOKEN_RE.test(hashMatch[1])) {
    return hashMatch[1] as MagicLinkToken;
  }

  if (TOKEN_RE.test(trimmed)) {
    return trimmed as MagicLinkToken;
  }

  return null;
}

/**
 * Le `?token=` da query ou `#link=` do hash na URL atual.
 * Quando encontra, limpa query e hash com `history.replaceState`.
 */
export function consumeTokenFromLocation(): MagicLinkToken | null {
  if (typeof window === 'undefined') return null;
  const searchToken = new URLSearchParams(window.location.search).get('token');
  let token: MagicLinkToken | null = null;

  if (searchToken !== null && TOKEN_RE.test(searchToken.trim())) {
    token = searchToken.trim() as MagicLinkToken;
  } else {
    const hashMatch = window.location.hash.match(HASH_LINK_RE);
    if (hashMatch?.[1] && TOKEN_RE.test(hashMatch[1])) {
      token = hashMatch[1] as MagicLinkToken;
    }
  }

  if (token !== null) {
    try {
      window.history.replaceState(null, '', window.location.pathname);
    } catch {
      /* ambiente sem history */
    }
  }

  return token;
}

export function classifyApiTwoFaError(status: number | undefined, message: string): TwoFaErrorCode {
  // sem acentos: o servidor responde em pt-BR ("Link inválido.")
  const lower = message
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (lower.includes('expirado') || lower.includes('expired')) return 'link_expired';
  if (lower.includes('usado') || lower.includes('used')) return 'link_used';
  if (status === 404 || lower.includes('link invalido') || lower.includes('invalid link')) return 'link_invalid';
  if (status === 410) return 'link_expired';
  return 'unknown';
}

export function isWebAuthnSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.PublicKeyCredential !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.credentials !== 'undefined'
  );
}

export function b64url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let str = '';
  for (let i = 0; i < bytes.length; i += 1) {
    const byte = bytes[i];
    if (byte !== undefined) str += String.fromCharCode(byte);
  }
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function unb64url(value: string): Uint8Array<ArrayBuffer> {
  const padBase = value.replace(/-/g, '+').replace(/_/g, '/');
  const pad = padBase.padEnd(padBase.length + ((4 - (padBase.length % 4)) % 4), '=');
  const raw = atob(pad);
  const buffer = new ArrayBuffer(raw.length);
  const out = new Uint8Array(buffer);
  for (let i = 0; i < raw.length; i += 1) {
    out[i] = raw.charCodeAt(i);
  }
  return out;
}

function allowFrom(list: readonly WebAuthnDescriptorJSON[] | undefined): PublicKeyCredentialDescriptor[] {
  return (list ?? []).map((item) => {
    const desc: PublicKeyCredentialDescriptor = {
      id: unb64url(item.id),
      type: item.type ?? 'public-key',
    };
    if (item.transports !== undefined) {
      desc.transports = [...item.transports];
    }
    return desc;
  });
}

function registrationToJson(cred: PublicKeyCredential): WebAuthnCredentialPayload {
  const response = cred.response as AuthenticatorAttestationResponse;
  return {
    id: cred.id,
    rawId: b64url(cred.rawId),
    type: cred.type,
    authenticatorAttachment: cred.authenticatorAttachment,
    clientExtensionResults: cred.getClientExtensionResults(),
    response: {
      clientDataJSON: b64url(response.clientDataJSON),
      attestationObject: b64url(response.attestationObject),
      transports: typeof response.getTransports === 'function' ? response.getTransports() : undefined,
    },
  };
}

function authenticationToJson(cred: PublicKeyCredential): WebAuthnCredentialPayload {
  const response = cred.response as AuthenticatorAssertionResponse;
  return {
    id: cred.id,
    rawId: b64url(cred.rawId),
    type: cred.type,
    authenticatorAttachment: cred.authenticatorAttachment,
    clientExtensionResults: cred.getClientExtensionResults(),
    response: {
      clientDataJSON: b64url(response.clientDataJSON),
      authenticatorData: b64url(response.authenticatorData),
      signature: b64url(response.signature),
      userHandle: response.userHandle !== null ? b64url(response.userHandle) : undefined,
    },
  };
}

export async function runPasskeyCeremony(
  mode: TwoFaPasskeyMode,
  options: WebAuthnCreationOptionsJSON | WebAuthnRequestOptionsJSON,
  signal?: AbortSignal,
): Promise<WebAuthnCredentialPayload> {
  if (!isWebAuthnSupported()) {
    throw new PasskeyCeremonyError('passkey_unsupported', 'WebAuthn unsupported');
  }

  let credential: Credential | null = null;
  try {
    if (mode === 'registration') {
      const createOpts = options as WebAuthnCreationOptionsJSON;
      const publicKey: PublicKeyCredentialCreationOptions = {
        challenge: unb64url(createOpts.challenge),
        rp: { id: createOpts.rp.id, name: createOpts.rp.name },
        user: {
          id: unb64url(createOpts.user.id),
          name: createOpts.user.name,
          displayName: createOpts.user.displayName,
        },
        pubKeyCredParams: [...createOpts.pubKeyCredParams],
        excludeCredentials: allowFrom(createOpts.excludeCredentials),
      };
      if (createOpts.timeout !== undefined) publicKey.timeout = createOpts.timeout;
      if (createOpts.attestation !== undefined) publicKey.attestation = createOpts.attestation;
      if (createOpts.authenticatorSelection !== undefined) {
        publicKey.authenticatorSelection = createOpts.authenticatorSelection;
      }
      // sem timeout o navegador pode ficar esperando um autenticador que nunca
      // aparece (webview, desktop sem Windows Hello) e a tela fica em "Waiting…"
      if (publicKey.timeout === undefined) publicKey.timeout = DEFAULT_CEREMONY_TIMEOUT_MS;
      const init: CredentialCreationOptions = { publicKey };
      if (signal !== undefined) init.signal = signal;
      credential = await navigator.credentials.create(init);
    } else {
      const reqOpts = options as WebAuthnRequestOptionsJSON;
      const publicKey: PublicKeyCredentialRequestOptions = {
        challenge: unb64url(reqOpts.challenge),
        allowCredentials: allowFrom(reqOpts.allowCredentials),
      };
      if (reqOpts.rpId !== undefined) publicKey.rpId = reqOpts.rpId;
      if (reqOpts.timeout !== undefined) publicKey.timeout = reqOpts.timeout;
      if (reqOpts.userVerification !== undefined) publicKey.userVerification = reqOpts.userVerification;
      if (publicKey.timeout === undefined) publicKey.timeout = DEFAULT_CEREMONY_TIMEOUT_MS;
      const init: CredentialRequestOptions = { publicKey };
      if (signal !== undefined) init.signal = signal;
      credential = await navigator.credentials.get(init);
    }
  } catch (cause) {
    if (cause instanceof DOMException && (cause.name === 'NotAllowedError' || cause.name === 'AbortError')) {
      throw new PasskeyCeremonyError('passkey_cancelled', cause.message || 'Passkey cancelled');
    }
    if (cause instanceof DOMException && cause.name === 'NotSupportedError') {
      throw new PasskeyCeremonyError('passkey_unsupported', cause.message || 'Passkey unsupported');
    }
    throw new PasskeyCeremonyError(
      'unknown',
      cause instanceof Error ? cause.message : 'Passkey ceremony failed',
    );
  }

  if (!(credential instanceof PublicKeyCredential)) {
    throw new PasskeyCeremonyError('passkey_cancelled', 'Passkey cancelled');
  }

  return mode === 'registration' ? registrationToJson(credential) : authenticationToJson(credential);
}
