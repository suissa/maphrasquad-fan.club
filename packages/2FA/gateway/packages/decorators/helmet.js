const { createHandlerDecorator } = require('./base');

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

  const directives = { ...defaultDirectives, ...options.directives };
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

      res.setHeader(headerName, cspValue);
      return handler(req, res, next);
    };
  });
};

const COEPGuard = (options = {}) => {
  const policy = options.policy ?? 'require-corp';
  return createHandlerDecorator((handler) => {
    return async function coepHandler(req, res, next) {
      res.setHeader('Cross-Origin-Embedder-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const COOPGuard = (options = {}) => {
  const policy = options.policy ?? 'same-origin';
  return createHandlerDecorator((handler) => {
    return async function coopHandler(req, res, next) {
      res.setHeader('Cross-Origin-Opener-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const CORPGuard = (options = {}) => {
  const policy = options.policy ?? 'same-origin';
  return createHandlerDecorator((handler) => {
    return async function corpHandler(req, res, next) {
      res.setHeader('Cross-Origin-Resource-Policy', policy);
      return handler(req, res, next);
    };
  });
};

const OriginAgentClusterGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function oacHandler(req, res, next) {
      res.setHeader('Origin-Agent-Cluster', '?1');
      return handler(req, res, next);
    };
  });
};

const ReferrerPolicyGuard = (options = {}) => {
  const policy = options.policy ?? 'no-referrer';
  return createHandlerDecorator((handler) => {
    return async function referrerHandler(req, res, next) {
      res.setHeader('Referrer-Policy', policy);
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

      res.setHeader('Strict-Transport-Security', hstsValue);
      return handler(req, res, next);
    };
  });
};

const XContentTypeOptionsGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xctoHandler(req, res, next) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      return handler(req, res, next);
    };
  });
};

const XDNSPrefetchControlGuard = (options = {}) => {
  const allow = options.allow ?? false;
  return createHandlerDecorator((handler) => {
    return async function xdnsHandler(req, res, next) {
      res.setHeader('X-DNS-Prefetch-Control', allow ? 'on' : 'off');
      return handler(req, res, next);
    };
  });
};

const XDownloadOptionsGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xdoHandler(req, res, next) {
      res.setHeader('X-Download-Options', 'noopen');
      return handler(req, res, next);
    };
  });
};

const XFrameOptionsGuard = (options = {}) => {
  const action = options.action ?? 'SAMEORIGIN';
  return createHandlerDecorator((handler) => {
    return async function xfoHandler(req, res, next) {
      res.setHeader('X-Frame-Options', action);
      return handler(req, res, next);
    };
  });
};

const XPermittedCrossDomainPoliciesGuard = (options = {}) => {
  const permittedPolicies = options.permittedPolicies ?? 'none';
  return createHandlerDecorator((handler) => {
    return async function xpcdpHandler(req, res, next) {
      res.setHeader('X-Permitted-Cross-Domain-Policies', permittedPolicies);
      return handler(req, res, next);
    };
  });
};

const XPoweredByGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xpbHandler(req, res, next) {
      res.removeHeader('X-Powered-By');
      return handler(req, res, next);
    };
  });
};

const XXSSProtectionGuard = () => {
  return createHandlerDecorator((handler) => {
    return async function xxssHandler(req, res, next) {
      res.setHeader('X-XSS-Protection', '0');
      return handler(req, res, next);
    };
  });
};

const HelmetGuard = (options = {}) => {
  const config = {
    contentSecurityPolicy:
      options.contentSecurityPolicy === true
        ? {}
        : options.contentSecurityPolicy || false,
    crossOriginEmbedderPolicy:
      options.crossOriginEmbedderPolicy === true
        ? {}
        : options.crossOriginEmbedderPolicy || false,
    crossOriginOpenerPolicy:
      options.crossOriginOpenerPolicy === true
        ? {}
        : options.crossOriginOpenerPolicy || false,
    crossOriginResourcePolicy:
      options.crossOriginResourcePolicy === true
        ? {}
        : options.crossOriginResourcePolicy || false,
    originAgentCluster: options.originAgentCluster ?? false,
    referrerPolicy:
      options.referrerPolicy === true ? {} : options.referrerPolicy || false,
    strictTransportSecurity:
      options.strictTransportSecurity === true
        ? {}
        : options.strictTransportSecurity || false,
    xContentTypeOptions: options.xContentTypeOptions ?? true,
    xDnsPrefetchControl:
      options.xDnsPrefetchControl === true
        ? {}
        : options.xDnsPrefetchControl || false,
    xDownloadOptions: options.xDownloadOptions ?? true,
    xFrameOptions:
      options.xFrameOptions === true ? {} : options.xFrameOptions || false,
    xPermittedCrossDomainPolicies:
      options.xPermittedCrossDomainPolicies === true
        ? {}
        : options.xPermittedCrossDomainPolicies || false,
    xPoweredBy: options.xPoweredBy ?? true,
    xXssProtection: options.xXssProtection ?? true,
  };

  return createHandlerDecorator((handler) => {
    return async function helmetHandler(req, res, next) {
      try {
        if (config.contentSecurityPolicy && typeof config.contentSecurityPolicy === 'object') {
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
          const directives = {
            ...defaultDirectives,
            ...(config.contentSecurityPolicy.directives || {}),
          };
          const headerName = config.contentSecurityPolicy.reportOnly
            ? 'Content-Security-Policy-Report-Only'
            : 'Content-Security-Policy';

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

          res.setHeader(headerName, cspValue);
        }

        if (config.crossOriginEmbedderPolicy && typeof config.crossOriginEmbedderPolicy === 'object') {
          const policy = config.crossOriginEmbedderPolicy.policy ?? 'require-corp';
          res.setHeader('Cross-Origin-Embedder-Policy', policy);
        }

        if (config.crossOriginOpenerPolicy && typeof config.crossOriginOpenerPolicy === 'object') {
          const policy = config.crossOriginOpenerPolicy.policy ?? 'same-origin';
          res.setHeader('Cross-Origin-Opener-Policy', policy);
        }

        if (config.crossOriginResourcePolicy && typeof config.crossOriginResourcePolicy === 'object') {
          const policy = config.crossOriginResourcePolicy.policy ?? 'same-origin';
          res.setHeader('Cross-Origin-Resource-Policy', policy);
        }

        if (config.originAgentCluster) {
          res.setHeader('Origin-Agent-Cluster', '?1');
        }

        if (config.referrerPolicy && typeof config.referrerPolicy === 'object') {
          const policy = config.referrerPolicy.policy ?? 'no-referrer';
          res.setHeader('Referrer-Policy', policy);
        }

        if (config.strictTransportSecurity && typeof config.strictTransportSecurity === 'object') {
          const maxAge = Math.floor(config.strictTransportSecurity.maxAge ?? 31536000);
          const includeSubDomains = config.strictTransportSecurity.includeSubDomains ?? true;
          const preload = config.strictTransportSecurity.preload ?? false;

          let hstsValue = `max-age=${maxAge}`;
          if (includeSubDomains) hstsValue += '; includeSubDomains';
          if (preload) hstsValue += '; preload';

          res.setHeader('Strict-Transport-Security', hstsValue);
        }

        if (config.xContentTypeOptions) {
          res.setHeader('X-Content-Type-Options', 'nosniff');
        }

        if (config.xDnsPrefetchControl && typeof config.xDnsPrefetchControl === 'object') {
          const allow = config.xDnsPrefetchControl.allow ?? false;
          res.setHeader('X-DNS-Prefetch-Control', allow ? 'on' : 'off');
        }

        if (config.xDownloadOptions) {
          res.setHeader('X-Download-Options', 'noopen');
        }

        if (config.xFrameOptions && typeof config.xFrameOptions === 'object') {
          const action = config.xFrameOptions.action ?? 'SAMEORIGIN';
          res.setHeader('X-Frame-Options', action);
        }

        if (config.xPermittedCrossDomainPolicies && typeof config.xPermittedCrossDomainPolicies === 'object') {
          const permittedPolicies = config.xPermittedCrossDomainPolicies.permittedPolicies ?? 'none';
          res.setHeader('X-Permitted-Cross-Domain-Policies', permittedPolicies);
        }

        if (config.xPoweredBy) {
          res.removeHeader('X-Powered-By');
        }

        if (config.xXssProtection) {
          res.setHeader('X-XSS-Protection', '0');
        }

        return handler(req, res, next);
      } catch (error) {
        if (next) return next(error);
        throw error;
      }
    };
  });
};

module.exports = {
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
};
