/**
 * maphrasquad — historico imutavel de interacoes.
 *
 * Cada requisicao que muda estado (POST/PUT/PATCH/DELETE) feita por uma
 * identidade vira uma linha em `interaction_log`, encadeada por SHA-256:
 *   hash = sha256(seq|at|who|method|path|status|bodyHash|meta|prevHash)
 *
 * Imutabilidade:
 *  - so existe INSERT (nenhuma funcao de update/delete e exposta);
 *  - gatilhos no SQLite abortam UPDATE e DELETE na tabela;
 *  - `verify()` recalcula a cadeia e aponta a primeira linha quebrada.
 *
 * Privacidade: o corpo da requisicao nunca e gravado, so o hash. Dos campos do
 * corpo guardamos apenas uma lista fechada de identificadores curtos (SAFE_KEYS);
 * rotas de credenciais (`/api/auth`, `/api/2fa`) nao guardam meta nenhuma.
 */
import { createHash } from 'node:crypto';
import type BetterSqlite3 from 'better-sqlite3';

/* ==================== tipos nominais ==================== */

declare const historyIdentityTag: unique symbol;
/** 'u:<userId>' ou 'v:<visitorId>' */
export type HistoryIdentity = string & { readonly [historyIdentityTag]: 'HistoryIdentity' };

const IDENTITY_PATTERN = /^(?:u|v):[A-Za-z0-9_-]{4,120}$/;

export function asHistoryIdentity(raw: unknown): HistoryIdentity | null {
  const value = typeof raw === 'string' ? raw.trim() : '';
  return IDENTITY_PATTERN.test(value) ? (value as HistoryIdentity) : null;
}

declare const sha256Tag: unique symbol;
export type Sha256Hex = string & { readonly [sha256Tag]: 'Sha256Hex' };

export function sha256Hex(value: string): Sha256Hex {
  return createHash('sha256').update(value).digest('hex') as Sha256Hex;
}

/* ==================== contrato ==================== */

export type InteractionMethod = 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface InteractionInput {
  who: HistoryIdentity;
  method: InteractionMethod;
  path: string;
  status: number;
  body?: unknown;
}

export interface InteractionEntry {
  seq: number;
  at: string;
  who: string;
  method: string;
  path: string;
  status: number;
  bodyHash: Sha256Hex;
  meta: Record<string, string | number | boolean>;
  prevHash: Sha256Hex | null;
  hash: Sha256Hex;
}

export interface ChainReport {
  ok: boolean;
  entries: number;
  brokenAtSeq: number | null;
}

export interface InteractionHistoryStore {
  append(input: InteractionInput): InteractionEntry;
  list(who: HistoryIdentity, limit?: number, offset?: number): InteractionEntry[];
  count(who: HistoryIdentity): number;
  verify(): ChainReport;
}

/** Campos de corpo que podem ser gravados: identificadores curtos, nunca conteudo livre. */
const SAFE_KEYS = [
  'videoId', 'target', 'scope', 'songKey', 'kind', 'visibility', 'stars', 'rating',
  'on', 'action', 'status', 'alias', 'code', 'account', 'targetType', 'maxUses', 'ttlDays'
] as const;

/** Rotas onde o corpo carrega credencial: nem meta, nem hash do corpo. */
const SECRET_PATHS = ['/api/auth/', '/api/2fa/', '/api/passkeys'];

function safeMeta(body: unknown, path: string): Record<string, string | number | boolean> {
  if (!body || typeof body !== 'object' || SECRET_PATHS.some((prefix) => path.startsWith(prefix))) return {};
  const source = body as Record<string, unknown>;
  const meta: Record<string, string | number | boolean> = {};
  for (const key of SAFE_KEYS) {
    const value = source[key];
    if (typeof value === 'string') meta[key] = value.slice(0, 80);
    else if (typeof value === 'number' && Number.isFinite(value)) meta[key] = value;
    else if (typeof value === 'boolean') meta[key] = value;
  }
  return meta;
}

function bodyHashOf(body: unknown, path: string): Sha256Hex {
  if (body === undefined || body === null) return sha256Hex('');
  const json = SECRET_PATHS.some((prefix) => path.startsWith(prefix))
    ? '[redacted]'
    : JSON.stringify(body, Object.keys(body as object).sort());
  return sha256Hex(json);
}

function chainHash(fields: {
  seq: number;
  at: string;
  who: string;
  method: string;
  path: string;
  status: number;
  bodyHash: string;
  meta: string;
  prevHash: string;
}): Sha256Hex {
  return sha256Hex(
    [fields.seq, fields.at, fields.who, fields.method, fields.path, fields.status, fields.bodyHash, fields.meta, fields.prevHash]
      .join('|')
  );
}

const IMMUTABLE_SCHEMA = `
  CREATE TABLE IF NOT EXISTS interaction_log (
    seq       INTEGER PRIMARY KEY AUTOINCREMENT,
    at        TEXT NOT NULL,
    who       TEXT NOT NULL,
    method    TEXT NOT NULL,
    path      TEXT NOT NULL,
    status    INTEGER NOT NULL,
    body_hash TEXT NOT NULL,
    meta      TEXT NOT NULL,
    prev_hash TEXT,
    hash      TEXT NOT NULL UNIQUE
  );
  CREATE INDEX IF NOT EXISTS idx_interaction_who ON interaction_log(who, seq);
  CREATE TRIGGER IF NOT EXISTS interaction_log_no_update
  BEFORE UPDATE ON interaction_log
  BEGIN
    SELECT RAISE(ABORT, 'interaction_log e imutavel: UPDATE proibido');
  END;
  CREATE TRIGGER IF NOT EXISTS interaction_log_no_delete
  BEFORE DELETE ON interaction_log
  BEGIN
    SELECT RAISE(ABORT, 'interaction_log e imutavel: DELETE proibido');
  END;
`;

function toEntry(row: Record<string, unknown>): InteractionEntry {
  return {
    seq: Number(row.seq),
    at: String(row.at),
    who: String(row.who),
    method: String(row.method),
    path: String(row.path),
    status: Number(row.status),
    bodyHash: String(row.body_hash) as Sha256Hex,
    meta: JSON.parse(String(row.meta)) as Record<string, string | number | boolean>,
    prevHash: row.prev_hash === null ? null : (String(row.prev_hash) as Sha256Hex),
    hash: String(row.hash) as Sha256Hex
  };
}

/** Store do historico: recebe o banco para poder rodar em `:memory:` nos testes. */
export function createInteractionHistory(database: BetterSqlite3.Database): InteractionHistoryStore {
  database.exec(IMMUTABLE_SCHEMA);

  const stmtLast = database.prepare('SELECT hash FROM interaction_log ORDER BY seq DESC LIMIT 1');
  const stmtInsert = database.prepare(`
    INSERT INTO interaction_log (at, who, method, path, status, body_hash, meta, prev_hash, hash)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const stmtList = database.prepare(
    'SELECT * FROM interaction_log WHERE who = ? ORDER BY seq DESC LIMIT ? OFFSET ?'
  );
  const stmtCount = database.prepare('SELECT COUNT(*) AS n FROM interaction_log WHERE who = ?');
  const stmtAll = database.prepare('SELECT * FROM interaction_log ORDER BY seq');

  function append(input: InteractionInput): InteractionEntry {
    const meta = safeMeta(input.body, input.path);
    const metaJson = JSON.stringify(meta);
    const bodyHash = bodyHashOf(input.body, input.path);

    const tx = database.transaction(() => {
      const last = stmtLast.get() as { hash: string } | undefined;
      const prevHash = last ? last.hash : '';
      const at = new Date().toISOString();
      const path = input.path.slice(0, 300);
      const nextSeq = (database.prepare('SELECT COALESCE(MAX(seq), 0) + 1 AS n FROM interaction_log').get() as { n: number }).n;
      const hash = chainHash({
        seq: nextSeq,
        at,
        who: input.who,
        method: input.method,
        path,
        status: input.status,
        bodyHash,
        meta: metaJson,
        prevHash
      });
      stmtInsert.run(at, input.who, input.method, path, input.status, bodyHash, metaJson, last ? prevHash : null, hash);
      const row = database.prepare('SELECT * FROM interaction_log WHERE hash = ?').get(hash) as Record<string, unknown>;
      return toEntry(row);
    });

    return tx();
  }

  function list(who: HistoryIdentity, limit = 50, offset = 0): InteractionEntry[] {
    const safeLimit = Math.min(Math.max(1, Math.trunc(limit)), 200);
    const safeOffset = Math.max(0, Math.trunc(offset));
    return (stmtList.all(who, safeLimit, safeOffset) as Array<Record<string, unknown>>).map(toEntry);
  }

  function count(who: HistoryIdentity): number {
    return (stmtCount.get(who) as { n: number }).n;
  }

  function verify(): ChainReport {
    const rows = stmtAll.all() as Array<Record<string, unknown>>;
    let prevHash = '';
    for (const row of rows) {
      const entry = toEntry(row);
      const expected = chainHash({
        seq: entry.seq,
        at: entry.at,
        who: entry.who,
        method: entry.method,
        path: entry.path,
        status: entry.status,
        bodyHash: entry.bodyHash,
        meta: JSON.stringify(entry.meta),
        prevHash
      });
      if (expected !== entry.hash || (entry.prevHash ?? '') !== prevHash) {
        return { ok: false, entries: rows.length, brokenAtSeq: entry.seq };
      }
      prevHash = entry.hash;
    }
    return { ok: true, entries: rows.length, brokenAtSeq: null };
  }

  return { append, list, count, verify };
}
