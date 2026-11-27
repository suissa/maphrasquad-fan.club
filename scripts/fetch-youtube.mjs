import { writeFileSync, mkdirSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const IDS = ['sZALWV6Af_A','r6L-GUOAhGo','j9kwNByV-ww','uGSxkRifGPc','LUiL0qsNg9w','M1IZdScIFew','MhHvH1h7hzI','34I06lVcDkc'];
const QUERIES = [
  'maphra reaction',
  'maphra reactions',
  'maphra spiritbox circle with me reaction',
  'maphra react',
  'maphra circle with me'
];

function extractJson(html, marker) {
  const i = html.indexOf(marker);
  if (i === -1) return null;
  const start = html.indexOf('{', i + marker.length);
  if (start === -1) return null;
  // brace matching
  let depth = 0, inStr = false, esc = false;
  for (let k = start; k < html.length; k++) {
    const c = html[k];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) {
        try { return JSON.parse(html.slice(start, k + 1)); } catch (e) { return null; }
      }
    }
  }
  return null;
}

function walk(node, out, path = []) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out, path)); return; }
  if (node.videoRenderer) out.push(node.videoRenderer);
  if (node.compactVideoRenderer) out.push(node.compactVideoRenderer);
  for (const k of Object.keys(node)) walk(node[k], out, path.concat(k));
}

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } });
  const html = await res.text();
  return { html, status: res.status };
}

/* O sufixo "(MAPHRA Vocal Cover)" foi retirado dos nomes das musicas:
   no canal da MAPHRA todas sao covers, entao o rotulo nao acrescenta nada.
   Vale apenas para os videos do proprio canal MAPHRA. */
const COVER_LABEL = /\s*[\(\[]\s*maphra\s+vocal\s+cover\s*[\)\]]\s*$/i;
const stripCoverLabel = (t) => String(t == null ? '' : t).replace(COVER_LABEL, '').trim();

function normViews(t) {
  if (!t) return 0;
  const m = t.replace(/[,.]/g, '').match(/(\d+)/);
  if (!m) return 0;
  const n = Number(m[1]);
  if (/K/i.test(t)) return n * 1000;
  if (/M/i.test(t)) return n * 1000000;
  return n;
}

const results = {};

for (const id of IDS) {
  const { html, status } = await get('https://www.youtube.com/watch?v=' + id);
  const player = extractJson(html, 'ytInitialPlayerResponse = ');
  const data = extractJson(html, 'var ytInitialData = ');
  let title = player?.videoDetails?.title;
  let channel = player?.videoDetails?.author;
  let views = player?.videoDetails?.viewCount;
  let length = player?.videoDetails?.lengthSeconds;
  let channelId = player?.videoDetails?.channelId;
  let publish = null, thumb = null;
  if (data) {
    const vd = [];
    walk(data, vd);
    const mf = vd.find(v => v.videoId === id);
    if (mf) {
      title = title || mf.title?.runs?.map(r => r.text).join('');
      thumb = mf.thumbnail?.thumbnails?.slice(-1)[0]?.url;
    }
    // publish date from microformat
    const html2 = html;
    const m = html2.match(/"publishDate":"([^"]+)"/);
    if (m) publish = m[1];
    const m2 = html2.match(/"uploadDate":"([^"]+)"/);
    if (m2) publish = publish || m2[1];
  }
  results[id] = { id, title: /^MAPHRA$/i.test(channel || '') ? stripCoverLabel(title) : title, channel, channelId, views: views ? Number(views) : null, lengthSeconds: length ? Number(length) : null, publish, thumb, status };
  console.log(id, JSON.stringify(results[id]));
  await new Promise(r => setTimeout(r, 900));
}

const vids = new Map();
for (const q of QUERIES) {
  const { html } = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  const data = extractJson(html, 'var ytInitialData = ');
  const vd = [];
  walk(data, vd);
  let n = 0;
  for (const v of vd) {
    const id = v.videoId;
    if (!id) continue;
    const t = v.title?.runs?.map(r => r.text).join('') || v.title?.simpleText || '';
    const ch = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
    const vw = v.viewCountText?.simpleText || v.shortViewCountText?.simpleText || v.viewCountText?.runs?.map(r=>r.text).join('') || '';
    const pub = v.publishedTimeText?.simpleText || '';
    const len = v.lengthText?.simpleText || '';
    const th = v.thumbnail?.thumbnails?.slice(-1)[0]?.url || '';
    if (!vids.has(id)) { vids.set(id, { id, title: /^MAPHRA$/i.test(ch) ? stripCoverLabel(t) : t, channel: ch, viewsText: vw, views: normViews(vw), published: pub, length: len, thumb: th, queries: [q] }); n++; }
    else vids.get(id).queries.push(q);
  }
  console.log('query', q, 'new', n, 'total', vids.size);
  await new Promise(r => setTimeout(r, 900));
}

const reactions = [...vids.values()];
writeFileSync(new URL('../data/videos.json', import.meta.url), JSON.stringify(results, null, 2));
writeFileSync(new URL('../data/reactions.json', import.meta.url), JSON.stringify(reactions, null, 2));
console.log('TOTAL_REACTIONS', reactions.length);
