const id = '34I06lVcDkc';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const piped = [
  'https://pipedapi.kavin.rocks',
  'https://pipedapi.adminforge.de',
  'https://api.piped.private.coffee',
  'https://pipedapi.reallyaweso.me',
  'https://pipedapi.leptons.xyz',
  'https://piped-api.lunar.icu',
  'https://pipedapi.r4fo.com'
];
const invidious = [
  'https://inv.nadeko.net',
  'https://yewtu.be',
  'https://invidious.nerdvpn.de',
  'https://invidious.f5.si',
  'https://inv.us.projectsegfau.lt'
];
const withTimeout = (ms) => AbortSignal.timeout(ms);
let found = null;

for (const host of piped) {
  try {
    const r = await fetch(host + '/streams/' + id, { headers: { 'User-Agent': UA }, signal: withTimeout(9000) });
    if (!r.ok) { console.log('piped', host, r.status); continue; }
    const j = await r.json();
    const v = (j.videoStreams || []).filter(s => s.url && s.quality && s.quality.includes('720')).map(s => s.url)[0]
      || (j.videoStreams || []).filter(s => s.url)[0];
    if (v) { found = { url: v, from: host }; console.log('OK piped', host); break; }
    console.log('piped', host, 'sem streams');
  } catch (e) { console.log('piped', host, 'err', e.message.slice(0, 60)); }
}
if (!found) {
  for (const host of invidious) {
    try {
      const r = await fetch(host + '/api/v1/videos/' + id, { headers: { 'User-Agent': UA }, signal: withTimeout(9000) });
      if (!r.ok) { console.log('inv', host, r.status); continue; }
      const j = await r.json();
      const v = (j.formatStreams || []).filter(s => s.url && String(s.quality || '').includes('720')).map(s => s.url)[0]
        || (j.formatStreams || []).filter(s => s.url)[0];
      if (v) { found = { url: v, from: host }; console.log('OK invidious', host); break; }
      console.log('inv', host, 'sem streams');
    } catch (e) { console.log('inv', host, 'err', e.message.slice(0, 60)); }
  }
}
if (found) {
  console.log('VIDEO_URL ' + found.from + ' ' + found.url.slice(0, 200));
} else {
  console.log('NENHUMA INSTANCIA FUNCIONOU');
}
