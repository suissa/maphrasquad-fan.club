import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

// Curadoria de analises vocais e tecnicas agrupadas por cover (songKey de data/site.json).
// Prioriza professores de canto, cantores de opera e vocal coaches que nomeiam e demonstram tecnicas vocais.
const VIDEOS = [
  // Take Me Back To Eden (Sleep Token)
  { id: 'ZiyBMycuMWU', songKey: 'take-me-back-to-eden' },
  { id: 'zoo3n0lZIVw', songKey: 'take-me-back-to-eden' },
  { id: 'KRpFK7TCzCQ', songKey: 'take-me-back-to-eden' },

  // Kill or be Killed (Jutes)
  { id: 'i3l2-W7zpbc', songKey: 'kill-or-be-killed' },
  { id: 'RXOmXGPwEFo', songKey: 'kill-or-be-killed' },
  { id: 'OmStXcga1JE', songKey: 'kill-or-be-killed' },
  { id: 'Rw5U8cq4-Yk', songKey: 'kill-or-be-killed' },
  { id: 'JyHRMf_wpbg', songKey: 'kill-or-be-killed' },
  { id: 'qObjhjQBl-w', songKey: 'kill-or-be-killed' },

  // Unethical (Faouzia)
  { id: 'FDC20BkC7P4', songKey: 'unethical' },
  { id: 'LQ5fdsNbsUw', songKey: 'unethical' },
  { id: '4-RnQdImtbQ', songKey: 'unethical' },
  { id: 'XxFhE6ysxK0', songKey: 'unethical' },
  { id: 'RsbwJDyo4RQ', songKey: 'unethical' },
  { id: 'cSqWLwDxyYo', songKey: 'unethical' },

  // Silence (The Plot In You)
  { id: 'lJu1RXKGtQc', songKey: 'silence' },
  { id: '58k9tDHPl6I', songKey: 'silence' },
  { id: 'FUmemmZV-sk', songKey: 'silence' },
  { id: 'ZMIeX-xhRlU', songKey: 'silence' },
  { id: 'G9pvbdghLYw', songKey: 'silence' },
  { id: '23_j8BupoTI', songKey: 'silence' },
  { id: '4jMHGCZw7Wo', songKey: 'silence' },

  // Doomed (Bring Me The Horizon)
  { id: '-99QlCCyl5s', songKey: 'doomed' },
  { id: '2VdFthHwlyU', songKey: 'doomed' },
  { id: 'wKp1XSB68Zk', songKey: 'doomed' },
  { id: '7UEMhcRUbwc', songKey: 'doomed' },
  { id: 'UDIETZB2d7s', songKey: 'doomed', start: 8 },
  { id: '634ev-NHPf0', songKey: 'doomed' },
  { id: 'bbUa34pejr0', songKey: 'doomed' },
  { id: '3Rsid71jDvU', songKey: 'doomed' },
  { id: 'eK256LCBa9M', songKey: 'doomed' },

  // Circle With Me (Spiritbox)
  { id: 'fH7NTT1qAFY', songKey: 'circle-with-me' },
  { id: 'txD3LJth-Bc', songKey: 'circle-with-me' },
  { id: '3Kx2ghV3oco', songKey: 'circle-with-me' },
  { id: 'SMNWgk4CVRs', songKey: 'circle-with-me' },
  { id: 'wqDM6JgEg1I', songKey: 'circle-with-me' },
  { id: 'OCyLjl-BDSc', songKey: 'circle-with-me' },

  // The Emptiness Machine (Linkin Park)
  { id: 'mlH2BUK5znI', songKey: 'emptiness-machine' },
  { id: 'MPDuQXDWBqo', songKey: 'emptiness-machine' },
  { id: 'USQOe0fdBoA', songKey: 'emptiness-machine' },
  { id: 'Zi0hHKYn7GM', songKey: 'emptiness-machine' },
  { id: 'ZDjT6ws3Vzc', songKey: 'emptiness-machine' },

  // Impose (Bad Omens)
  { id: 'a8XvXT9UtsY', songKey: 'impose' },

  // End of You (POPPY, Amy Lee, Courtney LaPlante)
  { id: 'NatP21poX3s', songKey: 'end-of-you' },
  { id: 'iz_8_jgZw7o', songKey: 'end-of-you' }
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
  const { id, songKey, start } = entry;
  try {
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
      songKey,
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
    if (item.title) {
      out.push(item);
      console.log(songKey, id, JSON.stringify({ title: item.title.slice(0, 60), channel: item.channel, views: item.views }));
    } else {
      console.warn('SKIP (no title):', songKey, id, res.status);
    }
  } catch (err) {
    console.warn('ERR:', songKey, id, err.message);
  }
  await new Promise(r => setTimeout(r, 350));
}

writeFileSync(new URL('../data/analysis.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('OK', out.length, 'videos saved to data/analysis.json');
