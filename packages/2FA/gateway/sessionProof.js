const crypto = require('node:crypto');

function createDeviceId({ sessionId, phone, dpopThumbprint, clientCommonName }) {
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

function getUsername(user) {
  return user.displayName || user.username || user.phone;
}

function bindSecureSessionToUser({ session, user, phone }) {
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

function createSessionBinding(session) {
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

function createSessionBoundClaims({ user, session }) {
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

function throwUnauthorized(message) {
  const error = new Error(message);
  error.statusCode = 401;
  throw error;
}

function verifySessionBinding(binding, { session, dpop } = {}) {
  if (!binding) {
    return null;
  }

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

function verifySessionBoundClaims(claims, { session, dpop } = {}) {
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

  verifySessionBinding(binding, { session, dpop });
  return claims;
}

function isSessionBoundClaims(claims) {
  return Boolean(
    claims?.sid ||
    claims?.deviceId ||
    claims?.cnf?.jkt ||
    claims?.cnf?.mtls_cn
  );
}

function verifyAccessGrantBinding(grant, context = {}) {
  if (!grant?.sessionBinding) {
    return null;
  }

  return verifySessionBinding(grant.sessionBinding, context);
}

function forge(config = {}) {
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

bindSecureSessionToUser.forge = forge;
createSessionBoundClaims.forge = forge;
verifySessionBoundClaims.forge = forge;

module.exports = {
  bindSecureSessionToUser,
  createDeviceId,
  createSessionBinding,
  createSessionBoundClaims,
  forge,
  isSessionBoundClaims,
  verifyAccessGrantBinding,
  verifySessionBinding,
  verifySessionBoundClaims,
};
