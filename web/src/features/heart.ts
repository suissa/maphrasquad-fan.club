/**
 * Curtida (coração) de um alvo: cover/música, reação, foto da galeria ou post do blog.
 *
 * Contrato do front antigo (`src/assets/community.js`):
 *  - a API (`/api/community` + `/api/hearts`) é a fonte da verdade quando responde;
 *  - `visitorId` identifica o visitante anônimo (localStorage `maphra-visitor`);
 *  - a escrita é otimista e volta atrás se a API recusar — nenhuma curtida é
 *    inventada na tela.
 *
 * Clique durante uma requisição em voo **não é descartado**: a intenção mais
 * recente entra numa fila e é enviada em seguida. Antes o segundo toque (o
 * deslike) era ignorado enquanto a requisição anterior não terminava, e o
 * usuário via o coração continuar curtido.
 *
 * `scope` segue exatamente o que o servidor aceita (`community.validScope`):
 * `song` | `reaction` | `gallery` | `blog`. Em `song` (cover) o servidor guarda
 * **uma** curtida por visitante: curtir outro cover move a curtida.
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
  /** Estado mais recente sem depender do render (dois toques no mesmo tick). */
  const heartsRef = useRef<HeartState>(EMPTY_HEART);
  /** Última intenção que ainda precisa ir para a API (coalescida). */
  const queuedRef = useRef<boolean | null>(null);
  const sendingRef = useRef(false);

  const apply = useCallback((next: HeartState) => {
    heartsRef.current = next;
    setHearts(next);
  }, []);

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
    apply(EMPTY_HEART);
    setError(null);

    void api.community(scope, target, visitorId(), controller.signal).then((result) => {
      if (!aliveRef.current || controller.signal.aborted) return;
      // A API pode responder 200 com corpo vazio (proxy/hospedagem estatica), e
      // `request` devolve `ok(null)` nesse caso — por isso a checagem do objeto.
      if (!result.ok) return;
      const payload: unknown = result.value;
      if (typeof payload !== 'object' || payload === null) return;
      const server = (payload as { hearts?: unknown }).hearts;
      if (isHeartState(server)) apply(server);
    });

    return () => controller.abort();
  }, [scope, target, apply]);

  /** Envia as intenções em ordem, sem perder o toque que chegou no meio. */
  const flush = useCallback(async () => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setPending(true);
    try {
      while (queuedRef.current !== null) {
        const want = queuedRef.current;
        queuedRef.current = null;
        const result = await api.setHeart({ scope, target, on: want, visitorId: visitorId() });
        if (!aliveRef.current) return;
        if (result.ok) {
          const payload: unknown = result.value;
          const server = typeof payload === 'object' && payload !== null ? (payload as { hearts?: unknown }).hearts : undefined;
          if (isHeartState(server)) {
            apply(server);
            continue;
          }
        }
        // recusou (ou não devolveu estado): a tela volta ao que o servidor diz
        setError(result.ok ? 'nao foi possivel confirmar a curtida' : result.error.message);
        const fresh = await api.community(scope, target, visitorId());
        if (!aliveRef.current) return;
        if (fresh.ok) {
          const payload: unknown = fresh.value;
          const server = typeof payload === 'object' && payload !== null ? (payload as { hearts?: unknown }).hearts : undefined;
          if (isHeartState(server)) apply(server);
        }
      }
    } finally {
      sendingRef.current = false;
      if (aliveRef.current) setPending(false);
      // chegou outro toque entre o último envio e o finally
      if (queuedRef.current !== null) void flush();
    }
  }, [scope, target, apply]);

  const toggle = useCallback(() => {
    setError(null);
    const current = heartsRef.current;
    const next = projectHeart(current);
    apply(next);
    queuedRef.current = next.mine;
    void flush();
  }, [apply, flush]);

  return { hearts, pending, error, toggle };
}
