import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const PICKS = [
  { artist: 'Bring Me The Horizon', song: 'Throne', year: 2015,
    why: 'A metade final com vocal clean e a virada do refrao e exatamente o tipo de melodia que a voz dela carrega.',
    tags: ['metalcore', 'clean vocal', 'feature'] },
  { artist: 'Evanescence', song: 'Bring Me to Life', year: 2003,
    why: 'Um dos maiores vocais femininos do rock alternativo: rasgado, controlado, cheio de dinamica.',
    tags: ['alt rock', 'raspy female'] },
  { artist: 'Lacuna Coil', song: 'Black Anima', year: 2010,
    why: 'Metal com vocal clean feminino em cima de base sombria — o mesmo equilibrio do canal dela.',
    tags: ['gothic metal', 'clean female'] },
  { artist: 'Arch Enemy', song: 'In The Eye of the Storm', year: 2016,
    why: 'Voz rasgada em registro alto, com linhas que pedem forca — o tipo de performance que ela ja mostra nas reacoes mais maneuvers.',
    tags: ['melodic death', 'high raspy'] },
  { artist: 'Linkin Park', song: 'Lost', year: 2002,
    why: 'A mesma DNA de nu-metal que ela ja canta em The Emptiness Machine.',
    tags: ['nu-metal', 'rap'] },
  { artist: 'Bad Omens', song: 'THE DEATH OF PEACE OF MIND', year: 2022,
    why: 'Coro limpo e melodia ampla: daria para cantar com a mesma intensidade do Impose.',
    tags: ['metalcore', 'clean chorus'] },
  { artist: 'Sleep Token', song: 'The Summoning', year: 2022,
    why: 'Atmosfera ritualistica e sombria que combina com a estetica do canal dela.',
    tags: ['atmosferico', 'dark'] },
  { artist: 'The Warning', song: 'Error', year: 2022,
    why: 'Duas vozes em dialogo: mostra ate onde o alcance dela vai.',
    tags: ['dupla voz', 'alt metal'] },
  { artist: 'Spiritbox', song: 'Jaded', year: 2022,
    why: 'O outro lado do Spiritbox, que ela ja cantou em Circle With Me.',
    tags: ['metalcore', 'clean vocal'] },
  { artist: 'Skillet', song: 'Monster', year: 2023,
    why: 'Dueto com Adam Gontier: mostra o que ela faz com a parte masculina.',
    tags: ['dueto', 'metal'] },
  { artist: 'The Pretty Reckless', song: 'Make Me Wanna Die', year: 2014,
    why: 'Rock bruto com vocal feminino rasgado e presenca de palco.',
    tags: ['hard rock', 'raspy female'] },
  { artist: 'Nothing But Thieves', song: 'Excuse Me', year: 2017,
    why: 'Alt rock de melodia aberta, com a parte clean do refrao chamando a voz dela.',
    tags: ['alt rock', 'clean vocal'] },
  { artist: 'In This Moment', song: 'Black Wedding', year: 2014,
    why: 'Vocal feminino potentissimo em metal moderno, com melodia que pedem presenca.',
    tags: ['metal moderno', 'clean female'] }
];

const BAD = ['lyrics', 'live', 'cover', 'playthrough', 'reaction', 'review', 'lesson', 'tutorial', 'sped up', 'nightcore', 'ringtone', 'audio only', 'remix'];

function extractJson(html, marker) {
  const i = html.indexOf(marker);
  if (i === -1) return null;
  const start = html.indexOf('{', i + marker.length);
  if (start === -1) return null;
  let depth = 0, inStr = false, esc = false;
  for (let k = start; k < html.length; k++) {
    const c = html[k];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { try { return JSON.parse(html.slice(start, k + 1)); } catch (e) { return null; } } }
  }
  return null;
}
function walk(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out)); return; }
  if (node.videoRenderer) out.push(node.videoRenderer);
  for (const k of Object.keys(node)) walk(node[k], out);
}
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } });
  return { html: await res.text() };
}

async function candidates(queries) {
  const acc = [];
  for (const q of queries) {
    const { html } = await get('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
    const data = extractJson(html, 'var ytInitialData = ');
    const vids = [];
    walk(data, vids);
    for (const v of vids) {
      if (!v.videoId) continue;
      const ti = v.title?.runs?.map(r => r.text).join('') || '';
      const ch = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
      if (!acc.some(a => a.id === v.videoId)) acc.push({ id: v.videoId, ti, ch });
    }
    await new Promise(r => setTimeout(r, 700));
  }
  return acc;
}

const out = [];
for (const p of PICKS) {
  const key = norm(p.song);
  const keyNo = key.replace(/^the /, '');
  const queries = [
    p.artist + ' ' + p.song + ' official',
    p.artist + ' - ' + p.song,
    p.song + ' ' + p.artist + ' official video'
  ];
  const cands = await candidates(queries);
  const good = cands.filter(c => {
    const t = norm(c.ti);
    if (!t.includes(key) && !t.includes(keyNo)) return false;
    return !BAD.some(b => t.includes(b));
  });
  const pick = good[0];
  if (!pick) { console.log('!! nao resolvido:', p.artist, '-', p.song); continue; }

  const { html: wh } = await get('https://www.youtube.com/watch?v=' + pick.id);
  const player = extractJson(wh, 'ytInitialPlayerResponse = ');
  const vd = player?.videoDetails || {};
  const mPub = wh.match(/"publishDate":"([^"]+)"/);
  out.push({
    artist: p.artist, song: p.song, year: p.year, why: p.why, tags: p.tags,
    id: pick.id, title: vd.title || pick.ti, channel: vd.author || pick.ch,
    views: vd.viewCount ? Number(vd.viewCount) : null,
    lengthSeconds: vd.lengthSeconds ? Number(vd.lengthSeconds) : null,
    publish: mPub ? mPub[1] : null,
    thumb: 'https://i.ytimg.com/vi/' + pick.id + '/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/' + pick.id + '/mqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=' + pick.id,
    embed: 'https://www.youtube.com/embed/' + pick.id + '?rel=0&modestbranding=1&playsinline=1'
  });
  console.log((p.artist + ' - ' + p.song).padEnd(44), '=>', pick.id, '|', (vd.author || pick.ch).padEnd(26), '|', (vd.title || pick.ti).slice(0, 48));
  await new Promise(r => setTimeout(r, 700));
}

writeFileSync(new URL('../data/suggestions.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('OK', out.length);
