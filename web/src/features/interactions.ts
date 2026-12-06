/**
 * Hook React sobre a classe `Community` de `features/community.ts`.
 *
 * Não reescreve a lógica de coração/nota: reaproveita o mesmo código que o
 * componente antigo (`features/gallery.ts`) usava — atualização otimista,
 * rollback quando a API falha e espelho local — e liga ao React via
 * `useSyncExternalStore`.
 *
 * Escopo padrão: `gallery` (o que `GET/POST /api/hearts` aceita para fotos).
 *
 * A instância é única por escopo no módulo: a mesma foto mostra a mesma
 * contagem no card e no lightbox, sem refetch.
 */
import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react';
import { visitorId } from '../lib/storage.js';
import { Community, heartOf, ratingOf, type InteractionsState } from '../features/community.js';
import type { HeartState, RatingState } from '../types/domain.js';

export type InteractionScope = 'gallery' | 'song' | 'reaction' | 'blog';

export interface UseInteractions {
  readonly hearts: (id: string) => HeartState;
  readonly ratings: (id: string) => RatingState;
  readonly toggleHeart: (id: string) => void;
  readonly rate: (id: string, value: number) => void;
}

const communities = new Map<InteractionScope, Community>();

function communityFor(scope: InteractionScope): Community {
  let instance = communities.get(scope);
  if (instance === undefined) {
    instance = new Community();
    communities.set(scope, instance);
  }
  return instance;
}

export function useInteractions(scope: InteractionScope, ids: readonly string[]): UseInteractions {
  const community = useMemo(() => communityFor(scope), [scope]);

  const state = useSyncExternalStore<InteractionsState>(
    (listener) => community.subscribe(() => listener()),
    () => community.state,
    () => community.state,
  );

  // Hidrata uma vez por escopo; `hydrate` já ignora lista vazia.
  const chave = ids.join(',');
  useEffect(() => {
    if (ids.length === 0) return;
    void community.hydrate(ids, visitorId());
    // `chave` resume a lista: só re-hidrata quando o conjunto muda.
  }, [community, chave, ids]);

  const toggleHeart = useCallback(
    (id: string) => {
      void community.toggleHeart({ id, scope, visitorId: visitorId() });
    },
    [community, scope],
  );

  const rate = useCallback(
    (id: string, value: number) => {
      if (value < 1 || value > 5) return;
      void community.rate({ id, rating: value, scope, visitorId: visitorId() });
    },
    [community, scope],
  );

  return {
    hearts: (id) => heartOf(state, id),
    ratings: (id) => ratingOf(state, id),
    toggleHeart,
    rate,
  };
}
