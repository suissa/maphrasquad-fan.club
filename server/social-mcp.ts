/**
 * MCP por stdio (processo local do editor).
 *
 * Os tools NAO sao declarados aqui: `registerTools` vem de `mcp-tools.ts`, a
 * mesma fonte que o servidor HTTP usa. Assim todo tool que existe no stdio
 * existe tambem em `/mcp`, `/sse` e `/api/mcp/call`.
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { SERVER_NAME, SERVER_VERSION, registerTools } from './mcp-tools.js';

const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });
registerTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);
