/**
 * localStorage tipado.
 *
 * Todo acesso e protegido (modo privado/Navegador sem storage), o parse tem
 * guarda de tipo e o valor lido passa por um validador. Nada de JSON.parse
 * solto: em caso de dado corrompido o fallback e explicito.
 */
import type { Result } from './result.js';
import { err, ok } from './result.js';

export type Guard<T> = (value: unknown) => value is T;

/** Motivo da falha de leitura: ausente, JSON invalido ou shape diferente. */
export type StorageError =
  | { readonly kind: 'missing' }
  | { readonly kind: 'parse' }
  | { readonly kind: 'shape' };

export const KEYS = {
  visitor: 'maphra-visitor',
  theme: 'maphra-theme',
  // v2: o site passou a abrir em INGLES por padrao; a chave nova ignora a
  // preferencia antiga (quem tinha 'pt' salvo continua vendo o site em ingles
  // ate escolher PT de novo no seletor do topo).
  lang: 'maphra-lang-v2',
  favorites: 'maphra-favorites',
  galleryLocal: 'maphra-gallery-local',
  prefs: 'maphra-prefs',
} as const;

export type StorageKey = (typeof KEYS)[keyof typeof KEYS];

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readString(key: StorageKey): string | null {
  const store = storage();
  if (store === null) return null;
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

export function writeString(key: StorageKey, value: string): boolean {
  const store = storage();
  if (store === null) return false;
  try {
    store.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: StorageKey): void {
  const store = storage();
  if (store === null) return;
  try {
    store.removeItem(key);
  } catch {
    /* storage bloqueado: nada a fazer */
  }
}

export function readJson<T>(key: StorageKey, guard: Guard<T>): Result<T, StorageError> {
  const raw = readString(key);
  if (raw === null) return err({ kind: 'missing' as const });
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return err({ kind: 'parse' as const });
  }
  if (!guard(parsed)) return err({ kind: 'shape' as const });
  return ok(parsed);
}

export function readJsonOr<T>(key: StorageKey, guard: Guard<T>, fallback: T): T {
  const result = readJson(key, guard);
  return result.ok ? result.value : fallback;
}

export function writeJson(key: StorageKey, value: unknown): boolean {
  try {
    return writeString(key, JSON.stringify(value));
  } catch {
    return false;
  }
}

/* ------------------------- identidade do visitante ------------------------ */

export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function uuid(): string {
  try {
    if (typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
  } catch {
    /* cai no fallback */
  }
  return `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Mesma chave `maphra-visitor` usada pelo front antigo: votos continuam valendo. */
export function visitorId(): string {
  const existing = readString(KEYS.visitor);
  if (existing !== null && existing.length > 0) return existing;
  const created = uuid();
  writeString(KEYS.visitor, created);
  return created;
}
