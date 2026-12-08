/**
 * Publica o app e os estáticos do build do Vite em `dist/` (a pasta que o
 * servidor Node e o Docker servem).
 *
 * O deploy copiava à mão `web/dist/app` e `web/dist/data`; o resto (ícones,
 * sitemap, robots, llms, feed, _redirects) ficava de fora e caía no fallback do
 * SPA — `/sitemap.xml` respondia o index.html e `/assets/profile-icon.png`
 * dependia de catch-all no servidor. Este script faz a cópia inteira, numa
 * ordem que não apaga o site antigo em `dist/`.
 *
 * Uso: `npm run publish:web` depois de `npm run build` e `cd web && npm run build`.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w):/, '$1:');
const DIST = join(ROOT, 'dist');
const WEB_DIST = join(ROOT, 'web', 'dist');

/** Pastas de `web/dist` que substituem a cópia inteira em `dist/`. */
const SUBSTITUIR = ['app', 'data'];

/** Entradas de `web/dist` que precisam existir na raiz de `dist/`. */
const ARQUIVOS = [
  'sitemap.xml',
  'sitemap-index.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'feed.xml',
  '_redirects',
  'vercel.json',
];

/** Pastas de `web/dist` copiadas por cima, arquivo a arquivo. */
const MESCLAR = ['assets', 'sitemaps'];

function exigirOrigem(caminho) {
  if (!existsSync(caminho)) {
    console.error('[publish:web] falta ' + caminho + ' — rode `cd web && npm run build` antes');
    process.exit(1);
  }
}

function copiarArvore(origem, destino) {
  const info = statSync(origem);
  if (info.isDirectory()) {
    mkdirSync(destino, { recursive: true });
    for (const nome of readdirSync(origem)) {
      copiarArvore(join(origem, nome), join(destino, nome));
    }
    return;
  }
  mkdirSync(dirname(destino), { recursive: true });
  copyFileSync(origem, destino);
}

function contarArquivos(pasta) {
  if (!existsSync(pasta)) return 0;
  let total = 0;
  for (const nome of readdirSync(pasta)) {
    const caminho = join(pasta, nome);
    total += statSync(caminho).isDirectory() ? contarArquivos(caminho) : 1;
  }
  return total;
}

exigirOrigem(WEB_DIST);

for (const nome of SUBSTITUIR) {
  const origem = join(WEB_DIST, nome);
  const destino = join(DIST, nome);
  exigirOrigem(origem);
  // cópia limpa: o vite acumula bundles antigos, que ficariam publicados
  rmSync(destino, { recursive: true, force: true });
  copiarArvore(origem, destino);
  console.log('[publish:web] ' + nome + '/ -> ' + contarArquivos(destino) + ' arquivos');
}

for (const nome of MESCLAR) {
  const origem = join(WEB_DIST, nome);
  if (!existsSync(origem)) continue;
  copiarArvore(origem, join(DIST, nome));
  console.log('[publish:web] ' + nome + '/ mesclado (' + contarArquivos(origem) + ' arquivos na origem)');
}

for (const nome of ARQUIVOS) {
  const origem = join(WEB_DIST, nome);
  if (!existsSync(origem)) {
    console.log('[publish:web] ' + nome + ' não existe no build do Vite, pulando');
    continue;
  }
  copyFileSync(origem, join(DIST, nome));
  console.log('[publish:web] ' + nome);
}

/**
 * Páginas em português do site antigo que ganharam rota nova (`/gallery/`,
 * `/account/`, ...).
 *
 * O Caddy entrega arquivo existente antes de consultar o Node, então enquanto
 * `dist/galeria.html` estiver lá ela responde 200 com o layout velho e nunca
 * chega no 301 do servidor — duas versões do mesmo conteúdo, uma delas em PT.
 * Apagando no deploy, o pedido cai no Node e vai para a rota limpa.
 * `/MaphraGrowthz/Index.html` fica: é a única forma de abrir o manual.
 */
const LEGADO_PT_HTML = [
  'biografia',
  'visao',
  'galeria',
  'analises',
  'sugestoes',
  'reacoes',
  'conta',
  'perfil',
  'buscar',
  'rankings',
];

for (const nome of LEGADO_PT_HTML) {
  const alvo = join(DIST, nome + '.html');
  if (!existsSync(alvo)) continue;
  rmSync(alvo, { force: true });
  console.log('[publish:web] removido legado /' + nome + '.html');
}

console.log('[publish:web] pronto em ' + DIST);
