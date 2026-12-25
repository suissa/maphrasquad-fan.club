/**
 * Página "MY DREAM" por usuário: o clipe, feat ou momento dos sonhos com a MAPHRA.
 *
 * Tipagem nominal semântica: nenhum identificador ou campo de domínio circula
 * como string solta fora das bordas de validação e persistência.
 */
import type Database from 'better-sqlite3';
import { parseYouTubeLink, type YouTubeVideoId } from './youtube.js';

declare const dreamUserIdBrand: unique symbol;
declare const dreamHeadlineBrand: unique symbol;
declare const dreamStoryBrand: unique symbol;
declare const dreamArtistNameBrand: unique symbol;
declare const dreamYouTubeUrlBrand: unique symbol;
declare const dreamReferenceTitleBrand: unique symbol;
declare const dreamIsoTimestampBrand: unique symbol;

export type DreamUserId = string & { readonly [dreamUserIdBrand]: 'DreamUserId' };
export type DreamHeadline = string & { readonly [dreamHeadlineBrand]: 'DreamHeadline' };
export type DreamStory = string & { readonly [dreamStoryBrand]: 'DreamStory' };
export type DreamArtistName = string & { readonly [dreamArtistNameBrand]: 'DreamArtistName' };
export type DreamYouTubeUrl = string & { readonly [dreamYouTubeUrlBrand]: 'DreamYouTubeUrl' };
export type DreamReferenceTitle = string & { readonly [dreamReferenceTitleBrand]: 'DreamReferenceTitle' };
export type DreamIsoTimestamp = string & { readonly [dreamIsoTimestampBrand]: 'DreamIsoTimestamp' };

export const DREAM_LIMITS = {
  headlineMax: 160,
  storyMax: 4000,
  referenceTitleMax: 180,
  artistNameMax: 80,
  artistsMax: 10,
} as const;

export interface DreamView {
  readonly headline: DreamHeadline;
  readonly story: DreamStory;
  readonly referenceUrl: DreamYouTubeUrl | null;
  readonly referenceVideoId: YouTubeVideoId | null;
  readonly referenceTitle: DreamReferenceTitle | null;
  readonly dreamFeat: readonly DreamArtistName[];
  readonly bonusFeat: readonly DreamArtistName[];
  readonly updatedAt: DreamIsoTimestamp;
}

export interface DreamSummary {
  readonly headline: DreamHeadline;
  readonly referenceVideoId: YouTubeVideoId | null;
  readonly dreamFeat: readonly DreamArtistName[];
  readonly bonusFeat: readonly DreamArtistName[];
  readonly updatedAt: DreamIsoTimestamp;
}

export interface DreamInput {
  readonly headline: DreamHeadline;
  readonly story: DreamStory;
  readonly referenceUrl: DreamYouTubeUrl | null;
  readonly referenceTitle: DreamReferenceTitle | null;
  readonly dreamFeat: readonly DreamArtistName[];
  readonly bonusFeat: readonly DreamArtistName[];
}

export class DreamValidationError extends Error {
  readonly status = 400;
  constructor(message: string) {
    super(message);
    this.name = 'DreamValidationError';
  }
}

export function asDreamUserId(raw: string): DreamUserId {
  const value = String(raw || '').trim();
  if (!value) throw new DreamValidationError('userId obrigatório');
  return value as DreamUserId;
}

function asIsoTimestamp(raw: string): DreamIsoTimestamp {
  return raw as DreamIsoTimestamp;
}

function parseArtistList(raw: unknown, fieldLabel: string): readonly DreamArtistName[] {
  let items: string[];
  if (raw === undefined || raw === null || raw === '') {
    return [];
  } else if (Array.isArray(raw)) {
    items = raw.map((item) => String(item ?? '').trim());
  } else if (typeof raw === 'string') {
    items = raw
      .split(/\r?\n|,|;/)
      .map((item) => item.trim());
  } else {
    throw new DreamValidationError(`${fieldLabel}: formato inválido`);
  }

  const seen = new Set<string>();
  const out: DreamArtistName[] = [];
  for (const item of items) {
    if (!item) continue;
    const clipped = item.slice(0, DREAM_LIMITS.artistNameMax);
    const key = clipped.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clipped as DreamArtistName);
    if (out.length >= DREAM_LIMITS.artistsMax) break;
  }
  return out;
}

/**
 * Valida e normaliza o payload recebido em `PUT /api/profile/dream`.
 * Qualquer link de referência passa por `parseYouTubeLink`, rejeitando URLs
 * que não sejam do YouTube.
 */
export function parseDreamInput(raw: unknown): DreamInput {
  if (typeof raw !== 'object' || raw === null) {
    throw new DreamValidationError('corpo inválido');
  }
  const body = raw as Record<string, unknown>;
  const headlineRaw = typeof body.headline === 'string' ? body.headline.trim() : '';
  if (headlineRaw.length < 3) {
    throw new DreamValidationError('título do sonho obrigatório (mínimo 3 caracteres)');
  }
  if (headlineRaw.length > DREAM_LIMITS.headlineMax) {
    throw new DreamValidationError(`título muito longo (máximo ${DREAM_LIMITS.headlineMax} caracteres)`);
  }

  const storyRaw = typeof body.story === 'string' ? body.story.replace(/\r\n/g, '\n').trim() : '';
  if (storyRaw.length < 10) {
    throw new DreamValidationError('descrição do sonho obrigatória (mínimo 10 caracteres)');
  }
  if (storyRaw.length > DREAM_LIMITS.storyMax) {
    throw new DreamValidationError(`descrição muito longa (máximo ${DREAM_LIMITS.storyMax} caracteres)`);
  }

  let referenceUrl: DreamYouTubeUrl | null = null;
  if (typeof body.referenceUrl === 'string' && body.referenceUrl.trim().length > 0) {
    try {
      const link = parseYouTubeLink(body.referenceUrl.trim());
      referenceUrl = `https://www.youtube.com/watch?v=${link.id}` as DreamYouTubeUrl;
    } catch {
      throw new DreamValidationError('link de referência inválido: informe uma URL pública do YouTube');
    }
  }

  const titleRaw = typeof body.referenceTitle === 'string' ? body.referenceTitle.trim() : '';
  const referenceTitle = titleRaw.length > 0
    ? (titleRaw.slice(0, DREAM_LIMITS.referenceTitleMax) as DreamReferenceTitle)
    : null;

  const dreamFeat = parseArtistList(body.dreamFeat, 'dreamFeat');
  const bonusFeat = parseArtistList(body.bonusFeat, 'bonusFeat');

  return {
    headline: headlineRaw as DreamHeadline,
    story: storyRaw as DreamStory,
    referenceUrl,
    referenceTitle,
    dreamFeat,
    bonusFeat,
  };
}

interface DreamRow {
  user_id: string;
  headline: string;
  story: string;
  reference_url: string | null;
  reference_title: string | null;
  dream_feat: string;
  bonus_feat: string;
  updated_at: string;
}

function decodeArtistColumn(raw: string | null): readonly DreamArtistName[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .slice(0, DREAM_LIMITS.artistsMax)
      .map((item) => item.trim().slice(0, DREAM_LIMITS.artistNameMax) as DreamArtistName);
  } catch {
    return [];
  }
}

function extractVideoIdSafe(rawUrl: string | null): YouTubeVideoId | null {
  if (!rawUrl) return null;
  try {
    return parseYouTubeLink(rawUrl).id;
  } catch {
    return null;
  }
}

function rowToView(row: DreamRow): DreamView {
  const referenceVideoId = extractVideoIdSafe(row.reference_url);
  return {
    headline: row.headline as DreamHeadline,
    story: row.story as DreamStory,
    referenceUrl: row.reference_url ? (row.reference_url as DreamYouTubeUrl) : null,
    referenceVideoId,
    referenceTitle: row.reference_title ? (row.reference_title as DreamReferenceTitle) : null,
    dreamFeat: decodeArtistColumn(row.dream_feat),
    bonusFeat: decodeArtistColumn(row.bonus_feat),
    updatedAt: asIsoTimestamp(row.updated_at),
  };
}

export interface DreamStore {
  get(userId: DreamUserId): DreamView | null;
  getSummary(userId: DreamUserId): DreamSummary | null;
  save(userId: DreamUserId, input: DreamInput, now?: () => string): DreamView;
  remove(userId: DreamUserId): boolean;
}

export function createDreamStore(db: Database.Database): DreamStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profile_dreams (
      user_id         TEXT PRIMARY KEY,
      headline        TEXT NOT NULL,
      story           TEXT NOT NULL,
      reference_url   TEXT,
      reference_title TEXT,
      dream_feat      TEXT NOT NULL DEFAULT '[]',
      bonus_feat      TEXT NOT NULL DEFAULT '[]',
      updated_at      TEXT NOT NULL
    );
  `);

  const stmtGet = db.prepare('SELECT * FROM profile_dreams WHERE user_id = ?');
  const stmtUpsert = db.prepare(`
    INSERT INTO profile_dreams (
      user_id, headline, story, reference_url, reference_title, dream_feat, bonus_feat, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      headline = excluded.headline,
      story = excluded.story,
      reference_url = excluded.reference_url,
      reference_title = excluded.reference_title,
      dream_feat = excluded.dream_feat,
      bonus_feat = excluded.bonus_feat,
      updated_at = excluded.updated_at
  `);
  const stmtDelete = db.prepare('DELETE FROM profile_dreams WHERE user_id = ?');

  return {
    get(userId: DreamUserId): DreamView | null {
      const row = stmtGet.get(userId) as DreamRow | undefined;
      return row ? rowToView(row) : null;
    },

    getSummary(userId: DreamUserId): DreamSummary | null {
      const row = stmtGet.get(userId) as DreamRow | undefined;
      if (!row) return null;
      const view = rowToView(row);
      return {
        headline: view.headline,
        referenceVideoId: view.referenceVideoId,
        dreamFeat: view.dreamFeat,
        bonusFeat: view.bonusFeat,
        updatedAt: view.updatedAt,
      };
    },

    save(userId: DreamUserId, input: DreamInput, now: () => string = () => new Date().toISOString()): DreamView {
      const updatedAt = asIsoTimestamp(now());
      stmtUpsert.run(
        userId,
        input.headline,
        input.story,
        input.referenceUrl,
        input.referenceTitle,
        JSON.stringify(input.dreamFeat),
        JSON.stringify(input.bonusFeat),
        updatedAt,
      );
      return {
        headline: input.headline,
        story: input.story,
        referenceUrl: input.referenceUrl,
        referenceVideoId: input.referenceUrl ? extractVideoIdSafe(input.referenceUrl) : null,
        referenceTitle: input.referenceTitle,
        dreamFeat: input.dreamFeat,
        bonusFeat: input.bonusFeat,
        updatedAt,
      };
    },

    remove(userId: DreamUserId): boolean {
      const info = stmtDelete.run(userId);
      return info.changes > 0;
    },
  };
}
