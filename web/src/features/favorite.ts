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
 *
 * Clique durante uma requisição em voo **não é descartado**: a intenção mais
 * recente entra numa fila e é enviada em seguida. Antes o segundo toque
 * (desmarcar a favorita) era ignorado enquanto a requisição anterior não
 * terminava, e o botão continuava ligado.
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

interface FavoriteIntent {
  readonly coverId: string;
  readonly on: boolean;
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
  /** Estado mais recente sem depender do render (dois toques no mesmo tick). */
  const stateRef = useRef<FavoriteState>(state);
  const queuedRef = useRef<FavoriteIntent | null>(null);
  const sendingRef = useRef(false);

  const apply = useCallback((next: FavoriteState) => {
    stateRef.current = next;
    setState(next);
    saveFavorites(next);
  }, []);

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
        apply({ favoriteId: result.value.favoriteId, votes: result.value.votes });
      }
    });
    return () => controller.abort();
  }, [apply]);

  /** Envia as intenções em ordem, sem perder o toque que chegou no meio. */
  const flush = useCallback(async () => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setPending(true);
    try {
      while (queuedRef.current !== null) {
        const intent = queuedRef.current;
        queuedRef.current = null;
        const result = await api.setFavorite({
          coverId: intent.coverId,
          visitorId: visitorId(),
          on: intent.on,
        });
        if (!aliveRef.current) return;
        if (result.ok && isFavoriteState(result.value)) {
          apply({ favoriteId: result.value.favoriteId, votes: result.value.votes });
          continue;
        }
        setError(result.ok ? 'nao foi possivel confirmar a favorita' : result.error.message);
        const fresh = await api.favorite(visitorId());
        if (!aliveRef.current) return;
        if (fresh.ok && isFavoriteState(fresh.value)) {
          apply({ favoriteId: fresh.value.favoriteId, votes: fresh.value.votes });
        }
      }
    } finally {
      sendingRef.current = false;
      if (aliveRef.current) setPending(false);
      // chegou outro toque entre o último envio e o finally
      if (queuedRef.current !== null) void flush();
    }
  }, [apply]);

  /**
   * Favorita é **uma por identidade** (conta ou visitante): o servidor guarda o
   * `pick` de cada um em `picks`, e a contagem em `votes` é do site inteiro.
   * `on` explícito evita ambiguidade: `true` marca, `false` remove.
   */
  const toggle = useCallback((coverId: string) => {
    setError(null);
    const marcar = stateRef.current.favoriteId !== coverId;
    // otimista, com a mesma regra do servidor
    apply(toggleFavorite(stateRef.current, coverId));
    queuedRef.current = { coverId, on: marcar };
    void flush();
  }, [apply, flush]);

  const isFavorite = useCallback((coverId: string) => state.favoriteId === coverId, [state.favoriteId]);
  const votesFor = useCallback((coverId: string) => state.votes[coverId] ?? 0, [state.votes]);

  return { state, isFavorite, votesFor, toggle, pending, error };
}
