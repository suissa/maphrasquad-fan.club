import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const IDS = ['23_j8BupoTI', 'RXOmXGPwEFo', 'bbUa34pejr0', 'USQOe0fdBoA'];

function extractJson(html, marker) {
  const i = html.indexOf(marker);
  if (i === -1) return null;
  const start = html.indexOf('{', i + marker.length);
  if (start === -1) return null;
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

const out = [];
for (const id of IDS) {
  const res = await fetch('https://www.youtube.com/watch?v=' + id, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' }
  });
  const html = await res.text();
  const player = extractJson(html, 'ytInitialPlayerResponse = ');
  const vd = player?.videoDetails || {};
  const mPub = html.match(/"publishDate":"([^"]+)"/);
  const mUp = html.match(/"uploadDate":"([^"]+)"/);
  const title = vd.title || null;
  const item = {
    id,
    title,
    channel: vd.author || null,
    channelId: vd.channelId || null,
    views: vd.viewCount ? Number(vd.viewCount) : null,
    lengthSeconds: vd.lengthSeconds ? Number(vd.lengthSeconds) : null,
    publish: mPub ? mPub[1] : (mUp ? mUp[1] : null),
    thumb: 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=' + id,
    embed: 'https://www.youtube.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1',
    status: res.status
  };
  out.push(item);
  console.log(id, JSON.stringify({ title: item.title, channel: item.channel, views: item.views, publish: item.publish, len: item.lengthSeconds }));
  await new Promise(r => setTimeout(r, 900));
}

writeFileSync(new URL('../data/analysis.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('OK', out.length);
