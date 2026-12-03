const { createHandlerDecorator } = require('./base');

const CircuitBreaker = (options = {}) => {
  const config = {
    failureThreshold: options.failureThreshold ?? 5,
    resetTimeoutMs: options.resetTimeoutMs ?? 10000,
  };

  return createHandlerDecorator((handler, meta) => {
    const routeKey = String(meta.propertyKey);
    let failures = 0;
    let nextAttempt = 0;
    let state = 'closed';

    return async function circuitBreakerHandler(req, res, next) {
      const now = Date.now();
      if (state === 'open') {
        if (now >= nextAttempt) {
          state = 'half-open';
        } else {
          res.status(503).json({
            error: 'Circuit breaker aberto, tente novamente mais tarde.',
            route: routeKey,
          });
          return;
        }
      }

      try {
        await handler(req, res, next);
        failures = 0;
        state = 'closed';
      } catch (err) {
        failures += 1;
        if (failures >= config.failureThreshold) {
          state = 'open';
          nextAttempt = Date.now() + config.resetTimeoutMs;
          res.status(503).json({
            error: 'Circuit breaker aberto, tente novamente mais tarde.',
            route: routeKey,
          });
          return;
        }
        res.status(500).json({ error: 'Erro interno do servidor.', route: routeKey });
        return;
      }
    };
  });
};

const Timeout = (options = {}) => {
  const timeoutMs = options.ms ?? 30000;

  return createHandlerDecorator((handler, meta) => {
    const routeKey = String(meta.propertyKey);

    return async function timeoutHandler(req, res, next) {
      let isTimedOut = false;
      const timer = setTimeout(() => {
        isTimedOut = true;
        if (!res.headersSent) {
          res.status(504).json({
            error: `Timeout de ${timeoutMs}ms excedido`,
            route: routeKey,
          });
        }
      }, timeoutMs);

      try {
        await Promise.resolve(handler(req, res, next));
      } catch (error) {
        if (!isTimedOut) {
          if (next) return next(error);
          throw error;
        }
      } finally {
        clearTimeout(timer);
      }
    };
  });
};

const Failover = (options = {}) => {
  const fallbackResponse =
    options.fallback ??
    ((_req, res) => {
      res.status(503).json({ error: 'Serviço temporariamente indisponível' });
    });

  return createHandlerDecorator((handler) => {
    return async function failoverHandler(req, res, next) {
      try {
        await handler(req, res, next);
      } catch (error) {
        console.warn('[Failover] acionado, chamando fallback:', error);
        try {
          await Promise.resolve(fallbackResponse(req, res, next));
        } catch (fallbackError) {
          if (next) return next(fallbackError);
          throw fallbackError;
        }
      }
    };
  });
};

module.exports = {
  CircuitBreaker,
  Timeout,
  Failover,
};
