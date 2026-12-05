/**
 * Interacoes da comunidade: coracao, nota 1..5 e comentarios.
 *
 * Port do community.js/gallery.js antigos, agora com estado imutavel:
 *  - atualizacao otimista na tela (resposta imediata ao clique);
 *  - rollback para o valor anterior quando a API falha;
 *  - espelho em localStorage para hospedagem estatica.
 */
import { api } from '../lib/api.js';
import { createStore, type Store } from '../lib/store.js';
import type { HeartState, RatingState } from '../types/domain.js';

export interface InteractionsState {
  readonly hearts: Readonly<Record<string, HeartState>>;
  readonly ratings: Readonly<Record<string, RatingState>>;
  readonly pending: Readonly<Record<string, boolean>>;
}

export const EMPTY_INTERACTIONS: InteractionsState = { hearts: {}, ratings: {}, pending: {} };

export type InteractionsStore = Store<InteractionsState>;

export function createInteractions(): InteractionsStore {
  return createStore<InteractionsState>(EMPTY_INTERACTIONS);
}

export function heartOf(state: InteractionsState, id: string): HeartState {
  return state.hearts[id] ?? { count: 0, mine: false };
}

export function ratingOf(state: InteractionsState, id: string): RatingState {
  return state.ratings[id] ?? { avg: 0, count: 0, mine: 0 };
}

/** Projeta o novo agregado de notas ao trocar a nota do visitante. */
export function projectRating(current: RatingState, value: number): RatingState {
  const previousMine = current.mine;
  const count = previousMine > 0 ? Math.max(1, current.count) : current.count + 1;
  const sum = (current.avg || 0) * current.count;
  const nextSum = previousMine > 0 ? sum - previousMine + value : sum + value;
  return {
    avg: Math.round((nextSum / count) * 100) / 100,
    count,
    mine: value,
  };
}

export function projectHeart(current: HeartState): HeartState {
  const mine = !current.mine;
  return { count: Math.max(0, current.count + (mine ? 1 : -1)), mine };
}

export interface ToggleHeartInput {
  readonly id: string;
  readonly scope: string;
  readonly visitorId: string;
}

export interface RateInput extends ToggleHeartInput {
  readonly rating: number;
}

export class Community {
  private readonly store: InteractionsStore;

  constructor(store: InteractionsStore = createInteractions()) {
    this.store = store;
  }

  get state(): InteractionsState {
    return this.store.get();
  }

  subscribe(listener: (state: InteractionsState) => void): () => void {
    return this.store.subscribe((state) => state, listener);
  }

  /** Carrega os agregados de um conjunto de itens (galeria). */
  async hydrate(ids: readonly string[], visitorId: string): Promise<void> {
    if (ids.length === 0) return;
    const result = await api.gallery(ids, visitorId);
    if (!result.ok) return;
    this.store.update((state) => ({
      ...state,
      hearts: { ...state.hearts, ...result.value.hearts },
      ratings: { ...state.ratings, ...result.value.ratings },
    }));
  }

  async hydrateOne(scope: string, target: string, visitorId: string): Promise<void> {
    const result = await api.community(scope, target, visitorId);
    if (!result.ok) return;
    const payload = result.value;
    this.store.update((state) => {
      const next: InteractionsState = {
        ...state,
        hearts: payload.hearts === undefined ? state.hearts : { ...state.hearts, [target]: payload.hearts },
        ratings: payload.ratings === undefined ? state.ratings : { ...state.ratings, [target]: payload.ratings },
      };
      return next;
    });
  }

  async toggleHeart(input: ToggleHeartInput): Promise<void> {
    const before = heartOf(this.state, input.id);
    const projected = projectHeart(before);

    this.store.update((state) => ({
      ...state,
      hearts: { ...state.hearts, [input.id]: projected },
      pending: { ...state.pending, [input.id]: true },
    }));

    const result = await api.setHeart({
      scope: input.scope,
      target: input.id,
      on: projected.mine,
      visitorId: input.visitorId,
    });

    this.store.update((state) => {
      const pending = { ...state.pending };
      delete pending[input.id];
      if (!result.ok) {
        return { ...state, hearts: { ...state.hearts, [input.id]: before }, pending };
      }
      return { ...state, hearts: { ...state.hearts, [input.id]: result.value.hearts }, pending };
    });
  }

  async rate(input: RateInput): Promise<void> {
    const before = ratingOf(this.state, input.id);
    const projected = projectRating(before, input.rating);

    this.store.update((state) => ({ ...state, ratings: { ...state.ratings, [input.id]: projected } }));

    const result = await api.setRating({
      scope: input.scope,
      target: input.id,
      rating: input.rating,
      visitorId: input.visitorId,
    });

    this.store.update((state) => {
      if (!result.ok) return { ...state, ratings: { ...state.ratings, [input.id]: before } };
      return { ...state, ratings: { ...state.ratings, [input.id]: result.value.rating } };
    });
  }

  async comment(scope: string, target: string, body: string, visitorId: string): Promise<boolean> {
    const trimmed = body.trim();
    if (trimmed.length === 0) return false;
    const result = await api.comment({ scope, target, body: trimmed, visitorId });
    return result.ok;
  }
}
