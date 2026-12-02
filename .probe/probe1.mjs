import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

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
async function get(url, opts) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' }, ...opts });
  return await res.text();
}

// 1) cover novo
const id = 'ILR4LQiLDE4';
const html = await get('https://www.youtube.com/watch?v=' + id);
const player = extractJson(html, 'ytInitialPlayerResponse = ');
const vd = player?.videoDetails || {};
const pm = html.match(/"publishDate":"([^"]+)"/);
console.log('COVER', JSON.stringify({ title: vd.title, author: vd.author, channelId: vd.channelId, views: vd.viewCount, len: vd.lengthSeconds, publish: pm && pm[1] }));

// 2) busca + paginacao
async function search(q, pages) {
  const h = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  const keyM = h.match(/"INNERTUBE_API_KEY":"([^"]+)"/);
  const verM = h.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/);
  const key = keyM && keyM[1], ver = verM && verM[1];
  const data = extractJson(h, 'var ytInitialData = ');
  const vrs = []; walk(data, vrs);
  // token de continuacao
  let token = null;
  const conts = []; walk(data, conts);
  function findToken(node) {
    if (!node || typeof node !== 'object') return null;
    if (node.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token) return node.continuationItemRenderer.continuationEndpoint.continuationCommand.token;
    for (const k of Object.keys(node)) { const r = findToken(node[k]); if (r) return r; }
    return null;
  }
  token = findToken(data);
  const all = [...vrs];
  let page = 1;
  while (token && page < pages) {
    const body = { context: { client: { clientName: 'WEB', clientVersion: ver, hl: 'en' } }, continuation: token };
    const res = await fetch('https://www.youtube.com/youtubei/v1/search?key=' + key, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
      body: JSON.stringify(body)
    });
    const j = await res.json();
    const v2 = []; walk(j, v2);
    all.push(...v2);
    token = findToken(j);
    page++;
    await new Promise(r => setTimeout(r, 400));
  }
  return { key: !!key, ver, page1: vrs.length, total: all.length, vids: all.map(v => ({ id: v.videoId, t: v.title?.runs?.map(r=>r.text).join('') || v.title?.simpleText || '', ch: v.ownerText?.runs?.[0]?.text || '' })) };
}

for (const q of ['maphra reaction Take Me Back To Eden', 'maphra reaction Doomed']) {
  const r = await search(q, 6);
  console.log('\nQUERY', q, '| key', r.key, '| paginas', r.page1, '-> total', r.total);
  for (const v of r.vids.slice(0, 40)) console.log('   ', v.id, '|', v.ch, '|', v.t.slice(0, 70));
}
