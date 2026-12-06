/**
 * Paridade MCP <-> HTTP.
 *
 * A regra do projeto: qualquer tool que exista no MCP funciona tambem por HTTP,
 * sem codigo extra. Estes testes provam isso pelo lado de fora — nao olham o
 * registro, comparam o que o stdio anuncia com o que o HTTP serve e executam
 * CADA tool do catalogo pelos dois transportes.
 *
 * Um tool novo no registro entra aqui sozinho: os argumentos minimos sao
 * derivados do `inputSchema` publicado.
 *
 * Rodar: `npm run test:mcp-http` (compila a API antes).
 */
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createSocialMockServer } from '../server/dist/social-mock.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const MCP_PORT = Number(process.env['MCP_PARITY_PORT'] ?? 4806);
const MCP = `http://127.0.0.1:${MCP_PORT}`;
const SERVER_ENTRY = 'server/dist/mcp-http.js';

const children = [];
let mock;
let socialBase;
let stdio;
let stdioTransport;
let siteDir;
let catalog;

async function waitFor(url, attempts = 80) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.status < 500) return true;
    } catch {
      /* subindo */
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  return false;
}

/** Argumentos minimos a partir do JSON Schema publicado — nada de nome fixo. */
function minimalArguments(tool) {
  const args = {};
  const properties = tool.inputSchema?.properties ?? {};
  for (const [key, property] of Object.entries(properties)) {
    if (Array.isArray(property.enum) && property.enum.length > 0) {
      args[key] = property.enum[0];
    } else if (property.type === 'integer') {
      args[key] = property.default ?? property.minimum ?? 1;
    } else if (property.format === 'date-time') {
      args[key] = '2026-12-01T00:00:00.000Z';
    } else {
      args[key] = 'maphra-official';
    }
  }
  return args;
}

before(async () => {
  mock = createSocialMockServer();
  await new Promise((resolve) => mock.listen(0, '127.0.0.1', resolve));
  socialBase = `http://127.0.0.1:${mock.address().port}`;

  siteDir = await mkdtemp(join(tmpdir(), 'maphra-mcp-site-'));
  const siteFile = join(siteDir, 'site.json');
  await writeFile(
    siteFile,
    JSON.stringify({ songs: [{ title: 'Primeira', totalReactions: 3, views: 10 }, { title: 'Segunda', totalReactions: 4, views: 20 }] }),
    'utf8',
  );

  const child = spawn(process.execPath, [SERVER_ENTRY], {
    env: { ...process.env, MCP_PORT: String(MCP_PORT), SOCIAL_API_BASE_URL: socialBase, MCP_SITE_DATA: siteFile },
    stdio: 'ignore',
  });
  children.push(child);
  assert.ok(await waitFor(`${MCP}/health`), `MCP HTTP nao subiu em ${MCP}`);

  stdioTransport = new StdioClientTransport({
    command: process.execPath,
    args: ['server/dist/social-mcp.js'],
    env: { ...process.env, SOCIAL_API_BASE_URL: socialBase, MCP_SITE_DATA: siteFile },
  });
  stdio = new Client({ name: 'maphra-parity-test', version: '1.0.0' });
  await stdio.connect(stdioTransport);
});

after(async () => {
  await stdioTransport?.close();
  for (const child of children) child.kill('SIGTERM');
  await new Promise((resolve) => mock.close(resolve));
  if (siteDir !== undefined) await rm(siteDir, { recursive: true, force: true });
});

test('catalogo HTTP tem exatamente os tools anunciados pelo stdio', async () => {
  const response = await fetch(`${MCP}/api/mcp/tools`);
  assert.equal(response.status, 200);
  catalog = await response.json();

  const httpNames = catalog.tools.map((tool) => tool.name).sort();
  const stdioNames = (await stdio.listTools()).tools.map((tool) => tool.name).sort();
  assert.deepEqual(httpNames, stdioNames, 'HTTP e stdio devem anunciar o mesmo conjunto de tools');
  assert.ok(httpNames.length >= 3, `esperava ao menos 3 tools, achei ${httpNames.length}`);

  for (const tool of catalog.tools) {
    assert.equal(tool.inputSchema.type, 'object');
    assert.ok(tool.inputSchema.properties !== undefined, `${tool.name} precisa publicar propriedades`);
  }
});

test('todo tool do catalogo executa pelo atalho REST', async () => {
  for (const tool of catalog.tools) {
    const response = await fetch(`${MCP}/api/mcp/call`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: tool.name, arguments: minimalArguments(tool) }),
    });
    const body = await response.json();
    assert.equal(response.status, 200, `${tool.name} deveria responder 200 (${JSON.stringify(body)})`);
    assert.equal(body.ok, true, `${tool.name} deveria ter sucesso`);
  }
});

test('todo tool do catalogo executa por tools/call no Streamable HTTP', async () => {
  const client = new Client({ name: 'maphra-parity-http', version: '1.0.0' });
  const transport = new StreamableHTTPClientTransport(new URL(`${MCP}/mcp`));
  await client.connect(transport);
  try {
    const listed = (await client.listTools()).tools.map((tool) => tool.name).sort();
    assert.deepEqual(listed, catalog.tools.map((tool) => tool.name).sort());

    for (const tool of catalog.tools) {
      const outcome = await client.callTool({ name: tool.name, arguments: minimalArguments(tool) });
      assert.notEqual(outcome.isError, true, `${tool.name} falhou no transporte MCP: ${JSON.stringify(outcome.content)}`);
    }

    const catalogCall = await client.callTool({ name: 'maphra_catalog_summary', arguments: {} });
    const summary = JSON.parse(catalogCall.content[0].text);
    assert.equal(summary.covers, 2);
    assert.equal(summary.reactions, 7);
    assert.equal(summary.views, 30);
  } finally {
    await client.close();
  }
});

test('sessao Streamable HTTP continua valida depois do initialize', async () => {
  const init = await fetch(`${MCP}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'parity', version: '1' } },
    }),
  });
  assert.equal(init.status, 200);
  const sessionId = init.headers.get('mcp-session-id');
  assert.ok(sessionId !== null && sessionId.length > 0, 'deve devolver Mcp-Session-Id');

  // Regressao: a sessao era registrada antes de existir e este segundo request
  // criava outra sessao, respondendo "Server not initialized".
  const list = await fetch(`${MCP}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'mcp-session-id': sessionId },
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }),
  });
  assert.equal(list.status, 200);
  assert.match(await list.text(), /list_official_content/);
});

test('tool desconhecido responde 502 e argumento invalido responde 400', async () => {
  const unknown = await fetch(`${MCP}/api/mcp/call`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'tool_que_nao_existe', arguments: {} }),
  });
  assert.equal(unknown.status, 502);
  assert.equal((await unknown.json()).ok, false);

  const invalid = await fetch(`${MCP}/api/mcp/call`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'list_official_content', arguments: { platform: 'orkut' } }),
  });
  assert.equal(invalid.status, 400);
  const body = await invalid.json();
  assert.equal(body.ok, false);
  assert.match(body.result.error, /platform/);
});
