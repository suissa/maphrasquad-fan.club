/**
 * Escape e helpers de URL/embed.
 *
 * Regra do projeto: qualquer texto vindo da API ou de JSON gerado passa por
 * `esc()` antes de entrar em template string de HTML.
 */

const ENTITIES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function esc(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (char) => ENTITIES[char] ?? char);
}

/** Normaliza para busca: sem acento, minusculo. */
export function norm(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** Extrai hashtags de um texto sem o `#`. */
export function hashtags(text: string): string[] {
  const found = text.match(/#[A-Za-z0-9_-]+/g);
  return found === null ? [] : found.map((tag) => tag.slice(1));
}

/** Escapa texto e transforma #hashtags em link para a busca. */
export function linkifyHashtags(text: string, hrefBase = '/buscar.html?q=%23'): string {
  return esc(text).replace(/#([A-Za-z0-9_-]+)/g, (_match, tag: string) => {
    return `<a class="tl-hashtag" href="${hrefBase}${encodeURIComponent(tag)}">#${esc(tag)}</a>`;
  });
}

/** URL de embed sem parametros que quebram a politica do YouTube. */
export function youtubeEmbed(videoId: string): string {
  const query = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' });
  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${query.toString()}`;
}

export function youtubeWatch(videoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

/**
 * Não existe mais helper de capa por id: o servidor entrega a imagem pronta
 * (`favorite.image`, `song.thumb`). A chave do cover NÃO é o nome do arquivo —
 * montar `/assets/covers/<key>.jpg` daria 404 e confundiria id de cover com id
 * de vídeo, que é justamente o que passou a ser proibido (commit `bb3051a`).
 */

/** Nome do arquivo de miniatura do YouTube com queda para a qualidade menor. */
export function thumbWithFallback(src: string): { src: string; fallback: string } {
  return {
    src,
    fallback: src.replace(/maxresdefault\.jpg$/, 'hqdefault.jpg'),
  };
}
