/**
 * Adaptador de `better-sqlite3` sobre `bun:sqlite`.
 *
 * Por que existe: `better-sqlite3` é um módulo nativo que o Bun recusa carregar
 * ("'better-sqlite3' is not yet supported in Bun"). O código do projeto, os
 * scripts e os testes falam a API do better-sqlite3; este arquivo implementa essa
 * mesma API (subconjunto realmente usado) em cima de `bun:sqlite`, que é o driver
 * SQLite nativo do Bun.
 *
 * Como entra no projeto: `tsconfig.json` mapeia o especificador `better-sqlite3`
 * para este arquivo. Bun respeita `paths` do tsconfig em tempo de execução, então
 * `import Database from 'better-sqlite3'` resolve para cá quando o processo roda
 * sob Bun e para o pacote real (nativo) quando roda sob Node — o `tsc` não
 * reescreve especificadores, então `server/dist/*.js` continua importando o nome
 * `better-sqlite3`.
 *
 * Contrato preservado do better-sqlite3:
 * - `new Database(file, { timeout })` aplica `PRAGMA busy_timeout` (padrão 5000ms);
 * - `prepare(sql)` devolve statement com `run/get/all/iterate`;
 * - `get()` devolve `undefined` (e não `null`) quando não há linha;
 * - `run()` devolve `{ changes, lastInsertRowid }`;
 * - `exec()` aceita vários comandos e devolve o próprio banco;
 * - `pragma(sql)` devolve as linhas do PRAGMA;
 * - `transaction(fn)` devolve função que executa com BEGIN/COMMIT e faz rollback
 *   quando `fn` lança.
 */
import { Database as BunDatabase, type BunStatement, type BunDatabaseOptions } from 'bun:sqlite';

export interface RunResult {
  changes: number;
  lastInsertRowid: number | bigint;
}

export interface Statement<Row = unknown> {
  readonly source: string;
  run(...params: unknown[]): RunResult;
  get(...params: unknown[]): Row | undefined;
  all(...params: unknown[]): Row[];
  iterate(...params: unknown[]): IterableIterator<Row>;
}

export interface DatabaseOptions {
  /** Tempo máximo, em ms, de espera por lock do SQLite. Padrão 5000 como no better-sqlite3. */
  timeout?: number;
  readonly?: boolean;
  fileMustExist?: boolean;
}

export interface DatabaseInstance {
  readonly name: string;
  prepare<Row = unknown>(source: string): Statement<Row>;
  exec(source: string): DatabaseInstance;
  pragma<Result = unknown>(source: string, options?: { simple?: boolean }): Result;
  transaction<Args extends unknown[], Result>(
    fn: (...args: Args) => Result
  ): (...args: Args) => Result;
  close(): DatabaseInstance;
}

const DEFAULT_BUSY_TIMEOUT_MS = 5000;

class PreparedStatement<Row = unknown> implements Statement<Row> {
  readonly source: string;
  readonly #handle: BunStatement<Row>;

  constructor(source: string, handle: BunStatement<Row>) {
    this.source = source;
    this.#handle = handle;
  }

  run(...params: unknown[]): RunResult {
    const result = this.#handle.run(...params);
    return { changes: result.changes, lastInsertRowid: result.lastInsertRowid };
  }

  get(...params: unknown[]): Row | undefined {
    // bun:sqlite devolve `null` quando nao ha linha; better-sqlite3 devolve `undefined`.
    const row = this.#handle.get(...params);
    return row === null ? undefined : row;
  }

  all(...params: unknown[]): Row[] {
    return this.#handle.all(...params);
  }

  iterate(...params: unknown[]): IterableIterator<Row> {
    return this.#handle.iterate(...params);
  }
}

class Database implements DatabaseInstance {
  readonly name: string;
  readonly #handle: BunDatabase;

  constructor(filename: string, options: DatabaseOptions = {}) {
    const bunOptions: BunDatabaseOptions = {
      readonly: options.readonly === true,
      create: options.fileMustExist !== true,
    };
    this.#handle = new BunDatabase(filename, bunOptions);
    this.name = filename;
    const timeout = options.timeout ?? DEFAULT_BUSY_TIMEOUT_MS;
    if (timeout > 0) this.#handle.exec(`PRAGMA busy_timeout = ${Math.trunc(timeout)}`);
  }

  prepare<Row = unknown>(source: string): Statement<Row> {
    return new PreparedStatement<Row>(source, this.#handle.prepare<Row>(source));
  }

  exec(source: string): this {
    this.#handle.exec(source);
    return this;
  }

  pragma<Result = unknown>(source: string, _options?: { simple?: boolean }): Result {
    return this.#handle.query(`PRAGMA ${source}`).all() as Result;
  }

  transaction<Args extends unknown[], Result>(
    fn: (...args: Args) => Result
  ): (...args: Args) => Result {
    const transactional = this.#handle.transaction(fn);
    return (...args: Args): Result => transactional(...args);
  }

  close(): this {
    this.#handle.close();
    return this;
  }
}

declare namespace Database {
  /** Tipo da instância, equivalente a `BetterSqlite3.Database` nas typings originais. */
  export type Database = DatabaseInstance;
}

export default Database;
