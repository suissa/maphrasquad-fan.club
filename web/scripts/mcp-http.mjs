/**
 * MCP sobre HTTP — a versao que a interface (e qualquer cliente MCP remoto)
 * consegue usar.
 *
 * O `server/social-mcp.ts` original so fala stdio (processo local do editor).
 * Este servidor expoe os MESMOS tools em tres formatos:
 *
 *   POST /mcp           Streamable HTTP (transporte oficial do SDK)
 *   GET  /sse           SSE legado (clientes antigos)
 *   GET  /api/mcp/tools catalogo dos tools em JSON (para a interface montar a UI)
 *   POST /api/mcp/call  atalho REST: { name, arguments } -> resultado do tool
 *
 * Nada do site existente e alterado: roda em processo proprio, porta propria.
 *
 * Subir: `npm run mcp` (porta 8350) em `web/`.
 */
import { createServer } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { z } from 'zod';

const PORT = Number(process.env['MCP_PORT'] ?? 8350);
const HOST = process.env['MCP_HOST'] ?? '127.0.0.1';
/** Base da Social Network API (mock local por padrao). */
const SOCIAL_API = process.env['SOCIAL_API_BASE_URL'] ?? 'http://127.0.0.1:8349';
const ALLOWED_ORIGIN = process.env['MCP_ALLOW_ORIGIN'] ?? '*';

const platform = z.enum(['youtube', 'instagram', 'tiktok']);

/* --------------------------- descricao dos tools ------------------------- */

/**
 * Catalogo declarativo: a interface usa isto para desenhar formularios sem
 * conhecer o SDK do MCP.
 */
const TOOLS = [
  {
    name: 'list_official_content',
    title: 'Conteúdo oficial',
    description: 'Lista conteúdos publicados nos canais oficiais da MAPHRA.',
    inputSchema: {
      type: 'object',
      properties: {
        platform: { type: 'string', enum: ['youtube', 'instagram', 'tiktok'], description: 'Plataforma' },
        limit: { type: 'integer', minimum: 1, maximum: 100, default: 25, description: 'Quantidade' },
      },
      required: ['platform'],
    },
  },
  {
    name: 'get_official_account_analytics',
    title: 'Métricas oficiais',
    description: 'Métricas de audiência e engajamento de uma conta autorizada.',
    inputSchema: {
      type: 'object',
      properties: {
        platform: { type: 'string', enum: ['youtube', 'instagram', 'tiktok'], description: 'Plataforma' },
        accountId: { type: 'string', description: 'ID da conta' },
        since: { type: 'string', format: 'date-time', description: 'Início (ISO)' },
        until: { type: 'string', format: 'date-time', description: 'Fim (ISO)' },
      },
      required: ['platform', 'accountId', 'since', 'until'],
    },
  },
  {
    name: 'maphra_catalog_summary',
    title: 'Resumo do catálogo',
    description: 'Covers e reações catalogadas do site, lidos de data/site.json (build-time).',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
];



/* ------------------------------ implementacao ---------------------------- */

async function socialGet(path) {
  const response = await fetch(new URL(path, SOCIAL_API), {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`SOCIAL_API_HTTP_${response.status}`);
  return response.json();
}

/** Le o catalogo gerado (somente leitura do dist do app). */
async function catalogSummary() {
  const url = new URL('/data/site.json', process.env['MCP_SITE_BASE'] ?? 'http://127.0.0.1:4799');
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5_000) });
    if (!response.ok) return { error: 'catalogo indisponivel', status: response.status };
    const site = await response.json();
    const songs = site.songs ?? [];
    return {
      covers: songs.length,
      reactions: songs.reduce((total, song) => total + (song.totalReactions ?? 0), 0),
      views: songs.reduce((total, song) => total + (song.views ?? 0), 0),
      top: songs.slice(0, 5).map((song) => song.title),
    };
  } catch {
    return { error: 'catalogo indisponivel' };
  }
}

/** Executa um tool por nome — usado pelo MCP e pelo atalho REST. */
async function runTool(name, args) {
  try {
    switch (name) {
      case 'list_official_content': {
        const selected = String(args['platform'] ?? '');
        const limit = Number(args['limit'] ?? 25);
        const result = await socialGet(`/v1/content?platform=${encodeURIComponent(selected)}&limit=${encodeURIComponent(String(limit))}`);
        return { ok: true, result };
      }
      case 'get_official_account_analytics': {
        const query = new URLSearchParams({
          platform: String(args['platform'] ?? ''),
          accountId: String(args['accountId'] ?? ''),
          since: String(args['since'] ?? ''),
          until: String(args['until'] ?? ''),
        });
        const result = await socialGet(`/v1/analytics?${query.toString()}`);
        return { ok: true, result };
      }
      case 'maphra_catalog_summary':
        return { ok: true, result: await catalogSummary() };
      default:
        return { ok: false, result: { error: `tool desconhecido: ${name}` } };
    }
  } catch (error) {
    return { ok: false, result: { error: error instanceof Error ? error.message : 'MCP_ERROR' } };
  }
}

function buildServer() {
  const server = new McpServer({ name: 'maphra-social-network', version: '1.1.0' });

  server.tool(
    'list_official_content',
    'Lista conteúdos publicados nos canais oficiais da MAPHRA.',
    { platform, limit: z.number().int().min(1).max(100).default(25) },
    async ({ platform: selected, limit }) => {
      const { ok, result } = await runTool('list_official_content', { platform: selected, limit });
      return { isError: !ok, content: [{ type: 'text', text: JSON.stringify(result) }] };
    },
  );

  server.tool(
    'get_official_account_analytics',
    'Obtém métricas oficiais de audiência e engajamento de uma conta autorizada.',
    { platform, accountId: z.string().min(1).max(200), since: z.string().datetime(), until: z.string().datetime() },
    async ({ platform: selected, accountId, since, until }) => {
      const { ok, result } = await runTool('get_official_account_analytics', { platform: selected, accountId, since, until });
      return { isError: !ok, content: [{ type: 'text', text: JSON.stringify(result) }] };
    },
  );

  server.tool('maphra_catalog_summary', 'Resumo do catálogo de covers e reações.', {}, async () => {
    const { result } = await runTool('maphra_catalog_summary', {});
    return { content: [{ type: 'text', text: JSON.stringify(result) }] };
  });

  return server;
}

/* --------------------------------- HTTP ---------------------------------- */

/** Sessoes Streamable HTTP ativas (uma por cliente). */
const sessions = new Map();
/** Sessoes SSE ativas. */
const sseSessions = new Map();

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  if (chunks.length === 0) return null;
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

const httpServer = createServer((req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

  void (async () => {
    try {
      /* catalogo dos tools para a interface */
      if (url.pathname === '/api/mcp/tools' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify({ server: 'maphra-social-network', version: '1.1.0', transports: ['streamable-http:/mcp', 'sse:/sse'], tools: TOOLS }));
        return;
      }

      /* atalho REST para a interface chamar um tool sem implementar MCP */
      if (url.pathname === '/api/mcp/call' && req.method === 'POST') {
        const body = await readJson(req);
        if (body === null || body === undefined || body.name === undefined) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'informe { name, arguments }' }));
          return;
        }
        const outcome = await runTool(body.name, body.arguments ?? {});
        res.writeHead(outcome.ok ? 200 : 502, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(outcome));
        return;
      }

      if (url.pathname === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok', mode: 'http', socialApi: SOCIAL_API, sessions: sessions.size, sse: sseSessions.size }));
        return;
      }

      /* Streamable HTTP: o transporte oficial */
      if (url.pathname === '/mcp') {
        const sessionId = req.headers['mcp-session-id'];
        const existing = typeof sessionId === 'string' ? sessions.get(sessionId) : undefined;

        if (existing !== undefined) {
          await existing.handleRequest(req, res, await readJson(req).catch(() => null));
          return;
        }

        if (req.method === 'DELETE') {
          res.writeHead(204);
          res.end();
          return;
        }

        const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: () => crypto.randomUUID() });
        sessions.set(transport.sessionId ?? '', transport);
        transport.onclose = () => {
          if (transport.sessionId !== undefined) sessions.delete(transport.sessionId);
        };
        await buildServer().connect(transport);
        await transport.handleRequest(req, res, await readJson(req).catch(() => null));
        return;
      }

      /* SSE legado */
      if (url.pathname === '/sse' && req.method === 'GET') {
        const transport = new SSEServerTransport('/messages', res);
        sseSessions.set(transport.sessionId, transport);
        res.on('close', () => sseSessions.delete(transport.sessionId));
        await buildServer().connect(transport);
        return;
      }
      if (url.pathname === '/messages' && req.method === 'POST') {
        const sessionId = url.searchParams.get('sessionId') ?? '';
        const transport = sseSessions.get(sessionId);
        if (transport === undefined) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'sessao SSE desconhecida' }));
          return;
        }
        await transport.handlePostMessage(req, res, await readJson(req).catch(() => null));
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'rota nao encontrada', rotas: ['/mcp', '/sse', '/messages', '/api/mcp/tools', '/api/mcp/call', '/health'] }));
    } catch (error) {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
      }
      res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'MCP_HTTP_ERROR' }));
    }
  })();
});

httpServer.listen(PORT, HOST, () => {
  console.log(`[mcp] HTTP em http://${HOST}:${PORT}`);
  console.log('[mcp]   POST /mcp          Streamable HTTP');
  console.log('[mcp]   GET  /sse          SSE legado');
  console.log('[mcp]   GET  /api/mcp/tools catálogo para a interface');
  console.log('[mcp]   POST /api/mcp/call  atalho REST');
});
