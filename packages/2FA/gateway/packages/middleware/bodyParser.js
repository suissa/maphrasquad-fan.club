/**
 * Parser assíncrono de body nativo para Node.js (node:http)
 */
function jsonBodyParser(options = {}) {
  const maxBodySize = options.maxSize ?? 1024 * 1024; // 1MB default

  return async function parseBody(req, res, next) {
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (next) return next();
      return;
    }

    if (req.body !== undefined) {
      if (next) return next();
      return;
    }

    const contentType = req.headers['content-type'] || '';
    const contentLength = parseInt(req.headers['content-length'] || '0', 10);

    if (contentLength > maxBodySize) {
      res.setHeader('Connection', 'close');
      res.status(413).json({
        error: 'Payload muito grande',
        maxAllowed: maxBodySize,
        received: contentLength,
      });
      return;
    }

    let body = '';

    try {
      for await (const chunk of req) {
        body += chunk.toString();
        if (body.length > maxBodySize) {
          res.status(413).json({
            error: 'Payload muito grande durante processamento',
            maxAllowed: maxBodySize,
          });
          return;
        }
      }

      if (contentType.includes('application/json')) {
        req.body = body ? JSON.parse(body) : {};
      } else if (contentType.includes('application/x-www-form-urlencoded')) {
        const params = new URLSearchParams(body);
        req.body = Object.fromEntries(params);
      } else if (contentType.includes('text/plain')) {
        req.body = body;
      } else {
        try {
          req.body = body ? JSON.parse(body) : {};
        } catch {
          req.body = body;
        }
      }

      if (next) return next();
    } catch (error) {
      if (error instanceof SyntaxError) {
        res.status(400).json({
          error: 'JSON malformado no corpo da requisição',
          details: error.message,
        });
      } else {
        res.status(500).json({
          error: 'Erro interno no processamento do body',
        });
      }
    }
  };
}

module.exports = {
  jsonBodyParser,
};
