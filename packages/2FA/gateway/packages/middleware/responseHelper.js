/**
 * Helper nativo para decorar req e res do node:http sem dependência externa
 */
function wrapHttp(req, res) {
  if (!req.query) {
    try {
      const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      req.query = Object.fromEntries(parsedUrl.searchParams.entries());
    } catch {
      req.query = {};
    }
  }

  if (!res.status) {
    res.status = function (code) {
      this.statusCode = code;
      return this;
    };
  }

  if (!res.json) {
    res.json = function (data) {
      if (!this.headersSent) {
        this.setHeader('Content-Type', 'application/json; charset=utf-8');
      }
      this.end(JSON.stringify(data));
    };
  }

  if (!res.send) {
    res.send = function (data) {
      if (typeof data === 'object' && !Buffer.isBuffer(data)) {
        return this.json(data);
      }
      if (!this.headersSent && typeof data === 'string') {
        this.setHeader('Content-Type', 'text/html; charset=utf-8');
      }
      this.end(data);
    };
  }

  return { req, res };
}

module.exports = {
  wrapHttp,
};
