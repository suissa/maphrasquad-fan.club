const { generateId } = require('../../../../Tools/one-eventsourcing-4-all/dist/index.js');
const { performance } = require('node:perf_hooks');
const { createHandlerDecorator } = require('./base');

const metricsRegistry = new Map();

const getOrCreateMetrics = (key) => {
  if (!metricsRegistry.has(key)) {
    metricsRegistry.set(key, { calls: 0, failures: 0, totalTimeMs: 0 });
  }
  return metricsRegistry.get(key);
};

const Logs = () => {
  return createHandlerDecorator((handler, meta) => {
    return async function logsHandler(req, res, next) {
      const start = performance.now();
      console.info(`[Logs] ${String(meta.propertyKey)} - start`, {
        method: req.method,
        url: req.originalUrl ?? req.url,
      });

      try {
        await handler(req, res, next);
        const duration = performance.now() - start;
        console.info(`[Logs] ${String(meta.propertyKey)} - ok`, { duration });
      } catch (error) {
        const duration = performance.now() - start;
        console.error(`[Logs] ${String(meta.propertyKey)} - error`, { duration, error });
        if (next) return next(error);
        throw error;
      }
    };
  });
};

const Metrics = () => {
  return createHandlerDecorator((handler, meta) => {
    return async function metricsHandler(req, res, next) {
      const snapshot = getOrCreateMetrics(meta.propertyKey);
      const start = performance.now();
      snapshot.calls += 1;
      try {
        await handler(req, res, next);
      } catch (error) {
        snapshot.failures += 1;
        throw error;
      } finally {
        snapshot.totalTimeMs += performance.now() - start;
      }
    };
  });
};

const getMetricsSnapshot = () => {
  const result = {};
  metricsRegistry.forEach((value, key) => {
    result[String(key)] = { ...value };
  });
  return result;
};

const TraceSpan = (spanName) => {
  return createHandlerDecorator((handler, meta) => {
    return async function traceSpanHandler(req, res, next) {
      const spanId = generateId();
      const name = spanName ?? String(meta.propertyKey);
      const start = performance.now();
      res.setHeader('x-trace-span', spanId);
      res.setHeader('x-trace-span-name', name);

      try {
        await handler(req, res, next);
      } finally {
        res.setHeader('x-trace-duration-ms', (performance.now() - start).toFixed(2));
      }
    };
  });
};

module.exports = {
  Logs,
  Metrics,
  getMetricsSnapshot,
  TraceSpan,
};
