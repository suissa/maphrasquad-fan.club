/**
 * maphrasquad-br — auditoria dos prepared statements do SQLite.
 *
 * Compara o numero de placeholders (?) de cada stmt* com o numero de valores
 * passados no .run(...). Um INSERT/UPDATE com menos valores quebra em runtime
 * com "Too few parameter values were provided" (e some so nessa rota).
 *
 * Uso: node scripts/audit-statements.mjs
 */
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const SERVER_DIR = new URL('../server/', import.meta.url).pathname;

function countPlaceholders(sql) {
  const noComments = sql.replace(/--[^\n]*/g, '');
  return (noComments.match(/\?/g) || []).length;
}

function countArgs(text, start) {
  let depth = 0;
  let count = 0;
  let quote = '';
  let started = false;
  for (let i = start; i < text.length; i += 1) {
    const c = text[i];
    if (quote) {
      if (c === '\\') { i += 1; continue; }
      if (c === quote) quote = '';
      continue;
    }
    if (c === '\'' || c === '"' || c === '`') { quote = c; continue; }
    if (c === '(' || c === '[' || c === '{') { depth += 1; if (depth === 1) { started = true; continue; } }
    if (c === ')' || c === ']' || c === '}') {
      depth -= 1;
      if (depth === 0) {
        const body = text.slice(start + 1, i);
        return { count: started && body.trim() ? countArgsOf(body) : 0, end: i };
      }
      continue;
    }
    if (depth === 1 && c === ',') count += 1;
  }
  return { count: 0, end: text.length - 1 };
}

function countArgsOf(body) {
  const trimmed = body.trim();
  if (!trimmed) return 0;
  let depth = 0;
  let count = 1;
  let quote = '';
  for (let i = 0; i < trimmed.length; i += 1) {
    const c = trimmed[i];
    if (quote) {
      if (c === '\\') { i += 1; continue; }
      if (c === quote) quote = '';
      continue;
    }
    if (c === '\'' || c === '"' || c === '`') { quote = c; continue; }
    if (c === '(' || c === '[' || c === '{') { depth += 1; continue; }
    if (c === ')' || c === ']' || c === '}') { depth -= 1; continue; }
    if (c === ',' && depth === 0) count += 1;
  }
  return count;
}

async function main() {
  const files = (await readdir(SERVER_DIR)).filter((f) => f.endsWith('.ts'));
  const sources = new Map();
  for (const f of files) sources.set(f, await readFile(join(SERVER_DIR, f), 'utf8'));

  const dbText = sources.get('db.ts') || '';
  const expected = new Map();
  const re = /export const (stmt[A-Za-z0-9_]+) = dbI\.prepare\(\s*([`'])([\s\S]*?)\2\s*\);/g;
  let m;
  while ((m = re.exec(dbText)) !== null) {
    expected.set(m[1], countPlaceholders(m[3]));
  }

  const problems = [];
  for (const [file, text] of sources) {
    const call = /\b(stmt[A-Za-z0-9_]+)\.run\(/g;
    let c;
    while ((c = call.exec(text)) !== null) {
      const name = c[1];
      if (!expected.has(name)) continue;
      const open = c.index + c[0].length - 1;
      const { count } = countArgs(text, open);
      const want = expected.get(name);
      if (count !== want) {
        const line = text.slice(0, c.index).split('\n').length;
        problems.push(file + ':' + line + ' ' + name + ' -> ' + count + ' valores, esperado ' + want);
      }
    }
  }

  if (!problems.length) {
    console.log('ok: ' + expected.size + ' statements auditados, contagem de parametros confere.');
    return;
  }
  console.log('problemas encontrados (' + problems.length + '):');
  for (const p of problems) console.log(' - ' + p);
  process.exitCode = 1;
}

await main();
