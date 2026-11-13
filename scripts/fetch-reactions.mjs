import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const MAPHRA_CHANNEL = 'UCaUbhZHASlYW9TlrKt1rLYg';

const SONGS = [
  { key:'kill-or-be-killed', originalId:'sZALWV6Af_A', artist:'Jutes', song:'Kill or be Killed',
    title:'Jutes - Kill or be Killed (MAPHRA Vocal Cover)', queries:['MAPHRA Jutes Kill or be Killed reaction','Maphra Kill or be Killed cover reaction','MAPHRA Kill or be Killed react'] },
  { key:'doomed', originalId:'r6L-GUOAhGo', artist:'Bring Me The Horizon', song:'Doomed',
    title:'Bring Me The Horizon - Doomed (MAPHRA Vocal Cover)', queries:['MAPHRA Bring Me The Horizon Doomed reaction','MAPHRA Doomed reaction'] },
  { key:'emptiness-machine', originalId:'j9kwNByV-ww', artist:'Linkin Park', song:'The Emptiness Machine',
    title:'Linkin Park - The Emptiness Machine (MAPHRA Vocal Cover)', queries:['MAPHRA Linkin Park The Emptiness Machine reaction','MAPHRA Emptiness Machine react'] },
  { key:'unethical', originalId:'uGSxkRifGPc', artist:'Faouzia', song:'Unethical',
    title:'Faouzia - Unethical (MAPHRA Vocal Cover)', queries:['MAPHRA Faouzia Unethical reaction','MAPHRA Unethical react'] },
  { key:'circle-with-me', originalId:'LUiL0qsNg9w', artist:'Spiritbox', song:'Circle With Me',
    title:'Spiritbox - Circle With Me (MAPHRA Vocal Cover)', queries:['MAPHRA Spiritbox Circle With Me reaction','MAPHRA Circle With Me react','Maphra Circle With Me vocal cover reaction'] },
  { key:'silence', originalId:'M1IZdScIFew', artist:'The Plot In You', song:'Silence',
    title:'The Plot In You - Silence (MAPHRA Vocal Cover)', queries:['MAPHRA The Plot In You Silence reaction','MAPHRA Silence reaction'] },
  { key:'impose', originalId:'34I06lVcDkc', artist:'Bad Omens', song:'Impose',
    title:'BAD OMENS - Impose (MAPHRA Vocal Cover)', queries:['MAPHRA Bad Omens Impose reaction','MAPHRA Impose reaction Bad Omens','Maphra Impose vocal cover reaction'] },
  { key:'end-of-you', originalId:'MhHvH1h7hzI', artist:'POPPY, Amy Lee, Courtney LaPlante', song:'End of You',
    title:'POPPY, AMY LEE, COURTNEY LAPLANTE - End of You (MAPHRA Vocal Cover)', queries:['MAPHRA End of You reaction Poppy','MAPHRA Amy Lee Courtney LaPlante End of You reaction'] }
];

const EXCLUDE_CHANNELS = new Set(['MAPHRA','Maphra - Topic','Spiritbox Official','Bring Me The Horizon','Linkin Park','Faouzia','The Plot In You','POPPY']);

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
  if (Array.isArray(node)) { node.forEach(n => walk(n, out)); return; }
  if (node.videoRenderer) out.push(node.videoRenderer);
  for (const k of Object.keys(node)) walk(node[k], out);
}
async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } });
  return await res.text();
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function normViews(t) {
  if (!t) return 0;
  const m = t.replace(/[,.]/g, '').match(/(\d+)/); if (!m) return 0;
  const n = Number(m[1]);
  if (/K/i.test(t)) return n * 1000;
  if (/M/i.test(t)) return n * 1000000;
  return n;
}

const out = {};

for (const song of SONGS) {
  const map = new Map();
  for (const q of song.queries) {
    const html = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
    const data = extractJson(html, 'var ytInitialData = ');
    const vrs = []; walk(data, vrs);
    for (const v of vrs) {
      const id = v.videoId; if (!id) continue;
      if (id === song.originalId) continue;
      const t = v.title?.runs?.map(r => r.text).join('') || v.title?.simpleText || '';
      const ch = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
      if (EXCLUDE_CHANNELS.has(ch)) continue;
      const tl = t.toLowerCase();
      const hasMaphra = tl.includes('maphra');
      const hasSong = tl.includes(song.song.toLowerCase());
      if (!hasMaphra && !hasSong) continue;
      const vw = v.viewCountText?.simpleText || v.shortViewCountText?.simpleText || v.viewCountText?.runs?.map(r=>r.text).join('') || '';
      if (!map.has(id)) map.set(id, { id, title: t, channel: ch, viewsText: vw, views: normViews(vw),
        published: v.publishedTimeText?.simpleText || '', length: v.lengthText?.simpleText || '',
        thumb: v.thumbnail?.thumbnails?.slice(-1)[0]?.url || '' });
    }
    await sleep(600);
  }
  const ids = [...map.keys()];
  const list = [];
  for (const id of ids) {
    const item = map.get(id);
    try {
      const html = await get('https://www.youtube.com/watch?v=' + id);
      const player = extractJson(html, 'ytInitialPlayerResponse = ');
      if (player?.videoDetails) {
        item.title = player.videoDetails.title || item.title;
        item.channel = player.videoDetails.author || item.channel;
        item.views = Number(player.videoDetails.viewCount) || item.views;
        item.lengthSeconds = Number(player.videoDetails.lengthSeconds) || null;
        item.channelId = player.videoDetails.channelId;
        const m = html.match(/"publishDate":"([^"]+)"/); if (m) item.publish = m[1];
      }
      item.embedOk = !/LOGIN_REQUIRED|age_restricted/.test(html.slice(0, 4000));
    } catch (e) { item.error = String(e); }
    list.push(item);
    await sleep(350);
  }
  list.sort((a,b) => (b.views||0) - (a.views||0));
  out[song.key] = { song, reactions: list };
  console.log(song.key, list.length, '| top:', list.slice(0,3).map(r => r.views + ' ' + r.title.slice(0,40)).join(' // '));
}

writeFileSync(new URL('../data/reactions-by-song.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('DONE');
