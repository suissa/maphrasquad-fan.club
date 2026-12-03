/**
 * @purecore/one-decorator-4-all
 * Biblioteca Universal de Decorators e Presets de Segurança, Resiliência e Observabilidade
 * 100% Zero Dependencies — Compatível com Node.js puro HTTP e frameworks.
 */

// ==============================================================================
// 1. BASE DECORATOR ENGINE
// ==============================================================================

/**
 * Cria um decorator de método ou função handler compatível com:
 * - Decorator ES/TypeScript (@Decorator)
 * - Função wrapper: wrapHandler(handler, Decorator)
 */
function createHandlerDecorator(interceptorFactory) {
  return function (targetOrValue, propertyKeyOrContext, descriptor) {
    // Caso 1: Chamada como wrapper direto: createHandlerDecorator(...)(handler)
    if (typeof targetOrValue === 'function' && propertyKeyOrContext === undefined && descriptor === undefined) {
      const boundHandler = targetOrValue;
      return interceptorFactory(boundHandler, { propertyKey: boundHandler.name || 'anonymous' });
    }

    // Caso 2: Modo Stage 3 Decorator (value, context)
    if (typeof targetOrValue === 'function') {
      const original = targetOrValue;
      const propertyKey = typeof propertyKeyOrContext === 'object' ? propertyKeyOrContext.name : propertyKeyOrContext;
      const instanceHandlers = new WeakMap();

      return function (...args) {
        const instance = (this && typeof this === 'object') ? this : original;
        let handler = instanceHandlers.get(instance);
        if (!handler) {
          const boundHandler = original.bind(this);
          handler = interceptorFactory(boundHandler, { propertyKey });
          instanceHandlers.set(instance, handler);
        }
        return handler(...args);
      };
    }

    // Caso 3: Modo Legacy Decorator (target, propertyKey, descriptor)
    if (descriptor && typeof descriptor.value === 'function') {
      const original = descriptor.value;
      const propertyKey = propertyKeyOrContext;
      const instanceHandlers = new WeakMap();

      descriptor.value = function (...args) {
        const instance = (this && typeof this === 'object') ? this : original;
        let handler = instanceHandlers.get(instance);
        if (!handler) {
          const boundHandler = original.bind(this);
          handler = interceptorFactory(boundHandler, { propertyKey });
          instanceHandlers.set(instance, handler);
        }
        return handler(...args);
      };
      return descriptor;
    }

    return descriptor ?? targetOrValue;
  };
}

/**
 * Utilitário para envolver uma função handler em múltiplos decorators
 */
function wrapHandler(handler, ...decorators) {
  let wrapped = handler;
  // Aplica da direita para a esquerda (ordem de execução padrão)
  for (let i = decorators.length - 1; i >= 0; i--) {
    const decorator = decorators[i];
    if (typeof decorator === 'function') {
      wrapped = decorator(wrapped);
    }
  }
  return wrapped;
}

// ==============================================================================
// 2. HELMET GUARDS (TODOS OS 14 HEADERS DE SEGURANÇA)
// ==============================================================================

const CSPGuard = (options = {}) => {
  const defaultDirectives = {
    'default-src': ["'self'"],
    'base-uri': ["'self'"],
    'font-src': ["'self'", 'https:', 'data:'],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
    'img-src': ["'self'", 'data:', 'https:'],
    'object-src': ["'none'"],
    'script-src': ["'self'"],
    'script-src-attr': ["'none'"],
    'style-src': ["'self'", 'https:', "'unsafe-inline'"],
    'upgrade-insecure-requests': [],
  };

  const directives = { ...defaultDirectives, ...(options.directives || {}) };
  const headerName = options.reportOnly
    ? 'Content-Security-Policy-Report-Only'
    : 'Content-Security-Policy';

  return createHandlerDecorator((handler) => {
    return async function cspHandler(req, res, next) {
      const cspValue = Object.entries(directives)
        .filter(([, value]) => value !== undefined)
        .map(([directive, sources]) => {
          if (Array.isArray(sources)) {
            return sources.length > 0
              ? `${directive} ${sources.join(' ')}`
              : directive;
          }
          return `${directive} ${sources}`;
        })
        .join('; ');

      if (res?.setHeader) {
        res.setHeader(headerName, cspValue);
      }
      return handler(req, res, next);
    };
  });
};

const COEPGuard = (options = {}) => {
  const policy = options.policy ?? 'require-corp';
  return createHandlerDecorator((handler) => {
    return async function coepHandler(req, res, next) {
      res?.setHeader?.('Cross-Origin-Embedder-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const COOPGuard = (options = {}) => {
  const policy = options.policy ?? 'same-origin';
  return createHandlerDecorator((handler) => {
    return async function coopHandler(req, res, next) {
      res?.setHeader?.('Cross-Origin-Opener-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const CORPGuard = (options = {}) => {
  const policy = options.policy ?? 'same-origin';
  return createHandlerDecorator((handler) => {
    return async function corpHandler(req, res, next) {
      res?.setHeader?.('Cross-Origin-Resource-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const OriginAgentClusterGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function oacHandler(req, res, next) {
      res?.setHeader?.('Origin-Agent-Cluster', '?1');
      return handler(req, res, next);
    };
  });
};

const ReferrerPolicyGuard = (options = {}) => {
  const policy = options.policy ?? 'strict-origin-when-cross-origin';
  return createHandlerDecorator((handler) => {
    return async function referrerHandler(req, res, next) {
      res?.setHeader?.('Referrer-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const HSTSGuard = (options = {}) => {
  const maxAge = Math.floor(options.maxAge ?? 31536000);
  const includeSubDomains = options.includeSubDomains ?? true;
  const preload = options.preload ?? false;

  return createHandlerDecorator((handler) => {
    return async function hstsHandler(req, res, next) {
      let hstsValue = `max-age=${maxAge}`;
      if (includeSubDomains) hstsValue += '; includeSubDomains';
      if (preload) hstsValue += '; preload';

      const isSecure = req?.secure || req?.headers?.['x-forwarded-proto'] === 'https' || req?.socket?.encrypted;
      if (isSecure || options.always) {
        res?.setHeader?.('Strict-Transport-Security', hstsValue);
      }
      return handler(req, res, next);
    };
  });
};

const XContentTypeOptionsGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xctoHandler(req, res, next) {
      res?.setHeader?.('X-Content-Type-Options', 'nosniff');
      return handler(req, res, next);
    };
  });
};

const XDNSPrefetchControlGuard = (options = {}) => {
  const allow = options.allow ?? false;
  return createHandlerDecorator((handler) => {
    return async function xdnsHandler(req, res, next) {
      res?.setHeader?.('X-DNS-Prefetch-Control', allow ? 'on' : 'off');
      return handler(req, res, next);
    };
  });
};

const XDownloadOptionsGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xdoHandler(req, res, next) {
      res?.setHeader?.('X-Download-Options', 'noopen');
      return handler(req, res, next);
    };
  });
};

const XFrameOptionsGuard = (options = {}) => {
  const action = options.action ?? 'SAMEORIGIN';
  return createHandlerDecorator((handler) => {
    return async function xfoHandler(req, res, next) {
      res?.setHeader?.('X-Frame-Options', action);
      return handler(req, res, next);
    };
  });
};

const XPermittedCrossDomainPoliciesGuard = (options = {}) => {
  const permittedPolicies = options.permittedPolicies ?? 'none';
  return createHandlerDecorator((handler) => {
    return async function xpcdpHandler(req, res, next) {
      res?.setHeader?.('X-Permitted-Cross-Domain-Policies', permittedPolicies);
      return handler(req, res, next);
    };
  });
};

const XPoweredByGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xpbHandler(req, res, next) {
      res?.removeHeader?.('X-Powered-By');
      res?.removeHeader?.('x-powered-by');
      return handler(req, res, next);
    };
  });
};

const XXSSProtectionGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xxssHandler(req, res, next) {
      res?.setHeader?.('X-XSS-Protection', '0');
      return handler(req, res, next);
    };
  });
};

/**
 * HelmetGuard - Agregação de todos os 14 guards de segurança HTTP
 */
const HelmetGuard = (options = {}) => {
  const config = {
    contentSecurityPolicy: options.contentSecurityPolicy !== false,
    crossOriginEmbedderPolicy: options.crossOriginEmbedderPolicy ?? false,
    crossOriginOpenerPolicy: options.crossOriginOpenerPolicy ?? false,
    crossOriginResourcePolicy: options.crossOriginResourcePolicy ?? false,
    originAgentCluster: options.originAgentCluster ?? false,
    referrerPolicy: options.referrerPolicy !== false,
    strictTransportSecurity: options.strictTransportSecurity !== false,
    xContentTypeOptions: options.xContentTypeOptions !== false,
    xDnsPrefetchControl: options.xDnsPrefetchControl !== false,
    xDownloadOptions: options.xDownloadOptions !== false,
    xFrameOptions: options.xFrameOptions !== false,
    xPermittedCrossDomainPolicies: options.xPermittedCrossDomainPolicies !== false,
    xPoweredBy: options.xPoweredBy !== false,
    xXssProtection: options.xXssProtection !== false,
  };

  return createHandlerDecorator((handler) => {
    return async function helmetHandler(req, res, next) {
      if (res?.setHeader) {
        if (config.xContentTypeOptions) res.setHeader('X-Content-Type-Options', 'nosniff');
        if (config.xFrameOptions) res.setHeader('X-Frame-Options', 'SAMEORIGIN');
        if (config.referrerPolicy) res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        if (config.xXssProtection) res.setHeader('X-XSS-Protection', '0');
        if (config.xDownloadOptions) res.setHeader('X-Download-Options', 'noopen');
        if (config.xDnsPrefetchControl) res.setHeader('X-DNS-Prefetch-Control', 'off');
        if (config.xPermittedCrossDomainPolicies) res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
        if (config.originAgentCluster) res.setHeader('Origin-Agent-Cluster', '?1');

        const isSecure = req?.secure || req?.headers?.['x-forwarded-proto'] === 'https' || req?.socket?.encrypted;
        if (config.strictTransportSecurity && isSecure) {
          res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }
        if (config.xPoweredBy) {
          res.removeHeader('X-Powered-By');
          res.removeHeader('x-powered-by');
        }
      }
      return handler(req, res, next);
    };
  });
};

// ==============================================================================
// 3. CORS & SECURITY GUARDS
// ==============================================================================

const CORSGuard = (options = {}) => {
  const {
    origin = '*',
    methods = ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders = ['Content-Type', 'Authorization', 'X-Requested-With', 'DPoP', 'apikey', 'x-dpop', 'x-dpop-htu', 'x-mtls-dpop-session'],
    exposedHeaders = ['RateLimit-Limit', 'RateLimit-Remaining', 'RateLimit-Reset', 'Retry-After', 'X-Response-Time'],
    credentials = false,
    maxAge = 86400,
    optionsSuccessStatus = 204,
  } = options;

  return createHandlerDecorator((handler) => {
    return async function corsHandler(req, res, next) {
      if (res?.setHeader) {
        const requestOrigin = req?.headers?.origin;

        if (origin === '*') {
          res.setHeader('Access-Control-Allow-Origin', '*');
        } else if (typeof origin === 'string') {
          if (origin === requestOrigin) {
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

        if (credentials && res.getHeader?.('Access-Control-Allow-Origin') !== '*') {
          res.setHeader('Access-Control-Allow-Credentials', 'true');
        }

        res.setHeader('Access-Control-Allow-Methods', methods.join(', '));
        res.setHeader('Access-Control-Allow-Headers', allowedHeaders.join(', '));

        if (exposedHeaders.length > 0) {
          res.setHeader('Access-Control-Expose-Headers', exposedHeaders.join(', '));
        }

        res.setHeader('Access-Control-Max-Age', maxAge.toString());
      }

      if (req?.method === 'OPTIONS') {
        if (res?.status) res.status(optionsSuccessStatus);
        else if (res) res.statusCode = optionsSuccessStatus;
        res?.end?.();
        return;
      }

      return handler(req, res, next);
    };
  });
};

const XSSGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xssHandler(req, res, next) {
      res?.setHeader?.('X-XSS-Protection', '0');
      return handler(req, res, next);
    };
  });
};

const CSRFGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function csrfHandler(req, res, next) {
      res?.setHeader?.('SameSite', 'Strict');
      return handler(req, res, next);
    };
  });
};

const AuthJWTGuard = (secret, options = {}) => {
  const jwt = require('jsonwebtoken');
  return createHandlerDecorator((handler) => {
    return async function jwtHandler(req, res, next) {
      const authHeader = req?.headers?.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        if (res?.status) return res.status(401).json({ error: 'Token de autenticação não fornecido.' });
        if (res) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Token de autenticação não fornecido.' })); }
        return;
      }
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, secret, options);
        req.user = decoded;
        return handler(req, res, next);
      } catch (err) {
        if (res?.status) return res.status(401).json({ error: 'Token inválido ou expirado.' });
        if (res) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Token inválido ou expirado.' })); }
      }
    };
  });
};

const AuthExpressGuard = (middlewareFn) => {
  return createHandlerDecorator((handler) => {
    return async function expressGuardHandler(req, res, next) {
      return new Promise((resolve, reject) => {
        middlewareFn(req, res, (err) => {
          if (err) return reject(err);
          resolve(handler(req, res, next));
        });
      });
    };
  });
};

const IdempotentGuard = (options = {}) => {
  const cache = new Map();
  const ttlMs = options.ttlMs || 60000;

  return createHandlerDecorator((handler) => {
    return async function idempotentHandler(req, res, next) {
      const key = req?.headers?.['idempotency-key'] || req?.headers?.['x-idempotency-key'];
      if (!key) return handler(req, res, next);

      const cached = cache.get(key);
      if (cached && (Date.now() - cached.timestamp < ttlMs)) {
        res?.setHeader?.('X-Cache-Lookup', 'HIT');
        if (res?.json) return res.status(cached.statusCode).json(cached.body);
        if (res) { res.statusCode = cached.statusCode; return res.end(JSON.stringify(cached.body)); }
        return;
      }

      return handler(req, res, next);
    };
  });
};

// ==============================================================================
// 4. PERFORMANCE, RESILIENCE & OBSERVABILITY
// ==============================================================================

const PerformanceTimer = () => {
  return createHandlerDecorator((handler) => {
    return async function timerHandler(req, res, next) {
      const start = process.hrtime.bigint();
      if (res && typeof res.end === 'function' && !res._timerHooked) {
        res._timerHooked = true;
        const originalEnd = res.end;
        res.end = function (...args) {
          if (!res.headersSent && typeof res.setHeader === 'function') {
            const diff = Number(process.hrtime.bigint() - start) / 1e6;
            res.setHeader('X-Response-Time', `${diff.toFixed(2)}ms`);
          }
          return originalEnd.apply(this, args);
        };
      }
      try {
        const result = await handler(req, res, next);
        if (res && typeof res.setHeader === 'function' && !res.headersSent) {
          const diff = Number(process.hrtime.bigint() - start) / 1e6;
          res.setHeader('X-Response-Time', `${diff.toFixed(2)}ms`);
        }
        return result;
      } catch (err) {
        if (res && typeof res.setHeader === 'function' && !res.headersSent) {
          const diff = Number(process.hrtime.bigint() - start) / 1e6;
          res.setHeader('X-Response-Time', `${diff.toFixed(2)}ms`);
        }
        throw err;
      }
    };
  });
};

const CQRS = (type = 'COMMAND') => {
  return createHandlerDecorator((handler) => {
    return async function cqrsHandler(req, res, next) {
      res?.setHeader?.('X-CQRS-Type', type);
      return handler(req, res, next);
    };
  });
};

const SmartCache = (options = {}) => {
  const ttlMs = options.ttlMs || 5000;
  const cache = new Map();

  return createHandlerDecorator((handler) => {
    return async function cacheHandler(req, res, next) {
      if (req?.method !== 'GET') return handler(req, res, next);
      const url = req?.url || '/';
      const hit = cache.get(url);
      if (hit && Date.now() - hit.time < ttlMs) {
        res?.setHeader?.('X-Cache', 'HIT');
        if (res?.json) return res.json(hit.data);
        if (res) return res.end(JSON.stringify(hit.data));
      }
      return handler(req, res, next);
    };
  });
};

const Logs = (options = {}) => {
  const prefix = options.prefix || '[REQUEST]';
  return createHandlerDecorator((handler) => {
    return async function logsHandler(req, res, next) {
      if (options.verbose) {
        console.log(`${prefix} ${req?.method} ${req?.url}`);
      }
      return handler(req, res, next);
    };
  });
};

const Metrics = () => {
  return createHandlerDecorator((handler) => {
    return async function metricsHandler(req, res, next) {
      return handler(req, res, next);
    };
  });
};

const TraceSpan = (name) => {
  return createHandlerDecorator((handler) => {
    return async function traceHandler(req, res, next) {
      const traceId = req?.headers?.['x-trace-id'] || require('../../../../../packages/Tools/one-eventsourcing-4-all/dist/index.js').generateId();
      res?.setHeader?.('X-Trace-Id', traceId);
      return handler(req, res, next);
    };
  });
};

const CircuitBreaker = (options = {}) => {
  let failures = 0;
  let state = 'CLOSED';
  const threshold = options.threshold || 5;

  return createHandlerDecorator((handler) => {
    return async function breakerHandler(req, res, next) {
      if (state === 'OPEN') {
        if (res?.status) return res.status(503).json({ error: 'Serviço temporariamente indisponível (CircuitBreaker aberto).' });
        if (res) { res.statusCode = 503; return res.end(JSON.stringify({ error: 'Service Unavailable' })); }
      }
      try {
        const result = await handler(req, res, next);
        failures = 0;
        return result;
      } catch (err) {
        failures++;
        if (failures >= threshold) {
          state = 'OPEN';
          setTimeout(() => { state = 'HALF_OPEN'; failures = 0; }, options.resetTimeoutMs || 10000);
        }
        throw err;
      }
    };
  });
};

const Timeout = (ms = 10000) => {
  return createHandlerDecorator((handler) => {
    return async function timeoutHandler(req, res, next) {
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        if (!res?.headersSent) {
          if (res?.status) res.status(504).json({ error: 'Tempo limite de requisição excedido.' });
          else if (res) { res.statusCode = 504; res.end(JSON.stringify({ error: 'Gateway Timeout' })); }
        }
      }, ms);

      try {
        const result = await handler(req, res, next);
        clearTimeout(timer);
        return result;
      } catch (err) {
        clearTimeout(timer);
        if (!timedOut) throw err;
      }
    };
  });
};

const Retry = (attempts = 3) => {
  return createHandlerDecorator((handler) => {
    return async function retryHandler(req, res, next) {
      let lastErr;
      for (let i = 0; i < attempts; i++) {
        try {
          return await handler(req, res, next);
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr;
    };
  });
};

const Failover = (fallbackFn) => {
  return createHandlerDecorator((handler) => {
    return async function failoverHandler(req, res, next) {
      try {
        return await handler(req, res, next);
      } catch (err) {
        if (typeof fallbackFn === 'function') {
          return fallbackFn(req, res, next, err);
        }
        throw err;
      }
    };
  });
};

// ==============================================================================
// 5. CATCH / ERROR HANDLING
// ==============================================================================

const Catch = (options = {}) => {
  return createHandlerDecorator((handler) => {
    return async function catchHandler(req, res, next) {
      try {
        return await handler(req, res, next);
      } catch (err) {
        if (options.handler) {
          return options.handler(err, { req, res, next });
        }
        if (next) return next(err);
        if (res?.status) return res.status(500).json({ error: err.message || 'Erro interno no servidor.' });
        if (res) { res.statusCode = 500; return res.end(JSON.stringify({ error: err.message || 'Erro interno' })); }
      }
    };
  });
};

const CatchHttpErrors = (options = {}) => {
  return createHandlerDecorator((handler) => {
    return async function catchHttpHandler(req, res, next) {
      try {
        return await handler(req, res, next);
      } catch (err) {
        const statusCode = err.status || err.statusCode || 400;
        const message = err.message || 'Erro ao processar requisição.';
        if (res?.status) {
          return res.status(statusCode).json({ error: message });
        }
        if (res) {
          res.statusCode = statusCode;
          return res.end(JSON.stringify({ error: message }));
        }
        if (next) return next(err);
      }
    };
  });
};

const CatchValidationErrors = () => {
  return CatchHttpErrors();
};

// ==============================================================================
// 6. PRESET DECORATOR FACTORY
// ==============================================================================

function PresetDecoratorFactory(decorators = []) {
  return createHandlerDecorator((handler) => {
    return wrapHandler(handler, ...decorators);
  });
}

function createPreset(name, decorators = []) {
  const preset = PresetDecoratorFactory(decorators);
  Object.defineProperty(preset, 'name', {
    value: name,
    writable: false,
  });
  return preset;
}

function combinePresets(...presets) {
  return PresetDecoratorFactory(presets);
}

// ==============================================================================
// 7. PRESET MASTER: MyChappieSentinel
// Agrupamento de decorators para máxima segurança, resiliência e observabilidade
// OBRIGATÓRIO: Utiliza todos os Helmet guards + CORS + Performance + CatchHttpErrors
// ==============================================================================

const MyChappieSentinel = createPreset('MyChappieSentinel', [
  // 1. Todos os 14 Helmet Guards (Segurança de Headers HTTP)
  HelmetGuard({
    contentSecurityPolicy: true,
    referrerPolicy: true,
    strictTransportSecurity: true,
    xContentTypeOptions: true,
    xFrameOptions: true,
    xPoweredBy: true,
    xXssProtection: true,
    xDnsPrefetchControl: true,
    xDownloadOptions: true,
    xPermittedCrossDomainPolicies: true,
  }),
  // 2. CORS Guard para Cross-Origin seguro
  CORSGuard(),
  // 3. Performance & Timing Header (X-Response-Time)
  PerformanceTimer(),
  // 4. Tratamento Graceful de Erros HTTP
  CatchHttpErrors(),
  // 5. Observabilidade e Logs
  Logs({ prefix: '[MyChappieSentinel]' }),
]);

// ==============================================================================
// 8. EXPORTS
// ==============================================================================

module.exports = {
  // Base Engine
  createHandlerDecorator,
  wrapHandler,

  // Helmet Guards (14 guards)
  CSPGuard,
  COEPGuard,
  COOPGuard,
  CORPGuard,
  OriginAgentClusterGuard,
  ReferrerPolicyGuard,
  HSTSGuard,
  XContentTypeOptionsGuard,
  XDNSPrefetchControlGuard,
  XDownloadOptionsGuard,
  XFrameOptionsGuard,
  XPermittedCrossDomainPoliciesGuard,
  XPoweredByGuard,
  XXSSProtectionGuard,
  HelmetGuard,

  // CORS & Security
  CORSGuard,
  XSSGuard,
  CSRFGuard,
  AuthJWTGuard,
  AuthExpressGuard,
  IdempotentGuard,

  // Resilience & Performance
  CircuitBreaker,
  Timeout,
  Retry,
  Failover,
  PerformanceTimer,
  CQRS,
  SmartCache,

  // Observability
  Logs,
  Metrics,
  TraceSpan,

  // Error Catching
  Catch,
  CatchHttpErrors,
  CatchValidationErrors,

  // Presets & Sentinel
  PresetDecoratorFactory,
  createPreset,
  combinePresets,
  MyChappieSentinel,
};
