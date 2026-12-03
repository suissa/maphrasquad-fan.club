const { createHandlerDecorator } = require('./base');

const smartCacheStore = new Map();

const SmartCache = (options = {}) => {
  const ttl = options.ttlMs ?? (options.ttl ? options.ttl * 1000 : 1000 * 10);
  const keyBuilder =
    options.cacheKey ??
    ((req) => `${req.method}:${req.originalUrl ?? req.url ?? ''}`);

  return createHandlerDecorator((handler) => {
    return async function cacheHandler(req, res, next) {
      if (req.method !== 'GET') {
        return handler(req, res, next);
      }

      const key = keyBuilder(req);
      const cached = smartCacheStore.get(key);
      const now = Date.now();
      if (cached && cached.expiresAt > now) {
        return res.json(cached.data);
      }

      const originalJson = res.json.bind(res);
      res.json = (body) => {
        smartCacheStore.set(key, { data: body, expiresAt: Date.now() + ttl });
        return originalJson(body);
      };

      try {
        await handler(req, res, next);
      } finally {
        res.json = originalJson;
      }
    };
  });
};

const CQRS = () => {
  return createHandlerDecorator((handler) => {
    return async function cqrsHandler(req, res, next) {
      const isQuery = req.method === 'GET' || req.method === 'HEAD';
      res.setHeader('x-cqrs-role', isQuery ? 'query' : 'command');

      if (isQuery && req.method !== 'GET' && req.method !== 'HEAD') {
        return res.status(405).json({ error: 'Queries devem usar métodos GET/HEAD' });
      }

      if (!isQuery && (req.method === 'GET' || req.method === 'HEAD')) {
        return res.status(405).json({ error: 'Commands devem usar métodos mutáveis' });
      }

      return handler(req, res, next);
    };
  });
};

module.exports = {
  SmartCache,
  CQRS,
};
