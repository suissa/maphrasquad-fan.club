const { createHandlerDecorator } = require('./base');

const CORSGuard = (options = {}) => {
  const {
    origin = '*',
    methods = ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
    allowedHeaders = ['Content-Type', 'Authorization', 'X-Requested-With', 'dpop', 'apikey', 'x-idempotency-key'],
    exposedHeaders = [],
    credentials = false,
    maxAge = 86400,
    optionsSuccessStatus = 204,
  } = options;

  return createHandlerDecorator((handler) => {
    return async function corsHandler(req, res, next) {
      const requestOrigin = (req.headers && req.headers.origin) || '';

      if (origin === '*') {
        res.setHeader('Access-Control-Allow-Origin', '*');
      } else if (typeof origin === 'string') {
        if (origin === requestOrigin || !requestOrigin) {
          res.setHeader('Access-Control-Allow-Origin', origin);
        }
      } else if (Array.isArray(origin)) {
        if (requestOrigin && origin.includes(requestOrigin)) {
          res.setHeader('Access-Control-Allow-Origin', requestOrigin);
        }
      } else if (typeof origin === 'function') {
        if (origin(requestOrigin)) {
          res.setHeader('Access-Control-Allow-Origin', requestOrigin || '*');
        }
      }

      if (credentials && res.getHeader('Access-Control-Allow-Origin') !== '*') {
        res.setHeader('Access-Control-Allow-Credentials', 'true');
      }

      res.setHeader('Access-Control-Allow-Methods', methods.join(', '));
      res.setHeader('Access-Control-Allow-Headers', allowedHeaders.join(', '));

      if (exposedHeaders.length > 0) {
        res.setHeader('Access-Control-Expose-Headers', exposedHeaders.join(', '));
      }

      res.setHeader('Access-Control-Max-Age', maxAge.toString());

      if (req.method === 'OPTIONS') {
        res.status(optionsSuccessStatus).send('');
        return;
      }

      return handler(req, res, next);
    };
  });
};

module.exports = {
  CORSGuard,
};
