/**
 * Monta o site publicado so com o que o React gerou.
 *
 * `web/dist` ja sai completo do build do app: shell + bundle, paginas
 * prerenderizadas, dados, fontes, capas, galeria, sitemap/robots/llms/feed e o
 * shell de `/app/`. Este script troca o `dist/` antigo (gerado por
 * `scripts/build-site.mjs`, com HTML escrito a mao) por essa arvore.
 *
 * Uso:
 *   cd web && npm run build      # gera web/dist (com prerender)
 *   node scripts/assemble-react-site.mjs [destino]
 *
 * Sem argumento, o destino e `dist/` na raiz do repositorio. O script so
 * substitui o destino depois de conferir que o build existe, para nao apagar o
 * site publicado por engano.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WEB_DIST = join(ROOT, 'web', 'dist');
const DEST = process.argv[2] !== undefined ? resolve(process.argv[2]) : join(ROOT, 'dist');

function exigir(caminho, dica) {
  if (existsSync(caminho)) return;
  console.error(`[assemble] falta ${caminho} — ${dica}`);
  process.exit(1);
}

exigir(join(WEB_DIST, 'app', 'index.html'), 'rode `cd web && npm run build`');
exigir(join(WEB_DIST, 'data', 'content.json'), 'rode `cd web && npm run build`');
exigir(join(WEB_DIST, 'search', 'index.html'), 'rode `cd web && npm run build` (prerender)');

function copiar(origem, destino) {
  const info = statSync(origem);
  if (info.isDirectory()) {
    mkdirSync(destino, { recursive: true });
    for (const nome of readdirSync(origem)) copiar(join(origem, nome), join(destino, nome));
    return 1;
  }
  mkdirSync(dirname(destino), { recursive: true });
  copyFileSync(origem, destino);
  return 1;
}

// marca de que o destino e nosso: se for outro conteudo, paramos
if (existsSync(DEST) && !existsSync(join(DEST, 'data')) && !existsSync(join(DEST, 'index.html'))) {
  console.error(`[assemble] ${DEST} nao parece um site publicado — nada foi apagado`);
  process.exit(1);
}

if (existsSync(DEST)) rmSync(DEST, { recursive: true, force: true });
mkdirSync(DEST, { recursive: true });

let arquivos = 0;
for (const nome of readdirSync(WEB_DIST)) {
  // o bundle de SSR e insumo de build, nao do site
  if (nome === 'prerender') continue;
  arquivos += copiar(join(WEB_DIST, nome), join(DEST, nome));
}

console.log(`[assemble] ${arquivos} arquivos do React em ${DEST}`);
