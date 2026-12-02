import { writeFileSync } from 'node:fs';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
function extractJson(html, marker) {
  const i = html.indexOf(marker); if (i === -1) return null;
  const start = html.indexOf('{', i + marker.length); if (start === -1) return null;
  let depth = 0, inStr = false, esc = false;
  for (let k = start; k < html.length; k++) {
    const c = html[k];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true; else if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { try { return JSON.parse(html.slice(start, k + 1)); } catch { return null; } } }
  }
  return null;
}
function walk(node, out) { if (!node || typeof node !== 'object') return; if (Array.isArray(node)) { node.forEach(n => walk(n, out)); return; } if (node.videoRenderer) out.push(node.videoRenderer); for (const k of Object.keys(node)) walk(node[k], out); }
function findToken(node) {
  if (!node || typeof node !== 'object') return null;
  if (node.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token) return node.continuationItemRenderer.continuationEndpoint.continuationCommand.token;
  for (const k of Object.keys(node)) { const r = findToken(node[k]); if (r) return r; }
  return null;
}
async function get(url) { const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } }); return await r.text(); }

const SONGS = [
  { key:'kill-or-be-killed', artist:'Jutes', song:'Kill or be Killed' },
  { key:'doomed', artist:'Bring Me The Horizon', song:'Doomed' },
  { key:'emptiness-machine', artist:'Linkin Park', song:'The Emptiness Machine' },
  { key:'unethical', artist:'Faouzia', song:'Unethical' },
  { key:'circle-with-me', artist:'Spiritbox', song:'Circle With Me' },
  { key:'silence', artist:'The Plot In You', song:'Silence' },
  { key:'impose', artist:'Bad Omens', song:'Impose' },
  { key:'end-of-you', artist:'POPPY, Amy Lee, Courtney LaPlante', song:'End of You' },
  { key:'take-me-back-to-eden', artist:'Sleep Token', song:'Take Me Back To Eden' }
];

const h0 = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent('maphra reaction Doomed'));
const key = h0.match(/"INNERTUBE_API_KEY":"([^"]+)"/)[1];
const ver = h0.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)[1];

async function search(qs, pages) {
  const h = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(qs));
  const data = extractJson(h, 'var ytInitialData = ');
  const vrs = []; walk(data, vrs);
  let token = findToken(data);
  const all = [...vrs];
  let page = 1;
  while (token && page < pages) {
    const res = await fetch('https://www.youtube.com/youtubei/v1/search?key=' + key, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
      body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: ver, hl: 'en' } }, continuation: token })
    });
    const j = await res.json();
    const v2 = []; walk(j, v2);
    all.push(...v2);
    token = findToken(j);
    page++;
  }
  return { all, endedAt: page, hasMore: !!token };
}
function titleOf(v) { return v.title?.runs?.map(r=>r.text).join('') || v.title?.simpleText || ''; }

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const artistVariants = {
  'jutes': ['jutes'],
  'bring me the horizon': ['bring me the horizon', 'bmth'],
  'linkin park': ['linkin park', 'linkin'],
  'faouzia': ['faouzia'],
  'spiritbox': ['spiritbox'],
  'the plot in you': ['the plot in you', 'tpit y', 'plot in you'],
  'bad omens': ['bad omens'],
  'poppy': ['poppy'],
  'sleep token': ['sleep token']
};
const global = new Map();
for (const s of SONGS) {
  const q = 'maphra reaction ' + s.song;
  const t0 = Date.now();
  const { all, endedAt, hasMore } = await search(q, 25);
  const uniq = new Map();
  for (const v of all) if (v.videoId) uniq.set(v.videoId, titleOf(v));
  const titles = [...uniq.values()];
  const withMaphra = titles.filter(t => /maphra/i.test(t));
  // ambiguidade: contem frase de outra musica
  let amb = 0;
  for (const t of withMaphra) {
    const tl = norm(t);
    let hits = 0;
    for (const o of SONGS) {
      if (o.key === s.key) continue;
      const songPhrase = norm(o.song);
      const av = (artistVariants[norm(o.artist)] || [norm(o.artist)]).some(a => tl.includes(norm(a)));
      if (tl.includes(songPhrase) || av) hits++;
    }
    if (hits) amb++;
  }
  for (const [id, t] of uniq) { if (!global.has(id)) global.set(id, { title: t, from: s.key }); }
  console.log(s.key.padEnd(22), 'raw', String(all.length).padStart(4), '| uniq', String(uniq.size).padStart(4), '| maphra', String(withMaphra.length).padStart(4), '| ambigua', String(amb).padStart(3), '| parou pg', endedAt, hasMore ? 'tem mais' : 'fim', '|', ((Date.now()-t0)/1000).toFixed(1) + 's');
}
console.log('TOTAL UNIQUE GLOBAL', global.size);
