const fs = require('node:fs');
const path = require('node:path');
const { wrapRequest, wrapResponse, parseBody } = require('./httpHelpers');
const decorators = require('../../purecore-one-decorator-4-all/dist/index.js');
const { parseYaml } = require('../../purecore-one-config-4-all/dist/one-config-4-all.js');

/**
 * Normaliza caminhos de rota em Expressões Regulares com extração de parâmetros :param
 */
function pathToRegex(routePath) {
  const keys = [];
  const cleanPath = routePath.replace(/^'+|'+$/g, '').trim();

  const pattern = cleanPath
    .replace(/\/\*$/, '(?:/.*)?') // Wildcard
    .replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
      keys.push(key);
      return '([^/]+)';
    });

  const isExact = !cleanPath.endsWith('*');
  const regex = new RegExp(`^${pattern}${isExact ? '$' : ''}`, 'i');

  return { regex, keys, originalPath: cleanPath };
}

/**
 * Carrega a configuração declarativa de rotas do YAML (configs/routes.yml ou config/routes.yml)
 */
/**
 * Carrega a configuração declarativa de rotas do YAML (configs/routes.yml ou config/routes.yml)
 */
function loadRoutesConfig(customConfigPath) {
  const possiblePaths = [
    customConfigPath,
    path.resolve(__dirname, '../../configs/routes.yml'),
    path.resolve(__dirname, '../../config/routes.yml'),
    path.resolve(__dirname, '../config/routes.yml'),
    path.resolve(process.cwd(), 'configs/routes.yml'),
    path.resolve(process.cwd(), 'config/routes.yml'),
  ].filter(Boolean);

  for (const filePath of possiblePaths) {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const routes = [];
      let currentEntry = null;

      const lines = content.split(/\r?\n/);
      for (let rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#') || line === 'routes:') continue;

        if (line.startsWith('-')) {
          const lineWithoutDash = line.slice(1).trim();
          if (lineWithoutDash.includes(':')) {
            const colonIdx = lineWithoutDash.indexOf(':');
            const key = lineWithoutDash.slice(0, colonIdx).trim().replace(/^['"]+|['"]+$/g, '');
            const val = lineWithoutDash.slice(colonIdx + 1).trim().replace(/^['"]+|['"]+$/g, '');

            if (key.startsWith('/')) {
              currentEntry = { path: key, method: 'GET', action: '', decorator: 'MyChappieSentinel', middleware: null };
              routes.push(currentEntry);
            } else if (key === 'path') {
              currentEntry = { path: val, method: 'GET', action: '', decorator: 'MyChappieSentinel', middleware: null };
              routes.push(currentEntry);
            } else if (currentEntry) {
              if (key === 'method') currentEntry.method = val.toUpperCase();
              else if (key === 'action') currentEntry.action = val;
              else if (key === 'decorator') currentEntry.decorator = val;
              else if (key === 'middleware') currentEntry.middleware = val;
            }
          }
        }
      }

      if (routes.length > 0) {
        return routes;
      }
    }
  }

  return [];
}

/**
 * Normaliza a lista de rotas do YAML (suporta formatos de lista e mapeamento)
 */
function parseRouteEntries(rawRoutes) {
  if (Array.isArray(rawRoutes) && rawRoutes.length > 0 && rawRoutes[0].path && rawRoutes[0].action) {
    return rawRoutes;
  }
  return [];
}

/**
 * Resolve a função de ação a partir de uma string de referência (ex: "secureRuntime.sessionHandler")
 */
function resolveAction(actionRef, context = {}) {
  if (typeof actionRef === 'function') return actionRef;
  if (!actionRef || typeof actionRef !== 'string') return null;

  if (typeof context[actionRef] === 'function') {
    return context[actionRef];
  }

  const parts = actionRef.split('.');
  let current = context;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return null;
    }
  }

  return typeof current === 'function' ? current : null;
}

/**
 * Resolve decorator a partir de nome ou instância (ex: "MyChappieSentinel")
 */
function resolveDecorator(decoratorName) {
  if (typeof decoratorName === 'function') return decoratorName;
  if (decoratorName && typeof decoratorName === 'string' && decorators[decoratorName]) {
    return decorators[decoratorName];
  }
  return decorators.MyChappieSentinel || ((h) => h);
}

/**
 * Router Node.js Puro — Zero Express / Zero Fastify
 */
class PureNodeRouter {
  constructor(options = {}) {
    this.options = options;
    this.stack = [];
    this.context = options.context || {};
  }

  use(pathOrHandler, ...handlers) {
    let routePath = '/';
    let fns = handlers;

    if (typeof pathOrHandler === 'string') {
      routePath = pathOrHandler;
    } else if (typeof pathOrHandler === 'function' || (pathOrHandler && typeof pathOrHandler.handle === 'function')) {
      fns = [pathOrHandler, ...handlers];
    }

    const { regex, keys } = pathToRegex(routePath === '/' ? '/*' : `${routePath}/*`);

    for (const fn of fns) {
      if (fn && typeof fn.handle === 'function') {
        // Sub-router
        this.stack.push({
          method: 'ALL',
          path: routePath,
          regex,
          keys,
          isSubRouter: true,
          handler: (req, res, next) => {
            const oldUrl = req.url;
            const oldBaseUrl = req.baseUrl || '';
            const prefix = routePath === '/' ? '' : routePath;

            req.baseUrl = oldBaseUrl + prefix;
            if (prefix && req.url.startsWith(prefix)) {
              req.url = req.url.slice(prefix.length) || '/';
            }
            req.path = (req.url || '/').split('?')[0];

            return fn.handle(req, res, (err) => {
              req.url = oldUrl;
              req.baseUrl = oldBaseUrl;
              req.path = (req.url || '/').split('?')[0];
              next(err);
            });
          },
        });
      } else if (typeof fn === 'function') {
        this.stack.push({
          method: 'ALL',
          path: routePath,
          regex,
          keys,
          handler: fn,
        });
      }
    }
    return this;
  }

  addRoute(method, routePath, ...handlers) {
    const { regex, keys } = pathToRegex(routePath);
    for (const handler of handlers) {
      if (typeof handler === 'function') {
        this.stack.push({
          method: method.toUpperCase(),
          path: routePath,
          regex,
          keys,
          handler,
        });
      }
    }
    return this;
  }

  get(routePath, ...handlers) { return this.addRoute('GET', routePath, ...handlers); }
  post(routePath, ...handlers) { return this.addRoute('POST', routePath, ...handlers); }
  put(routePath, ...handlers) { return this.addRoute('PUT', routePath, ...handlers); }
  delete(routePath, ...handlers) { return this.addRoute('DELETE', routePath, ...handlers); }
  patch(routePath, ...handlers) { return this.addRoute('PATCH', routePath, ...handlers); }
  options(routePath, ...handlers) { return this.addRoute('OPTIONS', routePath, ...handlers); }

  /**
   * Carrega e vincula automaticamente as rotas declaradas no YAML
   */
  loadFromYaml(routesYmlPath, context = {}) {
    this.context = { ...this.context, ...context };
    const rawRoutes = loadRoutesConfig(routesYmlPath);
    const parsedEntries = parseRouteEntries(rawRoutes);

    for (const entry of parsedEntries) {
      const actionFn = resolveAction(entry.action, this.context);
      if (!actionFn) {
        continue;
      }

      const decoratorFn = resolveDecorator(entry.decorator);
      const decoratedAction = decoratorFn(actionFn);

      const handlers = [];

      // Middlewares associados
      if (entry.middleware) {
        const middlewareFn = resolveAction(entry.middleware, this.context);
        if (middlewareFn) {
          handlers.push(middlewareFn);
        }
      }

      handlers.push(decoratedAction);
      this.addRoute(entry.method, entry.path, ...handlers);
    }

    return this;
  }

  /**
   * Pipeline principal de execução HTTP do Node.js
   */
  async handle(req, res, done) {
    wrapRequest(req);
    wrapResponse(res);

    try {
      await parseBody(req);
    } catch (bodyError) {
      if (!res.headersSent) {
        res.status(400).json({ error: 'Payload de requisição inválido.' });
      }
      return;
    }

    const currentPath = req.path || '/';
    const currentMethod = (req.method || 'GET').toUpperCase();
    let index = 0;

    const next = async (err) => {
      if (err) {
        if (typeof done === 'function') return done(err);
        if (!res.headersSent) {
          const status = err.statusCode || err.status || 500;
          res.status(status).json({ error: err.message || 'Erro interno no servidor.' });
        }
        return;
      }

      if (index >= this.stack.length) {
        if (typeof done === 'function') return done();
        if (!res.headersSent) {
          res.status(404).json({ error: 'Endpoint não encontrado.' });
        }
        return;
      }

      const layer = this.stack[index++];

      // 1. Método HTTP compatível (ALL ou correspondência exata)
      if (layer.method !== 'ALL' && layer.method !== currentMethod && currentMethod !== 'OPTIONS') {
        return next();
      }

      // 2. Match de Caminho / URL Regex
      const match = currentPath.match(layer.regex);
      if (!match) {
        return next();
      }

      // 3. Extração de parâmetros :param
      if (layer.keys.length > 0) {
        req.params = req.params || {};
        layer.keys.forEach((key, i) => {
          req.params[key] = decodeURIComponent(match[i + 1] || '');
        });
      }

      // 4. Execução do Handler / Middleware
      try {
        const handlerLength = layer.handler.length;
        if (handlerLength >= 3) {
          // Middleware com assinatura (req, res, next)
          await layer.handler(req, res, next);
        } else {
          // Handler direto (req, res)
          const result = await layer.handler(req, res, next);
          // Se o handler não finalizou a resposta e chamou next, continua
          if (!res.headersSent && result === undefined && layer.method === 'ALL') {
            return next();
          }
        }
      } catch (handlerError) {
        return next(handlerError);
      }
    };

    return next();
  }
}

/**
 * Factory para criar instância do Router
 */
function createRouter(options = {}) {
  const routerInstance = new PureNodeRouter(options);

  // Retorna uma função callable compatível com http.createServer(app)
  const app = function (req, res, done) {
    return routerInstance.handle(req, res, done);
  };

  // Copia métodos para o objeto app
  app.use = (...args) => { routerInstance.use(...args); return app; };
  app.get = (...args) => { routerInstance.get(...args); return app; };
  app.post = (...args) => { routerInstance.post(...args); return app; };
  app.put = (...args) => { routerInstance.put(...args); return app; };
  app.delete = (...args) => { routerInstance.delete(...args); return app; };
  app.patch = (...args) => { routerInstance.patch(...args); return app; };
  app.options = (...args) => { routerInstance.options(...args); return app; };
  app.loadFromYaml = (...args) => { routerInstance.loadFromYaml(...args); return app; };
  app.handle = (req, res, done) => routerInstance.handle(req, res, done);
  app.stack = routerInstance.stack;
  app.router = routerInstance;

  return app;
}

module.exports = {
  createRouter,
  PureNodeRouter,
  loadRoutesConfig,
  parseRouteEntries,
  pathToRegex,
};
