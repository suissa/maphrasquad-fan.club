import { writeFileSync, readFileSync } from 'node:fs';

/*
 * Coleta as reacoes dos covers da MAPHRA no YouTube.
 *
 * Busca: "maphra reaction <nome da musica, sem a banda>" paginado pelo
 * endpoint de continuacao do YouTube (ytInitialData + youtubei/v1/search).
 * Cada candidato e classificado: a reacao pertence ao cover cujo nome ou
 * artista aparece no titulo. Sem isso, uma reacao de "Doomed" devolvida na
 * busca de "Impose" aparece na lista errada.
 *
 * Detalhes (views, data, duracao) sao lidos do proprio resultado da busca.
 * O endpoint youtubei/v1/player traz os numeros exatos, mas o YouTube ativa
 * "Sign in to confirm you're not a bot" quando o trafego fica alto. Quando
 * isso acontece a coleta continua com os dados da busca, e o front atualiza
 * as views ao vivo.
 */

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const SONG_OVERRIDES = {
  'sZALWV6Af_A': { key: 'kill-or-be-killed', artist: 'Jutes', song: 'Kill or be Killed', artistAliases: ['jutes'] },
  'r6L-GUOAhGo': { key: 'doomed', artist: 'Bring Me The Horizon', song: 'Doomed', artistAliases: ['bring me the horizon', 'bmth'] },
  'j9kwNByV-ww': { key: 'emptiness-machine', artist: 'Linkin Park', song: 'The Emptiness Machine', artistAliases: ['linkin park'] },
  'uGSxkRifGPc': { key: 'unethical', artist: 'Faouzia', song: 'Unethical', artistAliases: ['faouzia'] },
  'LUiL0qsNg9w': { key: 'circle-with-me', artist: 'Spiritbox', song: 'Circle With Me', artistAliases: ['spiritbox'] },
  'M1IZdScIFew': { key: 'silence', artist: 'The Plot In You', song: 'Silence', artistAliases: ['the plot in you', 'plot in you'] },
  '34I06lVcDkc': { key: 'impose', artist: 'Bad Omens', song: 'Impose', artistAliases: ['bad omens'] },
  'MhHvH1h7hzI': { key: 'end-of-you', artist: 'POPPY, Amy Lee, Courtney LaPlante', song: 'End of You', artistAliases: ['poppy', 'amy lee', 'courtney laplante'] },
  'ILR4LQiLDE4': { key: 'take-me-back-to-eden', artist: 'Sleep Token', song: 'Take Me Back To Eden', artistAliases: ['sleep token'] },
  'R9Tdxd04sYg': { key: 'specter', artist: 'Bad Omens', song: 'Specter', artistAliases: ['bad omens'] }
};

function slugify(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const videosMap = JSON.parse(readFileSync(new URL('../data/videos.json', import.meta.url), 'utf8'));
const SONGS = Object.values(videosMap).map((v) => {
  const ov = SONG_OVERRIDES[v.id];
  const rawTitle = String(v.title || '');
  const parts = rawTitle.split(/\s+-\s+/);
  const artist = ov?.artist || (parts.length > 1 ? parts[0].trim() : 'MAPHRA');
  const song = ov?.song || (parts.length > 1 ? parts.slice(1).join(' - ').trim() : rawTitle);
  const key = ov?.key || slugify(song);
  const artistAliases = ov?.artistAliases || [artist.toLowerCase()];
  return { key, originalId: v.id, artist, song, title: `${artist} - ${song}`, artistAliases };
});

const EXCLUDE_CHANNELS = new Set([
  'MAPHRA', 'Maphra - Topic', 'Maphra Music', 'Spiritbox Official', 'Bring Me The Horizon',
  'Linkin Park', 'Faouzia', 'The Plot In You', 'POPPY', 'Sleep Token', 'Bad Omens', 'Jutes'
]);

const PAGES_MAIN = 30;
const PAGES_VARIANT = 15;
const SONGS_PARALLEL = 3;
const DETAIL_CONCURRENCY = 5;
const REQ_TIMEOUT = 15000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const hasPhrase = (text, phrase) => (' ' + norm(text) + ' ').includes(' ' + norm(phrase) + ' ');

function normViews(t) {
  if (!t) return 0;
  const m = String(t).replace(/[,.]/g, '').match(/(\d+)/);
  if (!m) return 0;
  const n = Number(m[1]);
  if (/K/i.test(t)) return n * 1000;
  if (/M/i.test(t)) return n * 1000000;
  return n;
}

/* "3 days ago" -> data aproximada (o YouTube so da data relativa na busca) */
function relativeDate(txt) {
  if (!txt) return null;
  const s = String(txt).toLowerCase();
  const table = {
    second: 1000, s: 1000, minute: 60000, m: 60000, hour: 3600000, h: 3600000,
    day: 86400000, d: 86400000, week: 604800000, w: 604800000,
    month: 2592000000, mo: 2592000000, year: 31536000000, y: 31536000000
  };
  // "3 days ago" / "8mo ago" / "9d ago"
  const long = s.match(/(\d+)\s*(second|minute|hour|day|week|month|year)s?/);
  if (long) return new Date(Date.now() - Number(long[1]) * table[long[2]]).toISOString();
  const short = s.match(/(\d+)\s*(mo|s|m|h|d|w|y)/);
  if (short) return new Date(Date.now() - Number(short[1]) * table[short[2]]).toISOString();
  return null;
}

function queriesFor(song) {
  return [
    { q: 'maphra reaction ' + song.song, pages: PAGES_MAIN },
    { q: 'maphra ' + song.song + ' reaction', pages: PAGES_VARIANT },
    { q: 'maphra ' + song.song + ' cover reaction', pages: PAGES_VARIANT }
  ];
}

function extractJson(html, marker) {
  const i = html.indexOf(marker);
  if (i === -1) return null;
  const start = html.indexOf('{', i + marker.length);
  if (start === -1) return null;
  let depth = 0, inStr = false, esc = false;
  for (let k = start; k < html.length; k++) {
    const c = html[k];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true; else if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { try { return JSON.parse(html.slice(start, k + 1)); } catch { return null; } } }
  }
  return null;
}
function walk(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out)); return; }
  if (node.videoRenderer) out.push(node.videoRenderer);
  for (const k of Object.keys(node)) walk(node[k], out);
}
function findToken(node) {
  if (!node || typeof node !== 'object') return null;
  const cmd = node.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token;
  if (cmd) return cmd;
  for (const k of Object.keys(node)) { const r = findToken(node[k]); if (r) return r; }
  return null;
}
const titleOf = (v) => v.title?.runs?.map((r) => r.text).join('') || v.title?.simpleText || '';
const channelOf = (v) => v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
const channelIdOf = (v) =>
  v.ownerText?.runs?.[0]?.navigationEndpoint?.browseEndpoint?.browseId ||
  v.shortBylineText?.runs?.[0]?.navigationEndpoint?.browseEndpoint?.browseId ||
  v.longBylineText?.runs?.[0]?.navigationEndpoint?.browseEndpoint?.browseId || null;
const viewsTextOf = (v) =>
  v.viewCountText?.simpleText || v.shortViewCountText?.simpleText ||
  v.viewCountText?.runs?.map((r) => r.text).join('') || '';
const publishedTextOf = (v) => v.publishedTimeText?.simpleText || '';
const lengthOf = (v) => v.lengthText?.simpleText || '';

async function fetchTimeout(url, init, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || REQ_TIMEOUT);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function get(url, init) {
  const res = await fetchTimeout(url, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
    ...init
  });
  return await res.text();
}

let API_KEY = '';
let CLIENT_VERSION = '';

async function innertube() {
  if (API_KEY) return;
  const html = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent('maphra reaction'));
  API_KEY = (html.match(/"INNERTUBE_API_KEY":"([^"]+)"/) || [])[1] || '';
  CLIENT_VERSION = (html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/) || [])[1] || '';
  if (!API_KEY) throw new Error('INNERTUBE_API_KEY nao encontrado');
}

async function post(path, body) {
  const res = await fetchTimeout('https://www.youtube.com/youtubei/v1/' + path + '?key=' + API_KEY, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
    body: JSON.stringify(body)
  });
  return await res.json();
}

async function search(query, pages) {
  await innertube();
  const html = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
  const data = extractJson(html, 'var ytInitialData = ');
  const vrs = [];
  walk(data, vrs);
  const out = [...vrs];
  let token = findToken(data);
  let page = 1;
  while (token && page < pages) {
    let j = null;
    try {
      j = await post('search', { context: { client: { clientName: 'WEB', clientVersion: CLIENT_VERSION, hl: 'en' } }, continuation: token });
    } catch { break; }
    const more = [];
    walk(j, more);
    for (const v of more) out.push(v);
    token = findToken(j);
    page++;
    await sleep(180);
  }
  return out;
}

/* ---------- atribuicao: cada reacao pertence a um cover ---------- */

/* O canal da MAPHRA tem covers que o site nao mostra (ex.: BAD OMENS - Specter).
   Uma reacao desses nao pode cair na lista de outro cover so porque o titulo
   tem "maphra". O catalogo de capas do canal separa os casos. */

const COVER_LABEL = /\s*[\(\[]\s*maphra\s+vocal\s+cover\s*[\)\]]\s*$/i;
const stripCoverLabel = (t) => String(t == null ? '' : t).replace(COVER_LABEL, '').trim();

let OURS = [];
let OTHERS = [];

function matchPhrase(title, list) {
  let best = null;
  for (const p of list) {
    if (!hasPhrase(title, p.phrase)) continue;
    if (!best || norm(p.phrase).length > norm(best.phrase).length) best = p;
  }
  return best;
}

async function buildCatalog() {
  const found = new Map();
  for (const q of ['maphra vocal cover', 'maphra cover']) {
    const vrs = await search(q, 20);
    for (const v of vrs) {
      const ch = channelOf(v);
      if (!/^maphra$/i.test(ch)) continue;
      const clean = stripCoverLabel(titleOf(v));
      const parts = clean.split(' - ');
      if (parts.length < 2) continue;
      found.set(v.videoId, { artist: parts[0].trim(), song: parts.slice(1).join(' - ').trim() });
    }
  }
  return found;
}

function buildPhrases(catalog) {
  OURS = SONGS.map((s) => ({ phrase: s.song, key: s.key }));
  OTHERS = [];
  const keyById = new Map(SONGS.map((s) => [s.originalId, s.key]));
  for (const [id, cover] of catalog) {
    if (keyById.get(id)) continue;
    if (OURS.some((o) => hasPhrase(cover.song, o.phrase))) continue;
    OTHERS.push({ phrase: cover.song, artist: cover.artist });
  }
}

const drops = { outraCapa: 0, outraMusica: 0 };

function assign(cand) {
  // 1) o titulo nomeia uma das capas do site
  const ours = matchPhrase(cand.title, OURS);
  if (ours) return { key: ours.key, score: 5 };
  // 2) o titulo nomeia outra capa da MAPHRA (ex.: Specter)
  if (matchPhrase(cand.title, OTHERS)) { drops.outraCapa++; return null; }
  // 3) padrao "<algo> - <musica> (MAPHRA ... cover)": e outra musica
  if (/cover/i.test(cand.title)) {
    const dash = cand.title.match(/[-\u2013\u2014]\s*([^-|()]{2,40}?)\s*\(\s*maphra/i);
    if (dash) {
      const hit = matchPhrase(dash[1], OURS);
      if (!hit) { drops.outraMusica++; return null; }
      return { key: hit.key, score: 4 };
    }
  }
  // 4) fallback: a query que trouxe o video define o cover
  let best = null;
  for (const song of SONGS) {
    const rank = cand.hits.get(song.key);
    if (rank == null) continue;
    let score = 1;
    for (const a of song.artistAliases) { if (hasPhrase(cand.title, a)) { score = 2; break; } }
    if (!best || score > best.score || (score === best.score && rank < best.rank)) {
      best = { key: song.key, score, rank };
    }
  }
  return best;
}

/* ---------- enriquecimento opcional via youtubei/v1/player ---------- */

let playerEnabled = true;

async function playerDetails(id) {
  if (!playerEnabled) return null;
  await innertube();
  const j = await post('player', {
    context: { client: { clientName: 'WEB', clientVersion: CLIENT_VERSION, hl: 'en' } },
    videoId: id
  });
  if (j.playabilityStatus?.status === 'LOGIN_REQUIRED') {
    console.log('YouTube pediu login no endpoint player: usando os dados da busca.');
    playerEnabled = false;
    return null;
  }
  const vd = j.videoDetails;
  if (!vd || !vd.title) return null;
  const mf = j.microformat?.playerMicroformatRenderer || {};
  return {
    title: vd.title,
    channel: vd.author || '',
    channelId: vd.channelId || null,
    views: Number(vd.viewCount) || 0,
    lengthSeconds: Number(vd.lengthSeconds) || null,
    published: mf.publishDate || mf.uploadDate || null,
    embedOk: j.playabilityStatus?.status === 'OK'
  };
}

async function runPool(ids, worker, limit) {
  const queue = ids.slice();
  let active = 0;
  return new Promise((resolve) => {
    function next() {
      if (!queue.length) { if (!active) resolve(); return; }
      const id = queue.shift();
      active++;
      Promise.resolve(worker(id)).catch(() => {}).then(() => { active--; next(); });
    }
    for (let k = 0; k < limit; k++) next();
  });
}

/* ---------- coleta ---------- */

const pool = new Map();

async function collectSong(song) {
  for (const { q, pages } of queriesFor(song)) {
    const vrs = await search(q, pages);
    let rank = 0;
    for (const v of vrs) {
      const id = v.videoId;
      if (!id) continue;
      rank++;
      if (!pool.has(id)) {
        pool.set(id, {
          id,
          title: titleOf(v),
          channel: channelOf(v),
          channelId: channelIdOf(v),
          viewsText: viewsTextOf(v),
          publishedText: publishedTextOf(v),
          length: lengthOf(v),
          hits: new Map()
        });
      }
      const cand = pool.get(id);
      const prev = cand.hits.get(song.key);
      if (prev == null || rank < prev) cand.hits.set(song.key, rank);
    }
    console.log('  [' + song.key + '] "' + q + '" -> ' + vrs.length + ' resultados');
  }
}

const FROM_POOL = process.argv.includes('--from-pool');

if (FROM_POOL) {
  const raw = JSON.parse(readFileSync(new URL('../.probe/pool.json', import.meta.url), 'utf8'));
  for (const [id, item] of Object.entries(raw)) {
    pool.set(id, {
      id,
      title: item.title,
      channel: item.channel,
      channelId: item.channelId || null,
      viewsText: item.viewsText || '',
      publishedText: item.publishedText || '',
      length: item.length || '',
      hits: new Map(item.hits)
    });
  }
  console.log('pool carregado do dump:', pool.size);
} else {
  const songsQueue = SONGS.slice();
  async function songWorker() {
    while (songsQueue.length) {
      const song = songsQueue.shift();
      await collectSong(song);
    }
  }
  await Promise.all(Array.from({ length: SONGS_PARALLEL }, songWorker));
}

console.log('candidatos unicos:', pool.size);

try {
  const dump = {};
  for (const [id, c] of pool) {
    dump[id] = { title: c.title, channel: c.channel, channelId: c.channelId, viewsText: c.viewsText, publishedText: c.publishedText, length: c.length, hits: [...c.hits.entries()] };
  }
  writeFileSync(new URL('../.probe/pool.json', import.meta.url), JSON.stringify(dump));
} catch (e) { console.log('pool dump falhou', String(e)); }

const catalog = await buildCatalog();
buildPhrases(catalog);
console.log('catalogo de capas do canal:', catalog.size, '| capas fora do site:', OTHERS.length, '->', OTHERS.map((o) => o.artist + ' - ' + o.phrase).join(' | '));

const originals = new Set(SONGS.map((s) => s.originalId));
const bySong = new Map(SONGS.map((s) => [s.key, []]));

for (const cand of pool.values()) {
  if (originals.has(cand.id)) continue;
  if (EXCLUDE_CHANNELS.has(cand.channel)) continue;
  if (!/maphra/i.test(cand.title)) continue;
  const owner = assign(cand);
  if (!owner) continue;
  bySong.get(owner.key).push(cand);
}

console.log('reacoes atribuidas:', [...bySong.values()].reduce((s, l) => s + l.length, 0));
console.log('descartadas (outra capa):', drops.outraCapa, '| descartadas (outra musica):', drops.outraMusica);

const assignedIds = [...new Set([...bySong.values()].flat().map((c) => c.id))];
const details = new Map();
await runPool(assignedIds, async (id) => {
  let d = null;
  try { d = await playerDetails(id); } catch { d = null; }
  if (d) details.set(id, d);
}, DETAIL_CONCURRENCY);
console.log('detalhes exatos obtidos:', details.size, '/', assignedIds.length);

const out = {};
for (const song of SONGS) {
  const list = [];
  for (const cand of bySong.get(song.key)) {
    const d = details.get(cand.id);
    const channel = (d && d.channel) || cand.channel;
    if (EXCLUDE_CHANNELS.has(channel)) continue;
    list.push({
      id: cand.id,
      title: (d && d.title) || cand.title,
      channel,
      channelId: (d && d.channelId) || cand.channelId || null,
      views: (d && d.views) || normViews(cand.viewsText),
      viewsText: cand.viewsText || '',
      published: (d && d.published) || relativeDate(cand.publishedText),
      lengthSeconds: (d && d.lengthSeconds) || null,
      length: cand.length || '',
      embedOk: d ? d.embedOk : true
    });
  }
  list.sort((a, b) => (b.views || 0) - (a.views || 0));
  out[song.key] = { song, reactions: list };
  console.log(song.key.padEnd(22), list.length, 'reacoes | top:', list.slice(0, 2).map((r) => r.views + ' ' + r.channel).join(' // '));
}

writeFileSync(new URL('../data/reactions-by-song.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('DONE');
