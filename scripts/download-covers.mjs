import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { readFileSync } from 'node:fs';
const db = JSON.parse(readFileSync(new URL('../data/site.json', import.meta.url), 'utf8'));
const dir = new URL('../src/assets/covers/', import.meta.url);
mkdirSync(dir, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
for (const s of db.songs) {
  for (const [suffix, file] of [['maxresdefault', s.id + '.jpg'], ['hqdefault', s.id + '-hq.jpg']]) {
    const res = await fetch('https://i.ytimg.com/vi/' + s.id + '/' + suffix + '.jpg', { headers: { 'User-Agent': UA } });
    if (res.status === 200) {
      const buf = Buffer.from(await res.arrayBuffer());
      writeFileSync(new URL(file, dir), buf);
      console.log(s.id, suffix, buf.length + 'B');
      break;
    }
  }
}
console.log('covers done');
