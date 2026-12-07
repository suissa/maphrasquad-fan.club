/**
 * Orçamento de contextos WebGL do coração.
 *
 * Cada `ElementalHeartLike` cria um `WebGLRenderer` próprio. Numa página com
 * centenas de alvos (a página de cover lista 339 reações, cada uma com o botão),
 * o navegador corta os contextos mais antigos — "THREE.WebGLRenderer: Context
 * Lost" e o coração some.
 *
 * Regra: no máximo `MAX_CONTEXTS` animam de verdade. Os demais usam o fallback
 * SVG do componente (mesmo visual parado, `aria-pressed` e toggle continuam).
 * Quem fica com o contexto são os primeiros montados e, quando alguém interage
 * fora do orçamento, ele pede o contexto e cede o do mais antigo de verdade
 * (notificando `onEvict` para que o renderer antigo seja descartado).
 */

const MAX_CONTEXTS = 6;

const owners = new Map<string, (() => void) | undefined>();
/** Contadores de diagnóstico: reservas indevidas e liberações. */
let acquired = 0;
let denied = 0;
const waiters = new Map<string, { onAvailable: (() => void) | undefined; onEvict: (() => void) | undefined }>();

function keyOf(id: string): string {
  return id;
}

/** Reserva um contexto para `id`; devolve false quando o orçamento está cheio. */
export function acquireContext(
  id: string,
  onAvailable?: () => void,
  onEvict?: () => void,
): boolean {
  const key = keyOf(id);
  if (owners.has(key)) {
    owners.set(key, onEvict);
    return true;
  }
  if (owners.size < MAX_CONTEXTS) {
    owners.set(key, onEvict);
    acquired += 1;
    return true;
  }
  denied += 1;
  waiters.set(key, { onAvailable, onEvict });
  return false;
}

/** Libera o contexto de `id`; entrega a vez ao próximo interessado, se houver. */
export function releaseContext(id: string): void {
  const key = keyOf(id);
  waiters.delete(key);
  if (!owners.delete(key)) return;
  for (const [waiterId, entry] of waiters) {
    if (owners.size >= MAX_CONTEXTS) return;
    owners.set(waiterId, entry.onEvict);
    waiters.delete(waiterId);
    acquired += 1;
    entry.onAvailable?.();
    return;
  }
}

/**
 * Pede prioridade para `id` (ex.: o usuário clicou): despeja o contexto mais
 * antigo (disparando `onEvict` para liberar o WebGLRenderer real) e entrega o
 * slot diretamente para `id`, sem acordar outro waiter na fila.
 */
export function preferContext(id: string, onEvict?: () => void): boolean {
  const key = keyOf(id);
  waiters.delete(key);
  if (owners.has(key)) {
    owners.set(key, onEvict);
    return true;
  }
  if (owners.size >= MAX_CONTEXTS) {
    const oldest = owners.entries().next();
    if (!oldest.done && oldest.value !== undefined) {
      const [oldestId, oldestEvict] = oldest.value;
      owners.delete(oldestId);
      oldestEvict?.();
    }
  }
  owners.set(key, onEvict);
  acquired += 1;
  return true;
}

/** Diagnóstico para os testes. */
export function contextStats(): {
  readonly active: number;
  readonly waiting: number;
  readonly acquired: number;
  readonly denied: number;
} {
  return { active: owners.size, waiting: waiters.size, acquired, denied };
}