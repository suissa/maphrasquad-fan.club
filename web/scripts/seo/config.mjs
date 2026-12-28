/**
 * Configuracao de SEO do app.
 *
 * Valores que dependem do deploy (dominio) vem de variavel de ambiente com
 * padrao seguro: `SITE_URL`. Para trocar o dominio do site publicado basta
 * `SITE_URL=https://meu-dominio npm run build`.
 */

export const SEO = {
  // dominio publicado de verdade (com hifen); sem isso canonical, sitemap e
  // robots apontavam para `maphrasquad.fan.club`, que nao resolve
  origin: (process.env['SITE_URL'] ?? 'https://maphrasquad-fan.club').replace(/\/+$/, ''),
  siteName: 'maphrasquad',
  artist: 'MAPHRA',
  channelUrl: 'https://www.youtube.com/@MaphraMusic',
  channelId: 'UCaUbhZHASlYW9TlrKt1rLYg',
  sameAs: ['https://www.youtube.com/@MaphraMusic'],
  locale: 'pt-BR',
  contactEmail: 'contato@maphrasquad-fan.club',
  buildYear: new Date().getFullYear(),
};

/** URL absoluta. Caminhos sem extensao saem sempre com "/" final (rota). */
export function absolute(path) {
  if (path.startsWith('http')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  const last = clean.split('/').pop() ?? '';
  const hasExtension = last.includes('.');
  return `${SEO.origin}${hasExtension || clean.endsWith('/') ? clean : `${clean}/`}`;
}

/** Caminho de rota canonico: sem barra duplicada e com "/" no fim. */
export function route(path) {
  const clean = `/${path.replace(/^\/+|\/+$/g, '')}`;
  return clean === '/' ? '/' : `${clean}/`;
}

/** Escapa texto para HTML e para conteudo XML/atributo. */
export function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Slug ASCII estavel (sem acento, minusculo, hifen). */
export function slug(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/** Parte do slug de cover: sem acento/pontuacao, espacos trocados por "_". */
function coverPart(value) {
  return String(value ?? '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]+/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .toLowerCase();
}

/** URL indexavel de cover: `/cover/{banda}-{musica}/` (espacos -> "_"). */
export function coverPath(song) {
  return `/cover/${coverPart(song.artist)}-${coverPart(song.song ?? song.title)}/`;
}

/** "1.234.567" — numeros legiveis em pt-BR. */
export function num(value) {
  return Math.round(value).toLocaleString('pt-BR');
}

/** 1,2 mi / 340 mil. */
export function compact(value) {
  if (value >= 1e9) return `${(value / 1e9).toFixed(1).replace('.0', '').replace('.', ',')} bi`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(1).replace('.0', '').replace('.', ',')} mi`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(1).replace('.0', '').replace('.', ',')} mil`;
  return String(Math.round(value));
}

/** ISO -> "12 de março de 2026". */
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export function datePt(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

/** ISO -> "2026-03-12" para `<time datetime>` e lastmod. */
export function isoDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export function duration(seconds) {
  const sec = Math.max(0, Math.floor(seconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (n) => (n < 10 ? `0${n}` : String(n));
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
