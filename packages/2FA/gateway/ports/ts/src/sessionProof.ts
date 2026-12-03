import * as crypto from 'node:crypto';

export interface CreateDeviceIdParams {
  sessionId?: string;
  phone?: string;
  dpopThumbprint?: string;
  clientCommonName?: string;
}

export function createDeviceId({ sessionId, phone, dpopThumbprint, clientCommonName }: CreateDeviceIdParams): string {
  return crypto
    .createHash('sha256')
    .update(String(sessionId || ''))
    .update(':')
    .update(String(phone || ''))
    .update(':')
    .update(String(dpopThumbprint || ''))
    .update(':')
    .update(String(clientCommonName || ''))
    .digest('base64url');
}

export function getUsername(user: any): string {
  return user.displayName || user.username || user.phone;
}

export interface BindSecureSessionParams {
  session: any;
  user?: any;
  phone?: string;
}

export function bindSecureSessionToUser({ session, user, phone }: BindSecureSessionParams) {
  if (!session?.id || !session.clientCommonName || !session.dpopThumbprint) {
    throw new Error('Sessao mTLS incompleta para vinculo de posse.');
  }

  const normalizedPhone = String(phone || user?.phone || '').trim();
  if (!normalizedPhone) {
    throw new Error('Telefone obrigatorio para vincular a sessao mTLS.');
  }

  if (session.phone && session.phone !== normalizedPhone) {
    throw new Error('Sessao mTLS ja esta vinculada a outro telefone.');
  }

  session.phone = normalizedPhone;
  session.userId = user?.id;
  session.username = getUsername(user || { phone: normalizedPhone });
  session.deviceId = session.deviceId || createDeviceId({
    sessionId: session.id,
    phone: normalizedPhone,
    dpopThumbprint: session.dpopThumbprint,
    clientCommonName: session.clientCommonName,
  });
  session.boundAt = session.boundAt || Date.now();

  return createSessionBinding(session);
}

export function createSessionBinding(session: any) {
  if (!session?.id || !session.deviceId || !session.phone) {
    throw new Error('Sessao mTLS ainda nao esta vinculada ao dispositivo.');
  }

  return {
    sessionId: session.id,
    deviceId: session.deviceId,
    phone: session.phone,
    userId: session.userId,
    username: session.username,
    dpopThumbprint: session.dpopThumbprint,
    clientCommonName: session.clientCommonName,
  };
}

export function createSessionBoundClaims({ user, session }: { user: any, session: any }) {
  const binding = createSessionBinding(session);

  return {
    username: binding.username || getUsername(user),
    userId: binding.userId || user.id,
    phone: binding.phone || user.phone,
    sid: binding.sessionId,
    deviceId: binding.deviceId,
    cnf: {
      jkt: binding.dpopThumbprint,
      mtls_cn: binding.clientCommonName,
    },
  };
}

function throwUnauthorized(message: string): never {
  const error: any = new Error(message);
  error.statusCode = 401;
  throw error;
}

export function verifySessionBinding(binding: any, context: { session?: any, dpop?: any } = {}) {
  if (!binding) {
    return null;
  }

  const { session, dpop } = context;

  if (!session) {
    throwUnauthorized('Sessao mTLS obrigatoria para consumir este acesso.');
  }

  if (binding.sessionId !== session.id) {
    throwUnauthorized('Token vinculado a sessao mTLS diferente.');
  }

  if (binding.deviceId && session.deviceId && binding.deviceId !== session.deviceId) {
    throwUnauthorized('Token vinculado a dispositivo diferente.');
  }

  if (binding.phone && session.phone && binding.phone !== session.phone) {
    throwUnauthorized('Token vinculado a telefone diferente.');
  }

  if (binding.userId && session.userId && binding.userId !== session.userId) {
    throwUnauthorized('Token vinculado a usuario diferente.');
  }

  if (binding.clientCommonName && session.clientCommonName !== binding.clientCommonName) {
    throwUnauthorized('Token vinculado a certificado mTLS diferente.');
  }

  if (binding.dpopThumbprint && dpop?.thumbprint !== binding.dpopThumbprint) {
    throwUnauthorized('DPoP nao corresponde ao token da sessao.');
  }

  return binding;
}

export function verifySessionBoundClaims(claims: any, context: { session?: any, dpop?: any } = {}) {
  const binding = {
    sessionId: claims?.sid,
    deviceId: claims?.deviceId,
    phone: claims?.phone,
    userId: claims?.userId,
    username: claims?.username,
    dpopThumbprint: claims?.cnf?.jkt,
    clientCommonName: claims?.cnf?.mtls_cn,
  };

  if (!binding.sessionId || !binding.deviceId || !binding.dpopThumbprint || !binding.clientCommonName) {
    throwUnauthorized('Token sem prova de posse vinculada a sessao mTLS.');
  }

  verifySessionBinding(binding, context);
  return claims;
}

export function isSessionBoundClaims(claims: any): boolean {
  return Boolean(
    claims?.sid ||
    claims?.deviceId ||
    claims?.cnf?.jkt ||
    claims?.cnf?.mtls_cn
  );
}

export function verifyAccessGrantBinding(grant: any, context = {}) {
  if (!grant?.sessionBinding) {
    return null;
  }

  return verifySessionBinding(grant.sessionBinding, context);
}

export function forge(config: any = {}) {
  const requireSessionProof = config.requireSessionProof ?? true;

  return {
    bindSecureSessionToUser,
    createDeviceId,
    createSessionBinding,
    createSessionBoundClaims,
    isSessionBoundClaims,
    requireSessionProof,
    verifyAccessGrantBinding,
    verifySessionBinding,
    verifySessionBoundClaims,
  };
}

(bindSecureSessionToUser as any).forge = forge;
(createSessionBoundClaims as any).forge = forge;
(verifySessionBoundClaims as any).forge = forge;
