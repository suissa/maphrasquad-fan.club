/**
 * Resolução da "Galeria Liked" exibida nos perfis de usuário.
 *
 * Junta as curtidas `hearts` (`scope = 'gallery'`) do usuário com:
 *  - fotos do acervo oficial (`images/gallery/<album>/<arquivo>`)
 *  - artes enviadas por usuários (`profile_arts`)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

declare const likedGalleryUserIdBrand: unique symbol;
declare const likedGalleryItemIdBrand: unique symbol;
declare const likedGalleryImageSrcBrand: unique symbol;
declare const likedGalleryAlbumIdBrand: unique symbol;
declare const likedGalleryAltBrand: unique symbol;
declare const likedGalleryTimestampBrand: unique symbol;

export type LikedGalleryUserId = string & { readonly [likedGalleryUserIdBrand]: 'LikedGalleryUserId' };
export type LikedGalleryItemId = string & { readonly [likedGalleryItemIdBrand]: 'LikedGalleryItemId' };
export type LikedGalleryImageSrc = string & { readonly [likedGalleryImageSrcBrand]: 'LikedGalleryImageSrc' };
export type LikedGalleryAlbumId = string & { readonly [likedGalleryAlbumIdBrand]: 'LikedGalleryAlbumId' };
export type LikedGalleryAlt = string & { readonly [likedGalleryAltBrand]: 'LikedGalleryAlt' };
export type LikedGalleryTimestamp = string & { readonly [likedGalleryTimestampBrand]: 'LikedGalleryTimestamp' };

export type LikedGalleryItemKind = 'gallery' | 'art';

export interface LikedGalleryItem {
  readonly id: LikedGalleryItemId;
  readonly src: LikedGalleryImageSrc;
  readonly alt: LikedGalleryAlt;
  readonly album: LikedGalleryAlbumId | null;
  readonly likedAt: LikedGalleryTimestamp;
  readonly kind: LikedGalleryItemKind;
}

export interface GalleryHeartEntry {
  readonly targetId: string;
  readonly createdAt: string;
}

export interface ProfileArtMeta {
  readonly id: string;
  readonly user_id: string;
  readonly filename: string | null;
}

export interface OfficialPhotoMeta {
  readonly id: string;
  readonly slug: string;
  readonly titleEn: string;
  readonly titlePt: string;
  readonly altEn: string;
  readonly altPt: string;
}

export interface LikedGalleryDeps {
  readonly repoRoot: string;
  readonly listHeartEntries: (userId: LikedGalleryUserId) => readonly GalleryHeartEntry[];
  readonly findArtMeta: (artId: string) => ProfileArtMeta | undefined;
  readonly findOfficialPhotoMeta?: (photoId: string) => OfficialPhotoMeta | undefined;
  readonly findNickByUserId: (userId: string) => string | null;
}

interface GalleryMetaFile {
  readonly albums?: Readonly<Record<string, { readonly hidden?: boolean }>>;
  readonly photos?: Readonly<Record<string, { readonly alt?: string; readonly hidden?: boolean }>>;
}

interface CatalogPhoto {
  readonly src: LikedGalleryImageSrc;
  readonly alt: LikedGalleryAlt;
  readonly album: LikedGalleryAlbumId;
}

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

export function asLikedGalleryUserId(raw: string): LikedGalleryUserId {
  return raw as LikedGalleryUserId;
}

function readGalleryMeta(repoRoot: string): GalleryMetaFile {
  const metaPath = join(repoRoot, 'data', 'gallery.json');
  if (!existsSync(metaPath)) return {};
  try {
    return JSON.parse(readFileSync(metaPath, 'utf8')) as GalleryMetaFile;
  } catch {
    return {};
  }
}

function buildStaticCatalog(repoRoot: string): Map<string, CatalogPhoto> {
  const catalog = new Map<string, CatalogPhoto>();
  const albumsDir = join(repoRoot, 'images', 'gallery');
  if (!existsSync(albumsDir)) return catalog;

  const meta = readGalleryMeta(repoRoot);
  const albumMeta = meta.albums ?? {};
  const photoMeta = meta.photos ?? {};

  let albums: string[] = [];
  try {
    albums = readdirSync(albumsDir);
  } catch {
    return catalog;
  }

  for (const albumName of albums) {
    if (albumMeta[albumName]?.hidden === true) continue;
    const dir = join(albumsDir, albumName);
    let isDir = false;
    try {
      isDir = statSync(dir).isDirectory();
    } catch {
      continue;
    }
    if (!isDir) continue;

    let files: string[] = [];
    try {
      files = readdirSync(dir);
    } catch {
      continue;
    }

    for (const file of files) {
      if (!IMAGE_EXT_RE.test(file)) continue;
      const id = `${albumName}/${file}`;
      if (photoMeta[id]?.hidden === true) continue;
      const altText =
        (typeof photoMeta[id]?.alt === 'string' && photoMeta[id]!.alt!.trim()) ||
        file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      catalog.set(id, {
        src: `/images/gallery/${encodeURIComponent(albumName)}/${encodeURIComponent(file)}` as LikedGalleryImageSrc,
        alt: altText as LikedGalleryAlt,
        album: albumName as LikedGalleryAlbumId,
      });
    }
  }
  return catalog;
}

export interface LikedGalleryResolver {
  readonly resolveForUser: (userId: LikedGalleryUserId, limit?: number) => readonly LikedGalleryItem[];
  readonly invalidateCache: () => void;
}

export function createLikedGalleryResolver(deps: LikedGalleryDeps): LikedGalleryResolver {
  let cachedAt = 0;
  let cachedCatalog = new Map<string, CatalogPhoto>();
  const CACHE_TTL_MS = 60_000;

  function getCatalog(): Map<string, CatalogPhoto> {
    const now = Date.now();
    if (cachedCatalog.size === 0 || now - cachedAt > CACHE_TTL_MS) {
      cachedCatalog = buildStaticCatalog(deps.repoRoot);
      cachedAt = now;
    }
    return cachedCatalog;
  }

  function resolveForUser(userId: LikedGalleryUserId, limit = 120): readonly LikedGalleryItem[] {
    const entries = deps.listHeartEntries(userId);
    if (!entries.length) return [];

    const catalog = getCatalog();
    const items: LikedGalleryItem[] = [];

    for (const entry of entries) {
      if (items.length >= limit) break;

      const staticPhoto = catalog.get(entry.targetId);
      if (staticPhoto) {
        items.push({
          id: entry.targetId as LikedGalleryItemId,
          src: staticPhoto.src,
          alt: staticPhoto.alt,
          album: staticPhoto.album,
          likedAt: entry.createdAt as LikedGalleryTimestamp,
          kind: 'gallery',
        });
        continue;
      }

      const officialPhoto = deps.findOfficialPhotoMeta?.(entry.targetId);
      if (officialPhoto) {
        items.push({
          id: officialPhoto.id as LikedGalleryItemId,
          src: `/api/official-gallery/photos/${encodeURIComponent(officialPhoto.id)}` as LikedGalleryImageSrc,
          alt: (officialPhoto.altPt || officialPhoto.altEn || officialPhoto.titlePt || 'galeria oficial') as LikedGalleryAlt,
          album: officialPhoto.slug as LikedGalleryAlbumId,
          likedAt: entry.createdAt as LikedGalleryTimestamp,
          kind: 'gallery',
        });
        continue;
      }

      const art = deps.findArtMeta(entry.targetId);
      if (art) {
        const ownerNick = deps.findNickByUserId(art.user_id);
        if (!ownerNick) continue;
        const label = art.filename?.trim() || 'arte do perfil';
        items.push({
          id: art.id as LikedGalleryItemId,
          src: `/api/profiles/${encodeURIComponent(ownerNick)}/arts/${encodeURIComponent(art.id)}/img` as LikedGalleryImageSrc,
          alt: label as LikedGalleryAlt,
          album: ownerNick as LikedGalleryAlbumId,
          likedAt: entry.createdAt as LikedGalleryTimestamp,
          kind: 'art',
        });
      }
    }

    return items;
  }

  return {
    resolveForUser,
    invalidateCache: () => {
      cachedAt = 0;
      cachedCatalog = new Map();
    },
  };
}
