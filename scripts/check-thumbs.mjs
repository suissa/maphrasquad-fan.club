import { readFileSync, writeFileSync } from 'node:fs';
const db = JSON.parse(readFileSync(new URL('../data/site.json', import.meta.url), 'utf8'));
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const ids = [];
for (const s of db.songs) { ids.push(s.id); for (const r of s.reactions) ids.push(r.id); }
const uniq = [...new Set(ids)];
async function head(u) {
  try { const res = await fetch(u, { method: 'HEAD', headers: { 'User-Agent': UA } }); return res.status; } catch { return 0; }
}
const missing = new Set();
const CONC = 16;
let i = 0;
async function worker() {
  while (i < uniq.length) {
    const id = uniq[i++];
    const st = await head('https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg');
    if (st !== 200) missing.add(id);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log('total', uniq.length, 'without maxres', missing.size);
for (const s of db.songs) {
  s.thumb = 'https://i.ytimg.com/vi/' + s.id + '/maxresdefault.jpg';
  s.thumbFallback = 'https://i.ytimg.com/vi/' + s.id + '/mqdefault.jpg';
  for (const r of s.reactions) {
    r.thumb = 'https://i.ytimg.com/vi/' + r.id + '/maxresdefault.jpg';
    r.thumbFallback = 'https://i.ytimg.com/vi/' + r.id + '/mqdefault.jpg';
    r.hasMaxres = !missing.has(r.id);
  }
}
writeFileSync(new URL('../data/site.json', import.meta.url), JSON.stringify(db, null, 2));
console.log('updated site.json');
