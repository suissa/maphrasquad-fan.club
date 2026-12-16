/**
 * Snapshot social estatico — o dado publico do canal gravado em disco uma vez
 * por dia (`server/social-sync.ts`) e servido pela API (`GET /api/social/youtube`).
 *
 * Por que arquivo e nao consulta ao vivo: a pagina do canal nao tem SLA, pode
 * mudar de formato e nao deve entrar no caminho de uma requisicao do front. O
 * snapshot e o contrato estavel; o coletor roda fora do horario de pico.
 *
 * O arquivo fica em `social/youtube.json` na raiz do repo (versionado, para o
 * front nunca depender de o coletor ter rodado) e e lido com cache por mtime.
 * Nao pode ficar em `data/`: nos containers `data/` e um volume, e o snapshot
 * nao seria visto pelo processo da API.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSocialDataSource, type SocialDataSource } from './social-contract.js';

declare const brand: unique symbol;

/** Marca nominal: caminho de snapshot (nunca uma string qualquer). */
export type SnapshotPath = string & { readonly [brand]: 'SnapshotPath' };

export interface SnapshotVideo {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: string;
  readonly views: number | null;
  readonly likes: number | null;
}

export interface SocialSnapshot {
  readonly schemaVersion: '1.0.0';
  readonly generatedAt: string;
  readonly source: SocialDataSource;
  readonly channel: {
    readonly handle: string;
    readonly displayName: string;
    readonly url: string;
    readonly subscribers: number | null;
    readonly subscribersLabel: string | null;
    readonly videos: number | null;
    readonly totalViews: number | null;
    readonly joinedLabel: string | null;
  };
  /** Agregado real dos videos do feed dentro do periodo coletado. */
  readonly totals: {
    readonly videos: number;
    readonly views: number;
    readonly likes: number;
  };
  readonly period: {
    readonly since: string;
    readonly until: string;
  };
  readonly videos: readonly SnapshotVideo[];
}

/** Raiz do repositorio a partir deste arquivo (`server/dist/` em producao). */
export function repoRoot(): string {
  return resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
}

export function defaultSnapshotPath(): SnapshotPath {
  return resolve(process.env['SOCIAL_SNAPSHOT'] ?? resolve(repoRoot(), 'social', 'youtube.json')) as SnapshotPath;
}

/** Snapshot do canal @maphrasquad usado pela pagina /channel/. */
export function channelSnapshotPath(): SnapshotPath {
  return resolve(process.env['CHANNEL_SNAPSHOT'] ?? resolve(repoRoot(), 'social', 'maphrasquad.json')) as SnapshotPath;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** Validacao minima: o front pode confiar no formato, ou receber 503. */
export function isSocialSnapshot(value: unknown): value is SocialSnapshot {
  if (!isRecord(value)) return false;
  if (value['schemaVersion'] !== '1.0.0' || !isSocialDataSource(value['source'])) return false;
  if (typeof value['generatedAt'] !== 'string') return false;
  if (!isRecord(value['channel']) || typeof value['channel']['handle'] !== 'string') return false;
  if (!isRecord(value['totals']) || typeof value['totals']['views'] !== 'number') return false;
  return Array.isArray(value['videos']);
}

interface CachedSnapshot {
  readonly path: string;
  readonly mtimeMs: number;
  readonly size: number;
  readonly value: SocialSnapshot;
}

let cache: CachedSnapshot | undefined;

/**
 * Le o snapshot do disco. `null` quando ainda nao foi coletado (o coletor e a
 * unica fonte) — nunca inventa um snapshot vazio.
 */
export function readSocialSnapshot(path: SnapshotPath = defaultSnapshotPath()): SocialSnapshot | null {
  if (!existsSync(path)) return null;

  const info = statSync(path);
  if (cache !== undefined && cache.path === path && cache.mtimeMs === info.mtimeMs && cache.size === info.size) {
    return cache.value;
  }

  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isSocialSnapshot(parsed)) throw new Error(`SNAPSHOT_INVALIDO: ${path}`);
  cache = { path, mtimeMs: info.mtimeMs, size: info.size, value: parsed };
  return parsed;
}
