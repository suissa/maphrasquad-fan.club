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
 * fora do orçamento, ele pede o contexto e cede o de outro.
 */

const MAX_CONTEXTS = 12;

const owners = new Set<string>();
/** Contadores de diagnóstico: reservas indevidas e liberações. */
let acquired = 0;
let denied = 0;
const waiters = new Map<string, () => void>();

function keyOf(id: string): string {
  return id;
}

/** Reserva um contexto para `id`; devolve false quando o orçamento está cheio. */
export function acquireContext(id: string, onAvailable?: () => void): boolean {
  if (owners.has(keyOf(id))) return true;
  if (owners.size < MAX_CONTEXTS) {
    owners.add(keyOf(id));
    acquired += 1;
    return true;
  }
  denied += 1;
  if (onAvailable !== undefined) waiters.set(keyOf(id), onAvailable);
  return false;
}

/** Libera o contexto de `id`; entrega a vez ao próximo interessado, se houver. */
export function releaseContext(id: string): void {
  owners.delete(keyOf(id));
  for (const [waiterId, notify] of waiters) {
    if (owners.size >= MAX_CONTEXTS) return;
    owners.add(waiterId);
    waiters.delete(waiterId);
    notify();
    return;
  }
}

/**
 * Pede prioridade para `id` (ex.: o usuário clicou): libera o contexto mais
 * antigo de outro coração para abrir espaço.
 */
export function preferContext(id: string): void {
  if (owners.has(keyOf(id))) return;
  const oldest = owners.values().next();
  if (!oldest.done && oldest.value !== undefined) releaseContext(oldest.value);
  acquireContext(id);
}

/** Diagnóstico para os testes. */
export function contextStats(): { readonly active: number; readonly waiting: number; readonly acquired: number; readonly denied: number } {
  return { active: owners.size, waiting: waiters.size, acquired, denied };
}
