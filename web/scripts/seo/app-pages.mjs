/**
 * Paginas que entregam o app React.
 *
 * O site publicado e o HTML gerado (SEO). O app entra em `/app/` e tambem
 * hidrata a home: o usuario navega com a interface, o buscador le o HTML.
 */
import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { WEB_ROOT } from './data.mjs';
import { SEO } from './config.mjs';
import { CRITICAL_CSS } from './html.mjs';

const OUT = join(WEB_ROOT, 'dist');

/** Descobre o nome com hash que o Vite deu ao bundle do app. */
function appAssets() {
  const dir = join(OUT, 'app', 'assets');
  if (!existsSync(dir)) return { js: null, css: null };
  // `dist/app/assets` guarda TODOS os bundles já gerados (o build não limpa o
  // diretório). Escolher o primeiro da listagem pegava um bundle antigo e o
  // HTML servido apontava para JavaScript obsoleto. Aqui ordenamos por data de
  // modificação e ficamos com o mais recente.
  const porData = (extensao) =>
    readdirSync(dir)
      .filter((file) => file.endsWith(extensao))
      .map((file) => ({ file, mtime: statSync(join(dir, file)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime)
      .map((item) => item.file);

  const jsFiles = porData('.js');
  const cssFiles = porData('.css');
  const js = jsFiles.find((file) => /^app-.*\.js$/.test(file)) ?? jsFiles[0];
  const css = cssFiles.find((file) => /^app-.*\.css$/.test(file)) ?? cssFiles[0];
  return { js: js ?? null, css: css ?? null };
}

function mountPage({ title, description, path }) {
  const assets = appAssets();
  if (assets.js === null) return null;

  const css = assets.css === null ? '' : `<link rel="stylesheet" href="/app/assets/${assets.css}" />`;
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${SEO.origin}${path}" />
    <meta name="robots" content="noindex, follow" />
    <link rel="alternate" type="text/html" href="${SEO.origin}/" title="Versão estática" />
    ${css}
    <style>${CRITICAL_CSS}</style>
  </head>
  <body>
    <div id="root"><main><p>Carregando… <a href="/">ver a versão estática</a></p></main></div>
    <script type="module" src="/app/assets/${assets.js}"></script>
  </body>
</html>
`;
}

export function writeAppPages() {
  mkdirSync(join(OUT, 'app'), { recursive: true });

  const page = mountPage({
    title: `${SEO.siteName} — app`,
    description: 'Interface interativa do maphrasquad: covers, biografia, galeria, análises e sugestões.',
    path: '/app/',
  });
  if (page === null) {
    console.warn('[app] bundle do app não encontrado — rode `npm run app` antes');
    return;
  }

  writeFileSync(join(OUT, 'app', 'index.html'), page);
  console.log('[app] /app/ pronto');
}
