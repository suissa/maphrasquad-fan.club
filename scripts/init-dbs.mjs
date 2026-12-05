/**
 * Cria/prepara os bancos SQLite de `data/` antes dos testes.
 *
 * Por que existe: `server/db.ts`, `server/forum.ts` e `server/community.ts`
 * abrem os bancos no import. `node --test tests/*.test.mjs` roda arquivos em
 * paralelo, então num clone novo (sem os .db versionados) vários processos
 * criam o mesmo arquivo e trocam para WAL ao mesmo tempo — o SQLite responde
 * "database is locked". Criar aqui, em sequência, elimina a corrida.
 *
 * Uso: npm run pretest (automático antes de `npm test`).
 */
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DATA = join(ROOT, 'data');
mkdirSync(DATA, { recursive: true });

const FILES = ['favorites.db', 'interactions.db', 'forum.db', 'community.db'];

for (const file of FILES) {
  const db = new Database(join(DATA, file), { timeout: 10000 });
  try {
    db.pragma('journal_mode = WAL');
    db.pragma('user_version');
  } finally {
    db.close();
  }
  console.log('ok:', file);
}
