/**
 * Paginas que entregam o app React.
 *
 * O site publicado e o HTML gerado (SEO). O app entra em `/app/` e tambem
 * hidrata a home: o usuario navega com a interface, o buscador le o HTML.
 */
import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { WEB_ROOT } from './data.mjs';
import { SEO } from './config.mjs';

const OUT = join(WEB_ROOT, 'dist');

/** Descobre o nome com hash que o Vite deu ao bundle do app. */
function appAssets() {
  const dir = join(OUT, 'app', 'assets');
  if (!existsSync(dir)) return { js: null, css: null };

  // Fonte da verdade: o manifesto do Vite, escrito a cada build. `app.html`
  // aponta para `src/app.tsx`, entao o manifesto diz exatamente qual bundle e
  // qual CSS esse HTML carrega. `dist/app/assets` acumula TODOS os builds (o
  // build nao limpa o diretorio), e ordenar por mtime escolhia um bundle antigo
  // quando um arquivo velho era tocado depois do build novo.
  // o build do app nao limpa `web/dist/app/assets` (acumula TODOS os builds).
  // O manifesto e a fonte; sem ele, a escolha por mtime podia pegar um bundle
  // antigo que tinha sido tocado por ultimo (o caso do coracao novo do cover,
  // que nao aparecia na rota servida). Nesse caso o arquivo e regenerado.
  const manifesto = join(OUT, 'app', '.vite', 'manifest.json');
  if (existsSync(manifesto)) {
    try {
      const dados = JSON.parse(readFileSync(manifesto, 'utf8'));
      const entrada = dados['app.html'] ?? dados['src/app.tsx'];
      if (entrada !== undefined) {
        // O manifesto traz caminhos relativos (`assets/app-x.js`); o HTML monta
        // `/app/assets/<arquivo>`, entao normalizamos para o nome final.
        const nome = (caminho) => (typeof caminho === 'string' ? caminho.replace(/^.*[\\/]/, '') : null);
        const js = nome(entrada.file);
        const css = Array.isArray(entrada.css) && entrada.css.length > 0 ? nome(entrada.css[0]) : null;
        if (js !== null) return { js, css };
      }
    } catch {
      /* manifesto ilegivel: cai no fallback abaixo */
    }
  }

  // Fallback antigo (sem manifesto): o mais recente por data de modificacao.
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
    <link rel="preload" href="/assets/fonts/Road_Rage.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${SEO.origin}${path}" />
    <meta name="robots" content="noindex, follow" />
    <link rel="alternate" type="text/html" href="${SEO.origin}/" title="Versão estática" />
    ${css}
    <style>
      html, body { margin: 0; height: 100%; background: #000; }
      .boot-loader { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; }
      .boot-loader__spinner { width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.18); border-top-color: #f4f4f5; animation: boot-spin 0.8s linear infinite; }
      @keyframes boot-spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { .boot-loader__spinner { animation-duration: 2.4s; } }
    </style>
  </head>
  <body>
    <div id="root"><div class="boot-loader" role="status" aria-label="Carregando"><span class="boot-loader__spinner" aria-hidden="true"></span></div></div>
    <script type="module" src="/app/assets/${assets.js}"></script>
  </body>
</html>
`;
}

export function writeAppPages() {
  mkdirSync(join(OUT, 'app'), { recursive: true });

  const page = mountPage({
    title: 'maphrasquad fan club',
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
