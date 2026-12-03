import * as jwt from 'jsonwebtoken';
import { isSessionBoundClaims, verifySessionBoundClaims } from './sessionProof';

export function getBearerToken(authHeader?: string): string {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return '';
  }

  return authHeader.split(' ')[1];
}

export function verifyToken(token: string, jwtSecret: string, options: any = {}) {
  const decoded = jwt.verify(token, jwtSecret) as any;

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

export function authMiddleware(jwtSecret: string, options: any = {}) {
  return (req: any, res: any, next: any) => {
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
    } catch (error: any) {
      return res.status(401).json({ error: error.message || 'Token inválido ou expirado.' });
    }
  };
}

export function verifySocketToken(token: string, jwtSecret: string, options: any = {}) {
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

export function getMetadataHeader(metadata: any, name: string): string {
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

export function verifyGrpcMetadata(metadata: any, jwtSecret: string, options: any = {}) {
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

export function forge(config: any = {}) {
  const requireSessionProof = config.requireSessionProof ?? true;

  return {
    requireSessionProof,
    http(jwtSecret: string, options: any = {}) {
      return authMiddleware(jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifyGrpcMetadata(metadata: any, jwtSecret: string, options: any = {}) {
      return verifyGrpcMetadata(metadata, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifySocketToken(token: string, jwtSecret: string, options: any = {}) {
      return verifySocketToken(token, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
    verifyToken(token: string, jwtSecret: string, options: any = {}) {
      return verifyToken(token, jwtSecret, {
        ...options,
        requireSessionProof: options.requireSessionProof ?? requireSessionProof,
      });
    },
  };
}

(authMiddleware as any).forge = forge;
(verifyGrpcMetadata as any).forge = forge;
(verifySocketToken as any).forge = forge;
(verifyToken as any).forge = forge;
