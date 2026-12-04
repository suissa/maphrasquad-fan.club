/**
 * maphrasquad — favoritos por identidade (issue #29)
 *
 * Diferente de:
 *   coracoes (hearts)  -> reacao rapida por alvo, tambem anonima;
 *   "Minha favorita"   -> votacao global por video (poll publico).
 *
 * Favorito aqui e um item salvo por uma identidade (conta ou visitante) para
 * uma musica ou uma reaction: um registro por (quem, escopo, alvo). O sinal e
 * sempre interno: nunca se soma a visualizacoes/alcance externo do YouTube.
 *
 * O store recebe o banco por injecao para poder ser testado em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { nowISO } from './db.js';

export type FavoriteScope = 'song' | 'reaction';

export interface FavoriteState {
  count: number;
  mine: boolean;
  /** Marca explicita: favorito e sinal interno, nao alcance externo. */
  signal: 'internal';
}

export interface FavoriteRecord {
  scope: FavoriteScope;
  targetId: string;
  createdAt: string;
}

export interface FavoriteStore {
  state(who: string, scope: FavoriteScope, target: string): FavoriteState;
  toggle(who: string, scope: FavoriteScope, target: string, on?: boolean): FavoriteState;
  countsFor(scope: FavoriteScope, targets: string[]): Record<string, number>;
  listFor(who: string, limit?: number): FavoriteRecord[];
}

const SCOPES: readonly FavoriteScope[] = ['song', 'reaction'];

export function isFavoriteScope(value: unknown): value is FavoriteScope {
  return typeof value === 'string' && (SCOPES as readonly string[]).includes(value);
}

export function cleanFavoriteTarget(value: unknown): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, 120);
}

/** Identidade no formato de identityOf(): "u:<userId>" para conta, "v:<visitorId>" para visitante. */
export function cleanFavoriteIdentity(value: unknown): string {
  const who = String(value ?? '').trim().slice(0, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

export function createFavoriteStore(db: BetterSqlite3.Database): FavoriteStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS favorites (
      who        TEXT NOT NULL,
      scope      TEXT NOT NULL CHECK(scope IN ('song','reaction')),
      target_id  TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (who, scope, target_id)
    );
    CREATE INDEX IF NOT EXISTS idx_favorites_target ON favorites(scope, target_id);
    CREATE INDEX IF NOT EXISTS idx_favorites_who ON favorites(who, created_at DESC);
  `);

  const stmtCount = db.prepare('SELECT COUNT(*) AS n FROM favorites WHERE scope = ? AND target_id = ?');
  const stmtAll = db.prepare('SELECT target_id, COUNT(*) AS n FROM favorites WHERE scope = ? GROUP BY target_id');
  const stmtMine = db.prepare('SELECT 1 AS x FROM favorites WHERE who = ? AND scope = ? AND target_id = ?');
  const stmtInsert = db.prepare('INSERT OR IGNORE INTO favorites (who, scope, target_id, created_at) VALUES (?, ?, ?, ?)');
  const stmtDelete = db.prepare('DELETE FROM favorites WHERE who = ? AND scope = ? AND target_id = ?');
  const stmtList = db.prepare(
    'SELECT scope, target_id, created_at FROM favorites WHERE who = ? ORDER BY created_at DESC, target_id ASC LIMIT ?'
  );

  function countFor(scope: FavoriteScope, target: string): number {
    return (stmtCount.get(scope, target) as { n: number }).n;
  }

  function has(who: string, scope: FavoriteScope, target: string): boolean {
    return Boolean(stmtMine.get(who, scope, target));
  }

  function state(who: string, scope: FavoriteScope, target: string): FavoriteState {
    return { count: countFor(scope, target), mine: who ? has(who, scope, target) : false, signal: 'internal' };
  }

  function toggle(who: string, scope: FavoriteScope, target: string, on?: boolean): FavoriteState {
    if (!who) throw new Error('identidade obrigatoria');
    const current = has(who, scope, target);
    const want = typeof on === 'boolean' ? on : !current;
    if (want && !current) stmtInsert.run(who, scope, target, nowISO());
    if (!want && current) stmtDelete.run(who, scope, target);
    return state(who, scope, target);
  }

  function countsFor(scope: FavoriteScope, targets: string[]): Record<string, number> {
    const rows = stmtAll.all(scope) as Array<{ target_id: string; n: number }>;
    const counts = new Map(rows.map((row) => [row.target_id, row.n]));
    const out: Record<string, number> = {};
    for (const target of targets) out[target] = counts.get(target) ?? 0;
    return out;
  }

  function listFor(who: string, limit = 100): FavoriteRecord[] {
    if (!who) return [];
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 100)));
    const rows = stmtList.all(who, size) as Array<{ scope: FavoriteScope; target_id: string; created_at: string }>;
    return rows.map((row) => ({ scope: row.scope, targetId: row.target_id, createdAt: row.created_at }));
  }

  return { state, toggle, countsFor, listFor };
}
