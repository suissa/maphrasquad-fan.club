/**
 * URL indexavel de cada cover no formato `/cover/{banda}-{musica}/`,
 * trocando todos os espacos por `_` (sem acentos nem pontuacao).
 */
import type { Song } from '../types/domain.js';

function slugPart(value: string): string {
  return value
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]+/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .toLowerCase();
}

export function coverSlug(artist: string, song: string): string {
  return `${slugPart(artist)}-${slugPart(song)}`;
}

export function coverPath(song: { readonly artist: string; readonly song: string }): string {
  return `/cover/${coverSlug(song.artist, song.song)}/`;
}

export function findSongByParam(songs: readonly Song[], param: string): Song | undefined {
  let decoded = param;
  try {
    decoded = decodeURIComponent(param);
  } catch {
    decoded = param;
  }
  const normalized = decoded.trim().toLowerCase();
  return songs.find(
    (item) =>
      coverSlug(item.artist, item.song) === normalized ||
      item.key.toLowerCase() === normalized,
  );
}
