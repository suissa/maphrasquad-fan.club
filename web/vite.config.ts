import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { createReadStream, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));

/** Origem do servidor MCP HTTP (`server/dist/mcp-http.js`, `npm run mcp`). */
const MCP_TARGET = process.env['MAPHRA_MCP_TARGET'] ?? 'http://127.0.0.1:8350';

/**
 * Serve `/data/*` e `/images/*` da raiz do repositorio em dev.
 *
 * O `root` do Vite e `web/`, entao um GET /data/site.json cairia no fallback do
 * SPA e voltava o app.html — o front ficava com catalogo vazio. Este plugin
 * entrega os arquivos reais, sempre em modo leitura.
 */
const repoServedDirs = ['data', 'images'];

/**
 * `/assets/search-index.json` é produzido pelo build (`scripts/copy-assets.mjs`)
 * e só existe em `web/dist/assets`. Em dev o Vite não serve `dist/`, então a
 * busca do app cairia no fallback do SPA e voltaria HTML. Este mapa entrega o
 * arquivo real quando ele já foi gerado.
 */
const EXTRA_FILES: Record<string, string> = {
  '/assets/search-index.json': join(REPO_ROOT, 'web', 'dist', 'assets', 'search-index.json'),
};

function serveRepoAssets(): Plugin {
  const MIME: Record<string, string> = {
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain; charset=utf-8',
  };
  return {
    name: 'maphra-repo-assets',
    configureServer(server) {
      server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
        const url = req.url ?? '';
        const pathname = decodeURIComponent(url.split('?')[0] ?? '');
        const extra = EXTRA_FILES[pathname];
        if (extra !== undefined) {
          try {
            if (statSync(extra).isFile()) {
              res.setHeader('content-type', 'application/json; charset=utf-8');
              res.setHeader('cache-control', 'no-store');
              createReadStream(extra).pipe(res);
              return;
            }
          } catch {
            /* ainda não gerado: cai no 404 normal */
          }
          next();
          return;
        }

        const dir = repoServedDirs.find((name) => pathname.startsWith(`/${name}/`));
        if (dir === undefined && !pathname.startsWith('/assets/')) {
          next();
          return;
        }
        const baseDir = dir !== undefined ? join(REPO_ROOT, dir) : join(REPO_ROOT, 'src', 'assets');
        const target = dir !== undefined
          ? normalize(join(REPO_ROOT, pathname))
          : normalize(join(REPO_ROOT, 'src', pathname));
        if (!target.startsWith(baseDir)) {
          next();
          return;
        }
        try {
          if (!statSync(target).isFile()) {
            next();
            return;
          }
        } catch {
          next();
          return;
        }
        res.setHeader('content-type', MIME[extname(target).toLowerCase()] ?? 'application/octet-stream');
        res.setHeader('cache-control', 'no-store');
        createReadStream(target).pipe(res);
      });

      // /app/<rota> e rota do cliente: entrega o shell do app JA TRANSFORMADO pelo
      // Vite (com o preamble do react-refresh e /@vite/client), senao o plugin
      // React nao inicializa. Mesma ideia do serve.mjs, que serve o shell de dist.
      server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
        const url = req.url ?? '';
        const pathname = decodeURIComponent(url.split('?')[0] ?? '');
        if (extname(pathname) !== '' || pathname.startsWith('/api/') || pathname.startsWith('/data/') || pathname.startsWith('/images/') || pathname.startsWith('/assets/') || pathname.startsWith('/@') || pathname.startsWith('/src/') || pathname.startsWith('/node_modules/')) {
          next();
          return;
        }
        server
          .transformIndexHtml('/app.html', readFileSync(join(REPO_ROOT, 'web', 'app.html'), 'utf8'))
          .then((html) => {
            res.setHeader('content-type', 'text/html; charset=utf-8');
            res.setHeader('cache-control', 'no-store');
            res.end(html);
          })
          .catch(() => next());
      });
    },
  };
}

/**
 * App Vite do front do maphrasquad.
 *
 * O build sai em `web/dist` para nao sobrescrever o `dist/` do site atual
 * (gerado por scripts/build-site.mjs). O dev server apenas LE os dados e os
 * assets do repositorio, nunca escreve neles.
 */
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  publicDir: 'public',
  plugins: [react(), serveRepoAssets()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    fs: {
      // permite ler data/, src/assets/ e images/ do repositorio pai
      allow: [REPO_ROOT],
    },
    proxy: {
      // O MCP vem ANTES de '/api': o proxy casa por prefixo na ordem declarada,
      // entao '/api/mcp/tools' cairia no proxy da API (:8118) e voltaria 404.
      '/api/mcp': {
        target: MCP_TARGET,
        changeOrigin: true,
      },
      '/mcp': {
        target: MCP_TARGET,
        changeOrigin: true,
      },
      '/sse': {
        target: MCP_TARGET,
        changeOrigin: true,
      },
      '/messages': {
        target: MCP_TARGET,
        changeOrigin: true,
      },
      // API Node/SQLite atual — container Docker `maphra-watch` (:8118)
      '/api': {
        target: process.env['MAPHRA_API_TARGET'] ?? 'http://127.0.0.1:8118',
        changeOrigin: false,
      },
    },
  },
  build: {
    // o site estatico e gerado por scripts/seo; o Vite so builda o app
    outDir: 'dist/app',
    // o site estatico ja foi gerado em dist/ por scripts/seo — nao apagar
    emptyOutDir: false,
    sourcemap: true,
    target: 'es2022',
    // Manifesto com os nomes exatos (hash) que este build gerou. Sem ele o
    // gerador do HTML adivinhava o bundle por mtime em `dist/app/assets`, que
    // acumula TODOS os builds — e um bundle antigo tocado mais tarde vencia.
    manifest: true,
    rollupOptions: {
      input: { app: fileURLToPath(new URL('./app.html', import.meta.url)) },
    },
  },
});