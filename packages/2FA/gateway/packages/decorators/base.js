/**
 * createHandlerDecorator - Wrapper universal compatível com TypeScript (Legacy & Stage 3) e Funções Puras
 */
const createHandlerDecorator = (interceptorFactory) => {
  return (targetOrValue, propertyKeyOrContext, descriptor) => {
    // 1. Uso Funcional Direto: decorator(handlerFunction)
    if (typeof targetOrValue === 'function' && !propertyKeyOrContext && !descriptor) {
      const original = targetOrValue;
      return interceptorFactory(original, { propertyKey: original.name || 'anonymous' });
    }

    // 2. Modo Legacy Decorator: (target, propertyKey, descriptor)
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

    // 3. Modo Stage 3 Decorator: (value, context)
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

    return descriptor ?? targetOrValue;
  };
};

module.exports = {
  createHandlerDecorator,
};
