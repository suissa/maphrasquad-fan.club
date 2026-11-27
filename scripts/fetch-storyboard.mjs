import { writeFileSync, mkdirSync } from 'node:fs';
const id = '34I06lVcDkc';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const res0 = await fetch('https://www.youtube.com/watch?v=' + id, { headers: { 'User-Agent': UA } });
const html = await res0.text();
const setCookies = res0.headers.getSetCookie ? res0.headers.getSetCookie() : [];
const cookie = setCookies.map(c => c.split(';')[0]).join('; ');
console.log('cookies:', cookie ? cookie.slice(0, 80) : 'none');

const m = html.match(/"playerStoryboardSpecRenderer":(\{.*?\})\s*,/) || html.match(/"playerStoryboardSpecRenderer":(\{.*?\})/);
const spec = m[1].match(/"spec":"([^"]+)"/)[1];
const dir = '/tmp/sb/';
mkdirSync(dir, { recursive: true });

const H = { 'User-Agent': UA, 'Referer': 'https://www.youtube.com/watch?v=' + id, 'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8' };
if (cookie) H['Cookie'] = cookie;

for (const level of ['2', '1', '0']) {
  for (const sheet of ['M0', 'M1']) {
    const url = spec.replace('$L', level).replace('$N', sheet);
    const res = await fetch(url, { headers: H });
    console.log('L' + level + ' ' + sheet, res.status);
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 3000) { writeFileSync(dir + level + '_' + sheet + '.jpg', buf); console.log('  saved', buf.length); }
    }
  }
}
