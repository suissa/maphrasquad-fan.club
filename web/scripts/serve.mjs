/**
 * Servidor do site gerado: serve `web/dist` com ROTAS de verdade.
 *
 * O que ele garante para SEO:
 *  - `/covers/doomed/` e `/covers/doomed` (sem barra) servem a mesma pagina;
 *  - a barra final e canonica: `/covers/doomed` responde 301 -> `/covers/doomed/`;
 *  - `/covers/doomed.html` responde 301 -> `/covers/doomed/` (nunca indexa extensao);
 *  - pagina inexistente responde 404 de verdade (nao devolve a home), com 404.html;
 *  - `.html` de redirect sai com `X-Robots-Tag: noindex`;
 *  - assets com hash saem com cache longo e immutable.
 *
 * Proxy: requisições para `/api/*` são encaminhadas à API (padrão
 * `http://127.0.0.1:8118`, o container `maphra-watch`). Sem isso o app React
 * servido por este arquivo não conversa com a API — curtir, favoritar e login
 * ficavam presos no localStorage. Ajuste com `MAPHRA_API_ORIGIN`.
 *
 * Uso: `npm run serve` (porta 4173) ou `PORT=8080 npm run serve`.
 */
import { createServer, request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(import.meta.url);
const ROOT = resolve(HERE, '../../dist');
const PORT = Number(process.env['PORT'] ?? 4173);
const HOST = process.env['HOST'] ?? '127.0.0.1';

/** Origem da API para o proxy de `/api/*`. */
const API_ORIGIN = process.env['MAPHRA_API_ORIGIN'] ?? 'http://127.0.0.1:8118';

/**
 * Origem do servidor MCP HTTP (`server/dist/mcp-http.js`).
 *
 * Sem este proxy, `/api/mcp/*` caía no proxy genérico de `/api/*` e ia parar na
 * API do site, que responde 404 — o painel `/app/mcp/` nunca falava com o MCP.
 */
const MCP_ORIGIN = process.env['MAPHRA_MCP_ORIGIN'] ?? 'http://127.0.0.1:8350';

/** Rotas do MCP (`/mcp` e `/sse` são do transporte, não de página). */
function isMcpPath(pathname) {
  return (
    pathname === '/mcp' ||
    pathname === '/sse' ||
    pathname === '/messages' ||
    pathname === '/api/mcp' ||
    pathname.startsWith('/api/mcp/')
  );
}

/** Encaminha a requisição para a API ou para o MCP, preservando método, corpo e cabeçalhos. */
function proxyApi(req, res, origin = API_ORIGIN) {
  const alvo = new URL(origin);
  const enviar = alvo.protocol === 'https:' ? httpsRequest : httpRequest;
  const cabecalhos = {
    ...req.headers,
    host: alvo.host,
  };
  // `content-length` do cliente pode não casar com o corpo reenviado por pipe;
  // removemos para o Node recalcular (evita 405/corpo truncado na API).
  delete cabecalhos['transfer-encoding'];
  delete cabecalhos['connection'];

  const upstream = enviar(
    {
      protocol: alvo.protocol,
      hostname: alvo.hostname,
      port: alvo.port,
      method: req.method,
      path: req.url,
      headers: cabecalhos,
    },
    (resposta) => {
      res.writeHead(resposta.statusCode ?? 502, resposta.headers);
      resposta.pipe(res);
    },
  );

  upstream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    }
    res.end(JSON.stringify({ error: 'serviço indisponível em ' + origin }));
  });

  req.pipe(upstream);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': MIME['.txt'], ...headers });
  res.end(body);
}

function redirect(res, location, status = 301) {
  send(res, status, `Moved to ${location}`, { Location: location, 'Cache-Control': 'public, max-age=3600' });
}

function serveFile(req, res, file, { noindex = false } = {}) {
  const ext = extname(file).toLowerCase();
  const isHashedAsset = /\/assets\/.*-[A-Za-z0-9_-]{8,}\./.test(file);
  const headers = {
    'Content-Type': MIME[ext] ?? 'application/octet-stream',
    'Content-Length': statSync(file).size,
    'Cache-Control': isHashedAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=300, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };
  if (noindex) headers['X-Robots-Tag'] = 'noindex, follow';
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
}

function handler(req, res) {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  let pathname = decodeURIComponent(url.pathname);

  // O MCP aceita POST/DELETE e responde em stream (SSE): vai antes de tudo.
  if (isMcpPath(pathname)) {
    proxyApi(req, res, MCP_ORIGIN);
    return;
  }

  // `/api/*` aceita POST (curtir, favoritar, login); o resto é só leitura.
  const ehApi = pathname === '/api' || pathname.startsWith('/api/');
  if (!ehApi && req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
    return;
  }
  if (ehApi) {
    proxyApi(req, res);
    return;
  }

  // `/algo.html` -> `/algo/` (a extensao nunca e a URL do site)
  if (pathname.endsWith('.html') && pathname !== '/index.html' && pathname !== '/404.html') {
    const clean = pathname.slice(0, -5).replace(/\/index$/, '');
    redirect(res, `${clean}/`);
    return;
  }

  // `/algo` (sem barra) -> `/algo/` quando a rota existe
  const hasExtension = extname(pathname) !== '';
  if (!hasExtension && pathname !== '/' && !pathname.endsWith('/')) {
    const semBarra = pathname.replace(/^\//, '');
    // A rota pode ser o HTML legado (`rota.html`) ou o HTML escrito pelo React
    // (`rota/index.html`): as duas formas vao para a URL canonica.
    if (existsSync(join(ROOT, `${semBarra}.html`)) || existsSync(join(ROOT, semBarra, 'index.html'))) {
      redirect(res, `${pathname}/`);
      return;
    }
    send(res, 404, 'Not found', { 'X-Robots-Tag': 'noindex' });
    return;
  }

  if (pathname === '/') {
    serveFile(req, res, join(ROOT, 'index.html'));
    return;
  }

  // 1) arquivo literal (assets, JSON, fontes, XML, txt)
  const literal = normalize(join(ROOT, pathname));
  if (literal.startsWith(ROOT) && existsSync(literal) && statSync(literal).isFile()) {
    serveFile(req, res, literal);
    return;
  }

  // 2) rota: `/covers/doomed/` -> `covers/doomed.html`
  const routeFile = normalize(join(ROOT, `${pathname.replace(/^\/|\/$/g, '')}.html`));
  if (routeFile.startsWith(ROOT) && existsSync(routeFile)) {
    serveFile(req, res, routeFile);
    return;
  }

  // 3) HTML da rota escrito pelo React (`/covers/doomed/index.html`).
  //    Sem noindex: agora e a pagina de verdade da rota.
  const indexFile = normalize(join(ROOT, pathname, 'index.html'));
  if (indexFile.startsWith(ROOT) && existsSync(indexFile)) {
    serveFile(req, res, indexFile);
    return;
  }

  // 4) app React: /app/<rota> e rota do cliente, sempre serve o shell do app

  if (pathname === '/app' || pathname.startsWith('/app/') || pathname === '/forum' || pathname === '/forum/') {
    const shell = join(ROOT, 'app', 'index.html');
    if (existsSync(shell)) {
      serveFile(req, res, shell, { noindex: true });
      return;
    }
  }

  // 5) 404 de verdade
  const notFound = join(ROOT, '404.html');
  if (existsSync(notFound)) {
    res.writeHead(404, {
      'Content-Type': MIME['.html'],
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store',
    });
    createReadStream(notFound).pipe(res);
    return;
  }
  send(res, 404, 'Not found', { 'X-Robots-Tag': 'noindex' });
}

createServer((req, res) => {
  try {
    handler(req, res);
  } catch (error) {
    console.error(error);
    send(res, 500, 'Internal error', { 'X-Robots-Tag': 'noindex' });
  }
}).listen(PORT, HOST, () => {
  console.log(`[serve] http://${HOST}:${PORT} — servindo web/dist com rotas limpas`);
});
