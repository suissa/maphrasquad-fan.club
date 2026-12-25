/**
 * Cadastro de vídeo da comunidade por link do YouTube.
 *
 * O usuário cola **só a URL**: o servidor busca o vídeo, lê título, canal, capa
 * e visualizações, e valida pelo título se o vídeo é da MAPHRA e se pertence à
 * categoria escolhida. Nada de título, autor ou descrição digitados à mão: o
 * que aparece no catálogo é o que o YouTube diz que o vídeo é.
 *
 * A validação é heurística e conservadora de propósito:
 *   - o título precisa citar a MAPHRA ou uma das músicas do site; e
 *   - o título precisa ter a marca da categoria (mashup, remix, reaction...).
 * Um vídeo fora disso responde "vídeo inválido" com o motivo, nunca entra no
 * catálogo pela metade.
 */
import type { RankingKind } from './rankings.js';

/** Id de vídeo do YouTube já validado (11 caracteres). Não é uma string solta. */
declare const youtubeVideoIdBrand: unique symbol;
export type YouTubeVideoId = string & { readonly [youtubeVideoIdBrand]: 'YouTubeVideoId' };

/** Categorias do catálogo que aceitam cadastro por link. */
export type CatalogKind = RankingKind;

/** Motivo da recusa: o front usa isto para explicar em PT ou EN. */
export type RejectionReason =
  | 'empty'
  | 'not_youtube'
  | 'no_video_id'
  | 'off_topic'
  | 'wrong_category'
  | 'unavailable';

/** Link do YouTube já normalizado para a forma canônica de watch. */
export interface YouTubeLink {
  readonly id: YouTubeVideoId;
  readonly canonicalUrl: string;
}

/** Campos do vídeo que o catálogo guarda (sem nada inventado). */
export interface YouTubeFacts {
  readonly id: YouTubeVideoId;
  readonly canonicalUrl: string;
  readonly title: string;
  readonly channel: string;
  readonly thumbnailUrl: string;
  readonly views: number | null;
  readonly songKey: string | null;
}

/** Música do site usada para reconhecer o vídeo pelo título. */
export interface SongRef {
  readonly key: string;
  readonly title: string;
}

/** Recusa de cadastro: sempre vira 400 com `code: 'invalid_video'`. */
export class VideoRejection extends Error {
  readonly reason: RejectionReason;

  constructor(reason: RejectionReason, message: string) {
    super(message);
    this.name = 'VideoRejection';
    this.reason = reason;
  }
}

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
]);
const SHORT_HOSTS = new Set(['youtu.be', 'www.youtu.be']);

/** Tira acento, pontuação e caixa: "Doomed (Slowed + Reverb)" → "doomed slowed reverb". */
export function normalizeTitle(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function asVideoId(value: string): YouTubeVideoId | null {
  return YOUTUBE_ID_PATTERN.test(value) ? (value as YouTubeVideoId) : null;
}

/**
 * Lê o id do vídeo de qualquer forma comum de link: watch, youtu.be, shorts,
 * embed, live, /v/. Sem esquema o link é tratado como https.
 */
export function parseYouTubeLink(raw: string): YouTubeLink {
  const text = raw.trim();
  if (text === '') throw new VideoRejection('empty', 'cole o link do vídeo no YouTube');
  let parsed: URL;
  try {
    parsed = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : 'https://' + text);
  } catch {
    throw new VideoRejection('not_youtube', 'esse link não é válido');
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new VideoRejection('not_youtube', 'use o link https do YouTube');
  }
  const host = parsed.hostname.toLowerCase();
  const isShort = SHORT_HOSTS.has(host);
  if (!isShort && !YOUTUBE_HOSTS.has(host)) {
    throw new VideoRejection('not_youtube', 'o link precisa ser de um vídeo no YouTube');
  }

  const candidate = isShort
    ? parsed.pathname.split('/').filter(Boolean)[0] ?? ''
    : parsed.searchParams.get('v') ??
      parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/)?.[1] ??
      '';
  const id = asVideoId(candidate);
  if (id === null) {
    throw new VideoRejection('no_video_id', 'não encontrei o id do vídeo nesse link do YouTube');
  }
  return { id, canonicalUrl: 'https://www.youtube.com/watch?v=' + id };
}

/**
 * Palavras que identificam cada categoria no título. O casamento é por palavra
 * inteira no título normalizado, então "remixed" não é "remix" por acidente.
 */
const CATEGORY_MARKERS: Readonly<Record<CatalogKind, readonly RegExp[]>> = {
  remix: [
    /\bremix(?:ed|es)?\b/,
    /\bslowed\b/,
    /\breverb\b/,
    /\bnightcore\b/,
    /\bsped\s?up\b/,
    /\bspeed\s?up\b/,
    /\b8d\b/,
    /\bbass\s?boost(?:ed)?\b/,
    /\bbootleg\b/,
    /\bflip\b/,
    /\bedit(?:ed)?\b/,
    /\bdnb\b/,
    /\bdrum\s?(?:and|n)\s?bass\b/,
    /\bhardstyle\b/,
    /\bpsytrance\b/,
    /\bphonk\b/,
    /\blo\s?fi\b/,
  ],
  mashup: [
    /\bmash\s?up\b/,
    /\bmashup\b/,
    /\bswitching\s+vocals?\b/,
    /\bswitch(?:ed)?\s+vocals?\b/,
    /\bdual\s+vocals?\b/,
    /\bvocal\s+overlay\b/,
    /\boverlay\b/,
    /\bduet\b/,
    /\bmix\b/,
    /\bremastered\b/,
    /\bvs\b/,
    /\bx\b/,
    /\bfeat\b/,
    /\bft\b/,
  ],
  reaction: [
    /\breaction\b/,
    /\breacts?\b/,
    /\bfirst\s+time\b/,
    /\bhearing\b/,
    /\blistening\b/,
    /\bhears?\b/,
  ],
  technical_analysis: [
    /\banalysis\b/,
    /\banaly[sz]e\b/,
    /\banaly[sz]ed\b/,
    /\bbreakdown\b/,
    /\bteardown\b/,
    /\bvocal\s+coach\b/,
    /\btechnique\b/,
    /\bproduction\b/,
    /\breview\b/,
  ],
  music_video: [],
};

/** Título de música como aparece no site: "Sleep Token - Doomed" → "doomed". */
function songTitleOf(song: SongRef): string {
  const parts = song.title.split(' - ');
  const raw = parts.length > 1 ? parts[parts.length - 1] ?? song.title : song.title;
  return normalizeTitle(raw);
}

/** Música do site citada no título (o nome mais longo vence: "End of You" antes de "You"). */
export function matchSong(title: string, songs: readonly SongRef[]): SongRef | null {
  const text = ' ' + normalizeTitle(title) + ' ';
  let best: SongRef | null = null;
  let bestLength = 0;
  for (const song of songs) {
    const name = songTitleOf(song);
    if (name.length < 4) continue;
    if (!text.includes(' ' + name + ' ')) continue;
    if (name.length > bestLength) {
      best = song;
      bestLength = name.length;
    }
  }
  return best;
}

/** O título fala da MAPHRA? Nome do artista ou de uma música do site conta. */
export function mentionsMaphra(title: string, songs: readonly SongRef[]): boolean {
  const text = normalizeTitle(title);
  return /\bmaphra\b/.test(text) || matchSong(title, songs) !== null;
}

/** A categoria aparece no título? Devolve a marca encontrada ou null. */
export function categoryMarker(title: string, kind: CatalogKind): string | null {
  const text = normalizeTitle(title);
  for (const pattern of CATEGORY_MARKERS[kind]) {
    const found = text.match(pattern);
    if (found?.[0]) return found[0];
  }
  return null;
}

const KIND_LABEL: Readonly<Record<CatalogKind, string>> = {
  remix: 'remix',
  mashup: 'mashup',
  reaction: 'reação',
  technical_analysis: 'análise técnica',
  music_video: 'clipe',
};

/**
 * Valida o título contra a categoria e devolve a música reconhecida (ou null).
 * Recusa com motivo — o endpoint transforma em mensagem para a tela.
 */
export function validateVideoTitle(
  title: string,
  kind: CatalogKind,
  songs: readonly SongRef[],
): { readonly songKey: string | null; readonly marker: string } {
  const clean = title.replace(/\s+/g, ' ').trim();
  if (clean.length < 3) throw new VideoRejection('unavailable', 'o vídeo está sem título no YouTube');
  const song = matchSong(clean, songs);
  if (kind === 'music_video') {
    return { songKey: song?.key ?? null, marker: 'music_video' };
  }
  const mentionsArtist = /\bmaphra\b/.test(normalizeTitle(clean));
  if (!mentionsArtist && song === null) {
    throw new VideoRejection(
      'off_topic',
      'o título não menciona a MAPHRA nem uma música dela: esse vídeo não é do catálogo',
    );
  }
  const marker = categoryMarker(clean, kind);
  if (marker === null) {
    throw new VideoRejection(
      'wrong_category',
      `o título não parece um ${KIND_LABEL[kind]}: escolha a categoria certa ou cadastre pelo link de um ${KIND_LABEL[kind]}`,
    );
  }
  return { songKey: song?.key ?? null, marker };
}

/** Resposta mínima do oEmbed do YouTube. */
interface OEmbedPayload {
  readonly title?: unknown;
  readonly author_name?: unknown;
  readonly thumbnail_url?: unknown;
}

const OEMBED_ENDPOINT = 'https://www.youtube.com/oembed';
const WATCH_URL = 'https://www.youtube.com/watch?v=';
const BROWSER_HEADERS: Readonly<Record<string, string>> = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
};

async function fetchJSON(url: string, timeoutMs: number): Promise<OEmbedPayload> {
  const response = await fetch(url, {
    headers: { ...BROWSER_HEADERS, Accept: 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new VideoRejection('unavailable', 'esse vídeo não está disponível publicamente no YouTube');
  const payload: unknown = await response.json();
  if (typeof payload !== 'object' || payload === null) {
    throw new VideoRejection('unavailable', 'o YouTube não devolveu os dados desse vídeo');
  }
  return payload as OEmbedPayload;
}

/**
 * Visualizações do HTML público do vídeo. O YouTube às vezes entrega uma
 * variante da página sem o contador, então tentamos duas vezes. Falhar aqui
 * não derruba o cadastro: o vídeo entra com 0 visualizações e é recontado no
 * próximo cadastro/seed.
 */
async function fetchViews(id: YouTubeVideoId, timeoutMs: number): Promise<number | null> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(WATCH_URL + id + '&hl=en', {
        headers: { ...BROWSER_HEADERS, Accept: 'text/html' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!response.ok) continue;
      const html = await response.text();
      const match = html.match(/"viewCount":"(\d+)"/) ?? html.match(/"originalViewCount":"(\d+)"/);
      if (match?.[1] === undefined) continue;
      const views = Number(match[1]);
      if (Number.isFinite(views) && views >= 0) return views;
    } catch {
      // nova tentativa; sem views o cadastro continua valido
    }
  }
  return null;
}

/** Busca título, canal, capa e views reais; valida pelo título e devolve o registro. */
export async function readYouTubeVideo(
  rawUrl: string,
  kind: CatalogKind,
  songs: readonly SongRef[],
  timeoutMs = 8000,
): Promise<YouTubeFacts> {
  const link = parseYouTubeLink(rawUrl);
  const oembedUrl = `${OEMBED_ENDPOINT}?format=json&url=${encodeURIComponent(link.canonicalUrl)}`;
  let payload: OEmbedPayload;
  try {
    payload = await fetchJSON(oembedUrl, timeoutMs);
  } catch (error) {
    if (error instanceof VideoRejection) throw error;
    throw new VideoRejection('unavailable', 'não consegui consultar esse vídeo no YouTube agora: tente de novo');
  }
  const title = typeof payload.title === 'string' ? payload.title.replace(/\s+/g, ' ').trim() : '';
  const channel = typeof payload.author_name === 'string' ? payload.author_name.trim() : '';
  const thumbnailUrl =
    typeof payload.thumbnail_url === 'string' && payload.thumbnail_url.startsWith('https://')
      ? payload.thumbnail_url
      : `https://i.ytimg.com/vi/${link.id}/hqdefault.jpg`;
  const { songKey } = validateVideoTitle(title, kind, songs);
  const views = await fetchViews(link.id, timeoutMs);
  return {
    id: link.id,
    canonicalUrl: link.canonicalUrl,
    title,
    channel,
    thumbnailUrl,
    views,
    songKey,
  };
}

/** Descrição padrão do cadastro por link: diz de onde veio, sem inventar opinião. */
export function videoDescription(facts: YouTubeFacts): string {
  return `Vídeo do YouTube cadastrado pelo link: ${facts.title} — canal ${facts.channel}.`;
}
