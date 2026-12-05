/**
 * Carrega o catalogo (data/site.json + analysis.json + suggestions.json) e
 * indexa por `songKey` para as telas nao precisarem varrer arrays.
 */
import { loadGeneratedJsonOr } from '../lib/api.js';
import type {
  AnalysisEntry,
  Reaction,
  SiteCatalog,
  Song,
  Suggestion,
} from '../types/domain.js';

export interface Catalog {
  readonly generatedAt: string;
  readonly songs: readonly Song[];
  readonly byKey: ReadonlyMap<string, Song>;
  readonly analysis: readonly AnalysisEntry[];
  readonly suggestions: readonly Suggestion[];
}

export const EMPTY_CATALOG: Catalog = {
  generatedAt: '',
  songs: [],
  byKey: new Map<string, Song>(),
  analysis: [],
  suggestions: [],
};

/** Paths relativos a raiz do repo (Vite serve a raiz em dev; o build copia). */
export const DATA_PATHS = {
  site: '/data/site.json',
  analysis: '/data/analysis.json',
  suggestions: '/data/suggestions.json',
} as const;

export async function loadCatalog(signal?: AbortSignal): Promise<Catalog> {
  const [site, analysis, suggestions] = await Promise.all([
    loadGeneratedJsonOr<SiteCatalog>(DATA_PATHS.site, { generatedAt: '', channel: { name: 'MAPHRA', channelId: '', avatar: null }, totals: { songs: 0, reactions: 0, views: 0 }, songs: [] }, signal),
    loadGeneratedJsonOr<readonly AnalysisEntry[]>(DATA_PATHS.analysis, [], signal),
    loadGeneratedJsonOr<readonly Suggestion[]>(DATA_PATHS.suggestions, [], signal),
  ]);

  const byKey = new Map<string, Song>();
  for (const song of site.songs) byKey.set(song.key, song);

  return {
    generatedAt: site.generatedAt,
    songs: site.songs,
    byKey,
    analysis,
    suggestions,
  };
}

export function analysisFor(catalog: Catalog, songKey: string): readonly AnalysisEntry[] {
  return catalog.analysis.filter((entry) => entry.songKey === songKey);
}

/** Reacoes ordenadas por views (mesma ordenacao de prepare-data.mjs). */
export function reactionsByViews(song: Song): readonly Reaction[] {
  return [...song.reactions].sort((a, b) => b.views - a.views);
}

export function topReaction(song: Song): Reaction | null {
  let best: Reaction | null = null;
  for (const reaction of song.reactions) {
    if (best === null || reaction.views > best.views) best = reaction;
  }
  return best;
}

/** Total de reacoes do catalogo (para cabecalho e contadores). */
export function catalogStats(catalog: Catalog): { songs: number; reactions: number; views: number } {
  let reactions = 0;
  let views = 0;
  for (const song of catalog.songs) {
    reactions += song.totalReactions;
    views += song.totalViewsReactions;
  }
  return { songs: catalog.songs.length, reactions, views };
}
