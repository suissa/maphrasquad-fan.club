const {
  Logs,
  Metrics,
  TraceSpan,
  CircuitBreaker,
  Timeout,
  Failover,
  XSSGuard,
  AuthExpressGuard,
  AuthJWTGuard,
  IdempotentGuard,
  HelmetGuard,
  CSPGuard,
  HSTSGuard,
  XFrameOptionsGuard,
  XContentTypeOptionsGuard,
  XPoweredByGuard,
  XXSSProtectionGuard,
  ReferrerPolicyGuard,
  CORSGuard,
  SmartCache,
  CQRS,
  Catch,
  CatchHttpErrors,
  PresetDecoratorFactory,
} = require('../decorators');

const DEFAULT_DECORATOR_REGISTRY = {
  Logs: (options) => Logs(),
  Metrics: (options) => Metrics(),
  TraceSpan: (options) => TraceSpan(options?.name),
  CircuitBreaker: (options) => CircuitBreaker(options),
  Timeout: (options) => Timeout(options),
  Failover: (options) => Failover(options),
  XSSGuard: (options) => XSSGuard(),
  AuthExpressGuard: (options) => AuthExpressGuard(),
  AuthJwtGuard: (options) => AuthJWTGuard(options),
  AuthJWTGuard: (options) => AuthJWTGuard(options),
  IdempotentGuard: (options) => IdempotentGuard(),
  HelmetGuard: (options) => HelmetGuard(options),
  CSPGuard: (options) => CSPGuard(options),
  HSTSGuard: (options) => HSTSGuard(options),
  XFrameOptionsGuard: (options) => XFrameOptionsGuard(options),
  XContentTypeOptionsGuard: (options) => XContentTypeOptionsGuard(),
  XPoweredByGuard: (options) => XPoweredByGuard(),
  XXSSProtectionGuard: (options) => XXSSProtectionGuard(),
  ReferrerPolicyGuard: (options) => ReferrerPolicyGuard(options),
  CORSGuard: (options) => CORSGuard(options),
  SmartCache: (options) => SmartCache(options),
  CQRS: (options) => CQRS(),
  Catch: (options) => Catch(options),
  CatchHttpErrors: (options) => CatchHttpErrors(options),
};

function DecoratorForger(decorators = [], customRegistry = {}) {
  const registry = { ...DEFAULT_DECORATOR_REGISTRY, ...customRegistry };
  const resolvedDecorators = [];

  for (const item of decorators) {
    if (typeof item === 'function') {
      resolvedDecorators.push(item);
      continue;
    }

    let name = '';
    let options = undefined;

    if (typeof item === 'string') {
      name = item;
    } else if (Array.isArray(item)) {
      name = item[0];
      options = item[1];
    } else if (item && typeof item === 'object') {
      name = item.name;
      options = item.options;
    }

    const factory = registry[name];
    if (!factory) {
      console.warn(`[DecoratorForger] Decorator '${name}' não encontrado no registro.`);
      continue;
    }

    const resolved = factory(options);
    if (resolved) {
      resolvedDecorators.push(resolved);
    }
  }

  const preset = PresetDecoratorFactory(resolvedDecorators);

  // Permite uso com ou sem parênteses: @GatewaySentinel ou @GatewaySentinel() ou GatewaySentinel(fn)
  return function sentinelWrapper(target, propertyKey, descriptor) {
    if (arguments.length === 0) {
      return sentinelWrapper;
    }
    return preset(target, propertyKey, descriptor);
  };
}

module.exports = {
  DecoratorForger,
  DEFAULT_DECORATOR_REGISTRY,
};
