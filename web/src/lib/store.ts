/**
 * Store observavel minimalista, tipado e imutavel.
 *
 * Nao puxa dependencia nova (o site hoje nao tem React/Vue): e o mesmo
 * conceito de estado externo, com `subscribe(selector)` para re-render
 * apenas do que mudou e `update(fn)` para transicoes puras.
 */
export type Listener<T> = (value: T, previous: T) => void;
export type Unsubscribe = () => void;

export interface Store<T> {
  get(): T;
  set(next: T): void;
  update(fn: (current: T) => T): void;
  /** Notifica apenas quando `select` muda (comparacao por Object.is). */
  subscribe<U>(select: (value: T) => U, listener: Listener<U>): Unsubscribe;
}

export function createStore<T extends object>(initial: T): Store<T> {
  let state: T = initial;
  const subscribers = new Set<() => void>();

  const emit = (previous: T): void => {
    for (const notify of [...subscribers]) notify();
    void previous;
  };

  return {
    get: () => state,
    set(next) {
      if (Object.is(next, state)) return;
      const previous = state;
      state = next;
      emit(previous);
    },
    update(fn) {
      this.set(fn(state));
    },
    subscribe<U>(select: (value: T) => U, listener: Listener<U>): Unsubscribe {
      let last = select(state);
      const run = (): void => {
        const next = select(state);
        if (Object.is(next, last)) return;
        const previous = last;
        last = next;
        listener(next, previous);
      };
      subscribers.add(run);
      return () => {
        subscribers.delete(run);
      };
    },
  };
}
