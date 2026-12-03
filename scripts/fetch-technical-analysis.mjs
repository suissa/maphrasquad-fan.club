import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const VIDEOS = [
  { id: 'LQ5fdsNbsUw' },
  { id: 'ZMIeX-xhRlU' },
  { id: 'i3l2-W7zpbc' },
  { id: 'UDIETZB2d7s', start: 8 },
  { id: 'MPDuQXDWBqo' },
  { id: 'SMNWgk4CVRs' }
];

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
        try { return JSON.parse(html.slice(start, k + 1)); } catch { return null; }
      }
    }
  }
  return null;
}

const avatars = new Map();
async function fetchAvatar(channelId) {
  if (!channelId) return null;
  if (avatars.has(channelId)) return avatars.get(channelId);
  try {
    const html = await (await fetch('https://www.youtube.com/channel/' + channelId, {
      headers: { 'User-Agent': UA }
    })).text();
    const m = html.match(/"avatarViewModel":\{"image":\{"sources":\[\{"url":"(https:\/\/yt3\.googleusercontent\.com\/[^"]+)"/)
      || html.match(/"avatarView":\{"avatarImageSize":[^}]*?"url":"(https:\/\/yt3\.googleusercontent\.com\/[^"]+)"/);
    const url = m ? m[1].replace(/\\u003d/g, '=').replace(/\\/g, '/') : null;
    avatars.set(channelId, url);
    return url;
  } catch {
    avatars.set(channelId, null);
    return null;
  }
}

const out = [];
for (const entry of VIDEOS) {
  const { id, start } = entry;
  const res = await fetch('https://www.youtube.com/watch?v=' + id, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' }
  });
  const html = await res.text();
  const player = extractJson(html, 'ytInitialPlayerResponse = ');
  const vd = player?.videoDetails || {};
  const mPub = html.match(/"publishDate":"([^"]+)"/);
  const mUp = html.match(/"uploadDate":"([^"]+)"/);
  const channelId = vd.channelId || null;
  const avatar = await fetchAvatar(channelId);
  const item = {
    id,
    title: vd.title || null,
    channel: vd.author || null,
    channelId,
    avatar,
    views: vd.viewCount ? Number(vd.viewCount) : null,
    lengthSeconds: vd.lengthSeconds ? Number(vd.lengthSeconds) : null,
    publish: mPub ? mPub[1] : (mUp ? mUp[1] : null),
    thumb: 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start + 's' : ''),
    embed: 'https://www.youtube.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1' + (start ? '&start=' + start : ''),
    status: res.status
  };
  out.push(item);
  console.log(id, JSON.stringify({ title: item.title, channel: item.channel, views: item.views, publish: item.publish, len: item.lengthSeconds, avatar: !!item.avatar }));
  await new Promise(r => setTimeout(r, 700));
}

writeFileSync(new URL('../data/technical-analysis.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('OK', out.length);
