/**
 * Curtida (coração) de um alvo: cover/música, reação, foto da galeria ou post do blog.
 *
 * Contrato do front antigo (`src/assets/community.js`):
 *  - a API (`/api/community` + `/api/hearts`) é a fonte da verdade quando responde;
 *  - `visitorId` identifica o visitante anônimo (localStorage `maphra-visitor`);
 *  - a escrita é otimista e volta atrás se a API recusar — nenhuma curtida é
 *    inventada na tela.
 *
 * `scope` segue exatamente o que o servidor aceita (`community.validScope`):
 * `song` | `reaction` | `gallery` | `blog`.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { visitorId } from '../lib/storage.js';
import type { HeartState } from '../types/domain.js';

export type HeartScope = 'song' | 'reaction' | 'gallery' | 'blog';

export interface UseHeart {
  readonly hearts: HeartState;
  readonly pending: boolean;
  readonly error: string | null;
  readonly toggle: () => void;
}

const EMPTY_HEART: HeartState = { count: 0, mine: false };

function isHeartState(value: unknown): value is HeartState {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record['count'] === 'number' && typeof record['mine'] === 'boolean';
}

/** Aplica o toggle local sem esperar a rede (mesma projeção do store antigo). */
function projectHeart(current: HeartState): HeartState {
  const mine = !current.mine;
  return { count: Math.max(0, current.count + (mine ? 1 : -1)), mine };
}

export function useHeart(scope: HeartScope, target: string): UseHeart {
  const [hearts, setHearts] = useState<HeartState>(EMPTY_HEART);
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

  // Estado inicial vem da API; sem API a curtida fica zerada e o visitante
  // pode curtir mesmo assim (o toggle otimista segura a interface).
  useEffect(() => {
    const controller = new AbortController();
    setHearts(EMPTY_HEART);
    setError(null);

    void api.community(scope, target, visitorId(), controller.signal).then((result) => {
      if (!aliveRef.current || controller.signal.aborted) return;
      // A API pode responder 200 com corpo vazio (proxy/hospedagem estatica), e
      // `request` devolve `ok(null)` nesse caso — por isso a checagem do objeto.
      if (!result.ok) return;
      const payload: unknown = result.value;
      if (typeof payload !== 'object' || payload === null) return;
      const hearts = (payload as { hearts?: unknown }).hearts;
      if (isHeartState(hearts)) setHearts(hearts);
    });

    return () => controller.abort();
  }, [scope, target]);

  const toggle = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    setPending(true);
    setError(null);

    const before = hearts;
    const next = projectHeart(before);
    setHearts(next);

    void api
      .setHeart({ scope, target, on: next.mine, visitorId: visitorId() })
      .then((result) => {
        if (!aliveRef.current) return;
        if (result.ok) {
          const payload: unknown = result.value;
          const hearts = typeof payload === 'object' && payload !== null ? (payload as { hearts?: unknown }).hearts : undefined;
          if (isHeartState(hearts)) {
            setHearts(hearts);
            return;
          }
        }
        // rollback: a API recusou (ou não devolveu estado), então a tela volta
        if (!result.ok) {
          setHearts(before);
          setError(result.error.message);
          return;
        }
        setError('nao foi possivel confirmar a curtida');
      })
      .finally(() => {
        busyRef.current = false;
        if (aliveRef.current) setPending(false);
      });
  }, [hearts, scope, target]);

  return { hearts, pending, error, toggle };
}
