const { createHandlerDecorator } = require('./base');

function Catch(options = {}) {
  const { handler, defaultValue, rethrow = false, logError = true } = options;

  return function (target, propertyKey, descriptor) {
    if (typeof target === 'function' && !propertyKey && !descriptor) {
      const originalMethod = target;
      return async function (...args) {
        try {
          return await originalMethod.apply(this, args);
        } catch (error) {
          if (logError) {
            console.error(`❌ Erro capturado:`, {
              error: error?.message,
              stack: error?.stack,
            });
          }
          if (handler) {
            return handler(error, { target: this, args });
          }
          if (rethrow) throw error;
          return defaultValue;
        }
      };
    }

    if (descriptor && typeof descriptor.value === 'function') {
      const originalMethod = descriptor.value;
      const methodName = `${target?.constructor?.name || 'Class'}.${String(propertyKey)}`;

      descriptor.value = async function (...args) {
        try {
          return await originalMethod.apply(this, args);
        } catch (error) {
          if (logError) {
            console.error(`❌ [${methodName}] Erro capturado:`, {
              error: error?.message,
              stack: error?.stack,
            });
          }

          if (handler) {
            return handler(error, { target: this, method: propertyKey, args });
          }

          if (rethrow) {
            throw error;
          }

          return defaultValue;
        }
      };

      return descriptor;
    }

    return descriptor;
  };
}

const CatchHttpErrors = (options = {}) => {
  const logError = options.logError ?? true;

  return createHandlerDecorator((handler, meta) => {
    return async function catchHttpHandler(req, res, next) {
      try {
        await handler(req, res, next);
      } catch (error) {
        if (logError) {
          console.error(`❌ [${String(meta.propertyKey)}] Erro HTTP:`, error?.message || error);
        }

        if (!res.headersSent) {
          const statusCode = error?.statusCode || error?.status || 500;
          res.status(statusCode).json({
            error: error?.message || 'Erro interno do servidor',
            statusCode,
          });
        }
      }
    };
  });
};

module.exports = {
  Catch,
  CatchHttpErrors,
};
