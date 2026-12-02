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

const h0 = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent('maphra reaction Doomed'));
const key = h0.match(/"INNERTUBE_API_KEY":"([^"]+)"/)[1];
const ver = h0.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)[1];
console.log('KEY', key, 'VER', ver);

// player endpoint
async function player(id) {
  const res = await fetch('https://www.youtube.com/youtubei/v1/player?key=' + key, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
    body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: ver, hl: 'en' } }, videoId: id })
  });
  const j = await res.json();
  const vd = j.videoDetails || {};
  const mf = j.microformat?.playerMicroformatRenderer || {};
  return { status: res.status, title: vd.title, author: vd.author, channelId: vd.channelId, views: vd.viewCount, len: vd.lengthSeconds, publish: mf.publishDate || mf.uploadDate, live: vd.isLiveContent };
}
for (const id of ['ILR4LQiLDE4', 'o1_L4oEHr5A', '2VdFthHwlyU']) {
  const p = await player(id);
  console.log('PLAYER', id, JSON.stringify(p));
}

// throughput: 20 player calls, concurrency 5
const ids = ['Frg5eS43LRE','SezW_6jedAk','kJ-0YJZKtVo','FjZmWvmZ_mU','CSBa26oWGzE','iFaY93Uq57w','9SA9oUoojHM','o1_L4oEHr5A','9hDFYBX3Qtc','ctBP9JYYTTc','Zigo4WjwSRc','SlKq3et83v0','-99QlCCyl5s','flJ6h1ctCjI','PEWviRWFHbA','1sQUTjPB6PM','01Yyj_TrX5Q','gJdiXRroHFA','5gibceY5_mY','4MnsXxIYeJM'];
const t0 = Date.now();
let ok = 0, fail = 0;
const q = ids.slice();
await Promise.all(Array.from({ length: 5 }, async () => {
  while (q.length) {
    const id = q.shift();
    try { const p = await player(id); if (p.title) ok++; else fail++; } catch { fail++; }
  }
}));
console.log('PLAYER BATCH 20 em', Date.now() - t0, 'ms | ok', ok, 'fail', fail);

// deep pagination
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
  return all;
}
const deep = await search('maphra reaction Doomed', 20);
const uniq = new Map();
for (const v of deep) if (v.videoId) uniq.set(v.videoId, v);
const t = [...uniq.values()].map(v => (v.title?.runs?.map(r=>r.text).join('') || v.title?.simpleText || ''));
const keep = t.filter(x => /maphra/i.test(x) && /doomed/i.test(x));
console.log('DEEP Doomed: bruto', deep.length, '| unicos', uniq.size, '| maphra+doomed', keep.length);
const onlyMaphra = t.filter(x => /maphra/i.test(x));
console.log('   maphra apenas:', onlyMaphra.length, '| sem maphra:', t.length - onlyMaphra.length);
