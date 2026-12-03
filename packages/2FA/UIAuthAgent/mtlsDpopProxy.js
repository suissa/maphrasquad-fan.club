import http from 'node:http';
import https from 'node:https';

const DEFAULT_PREFIX = '/secure-magic-link';

function collectBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function publicOrigin(req) {
  return process.env.UI_ORIGIN || `http://${req.headers.host || 'localhost:5173'}`;
}

function publicHtu(req) {
  const url = new URL(req.url, publicOrigin(req));
  return `${url.origin}${url.pathname}`;
}

function requestJson(url, { method = 'POST', headers = {}, body, tls } = {}) {
  const transport = url.protocol === 'https:' ? https : http;

  return new Promise((resolve, reject) => {
    const req = transport.request(url, {
      method,
      ca: tls?.ca,
      cert: tls?.cert,
      key: tls?.key,
      servername: tls?.servername || url.hostname,
      headers: {
        ...headers,
        ...(body?.length ? { 'Content-Length': body.length } : {}),
      },
    }, (res) => {
      const chunks = [];

      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const raw = Buffer.concat(chunks);
        const text = raw.toString('utf8');
        let payload = {};

        if (text) {
          try {
            payload = JSON.parse(text);
          } catch {
            payload = { raw: text };
          }
        }

        resolve({
          statusCode: res.statusCode || 500,
          headers: res.headers,
          payload,
          raw,
        });
      });
    });

    req.on('error', reject);
    if (body?.length) {
      req.write(body);
    }
    req.end();
  });
}

function forwardMtls(url, { method, headers, body, session }) {
  return requestJson(url, {
    method,
    body,
    tls: {
      ca: session.ca,
      cert: session.cert,
      key: session.key,
      servername: url.hostname,
    },
    headers,
  });
}

export function mtlsDpopProxyPlugin(options = {}) {
  const enabled = process.env.VITE_MTLS_DPOP === '1' ||
    process.env.VITE_MAGIC_LINK_API_URL?.includes(DEFAULT_PREFIX);
  const prefix = options.prefix || DEFAULT_PREFIX;
  const gatewayOrigin = process.env.VITE_GATEWAY_ORIGIN || options.gatewayOrigin || 'http://localhost:3001';
  const mtlsOrigin = process.env.VITE_GATEWAY_MTLS_ORIGIN || options.mtlsOrigin || 'https://localhost:3443';
  const sessions = new Map();

  return {
    name: 'allascode-mtls-dpop-proxy',
    configureServer(server) {
      if (!enabled) {
        return;
      }

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith(prefix)) {
          return next();
        }

        try {
          const body = await collectBody(req);
          const sessionId = req.headers['x-mtls-dpop-session'] ||
            new URL(req.url, publicOrigin(req)).searchParams.get('sid') ||
            '';

          if (req.url.startsWith(`${prefix}/session`)) {
            const target = new URL(`${prefix}/session`, gatewayOrigin);
            const response = await requestJson(target, {
              method: req.method,
              body,
              headers: {
                'Content-Type': req.headers['content-type'] || 'application/json',
                DPoP: req.headers.dpop || '',
                'X-DPoP-HTU': publicHtu(req),
              },
            });

            if (response.statusCode >= 400) {
              return sendJson(res, response.statusCode, response.payload);
            }

            sessions.set(response.payload.sessionId, {
              ca: response.payload.ca.cert,
              cert: response.payload.client.cert,
              key: response.payload.client.key,
              expiresAt: response.payload.expiresAt,
            });

            return sendJson(res, 200, {
              sessionId: response.payload.sessionId,
              expiresAt: response.payload.expiresAt,
              certificateReady: true,
            });
          }

          const session = sessions.get(sessionId);
          if (!session || session.expiresAt < Date.now()) {
            sessions.delete(sessionId);
            return sendJson(res, 401, { error: 'Sessao mTLS local nao encontrada ou expirada.' });
          }

          const targetPath = req.url.replace(prefix, '/magic-link');
          const target = new URL(targetPath, mtlsOrigin);
          const response = await forwardMtls(target, {
            method: req.method,
            body,
            session,
            headers: {
              Accept: req.headers.accept || '*/*',
              'Content-Type': req.headers['content-type'] || 'application/json',
              DPoP: req.headers.dpop || '',
              'X-DPoP-HTU': publicHtu(req),
              'X-MTLS-DPOP-Session': sessionId,
            },
          });

          res.statusCode = response.statusCode;
          for (const [name, value] of Object.entries(response.headers)) {
            if (value && !['content-length', 'connection', 'transfer-encoding'].includes(name)) {
              res.setHeader(name, value);
            }
          }
          return res.end(response.raw);
        } catch (error) {
          return sendJson(res, 502, { error: error.message });
        }
      });
    },
  };
}
