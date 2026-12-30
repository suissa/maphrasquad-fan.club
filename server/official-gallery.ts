/**
 * Galerias oficiais do site (`official_galleries` / `official_gallery_photos`).
 *
 * Persistencia em SQLite (`data/interactions.db`) para funcionar sem depender de
 * PostgreSQL. Totalmente separada de `profile_arts`: artes de usuarios ficam
 * apenas nos seus proprios perfis (`/profile/<nick>/`), enquanto galerias
 * criadas aqui aparecem na pagina oficial (`/gallery/`).
 */
import { randomUUID } from 'node:crypto';
import type BetterSqlite3 from 'better-sqlite3';

declare const officialGalleryIdBrand: unique symbol;
declare const officialGallerySlugBrand: unique symbol;
declare const officialGalleryTitleBrand: unique symbol;
declare const officialGalleryDescriptionBrand: unique symbol;
declare const officialGallerySortOrderBrand: unique symbol;
declare const officialGalleryPhotoIdBrand: unique symbol;
declare const officialGalleryFilenameBrand: unique symbol;
declare const officialGalleryAltBrand: unique symbol;
declare const officialGalleryActorIdBrand: unique symbol;
declare const officialGalleryTimestampBrand: unique symbol;
declare const officialGalleryMimeBrand: unique symbol;
declare const officialGalleryDimensionBrand: unique symbol;
declare const officialGalleryByteSizeBrand: unique symbol;
declare const officialGalleryPhotoSrcBrand: unique symbol;

export type OfficialGalleryId = string & { readonly [officialGalleryIdBrand]: 'OfficialGalleryId' };
export type OfficialGallerySlug = string & { readonly [officialGallerySlugBrand]: 'OfficialGallerySlug' };
export type OfficialGalleryTitle = string & { readonly [officialGalleryTitleBrand]: 'OfficialGalleryTitle' };
export type OfficialGalleryDescription = string & { readonly [officialGalleryDescriptionBrand]: 'OfficialGalleryDescription' };
export type OfficialGallerySortOrder = number & { readonly [officialGallerySortOrderBrand]: 'OfficialGallerySortOrder' };
export type OfficialGalleryPhotoId = string & { readonly [officialGalleryPhotoIdBrand]: 'OfficialGalleryPhotoId' };
export type OfficialGalleryFilename = string & { readonly [officialGalleryFilenameBrand]: 'OfficialGalleryFilename' };
export type OfficialGalleryAlt = string & { readonly [officialGalleryAltBrand]: 'OfficialGalleryAlt' };
export type OfficialGalleryActorId = string & { readonly [officialGalleryActorIdBrand]: 'OfficialGalleryActorId' };
export type OfficialGalleryTimestamp = string & { readonly [officialGalleryTimestampBrand]: 'OfficialGalleryTimestamp' };
export type OfficialGalleryImageMime = string & { readonly [officialGalleryMimeBrand]: 'OfficialGalleryImageMime' };
export type OfficialGalleryDimensionPx = number & { readonly [officialGalleryDimensionBrand]: 'OfficialGalleryDimensionPx' };
export type OfficialGalleryByteSize = number & { readonly [officialGalleryByteSizeBrand]: 'OfficialGalleryByteSize' };
export type OfficialGalleryPhotoSrc = string & { readonly [officialGalleryPhotoSrcBrand]: 'OfficialGalleryPhotoSrc' };

export const OFFICIAL_GALLERY_PHOTO_MAX_WIDTH_PX = 1600 as OfficialGalleryDimensionPx;
const MAX_TITLE_LEN = 120;
const MAX_DESCRIPTION_LEN = 500;
const MAX_ALT_LEN = 180;
const MAX_SLUG_LEN = 80;
const MAX_FILENAME_LEN = 180;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UUID_RE = /^[a-f0-9-]{8,64}$/i;

export class OfficialGalleryError extends Error {
  readonly status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = 'OfficialGalleryError';
    this.status = status;
  }
}

export interface OfficialGallerySummary {
  readonly id: OfficialGalleryId;
  readonly slug: OfficialGallerySlug;
  readonly titleEn: OfficialGalleryTitle;
  readonly titlePt: OfficialGalleryTitle;
  readonly descriptionEn: OfficialGalleryDescription;
  readonly descriptionPt: OfficialGalleryDescription;
  readonly sortOrder: OfficialGallerySortOrder;
  readonly photoCount: number;
  readonly createdAt: OfficialGalleryTimestamp;
  readonly updatedAt: OfficialGalleryTimestamp;
}

export interface OfficialGalleryPhotoSummary {
  readonly id: OfficialGalleryPhotoId;
  readonly galleryId: OfficialGalleryId;
  readonly filename: OfficialGalleryFilename;
  readonly mime: OfficialGalleryImageMime;
  readonly width: OfficialGalleryDimensionPx;
  readonly height: OfficialGalleryDimensionPx;
  readonly sizeBytes: OfficialGalleryByteSize;
  readonly altEn: OfficialGalleryAlt;
  readonly altPt: OfficialGalleryAlt;
  readonly src: OfficialGalleryPhotoSrc;
  readonly createdAt: OfficialGalleryTimestamp;
}

export interface OfficialGalleryPhotoBinary {
  readonly id: OfficialGalleryPhotoId;
  readonly galleryId: OfficialGalleryId;
  readonly filename: OfficialGalleryFilename;
  readonly mime: OfficialGalleryImageMime;
  readonly sizeBytes: OfficialGalleryByteSize;
  readonly data: Buffer;
}

export interface OfficialGalleryPhotoMeta {
  readonly id: OfficialGalleryPhotoId;
  readonly galleryId: OfficialGalleryId;
  readonly slug: OfficialGallerySlug;
  readonly titleEn: OfficialGalleryTitle;
  readonly titlePt: OfficialGalleryTitle;
  readonly filename: OfficialGalleryFilename;
  readonly altEn: OfficialGalleryAlt;
  readonly altPt: OfficialGalleryAlt;
}

export interface OfficialGalleryPublicPhoto {
  readonly id: OfficialGalleryPhotoId;
  readonly src: OfficialGalleryPhotoSrc;
  readonly alt: OfficialGalleryAlt;
  readonly altEn: OfficialGalleryAlt;
  readonly altPt: OfficialGalleryAlt;
}

export interface OfficialGalleryPublicAlbum {
  readonly id: OfficialGallerySlug;
  readonly titleEn: OfficialGalleryTitle;
  readonly titlePt: OfficialGalleryTitle;
  readonly author: string;
  readonly license: string;
  readonly description: OfficialGalleryDescription | null;
  readonly descriptionPt: OfficialGalleryDescription | null;
  readonly photos: readonly OfficialGalleryPublicPhoto[];
}

export interface CreateOfficialGalleryInput {
  readonly titlePt?: unknown;
  readonly titleEn?: unknown;
  readonly title?: unknown;
  readonly slug?: unknown;
  readonly descriptionPt?: unknown;
  readonly descriptionEn?: unknown;
  readonly sortOrder?: unknown;
}

export interface SaveOfficialGalleryPhotoInput {
  readonly filename: OfficialGalleryFilename;
  readonly mime: OfficialGalleryImageMime;
  readonly width: OfficialGalleryDimensionPx;
  readonly height: OfficialGalleryDimensionPx;
  readonly sizeBytes: OfficialGalleryByteSize;
  readonly data: Buffer;
  readonly altPt?: unknown;
  readonly altEn?: unknown;
}

export interface OfficialGalleryStore {
  readonly listGalleries: () => readonly OfficialGallerySummary[];
  readonly getGalleryById: (id: OfficialGalleryId) => OfficialGallerySummary | undefined;
  readonly createGallery: (
    input: CreateOfficialGalleryInput,
    actorId: OfficialGalleryActorId | null,
  ) => OfficialGallerySummary;
  readonly listPhotos: (galleryId: OfficialGalleryId) => readonly OfficialGalleryPhotoSummary[];
  readonly addPhoto: (
    galleryId: OfficialGalleryId,
    input: SaveOfficialGalleryPhotoInput,
    actorId: OfficialGalleryActorId | null,
  ) => OfficialGalleryPhotoSummary;
  readonly getPhoto: (photoId: OfficialGalleryPhotoId) => OfficialGalleryPhotoBinary | undefined;
  readonly getPhotoMeta: (photoId: string) => OfficialGalleryPhotoMeta | undefined;
  readonly listPublicAlbums: () => readonly OfficialGalleryPublicAlbum[];
}

function cleanText(raw: unknown, maxLen: number): string {
  return String(raw ?? '')
    .replace(/\u0000/g, '')
    .trim()
    .slice(0, maxLen);
}

export function slugifyOfficialGallerySlug(raw: string): OfficialGallerySlug | null {
  const normalized = raw
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_SLUG_LEN);
  if (!normalized || !SLUG_RE.test(normalized)) return null;
  return normalized as OfficialGallerySlug;
}

export function asOfficialGalleryId(raw: unknown): OfficialGalleryId | null {
  const value = cleanText(raw, 64);
  if (!UUID_RE.test(value)) return null;
  return value as OfficialGalleryId;
}

export function asOfficialGalleryPhotoId(raw: unknown): OfficialGalleryPhotoId | null {
  const value = cleanText(raw, 64);
  if (!UUID_RE.test(value)) return null;
  return value as OfficialGalleryPhotoId;
}

export function asOfficialGalleryActorId(raw: string | null | undefined): OfficialGalleryActorId | null {
  if (!raw) return null;
  const value = cleanText(raw, 120);
  return value ? (value as OfficialGalleryActorId) : null;
}

export function asOfficialGalleryFilename(raw: unknown): OfficialGalleryFilename {
  const value = cleanText(raw, MAX_FILENAME_LEN).replace(/[\\/\r\n]+/g, '_');
  return (value || 'foto.webp') as OfficialGalleryFilename;
}

export function asOfficialGalleryMime(raw: string): OfficialGalleryImageMime {
  return raw as OfficialGalleryImageMime;
}

export function asOfficialGalleryDimension(raw: number): OfficialGalleryDimensionPx {
  return Math.max(0, Math.round(raw)) as OfficialGalleryDimensionPx;
}

export function asOfficialGalleryByteSize(raw: number): OfficialGalleryByteSize {
  return Math.max(0, Math.round(raw)) as OfficialGalleryByteSize;
}

function photoSrc(id: OfficialGalleryPhotoId): OfficialGalleryPhotoSrc {
  return `/api/official-gallery/photos/${encodeURIComponent(id)}` as OfficialGalleryPhotoSrc;
}

function isoNow(): OfficialGalleryTimestamp {
  return new Date().toISOString() as OfficialGalleryTimestamp;
}

interface GalleryDbRow {
  readonly id: string;
  readonly slug: string;
  readonly title_en: string;
  readonly title_pt: string;
  readonly description_en: string;
  readonly description_pt: string;
  readonly sort_order: number;
  readonly photo_count: number;
  readonly created_at: string;
  readonly updated_at: string;
}

interface PhotoSummaryDbRow {
  readonly id: string;
  readonly gallery_id: string;
  readonly filename: string;
  readonly mime: string;
  readonly width: number;
  readonly height: number;
  readonly size_bytes: number;
  readonly alt_en: string;
  readonly alt_pt: string;
  readonly created_at: string;
}

interface PhotoBinaryDbRow {
  readonly id: string;
  readonly gallery_id: string;
  readonly filename: string;
  readonly mime: string;
  readonly size_bytes: number;
  readonly data: Buffer;
}

interface PhotoMetaDbRow {
  readonly id: string;
  readonly gallery_id: string;
  readonly slug: string;
  readonly title_en: string;
  readonly title_pt: string;
  readonly filename: string;
  readonly alt_en: string;
  readonly alt_pt: string;
}

interface PublicJoinDbRow {
  readonly gallery_id: string;
  readonly slug: string;
  readonly title_en: string;
  readonly title_pt: string;
  readonly description_en: string;
  readonly description_pt: string;
  readonly photo_id: string | null;
  readonly filename: string | null;
  readonly alt_en: string | null;
  readonly alt_pt: string | null;
}

function mapGalleryRow(row: GalleryDbRow): OfficialGallerySummary {
  return {
    id: row.id as OfficialGalleryId,
    slug: row.slug as OfficialGallerySlug,
    titleEn: row.title_en as OfficialGalleryTitle,
    titlePt: row.title_pt as OfficialGalleryTitle,
    descriptionEn: row.description_en as OfficialGalleryDescription,
    descriptionPt: row.description_pt as OfficialGalleryDescription,
    sortOrder: row.sort_order as OfficialGallerySortOrder,
    photoCount: Number(row.photo_count || 0),
    createdAt: row.created_at as OfficialGalleryTimestamp,
    updatedAt: row.updated_at as OfficialGalleryTimestamp,
  };
}

function mapPhotoSummaryRow(row: PhotoSummaryDbRow): OfficialGalleryPhotoSummary {
  const id = row.id as OfficialGalleryPhotoId;
  return {
    id,
    galleryId: row.gallery_id as OfficialGalleryId,
    filename: row.filename as OfficialGalleryFilename,
    mime: row.mime as OfficialGalleryImageMime,
    width: row.width as OfficialGalleryDimensionPx,
    height: row.height as OfficialGalleryDimensionPx,
    sizeBytes: row.size_bytes as OfficialGalleryByteSize,
    altEn: row.alt_en as OfficialGalleryAlt,
    altPt: row.alt_pt as OfficialGalleryAlt,
    src: photoSrc(id),
    createdAt: row.created_at as OfficialGalleryTimestamp,
  };
}

export function createOfficialGalleryStore(database: BetterSqlite3.Database): OfficialGalleryStore {
  database.exec(`
    CREATE TABLE IF NOT EXISTS official_galleries (
      id             TEXT PRIMARY KEY,
      slug           TEXT NOT NULL UNIQUE,
      title_en       TEXT NOT NULL,
      title_pt       TEXT NOT NULL,
      description_en TEXT NOT NULL DEFAULT '',
      description_pt TEXT NOT NULL DEFAULT '',
      sort_order     INTEGER NOT NULL DEFAULT 0,
      created_by     TEXT,
      created_at     TEXT NOT NULL,
      updated_at     TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS official_gallery_photos (
      id         TEXT PRIMARY KEY,
      gallery_id TEXT NOT NULL REFERENCES official_galleries(id) ON DELETE CASCADE,
      filename   TEXT NOT NULL,
      mime       TEXT NOT NULL,
      width      INTEGER NOT NULL DEFAULT 0,
      height     INTEGER NOT NULL DEFAULT 0,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      alt_en     TEXT NOT NULL DEFAULT '',
      alt_pt     TEXT NOT NULL DEFAULT '',
      data       BLOB NOT NULL,
      created_by TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_official_gallery_photos_gallery
      ON official_gallery_photos(gallery_id, created_at DESC);
  `);

  const stmtList = database.prepare(`
    SELECT
      g.id, g.slug, g.title_en, g.title_pt,
      g.description_en, g.description_pt, g.sort_order,
      g.created_at, g.updated_at,
      COUNT(p.id) AS photo_count
    FROM official_galleries g
    LEFT JOIN official_gallery_photos p ON p.gallery_id = g.id
    GROUP BY g.id
    ORDER BY g.sort_order ASC, g.created_at DESC
  `);

  const stmtById = database.prepare(`
    SELECT
      g.id, g.slug, g.title_en, g.title_pt,
      g.description_en, g.description_pt, g.sort_order,
      g.created_at, g.updated_at,
      COUNT(p.id) AS photo_count
    FROM official_galleries g
    LEFT JOIN official_gallery_photos p ON p.gallery_id = g.id
    WHERE g.id = ?
    GROUP BY g.id
  `);

  const stmtBySlug = database.prepare('SELECT id FROM official_galleries WHERE slug = ?');

  const stmtInsertGallery = database.prepare(`
    INSERT INTO official_galleries (
      id, slug, title_en, title_pt, description_en, description_pt,
      sort_order, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const stmtTouchGallery = database.prepare(
    'UPDATE official_galleries SET updated_at = ? WHERE id = ?',
  );

  const stmtListPhotos = database.prepare(`
    SELECT
      id, gallery_id, filename, mime, width, height, size_bytes,
      alt_en, alt_pt, created_at
    FROM official_gallery_photos
    WHERE gallery_id = ?
    ORDER BY created_at DESC
  `);

  const stmtInsertPhoto = database.prepare(`
    INSERT INTO official_gallery_photos (
      id, gallery_id, filename, mime, width, height, size_bytes,
      alt_en, alt_pt, data, created_by, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const stmtGetPhoto = database.prepare(`
    SELECT id, gallery_id, filename, mime, size_bytes, data
    FROM official_gallery_photos
    WHERE id = ?
  `);

  const stmtGetPhotoMeta = database.prepare(`
    SELECT
      p.id, p.gallery_id, g.slug, g.title_en, g.title_pt,
      p.filename, p.alt_en, p.alt_pt
    FROM official_gallery_photos p
    JOIN official_galleries g ON g.id = p.gallery_id
    WHERE p.id = ?
  `);

  const stmtPublicJoin = database.prepare(`
    SELECT
      g.id AS gallery_id, g.slug, g.title_en, g.title_pt,
      g.description_en, g.description_pt,
      p.id AS photo_id, p.filename, p.alt_en, p.alt_pt
    FROM official_galleries g
    LEFT JOIN official_gallery_photos p ON p.gallery_id = g.id
    ORDER BY g.sort_order ASC, g.created_at DESC, p.created_at DESC
  `);

  function listGalleries(): readonly OfficialGallerySummary[] {
    return (stmtList.all() as GalleryDbRow[]).map(mapGalleryRow);
  }

  function getGalleryById(id: OfficialGalleryId): OfficialGallerySummary | undefined {
    const row = stmtById.get(id) as GalleryDbRow | undefined;
    return row ? mapGalleryRow(row) : undefined;
  }

  function createGallery(
    input: CreateOfficialGalleryInput,
    actorId: OfficialGalleryActorId | null,
  ): OfficialGallerySummary {
    const fallbackTitle = cleanText(input.title, MAX_TITLE_LEN);
    const titlePtRaw = cleanText(input.titlePt, MAX_TITLE_LEN);
    const titleEnRaw = cleanText(input.titleEn, MAX_TITLE_LEN);
    const titlePt = (titlePtRaw || titleEnRaw || fallbackTitle) as OfficialGalleryTitle;
    const titleEn = (titleEnRaw || titlePtRaw || fallbackTitle) as OfficialGalleryTitle;
    if (!titlePt || !titleEn) {
      throw new OfficialGalleryError('informe o título da galeria oficial', 400);
    }

    const slugSource = cleanText(input.slug, MAX_SLUG_LEN) || titleEn || titlePt;
    const slug = slugifyOfficialGallerySlug(slugSource);
    if (!slug) {
      throw new OfficialGalleryError('slug inválido para a galeria oficial', 400);
    }

    const existing = stmtBySlug.get(slug) as { id: string } | undefined;
    if (existing) {
      throw new OfficialGalleryError(`já existe uma galeria oficial com o slug "${slug}"`, 409);
    }

    const descriptionPt = cleanText(input.descriptionPt, MAX_DESCRIPTION_LEN) as OfficialGalleryDescription;
    const descriptionEn = (cleanText(input.descriptionEn, MAX_DESCRIPTION_LEN) || descriptionPt) as OfficialGalleryDescription;
    const parsedSort = Number(input.sortOrder);
    const sortOrder = (Number.isFinite(parsedSort) ? Math.trunc(parsedSort) : 0) as OfficialGallerySortOrder;

    const id = randomUUID() as OfficialGalleryId;
    const now = isoNow();
    stmtInsertGallery.run(
      id,
      slug,
      titleEn,
      titlePt,
      descriptionEn,
      descriptionPt,
      sortOrder,
      actorId,
      now,
      now,
    );

    const created = getGalleryById(id);
    if (!created) {
      throw new OfficialGalleryError('não foi possível criar a galeria oficial', 500);
    }
    return created;
  }

  function listPhotos(galleryId: OfficialGalleryId): readonly OfficialGalleryPhotoSummary[] {
    if (!getGalleryById(galleryId)) {
      throw new OfficialGalleryError('galeria oficial não encontrada', 404);
    }
    return (stmtListPhotos.all(galleryId) as PhotoSummaryDbRow[]).map(mapPhotoSummaryRow);
  }

  function addPhoto(
    galleryId: OfficialGalleryId,
    input: SaveOfficialGalleryPhotoInput,
    actorId: OfficialGalleryActorId | null,
  ): OfficialGalleryPhotoSummary {
    const gallery = getGalleryById(galleryId);
    if (!gallery) {
      throw new OfficialGalleryError('galeria oficial não encontrada', 404);
    }
    if (!input.data.length) {
      throw new OfficialGalleryError('imagem inválida', 400);
    }

    const altPtRaw = cleanText(input.altPt, MAX_ALT_LEN);
    const altEnRaw = cleanText(input.altEn, MAX_ALT_LEN);
    const altPt = (altPtRaw || altEnRaw || gallery.titlePt) as OfficialGalleryAlt;
    const altEn = (altEnRaw || altPtRaw || gallery.titleEn) as OfficialGalleryAlt;

    const id = randomUUID() as OfficialGalleryPhotoId;
    const now = isoNow();
    const tx = database.transaction(() => {
      stmtInsertPhoto.run(
        id,
        galleryId,
        input.filename,
        input.mime,
        input.width,
        input.height,
        input.sizeBytes,
        altEn,
        altPt,
        input.data,
        actorId,
        now,
      );
      stmtTouchGallery.run(now, galleryId);
    });
    tx();

    return {
      id,
      galleryId,
      filename: input.filename,
      mime: input.mime,
      width: input.width,
      height: input.height,
      sizeBytes: input.sizeBytes,
      altEn,
      altPt,
      src: photoSrc(id),
      createdAt: now,
    };
  }

  function getPhoto(photoId: OfficialGalleryPhotoId): OfficialGalleryPhotoBinary | undefined {
    const row = stmtGetPhoto.get(photoId) as PhotoBinaryDbRow | undefined;
    if (!row) return undefined;
    return {
      id: row.id as OfficialGalleryPhotoId,
      galleryId: row.gallery_id as OfficialGalleryId,
      filename: row.filename as OfficialGalleryFilename,
      mime: row.mime as OfficialGalleryImageMime,
      sizeBytes: row.size_bytes as OfficialGalleryByteSize,
      data: row.data,
    };
  }

  function getPhotoMeta(photoId: string): OfficialGalleryPhotoMeta | undefined {
    if (!UUID_RE.test(photoId)) return undefined;
    const row = stmtGetPhotoMeta.get(photoId) as PhotoMetaDbRow | undefined;
    if (!row) return undefined;
    return {
      id: row.id as OfficialGalleryPhotoId,
      galleryId: row.gallery_id as OfficialGalleryId,
      slug: row.slug as OfficialGallerySlug,
      titleEn: row.title_en as OfficialGalleryTitle,
      titlePt: row.title_pt as OfficialGalleryTitle,
      filename: row.filename as OfficialGalleryFilename,
      altEn: row.alt_en as OfficialGalleryAlt,
      altPt: row.alt_pt as OfficialGalleryAlt,
    };
  }

  function listPublicAlbums(): readonly OfficialGalleryPublicAlbum[] {
    const rows = stmtPublicJoin.all() as PublicJoinDbRow[];
    const byId = new Map<string, {
      id: OfficialGallerySlug;
      titleEn: OfficialGalleryTitle;
      titlePt: OfficialGalleryTitle;
      author: string;
      license: string;
      description: OfficialGalleryDescription | null;
      descriptionPt: OfficialGalleryDescription | null;
      photos: OfficialGalleryPublicPhoto[];
    }>();

    for (const row of rows) {
      let album = byId.get(row.gallery_id);
      if (!album) {
        album = {
          id: row.slug as OfficialGallerySlug,
          titleEn: row.title_en as OfficialGalleryTitle,
          titlePt: row.title_pt as OfficialGalleryTitle,
          author: 'MAPHRA SQUAD',
          license: 'own-work',
          description: (row.description_en || null) as OfficialGalleryDescription | null,
          descriptionPt: (row.description_pt || null) as OfficialGalleryDescription | null,
          photos: [],
        };
        byId.set(row.gallery_id, album);
      }
      if (row.photo_id) {
        const pid = row.photo_id as OfficialGalleryPhotoId;
        const altEn = (row.alt_en || row.title_en) as OfficialGalleryAlt;
        const altPt = (row.alt_pt || row.title_pt) as OfficialGalleryAlt;
        album.photos.push({
          id: pid,
          src: photoSrc(pid),
          alt: altEn,
          altEn,
          altPt,
        });
      }
    }

    return [...byId.values()];
  }

  return {
    listGalleries,
    getGalleryById,
    createGallery,
    listPhotos,
    addPhoto,
    getPhoto,
    getPhotoMeta,
    listPublicAlbums,
  };
}
