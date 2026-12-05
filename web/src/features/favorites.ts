/**
 * "Minha favorita" — port do favorites.js antigo.
 *
 * Semantica preservada:
 *  - clicar soma 1 voto no video;
 *  - clicar em outro video move o voto (tira 1 do anterior, nunca negativo);
 *  - a API (`/api/favorites`) e a fonte da verdade quando responde;
 *  - o espelho em localStorage e sempre escrito e e a fonte em hospedagem
 *    estatica (sem API).
 */
import { api } from '../lib/api.js';
import { visitorId } from '../lib/storage.js';
import { KEYS, isRecord, readJsonOr, writeJson } from '../lib/storage.js';
import { t } from '../lib/i18n.js';
import type { Result } from '../lib/result.js';

export interface FavoriteState {
  readonly favoriteId: string | null;
  readonly votes: Readonly<Record<string, number>>;
}

export const EMPTY_FAVORITES: FavoriteState = { favoriteId: null, votes: {} };

function isFavoriteState(value: unknown): value is FavoriteState {
  if (!isRecord(value)) return false;
  const favoriteId = value['favoriteId'];
  const votes = value['votes'];
  if (favoriteId !== null && typeof favoriteId !== 'string') return false;
  if (!isRecord(votes)) return false;
  return Object.values(votes).every((vote) => typeof vote === 'number');
}

export function loadFavorites(): FavoriteState {
  return readJsonOr(KEYS.favorites, isFavoriteState, EMPTY_FAVORITES);
}

export function saveFavorites(state: FavoriteState): void {
  writeJson(KEYS.favorites, state);
}

/**
 * Transicao pura: o voto migra entre videos sem nunca ficar negativo.
 * Extraida da IIFE antiga para poder ser testada sem DOM.
 */
/**
 * As chaves em `votes`/`favoriteId` são **ids de cover** (`cover.key`), nunca id
 * de vídeo do YouTube. O nome `coverId` deixa isso explícito: era `videoId`.
 */
export function toggleFavorite(state: FavoriteState, coverId: string): FavoriteState {
  const votes: Record<string, number> = { ...state.votes };

  if (state.favoriteId === coverId) {
    votes[coverId] = Math.max(0, (votes[coverId] ?? 0) - 1);
    return { favoriteId: null, votes };
  }

  if (state.favoriteId !== null) {
    votes[state.favoriteId] = Math.max(0, (votes[state.favoriteId] ?? 0) - 1);
  }
  votes[coverId] = (votes[coverId] ?? 0) + 1;

  return { favoriteId: coverId, votes };
}

export function label(state: FavoriteState, coverId: string): string {
  const clicks = state.votes[coverId] ?? 0;
  if (state.favoriteId === coverId) return t('fav.on');
  return `${clicks} ${t('fav.off')}`;
}

/**
 * Sincroniza com a API; devolve o estado que deve valer (local em caso de falha).
 *
 * `state` é o estado **já otimista** (pós-toggle). Por isso `on` vem de
 * `state.favoriteId === coverId` — isto é, "ficou marcado". Comparar ao
 * contrário (`state.favoriteId !== coverId`) invertia a intenção logo depois do
 * toggle: marcar enviava `on:false` e desmarcar enviava `on:true`.
 */
export async function syncFavorite(coverId: string, state: FavoriteState): Promise<Result<FavoriteState>> {
  const ligado = state.favoriteId === coverId;
  const result = await api.setFavorite({ coverId, visitorId: visitorId(), on: ligado });
  if (!result.ok) return { ok: false, error: result.error };
  const remote = result.value;
  if (isFavoriteState(remote)) {
    saveFavorites({ favoriteId: remote.favoriteId, votes: remote.votes });
    return { ok: true, value: { favoriteId: remote.favoriteId, votes: remote.votes } };
  }
  return { ok: true, value: state };
}
