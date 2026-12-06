/**
 * Result como uniao discriminada.
 *
 * Substitui `throw`/`try-catch` no fluxo principal: cada operacao devolve
 * `Ok` ou `Err` e o consumidor e obrigado pelo compilador a tratar o erro.
 */
export type Result<T, E = ApiError> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export interface ApiError {
  readonly kind: 'http' | 'network' | 'parse' | 'timeout' | 'aborted';
  readonly status: number;
  readonly message: string;
  readonly details?: unknown;
}

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function apiError(kind: ApiError['kind'], message: string, status = 0, details?: unknown): ApiError {
  return details === undefined ? { kind, status, message } : { kind, status, message, details };
}

/** Extrai o valor ou devolve o fallback; util em render que nao pode falhar. */
export function withFallback<T, F>(result: Result<T>, fallback: F): T | F {
  return result.ok ? result.value : fallback;
}

/** Encadeia operacoes que podem falhar sem aninhar try/catch. */
export function mapResult<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok(fn(result.value)) : result;
}
