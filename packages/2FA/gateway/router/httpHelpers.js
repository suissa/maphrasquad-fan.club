const querystring = require('node:querystring');

/**
 * Normaliza o objeto Request do Node.js nativo para fornecer conveniências padrão
 */
function wrapRequest(req) {
  if (req._wrapped) {
    req.path = (req.url || '/').split('?')[0];
    return req;
  }

  const host = req.headers.host || 'localhost';
  const proto = (req.headers['x-forwarded-proto'] === 'https' || req.socket?.encrypted) ? 'https' : 'http';
  const fullUrl = new URL(req.url || '/', `${proto}://${host}`);

  req._wrapped = true;
  req.originalUrl = req.url || '/';
  req.baseUrl = req.baseUrl || '';
  req.path = fullUrl.pathname;
  req.protocol = proto;
  req.secure = proto === 'https';
  req.ip = (
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    '127.0.0.1'
  );

  // Parse query string para objeto
  const query = {};
  for (const [key, value] of fullUrl.searchParams.entries()) {
    query[key] = value;
  }
  req.query = query;
  req.params = req.params || {};

  req.is = function isContentType(type) {
    const contentType = req.headers['content-type'] || '';
    return contentType.toLowerCase().includes(String(type).toLowerCase());
  };

  req.get = function getHeader(name) {
    return req.headers[String(name).toLowerCase()];
  };
  req.header = req.get;

  return req;
}

/**
 * Normaliza o objeto Response do Node.js nativo com métodos fluentes (status, json, send, type, redirect)
 */
function wrapResponse(res) {
  if (res._wrapped) return res;
  res._wrapped = true;

  res.status = function status(code) {
    res.statusCode = code;
    return res;
  };

  res.type = function type(contentType) {
    let mime = contentType;
    if (contentType === 'html') mime = 'text/html; charset=utf-8';
    else if (contentType === 'json') mime = 'application/json; charset=utf-8';
    else if (contentType === 'text') mime = 'text/plain; charset=utf-8';
    res.setHeader('Content-Type', mime);
    return res;
  };

  res.json = function json(data) {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    res.end(JSON.stringify(data));
  };

  res.send = function send(data) {
    if (typeof data === 'object' && !Buffer.isBuffer(data) && data !== null) {
      return res.json(data);
    }
    if (!res.headersSent && typeof data === 'string' && !res.getHeader('Content-Type')) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
    }
    res.end(data);
  };

  res.redirect = function redirect(url) {
    res.statusCode = 302;
    res.setHeader('Location', url);
    res.end();
  };

  return res;
}

/**
 * Lê e decodifica o corpo da requisição HTTP (JSON ou URL-Encoded)
 */
async function parseBody(req) {
  if (req.body !== undefined) return req.body;

  const method = req.method?.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    req.body = {};
    return req.body;
  }

  const contentType = req.headers['content-type'] || '';

  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    const maxLimit = 2 * 1024 * 1024; // 2MB limite

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxLimit) {
        reject(new Error('Payload Too Large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw || !raw.trim()) {
        req.body = {};
        return resolve(req.body);
      }

      if (contentType.includes('application/json')) {
        try {
          req.body = JSON.parse(raw);
        } catch {
          req.body = {};
        }
      } else if (contentType.includes('application/x-www-form-urlencoded')) {
        req.body = querystring.parse(raw);
      } else {
        try {
          req.body = JSON.parse(raw);
        } catch {
          req.body = raw;
        }
      }

      resolve(req.body);
    });

    req.on('error', reject);
  });
}

module.exports = {
  wrapRequest,
  wrapResponse,
  parseBody,
};
