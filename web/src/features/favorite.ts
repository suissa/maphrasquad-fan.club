/**
 * "Minha favorita" do cover, em React.
 *
 * Identidade em todo lugar é a **chave do cover** (`cover.key`), nunca o id do
 * YouTube: é o que a API aceita (`coverId`) e devolve (`favoriteId`).
 *
 * Regra do sistema (validada no servidor, `vote()` em `server/db.ts`): cada
 * visitante tem **uma** favorita. Favoritar outra troca o voto — o anterior
 * some da contagem em vez de acumular. O estado local espelha a mesma regra
 * (`toggleFavorite`), então a interface nunca mostra duas favoritas.
 *
 * A API (`/api/favorites`) é a fonte da verdade quando responde; o espelho em
 * localStorage vale na hospedagem estática.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { loadFavorites, saveFavorites, toggleFavorite, type FavoriteState } from '../features/favorites.js';
import { visitorId } from '../lib/storage.js';

export interface UseFavorite {
  readonly state: FavoriteState;
  readonly isFavorite: (coverId: string) => boolean;
  readonly votesFor: (coverId: string) => number;
  readonly toggle: (coverId: string) => void;
  readonly pending: boolean;
  readonly error: string | null;
}

function isFavoriteState(value: unknown): value is FavoriteState {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  const favoriteId = record['favoriteId'];
  const votes = record['votes'];
  if (favoriteId !== null && typeof favoriteId !== 'string') return false;
  if (typeof votes !== 'object' || votes === null) return false;
  return true;
}

export function useFavorite(): UseFavorite {
  const [state, setState] = useState<FavoriteState>(() => loadFavorites());
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const aliveRef = useRef(true);
  const busyRef = useRef(false);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  // reconcilia com a API no primeiro render
  useEffect(() => {
    const controller = new AbortController();
    void api.favorite(visitorId(), controller.signal).then((result) => {
      if (!aliveRef.current || controller.signal.aborted) return;
      if (!result.ok) return;
      if (isFavoriteState(result.value)) {
        const remote: FavoriteState = {
          favoriteId: result.value.favoriteId,
          votes: result.value.votes,
        };
        setState(remote);
        saveFavorites(remote);
      }
    });
    return () => controller.abort();
  }, []);

  /**
   * Favorita é **uma por identidade** (conta ou visitante): o servidor guarda o
   * `pick` de cada um em `picks`, e a contagem em `votes` é do site inteiro.
   * `on` explícito evita ambiguidade: `true` marca, `false` remove.
   */
  const toggle = useCallback((coverId: string) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setPending(true);
    setError(null);

    const atual = state.favoriteId;
    const marcar = atual !== coverId;

    // otimista, com a mesma regra do servidor
    setState((current) => {
      const next = toggleFavorite(current, coverId);
      saveFavorites(next);
      return next;
    });

    void api
      .setFavorite({ coverId, visitorId: visitorId(), on: marcar })
      .then((result) => {
        if (!aliveRef.current) return;
        if (!result.ok) {
          setError(result.error.message);
          return;
        }
        const remote: unknown = result.value;
        if (isFavoriteState(remote)) {
          const authoritative: FavoriteState = { favoriteId: remote.favoriteId, votes: remote.votes };
          setState(authoritative);
          saveFavorites(authoritative);
        }
      })
      .finally(() => {
        busyRef.current = false;
        if (aliveRef.current) setPending(false);
      });
  }, [state.favoriteId]);

  const isFavorite = useCallback((coverId: string) => state.favoriteId === coverId, [state.favoriteId]);
  const votesFor = useCallback((coverId: string) => state.votes[coverId] ?? 0, [state.votes]);

  return { state, isFavorite, votesFor, toggle, pending, error };
}
