/**
 * MCP sobre HTTP — o mesmo servidor de tools, para a interface e para
 * qualquer cliente MCP remoto.
 *
 * Transportes servidos:
 *
 *   POST /mcp            Streamable HTTP (transporte oficial do SDK)
 *   GET  /sse            SSE legado
 *   POST /messages       mensagens do SSE legado
 *   GET  /api/mcp/tools  catalogo dos tools em JSON (a interface desenha daqui)
 *   POST /api/mcp/call   atalho REST: { name, arguments } -> resultado
 *   GET  /health         estado do processo
 *
 * Os tools vem de `mcp-tools.ts` (o mesmo registro do stdio), entao nenhum tool
 * precisa ser reimplementado para funcionar por HTTP.
 *
 * Subir: `npm run mcp` em `web/` (que compila e executa este arquivo) ou
 * `node server/dist/mcp-http.js` na raiz.
 */
import { randomUUID } from 'node:crypto';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {
  SERVER_NAME,
  SERVER_VERSION,
  registerTools,
  runTool,
  toolsCatalog,
  type SessionId,
  type ToolArguments,
  type ToolOutcome,
  type ToolOutcomeKind,
} from './mcp-tools.js';

/** Porta validada (1..65535). */
function portFrom(raw: string | undefined, fallback: number): number {
  const parsed = Number(raw ?? fallback);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) return fallback;
  return parsed;
}

const PORT = portFrom(process.env['MCP_PORT'], 8350);
const HOST = process.env['MCP_HOST'] ?? '127.0.0.1';
const ALLOWED_ORIGIN = process.env['MCP_ALLOW_ORIGIN'] ?? '*';

const ROUTES = ['/mcp', '/sse', '/messages', '/api/mcp/tools', '/api/mcp/call', '/health'];

/* ------------------------------- respostas ------------------------------- */

function setCors(res: ServerResponse): void {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
}

function json(res: ServerResponse, status: number, body: unknown): void {
  if (res.headersSent) {
    res.end();
    return;
  }
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

function empty(res: ServerResponse, status: number): void {
  if (res.headersSent) {
    res.end();
    return;
  }
  res.writeHead(status);
  res.end();
}

/** Codigo HTTP do atalho REST a partir do resultado do tool. */
function statusFor(kind: ToolOutcomeKind): number {
  switch (kind) {
    case 'ok':
      return 200;
    case 'invalid_arguments':
      return 400;
    case 'unknown_tool':
      return 502;
    case 'tool_error':
      return 502;
  }
}

/* --------------------------------- corpo --------------------------------- */

async function readBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk as Buffer));
  if (chunks.length === 0) return null;
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (raw.length === 0) return null;
  return JSON.parse(raw) as unknown;
}

/** `null` quando o corpo nao e JSON — o SDK trata `undefined` como "sem corpo". */
async function readBodyOrNull(req: IncomingMessage): Promise<unknown> {
  try {
    return await readBody(req);
  } catch {
    return null;
  }
}

interface CallRequest {
  readonly name: string;
  readonly arguments: ToolArguments;
}

function asCallRequest(body: unknown): CallRequest | undefined {
  if (body === null || typeof body !== 'object') return undefined;
  const candidate = body as { readonly name?: unknown; readonly arguments?: unknown };
  if (typeof candidate.name !== 'string' || candidate.name.length === 0) return undefined;
  const rawArguments = candidate.arguments;
  const args: ToolArguments =
    rawArguments !== null && typeof rawArguments === 'object' ? (rawArguments as ToolArguments) : {};
  return { name: candidate.name, arguments: args };
}

/* -------------------------------- sessoes -------------------------------- */

/** Sessoes Streamable HTTP ativas (uma por cliente). */
const sessions = new Map<SessionId, StreamableHTTPServerTransport>();
/** Sessoes SSE ativas. */
const sseSessions = new Map<SessionId, SSEServerTransport>();

function buildServer(): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });
  registerTools(server);
  return server;
}

/* --------------------------------- rotas --------------------------------- */

async function handleTools(res: ServerResponse): Promise<void> {
  json(res, 200, toolsCatalog());
}

async function handleCall(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const request = asCallRequest(await readBodyOrNull(req));
  if (request === undefined) {
    json(res, 400, { kind: 'invalid_arguments', ok: false, result: { error: 'informe { name, arguments }' } });
    return;
  }
  const outcome: ToolOutcome = await runTool(request.name, request.arguments);
  json(res, statusFor(outcome.kind), outcome);
}

async function handleStreamableHttp(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const header = req.headers['mcp-session-id'];
  const sessionId = typeof header === 'string' ? (header as SessionId) : undefined;
  const existing = sessionId === undefined ? undefined : sessions.get(sessionId);

  if (existing !== undefined) {
    await existing.handleRequest(req, res, await readBodyOrNull(req));
    return;
  }

  if (req.method === 'DELETE') {
    empty(res, 204);
    return;
  }

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: (): string => randomUUID(),
    // O id só existe depois do `initialize`: registrar antes gravava `undefined`
    // no mapa e todo request seguinte criava uma sessao nova (que respondia
    // "Server not initialized" para `tools/list`).
    onsessioninitialized: (created: string): void => {
      sessions.set(created as SessionId, transport);
    },
  });
  transport.onclose = (): void => {
    const created = transport.sessionId;
    if (created !== undefined) sessions.delete(created as SessionId);
  };
  await buildServer().connect(transport);
  await transport.handleRequest(req, res, await readBodyOrNull(req));
}

async function handleSse(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const transport = new SSEServerTransport('/messages', res);
  sseSessions.set(transport.sessionId as SessionId, transport);
  res.on('close', (): void => {
    sseSessions.delete(transport.sessionId as SessionId);
  });
  await buildServer().connect(transport);
}

async function handleSseMessage(req: IncomingMessage, res: ServerResponse, url: URL): Promise<void> {
  const sessionId = (url.searchParams.get('sessionId') ?? '') as SessionId;
  const transport = sseSessions.get(sessionId);
  if (transport === undefined) {
    json(res, 404, { error: 'sessao SSE desconhecida' });
    return;
  }
  await transport.handlePostMessage(req, res, await readBodyOrNull(req));
}

async function route(req: IncomingMessage, res: ServerResponse, url: URL): Promise<void> {
  const { pathname } = url;
  const method = req.method ?? 'GET';

  if (pathname === '/api/mcp/tools' && method === 'GET') return handleTools(res);
  if (pathname === '/api/mcp/call' && method === 'POST') return handleCall(req, res);

  if (pathname === '/health') {
    json(res, 200, {
      status: 'ok',
      mode: 'http',
      server: SERVER_NAME,
      version: SERVER_VERSION,
      socialApi: process.env['SOCIAL_API_BASE_URL'] ?? 'http://127.0.0.1:8349',
      sessions: sessions.size,
      sse: sseSessions.size,
      tools: toolsCatalog().tools.length,
    });
    return;
  }

  if (pathname === '/mcp') return handleStreamableHttp(req, res);

  if (pathname === '/sse' && method === 'GET') return handleSse(req, res);
  if (pathname === '/messages' && method === 'POST') return handleSseMessage(req, res, url);

  json(res, 404, { error: 'rota nao encontrada', rotas: ROUTES });
}

const httpServer = createServer((req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') {
    empty(res, 204);
    return;
  }

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

  void route(req, res, url).catch((error: unknown) => {
    json(res, 500, { error: error instanceof Error ? error.message : 'MCP_HTTP_ERROR' });
  });
});

httpServer.listen(PORT, HOST, () => {
  console.log(`[mcp] HTTP em http://${HOST}:${PORT} — ${toolsCatalog().tools.length} tools`);
  console.log('[mcp]   POST /mcp            Streamable HTTP');
  console.log('[mcp]   GET  /sse            SSE legado');
  console.log('[mcp]   GET  /api/mcp/tools  catálogo para a interface');
  console.log('[mcp]   POST /api/mcp/call   atalho REST');
});
