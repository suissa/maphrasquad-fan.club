/**
 * maphrasquad — corações (curtidas) por alvo.
 *
 * Banco: a tabela `hearts` do `data/community.db`.
 *
 * Regra do produto (issue do usuário, 07/12):
 *  - **cover (scope `song`)**: cada visitante tem **um** coração. Curtir outro
 *    cover move a curtida — o anterior perde 1 na contagem em vez de acumular.
 *  - demais escopos (`reaction`, `gallery`, `blog`): curtida é por alvo e pode
 *    haver várias.
 *
 * O store recebe o banco por injeção para poder ser testado em memória.
 */

export type HeartScope = 'song' | 'reaction' | 'gallery' | 'blog';

export interface HeartState {
  count: number;
  mine: boolean;
}

/** Escopo em que o coração é uma escolha única por identidade ("favorita"). */
export const EXCLUSIVE_HEART_SCOPE: HeartScope = 'song';

export interface HeartStore {
  count(scope: HeartScope, target: string): number;
  mine(who: string, scope: HeartScope, target: string): boolean;
  counts(scope: HeartScope): Map<string, number>;
  mineAll(who: string, scope: HeartScope): string[];
  mineAllDetailed(who: string, scope: HeartScope): Array<{ targetId: string; createdAt: string }>;
  toggle(who: string, scope: HeartScope, target: string, on?: boolean): HeartState;
  /** Mantém só o coração mais recente de cada identidade no escopo exclusivo. */
  pruneExclusive(): number;
}

/** O mínimo do `better-sqlite3` que o store usa (permite banco em memória). */
export interface HeartDb {
  exec(sql: string): unknown;
  prepare(sql: string): {
    run(...params: unknown[]): { changes: number | bigint };
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
  };
  transaction(fn: () => unknown): () => unknown;
}

export function createHeartStore(db: HeartDb): HeartStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS hearts (
      who        TEXT NOT NULL,
      scope      TEXT NOT NULL,
      target_id  TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (who, scope, target_id)
    );
    CREATE INDEX IF NOT EXISTS idx_hearts_target ON hearts(scope, target_id);
  `);

  const stmtCount = db.prepare('SELECT COUNT(*) AS n FROM hearts WHERE scope = ? AND target_id = ?');
  const stmtMine = db.prepare('SELECT 1 AS x FROM hearts WHERE who = ? AND scope = ? AND target_id = ?');
  const stmtAll = db.prepare('SELECT target_id, COUNT(*) AS n FROM hearts WHERE scope = ? GROUP BY target_id');
  const stmtMineAll = db.prepare('SELECT target_id FROM hearts WHERE who = ? AND scope = ?');
  const stmtMineAllDetailed = db.prepare('SELECT target_id, created_at FROM hearts WHERE who = ? AND scope = ? ORDER BY created_at DESC, rowid DESC');
  const stmtInsert = db.prepare('INSERT OR IGNORE INTO hearts (who, scope, target_id, created_at) VALUES (?, ?, ?, ?)');
  const stmtDelete = db.prepare('DELETE FROM hearts WHERE who = ? AND scope = ? AND target_id = ?');
  const stmtDeleteOtherInScope = db.prepare(
    'DELETE FROM hearts WHERE who = ? AND scope = ? AND target_id <> ?'
  );

  function count(scope: HeartScope, target: string): number {
    return (stmtCount.get(scope, target) as { n: number }).n;
  }

  function mine(who: string, scope: HeartScope, target: string): boolean {
    if (!who) return false;
    return Boolean(stmtMine.get(who, scope, target));
  }

  function counts(scope: HeartScope): Map<string, number> {
    const rows = stmtAll.all(scope) as Array<{ target_id: string; n: number }>;
    return new Map(rows.map((row) => [row.target_id, row.n]));
  }

  function mineAll(who: string, scope: HeartScope): string[] {
    if (!who) return [];
    return (stmtMineAll.all(who, scope) as Array<{ target_id: string }>).map((row) => row.target_id);
  }

  function mineAllDetailed(who: string, scope: HeartScope): Array<{ targetId: string; createdAt: string }> {
    if (!who) return [];
    return (stmtMineAllDetailed.all(who, scope) as Array<{ target_id: string; created_at: string }>).map((row) => ({
      targetId: row.target_id,
      createdAt: row.created_at,
    }));
  }

  /**
   * Liga/desliga o coração. `on` explícito evita ambiguidade entre navegadores
   * com estado velho; sem `on`, alterna a partir do estado real do banco.
   */
  function toggle(who: string, scope: HeartScope, target: string, on?: boolean): HeartState {
    if (!who) return { count: count(scope, target), mine: false };
    const has = mine(who, scope, target);
    const want = typeof on === 'boolean' ? on : !has;

    const write = db.transaction(() => {
      if (!want) {
        if (has) stmtDelete.run(who, scope, target);
        return;
      }
      if (scope === EXCLUSIVE_HEART_SCOPE) {
        // a favorita de um visitante é uma só: sair do cover anterior é implícito
        stmtDeleteOtherInScope.run(who, scope, target);
      }
      if (!has) stmtInsert.run(who, scope, target, new Date().toISOString());
    });
    write();

    return { count: count(scope, target), mine: want };
  }

  function pruneExclusive(): number {
    const result = db
      .prepare(
        `DELETE FROM hearts
          WHERE scope = ?
            AND rowid NOT IN (
              SELECT rowid FROM (
                SELECT rowid, ROW_NUMBER() OVER (PARTITION BY who ORDER BY created_at DESC, rowid DESC) AS rn
                  FROM hearts
                 WHERE scope = ?
              ) WHERE rn = 1
            )`
      )
      .run(EXCLUSIVE_HEART_SCOPE, EXCLUSIVE_HEART_SCOPE);
    return Number(result.changes) || 0;
  }

  return { count, mine, counts, mineAll, mineAllDetailed, toggle, pruneExclusive };
}
