/**
 * Tipos mínimos de `bun:sqlite` usados pelo adaptador `server/sqlite-bun-compat.ts`.
 *
 * Existe porque o projeto não depende de `@types/bun`: só esta API é consumida
 * quando o servidor roda sob Bun. Se o adaptador passar a usar mais da API do
 * Bun, o tipo precisa ser declarado aqui.
 */
declare module 'bun:sqlite' {
  export interface BunRunResult {
    changes: number;
    lastInsertRowid: number | bigint;
  }

  export interface BunStatement<Row = unknown> {
    run(...params: unknown[]): BunRunResult;
    get(...params: unknown[]): Row | null;
    all(...params: unknown[]): Row[];
    iterate(...params: unknown[]): IterableIterator<Row>;
    finalize(): void;
    readonly columnNames: string[];
  }

  export interface BunDatabaseOptions {
    readonly?: boolean;
    create?: boolean;
    strict?: boolean;
  }

  export class Database {
    constructor(filename?: string, options?: BunDatabaseOptions);
    prepare<Row = unknown>(sql: string): BunStatement<Row>;
    query<Row = unknown>(sql: string): BunStatement<Row>;
    run(sql: string, ...params: unknown[]): BunRunResult;
    exec(sql: string): void;
    transaction<Args extends unknown[], Result>(
      fn: (...args: Args) => Result
    ): (...args: Args) => Result;
    close(): void;
  }
}
