const jwt = require('jsonwebtoken');
const { createHandlerDecorator } = require('./base');

const AuthExpressGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function authHandler(req, res, next) {
      if (!req.user) {
        return res.status(401).json({ error: 'Usuário não autenticado' });
      }
      return handler(req, res, next);
    };
  });
};

const sanitizeValue = (value) => {
  if (typeof value === 'string') {
    return value.replace(/[<>"]/g, '');
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value && typeof value === 'object') {
    const sanitized = {};
    Object.entries(value).forEach(([key, val]) => {
      sanitized[key] = sanitizeValue(val);
    });
    return sanitized;
  }
  return value;
};

const XSSGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xssHandler(req, res, next) {
      if (req.body) req.body = sanitizeValue(req.body);
      if (req.query) req.query = sanitizeValue(req.query);
      if (req.params) req.params = sanitizeValue(req.params);
      return handler(req, res, next);
    };
  });
};

const AuthJWTGuard = (options = {}) => {
  const header = options.headerName ?? 'authorization';
  const secret = options.secret ?? process.env.JWT_SECRET ?? 'fallback-secret';

  return createHandlerDecorator((handler) => {
    return async function authJwtHandler(req, res, next) {
      const tokenHeader = req.headers && req.headers[header];
      if (!tokenHeader) {
        return res.status(401).json({ error: 'Token não informado' });
      }
      const token = tokenHeader.startsWith('Bearer ')
        ? tokenHeader.slice(7)
        : tokenHeader;

      try {
        const payload = jwt.verify(token, secret);
        req.user = payload;
      } catch (_err) {
        return res.status(403).json({ error: 'Token inválido' });
      }
      return handler(req, res, next);
    };
  });
};

class IdempotencyStore {
  constructor(maxSize = 5000, ttlMs = 24 * 60 * 60 * 1000) {
    this.store = new Map();
    this.maxSize = maxSize;
    this.ttlMs = ttlMs;
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.body;
  }

  set(key, body) {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxSize) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey) this.store.delete(oldestKey);
    }
    this.store.set(key, {
      body,
      expiresAt: Date.now() + this.ttlMs,
    });
  }

  has(key) {
    return this.get(key) !== undefined;
  }
}

const idemStore = new IdempotencyStore();

const IdempotentGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function idempotentHandler(req, res, next) {
      const key = (req.headers && req.headers['x-idempotency-key'] ? String(req.headers['x-idempotency-key']) : '').trim();
      if (!key) {
        return handler(req, res, next);
      }

      if (idemStore.has(key)) {
        const cached = idemStore.get(key);
        res.setHeader('x-idempotent-replay', 'true');
        return res.status(200).json(cached);
      }

      const originalJson = res.json.bind(res);
      res.json = (body) => {
        idemStore.set(key, body);
        return originalJson(body);
      };

      return handler(req, res, next);
    };
  });
};

module.exports = {
  AuthExpressGuard,
  XSSGuard,
  AuthJWTGuard,
  AuthJwtGuard: AuthJWTGuard,
  IdempotentGuard,
};
