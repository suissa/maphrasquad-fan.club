/**
 * Carregamento do conteudo extraido do HTML antigo.
 *
 * O JSON e gerado por `npm run content` (scripts/extract-content.mjs) e copiado
 * pelo build para `/data/content.json`. Sem ele a tela mostra o estado vazio em
 * vez de quebrar.
 */
import { loadGeneratedJsonOr } from '../lib/api.js';
import { EMPTY_CONTENT, type SiteContent } from '../types/content.js';

export const CONTENT_PATH = '/data/content.json';

export async function loadContent(signal?: AbortSignal): Promise<SiteContent> {
  const content = await loadGeneratedJsonOr<SiteContent>(CONTENT_PATH, EMPTY_CONTENT, signal);
  if (typeof content !== 'object' || content === null) return EMPTY_CONTENT;
  return content;
}

/** Texto do dicionario antigo por chave + idioma, com fallback. */
export function translate(
  content: SiteContent,
  key: string,
  lang: 'pt' | 'en' = 'pt',
  fallback = '',
): string {
  const dict = content.i18n?.[lang];
  const value = dict?.[key];
  return value !== undefined && value.length > 0 ? value : fallback;
}
