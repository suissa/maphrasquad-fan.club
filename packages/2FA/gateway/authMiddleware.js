const jwt = require('jsonwebtoken');
const { isSessionBoundClaims, verifySessionBoundClaims } = require('./sessionProof');

function getBearerToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return '';
  }

  return authHeader.split(' ')[1];
}

function verifyToken(token, jwtSecret, options = {}) {
  const decoded = jwt.verify(token, jwtSecret);

  if (
    options.requireSessionProof ||
    options.session ||
    options.dpop ||
    isSessionBoundClaims(decoded)
  ) {
    verifySessionBoundClaims(decoded, {
      session: options.session,
      dpop: options.dpop,
    });
  }

  return decoded;
}

/**
 * Middleware Express para verificar o token JWT.
 * Adiciona `req.user` com { username, userId } se o token for válido.
 */
function authMiddleware(jwtSecret, options = {}) {
  return (req, res, next) => {
    const token = getBearerToken(req.headers.authorization);
    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não fornecido.' });
    }

    try {
      const decoded = verifyToken(token, jwtSecret, {
        requireSessionProof: options.requireSessionProof,
        session: req.secureSession,
        dpop: req.dpop,
      });
      req.user = {
        username: decoded.username,
        userId: decoded.userId,
        phone: decoded.phone,
        sid: decoded.sid,
        deviceId: decoded.deviceId,
      };
      next();
    } catch (error) {
      return res.status(401).json({ error: error.message || 'Token inválido ou expirado.' });
    }
  };
}

/**
 * Verifica o token JWT no handshake do Socket.io.
 * Retorna o payload decodificado ou null.
 */
function verifySocketToken(token, jwtSecret, options = {}) {
  try {
    return verifyToken(token, jwtSecret, {
      requireSessionProof: options.requireSessionProof,
      session: options.session,
      dpop: options.dpop,
    });
  } catch {
    return null;
  }
}

function getMetadataHeader(metadata, name) {
  if (!metadata) {
    return '';
  }

  if (typeof metadata.get === 'function') {
    const [value] = metadata.get(name);
    return Buffer.isBuffer(value) ? value.toString('utf8') : String(value || '');
  }

  const value = metadata[name] || metadata[name.toLowerCase()];
  if (Array.isArray(value)) {
    return String(value[0] || '');
  }
  return String(value || '');
}

function verifyGrpcMetadata(metadata, jwtSecret, options = {}) {
  const token = getBearerToken(getMetadataHeader(metadata, 'authorization'));
  if (!token) {
    return null;
  }

  try {
    return verifyToken(token, jwtSecret, {
      requireSessionProof: options.requireSessionProof,
      session: options.session,
      dpop: options.dpop,
    });
  } catch {
    return null;
  }
}

function forge(config = {}) {
  const requireSessionProof = config.requireSessionProof ?? true;

  return {
    requireSessionProof,
    http(jwtSecret, options = {}) {
      return authMiddleware(jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifyGrpcMetadata(metadata, jwtSecret, options = {}) {
      return verifyGrpcMetadata(metadata, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifySocketToken(token, jwtSecret, options = {}) {
      return verifySocketToken(token, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifyToken(token, jwtSecret, options = {}) {
      return verifyToken(token, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
  };
}

authMiddleware.forge = forge;
verifyGrpcMetadata.forge = forge;
verifySocketToken.forge = forge;
verifyToken.forge = forge;

module.exports = {
  authMiddleware,
  forge,
  verifyGrpcMetadata,
  verifySocketToken,
  verifyToken,
};
