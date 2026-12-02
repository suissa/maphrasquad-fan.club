import { readFileSync, writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const db = JSON.parse(readFileSync(new URL('../data/reactions-by-song.json', import.meta.url), 'utf8'));
const videos = JSON.parse(readFileSync(new URL('../data/videos.json', import.meta.url), 'utf8'));

const OFFICIAL = /official music video|official audio|lyrics|official visualizer/i;
const MAP = /maphra|maprha/i;

/* O sufixo "(MAPHRA Vocal Cover)" foi retirado: no canal da MAPHRA todas as
   musicas sao covers, entao o rotulo nao acrescenta nada. */
const COVER_LABEL = /\s*[\(\[]\s*maphra\s+vocal\s+cover\s*[\)\]]\s*$/i;
const stripCoverLabel = (t) => String(t == null ? '' : t).replace(COVER_LABEL, '').trim();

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
const sleep = ms => new Promise(r => setTimeout(r, ms));

// unique channels -> avatar
const channels = new Map();
for (const v of Object.values(db)) for (const r of v.reactions) if (r.channelId) channels.set(r.channelId, r.channel);
console.log('unique channels', channels.size);

const avatarQueue = [...channels.keys()];
async function avatarWorker() {
  while (avatarQueue.length) {
    const cid = avatarQueue.shift();
    const name = channels.get(cid);
    try {
      const html = await (await fetch('https://www.youtube.com/channel/' + cid, { headers: { 'User-Agent': UA } })).text();
      // o YouTube mudou o payload do canal: avatarViewModel (novo) e avatarView (antigo)
      const m = html.match(/"avatarViewModel":\{"image":\{"sources":\[\{"url":"(https:\/\/yt3\.googleusercontent\.com\/[^"]+)"/)
        || html.match(/"avatarView":\{"avatarImageSize":[^}]*?"url":"(https:\/\/yt3\.googleusercontent\.com\/[^"]+)"/);
      if (m) channels.set(cid, { name, avatar: m[1].replace(/\\u003d/g,'=').replace(/\\/g,'/') });
      else channels.set(cid, { name, avatar: null });
    } catch { channels.set(cid, { name, avatar: null }); }
    await sleep(120);
  }
}
await Promise.all(Array.from({ length: 4 }, avatarWorker));

const songs = [];
for (const [key, entry] of Object.entries(db)) {
  const orig = videos[entry.song.originalId];
  let list = entry.reactions.filter(r => {
    const t = r.title || '';
    if (OFFICIAL.test(t)) return false;
    if (!MAP.test(t) && !MAP.test(r.channel || '')) return false;
    if (r.id === entry.song.originalId) return false;
    return true;
  });
  list.sort((a,b) => (b.views||0) - (a.views||0));
  const reactions = list.map((r, i) => ({
    rank: i + 1,
    id: r.id,
    title: r.title,
    channel: r.channel,
    channelId: r.channelId || null,
    avatar: channels.get(r.channelId)?.avatar || null,
    views: r.views || 0,
    viewsText: r.viewsText || '',
    published: r.published || r.publish || null,
    lengthSeconds: r.lengthSeconds || null,
    length: r.length || '',
    thumb: 'https://i.ytimg.com/vi/' + r.id + '/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/' + r.id + '/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=' + r.id,
    embed: 'https://www.youtube.com/embed/' + r.id + '?rel=0&modestbranding=1&playsinline=1'
  }));
  songs.push({
    key,
    id: entry.song.originalId,
    title: stripCoverLabel(entry.song.title),
    artist: entry.song.artist,
    song: entry.song.song,
    views: orig.views,
    lengthSeconds: orig.lengthSeconds,
    publish: orig.publish,
    channel: orig.channel,
    channelId: orig.channelId,
    avatar: channels.get(orig.channelId)?.avatar || null,
    thumb: 'https://i.ytimg.com/vi/' + entry.song.originalId + '/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/' + entry.song.originalId + '/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=' + entry.song.originalId,
    embed: 'https://www.youtube.com/embed/' + entry.song.originalId + '?rel=0&modestbranding=1&playsinline=1',
    totalReactions: reactions.length,
    totalViewsReactions: reactions.reduce((s,r)=>s+(r.views||0),0),
    reactions
  });
  console.log(key, 'kept', reactions.length, 'of', entry.reactions.length, '| views', reactions[0]?.views);
}

songs.sort((a, b) => {
  const ta = a.publish ? Date.parse(a.publish) : 0;
  const tb = b.publish ? Date.parse(b.publish) : 0;
  return tb - ta;
});

writeFileSync(new URL('../data/site.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(),
  channel: { name: 'MAPHRA', channelId: 'UCaUbhZHASlYW9TlrKt1rLYg', avatar: channels.get('UCaUbhZHASlYW9TlrKt1rLYg')?.avatar || null },
  totals: {
    songs: songs.length,
    reactions: songs.reduce((s,x)=>s+x.totalReactions,0),
    views: songs.reduce((s,x)=>s+(x.views||0),0)
  },
  songs
}, null, 2));
console.log('DONE');
