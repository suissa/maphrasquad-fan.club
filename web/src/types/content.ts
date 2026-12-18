/**
 * Tipos do conteudo extraido do HTML antigo (`web/data/content.json`).
 *
 * Esta e a "ponte": o que so existia dentro do HTML gerado por
 * scripts/build-site.mjs passa a ter forma tipada para o front React.
 */
import type { AnalysisEntry, Suggestion } from '../types/domain.js';

export interface StatItem {
  readonly value: string;
  readonly label: string;
}

export interface TimelineEntry {
  readonly id: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly href?: string | null;
}

export interface WikiBlock {
  readonly title: string;
  readonly historyTitle: string;
  readonly paragraphs: readonly string[];
  readonly discography: readonly string[];
  readonly externalLinks: readonly { readonly label: string; readonly href: string | null }[];
}

export interface BibiographyContent {
  readonly title: string;
  readonly eyebrow: string;
  readonly lead: string;
  readonly stats: readonly StatItem[];
  readonly milestone: { readonly title: string; readonly paragraphs: readonly string[] };
  readonly wiki: WikiBlock;
  readonly covers: readonly { readonly title: string; readonly meta: string; readonly href: string | null }[];
  readonly timeline: readonly TimelineEntry[];
  readonly references: readonly { readonly text: string; readonly href: string | null }[];
}

export interface VisionBlock {
  readonly title: string;
  readonly paragraphs: readonly string[];
}

export interface VisionContent {
  readonly title: string;
  readonly blocks: readonly VisionBlock[];
  readonly quotes: readonly string[];
}

export interface GalleryPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
}

export interface GalleryAlbum {
  readonly id: string;
  readonly titleEn?: string;
  readonly titlePt?: string;
  readonly author: string | null;
  readonly license: string;
  readonly description: string | null;
  readonly photos: readonly GalleryPhoto[];
}

export interface GalleryContent {
  readonly title: string;
  readonly albums: readonly GalleryAlbum[];
  readonly photos: readonly GalleryPhoto[];
}

export interface I18nContent {
  readonly pt: Readonly<Record<string, string>>;
  readonly en: Readonly<Record<string, string>>;
}

export interface AnalysisGroup {
  readonly songKey: string;
  readonly entries: readonly AnalysisEntry[];
}

export interface SiteContent {
  readonly generatedAt: string;
  readonly source: string;
  readonly biography: BibiographyContent | null;
  readonly vision: VisionContent | null;
  readonly gallery: GalleryContent | null;
  readonly i18n: I18nContent | null;
  readonly analysis: readonly AnalysisGroup[];
  readonly suggestions: readonly Suggestion[];
}

export const EMPTY_CONTENT: SiteContent = {
  generatedAt: '',
  source: '',
  biography: null,
  vision: null,
  gallery: null,
  i18n: null,
  analysis: [],
  suggestions: [],
};
