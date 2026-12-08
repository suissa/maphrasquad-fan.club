import { existsSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const DIST = '/tmp/react-dist';
const arquivos = execSync(`find ${DIST} -name index.html -not -path "*/app/*"`, { encoding: 'utf8' })
  .trim()
  .split('\n');

const faltando = new Map();
let refs = 0;
for (const arquivo of arquivos) {
  const html = readFileSync(arquivo, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/(?:assets|images)\/[^"]+)"/g)) {
    const url = m[1];
    refs += 1;
    if (existsSync(join(DIST, decodeURIComponent(url)))) continue;
    faltando.set(url, (faltando.get(url) ?? 0) + 1);
  }
}

console.log('paginas:', arquivos.length, '| referencias locais:', refs, '| faltando:', faltando.size);
for (const [url, n] of [...faltando].slice(0, 15)) console.log(' -', url, `(${n}x)`);
