/**
 * maphrasquad — identidade dos covers.
 *
 * O cover tem id proprio: a chave estavel do catalogo (`key`, ex.
 * "take-me-back-to-eden"). O video do YouTube e apenas um campo do registro
 * (`url`), nunca identificador: quem guarda favorita, historico ou referencia
 * usa o id do cover.
 */
import { getSiteSongs, type SiteSongRow } from './db.js';

declare const coverIdTag: unique symbol;
/** Id do cover no catalogo (a chave estavel, nunca o id do YouTube). */
export type CoverId = string & { readonly [coverIdTag]: 'CoverId' };

/** Resolve um id de cover; devolve null quando nao existe no catalogo. */
export function asCoverId(raw: unknown): CoverId | null {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) return null;
  return getSiteSongs().some((cover) => cover.key === value) ? (value as CoverId) : null;
}

export function findCover(id: string): SiteSongRow | null {
  return getSiteSongs().find((cover) => cover.key === id) || null;
}

export interface CoverView {
  /** Id do cover no catalogo. */
  id: CoverId;
  title: string;
  artist: string;
  song: string;
  /** Pagina do cover no site. */
  page: string;
  /** Link do video (campo do registro, nao identificador). */
  youtubeUrl: string;
  /** Imagem do cover ja pronta para o front. */
  image: string;
}

export function coverView(cover: SiteSongRow): CoverView {
  return {
    id: cover.key as CoverId,
    title: cover.title,
    artist: cover.artist,
    song: cover.song,
    page: '/' + cover.key + '.html',
    youtubeUrl: cover.url || 'https://www.youtube.com/watch?v=' + cover.id,
    image: '/assets/covers/' + cover.id + '.jpg'
  };
}
