/**
 * maphrasquad — regra canonica de compilacoes de reactions (issue #24)
 *
 * Um video so entra no catalogo publico quando o titulo segue exatamente o
 * padrao MAPHRA's "{musica} ({banda} Vocal Cover)". Tudo aqui e puro: sem rede,
 * sem disco, para poder ser testado e reusado pelo gerador do site.
 */

/** Padrao estrito: apelido da artista + musica + banda + "Vocal Cover" entre aspas. */
export const COMPILATION_PATTERN = /MAPHRA['\u2019]s\s+"([^"]+?)\s+\(([^()]+?)\s+Vocal Cover\)"/i;

/** Canais que sao a propria MAPHRA (nao valem como compilacao de terceiro). */
export const OFFICIAL_CHANNELS = ['maphra', 'maphra - topic', 'maphra music'];

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

function clean(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

function sameText(a, b) {
  return clean(a).toLowerCase() === clean(b).toLowerCase();
}

/** Aceita id puro ou qualquer URL de watch/shorts/youtu.be e devolve o id canonico. */
export function canonicalVideoId(value) {
  const raw = clean(value);
  if (!raw) return null;
  if (VIDEO_ID.test(raw)) return raw;
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /\/shorts\/([A-Za-z0-9_-]{11})/,
    /\/embed\/([A-Za-z0-9_-]{11})/,
    /\/live\/([A-Za-z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = raw.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function canonicalUrl(id) {
  return 'https://www.youtube.com/watch?v=' + id;
}

export function embedUrl(id) {
  return 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0';
}

export function thumbnailUrl(id) {
  return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
}

/**
 * Extrai musica e banda do titulo. Devolve null quando o titulo nao segue o padrao,
 * que e o filtro de inclusao estrito da issue.
 */
export function parseCompilationTitle(title) {
  const match = clean(title).match(COMPILATION_PATTERN);
  if (!match) return null;
  const song = clean(match[1]);
  const band = clean(match[2]);
  if (!song || !band) return null;
  return { song, band };
}

export function isOfficialChannel(channel) {
  return OFFICIAL_CHANNELS.includes(clean(channel).toLowerCase());
}

/**
 * Normaliza um video bruto (id/url + titulo + canal + data) no registro do catalogo.
 * Devolve null quando o video nao entra: id invalido, titulo fora do padrao ou canal oficial.
 */
export function normalizeCompilation(input = {}) {
  const id = canonicalVideoId(input.id || input.url);
  if (!id) return null;
  const title = clean(input.title);
  const channel = clean(input.channel);
  if (isOfficialChannel(channel)) return null;
  const publishedAt = clean(input.publishedAt);
  if (input.manual === true) {
    const song = clean(input.song);
    const band = clean(input.band);
    if (!title || !song || !band || !channel) return null;
    return {
      id,
      title,
      song,
      band,
      channel,
      channelUrl: clean(input.channelUrl),
      publishedAt: /^\d{4}-\d{2}-\d{2}/.test(publishedAt) ? publishedAt : '',
      url: canonicalUrl(id),
      embed: embedUrl(id),
      thumbnail: thumbnailUrl(id),
      rule: 'manual',
      manual: true
    };
  }
  const parsed = parseCompilationTitle(title);
  if (!parsed) return null;
  return {
    id,
    title,
    song: parsed.song,
    band: parsed.band,
    channel,
    channelUrl: clean(input.channelUrl),
    publishedAt: /^\d{4}-\d{2}-\d{2}/.test(publishedAt) ? publishedAt : '',
    url: canonicalUrl(id),
    embed: embedUrl(id),
    thumbnail: thumbnailUrl(id),
    rule: 'MAPHRA\'s "' + parsed.song + ' (' + parsed.band + ' Vocal Cover)"'
  };
}

/** Mantem o primeiro registro de cada id canonico. */
export function dedupeCompilations(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (!item || !item.id || seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

/** Ordem determinística: mais recente primeiro, sem data no fim, empate pelo id. */
export function sortCompilations(list) {
  return [...list].sort((a, b) => {
    const left = a.publishedAt || '';
    const right = b.publishedAt || '';
    if (left !== right) {
      if (!left) return 1;
      if (!right) return -1;
      return left < right ? 1 : -1;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

/**
 * Valida o catalogo inteiro: id, padrao do titulo, coerencia entre titulo e
 * campos derivados, URL canonica e duplicidade.
 */
export function validateCatalog(list) {
  const errors = [];
  if (!Array.isArray(list)) return { ok: false, errors: ['catalogo deve ser uma lista'] };
  const seen = new Set();
  list.forEach((item, index) => {
    const at = 'item ' + index + (item && item.id ? ' (' + item.id + ')' : '');
    if (!item || typeof item !== 'object') { errors.push(at + ': nao e um objeto'); return; }
    const id = canonicalVideoId(item.id || item.url);
    if (!id) { errors.push(at + ': id de video invalido'); return; }
    if (seen.has(id)) errors.push(at + ': id duplicado');
    seen.add(id);
    if (item.manual === true) {
      if (!clean(item.song)) errors.push(at + ': campo song obrigatorio em excecao manual');
      if (!clean(item.band)) errors.push(at + ': campo band obrigatorio em excecao manual');
    } else {
      const parsed = parseCompilationTitle(item.title);
      if (!parsed) { errors.push(at + ': titulo fora do padrao MAPHRA\'s "{musica} ({banda} Vocal Cover)"'); return; }
      if (!sameText(item.song, parsed.song)) errors.push(at + ': campo song nao confere com o titulo');
      if (!sameText(item.band, parsed.band)) errors.push(at + ': campo band nao confere com o titulo');
    }
    if (clean(item.url) !== canonicalUrl(id)) errors.push(at + ': url deve ser a canonica ' + canonicalUrl(id));
    if (!clean(item.channel)) errors.push(at + ': canal obrigatorio');
    if (isOfficialChannel(item.channel)) errors.push(at + ': canal oficial da MAPHRA nao entra como compilacao');
    if (item.publishedAt && Number.isNaN(Date.parse(item.publishedAt))) errors.push(at + ': publishedAt invalido');
  });
  return { ok: errors.length === 0, errors };
}
