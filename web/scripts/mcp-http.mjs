/**
 * Lancador do MCP sobre HTTP.
 *
 * A implementacao e TypeScript (`server/mcp-http.ts`, com os tools em
 * `server/mcp-tools.ts`) e e a MESMA que o stdio usa — este arquivo so existe
 * para o `npm run mcp` continuar funcionando de dentro de `web/`.
 *
 * Compile antes: `npm run build:api` na raiz.
 */
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ENTRY = resolve(HERE, '..', '..', 'server', 'dist', 'mcp-http.js');

if (!existsSync(ENTRY)) {
  console.error(`[mcp] ${ENTRY} nao existe. Rode \`npm run build:api\` na raiz do repositorio.`);
  process.exit(1);
}

await import(pathToFileURL(ENTRY).href);
