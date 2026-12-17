/**
 * Copia os JSON gerados pelo pipeline (data/*.json), as capas, as fontes e o
 * indice de busca para dentro de `web/dist`.
 *
 * Roda depois do gerador de paginas (`npm run generate`). Somente leitura no
 * repositorio: escreve apenas em `web/dist`.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// resolve() evita a normalizacao do construtor URL, que engole o `..` em
// caminhos como web/ e devolveria o proprio diretorio.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(SCRIPT_DIR, '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const OUT_DIR = join(WEB_ROOT, 'dist');

/** @type {readonly string[]} */
const JSON_FILES = ['site.json', 'analysis.json', 'suggestions.json', 'reaction-compilations.json', 'countries.json'];

/** Ponte de conteudo extraida do HTML antigo (gerada por `npm run content`). */
const CONTENT_JSON = { from: join(WEB_ROOT, 'data', 'content.json'), to: join(OUT_DIR, 'data', 'content.json') };

/** Artigos do blog: o React carrega este JSON direto da pasta publica. */
const BLOG_JSON = { from: join(WEB_ROOT, 'data', 'blog-articles.json'), to: join(OUT_DIR, 'data', 'blog-articles.json') };

/** @type {readonly { from: string, to: string, filter: RegExp }[]} */
const DIRS = [
  { from: join(REPO_ROOT, 'src', 'assets', 'covers'), to: join(OUT_DIR, 'assets', 'covers'), filter: /\.(jpg|jpeg|png|webp)$/i },
  { from: join(REPO_ROOT, 'src', 'assets', 'fonts'), to: join(OUT_DIR, 'assets', 'fonts'), filter: /\.(ttf|otf|woff2?)$/i },
];

/** Arquivos soltos reaproveitados pelo site (logo, imagem da galeria). */
const FILES = [
  { from: join(WEB_ROOT, 'public', 'favicon-bg.png'), to: join(OUT_DIR, 'favicon-bg.png') },
  // ícone do botão de conta no cabeçalho (substitui o texto "Conta")
  { from: join(REPO_ROOT, 'src', 'assets', 'profile-icon.png'), to: join(OUT_DIR, 'assets', 'profile-icon.png') },
  // versões leves: o PNG de 1254px (862 KB) demorava a carregar e a aba do
  // navegador ficava com o ícone genérico ate o download terminar
  { from: join(WEB_ROOT, 'public', 'favicon-32.png'), to: join(OUT_DIR, 'favicon-32.png') },
  { from: join(WEB_ROOT, 'public', 'favicon-192.png'), to: join(OUT_DIR, 'favicon-192.png') },
  { from: join(WEB_ROOT, 'public', 'apple-touch-icon.png'), to: join(OUT_DIR, 'apple-touch-icon.png') },
  { from: join(WEB_ROOT, 'public', 'favicon.ico'), to: join(OUT_DIR, 'favicon.ico') },
  { from: join(WEB_ROOT, 'privacy-policy.html'), to: join(OUT_DIR, 'privacy-policy.html') },
  { from: join(WEB_ROOT, 'privacy-policy.html'), to: join(OUT_DIR, 'privacy-policy', 'index.html') },
  { from: join(WEB_ROOT, 'terms-of-service.html'), to: join(OUT_DIR, 'terms-of-service.html') },
  { from: join(WEB_ROOT, 'terms-of-service.html'), to: join(OUT_DIR, 'terms-of-service', 'index.html') },
  { from: join(REPO_ROOT, 'src', 'assets', 'maphra-sonic-temple.jpg'), to: join(OUT_DIR, 'assets', 'maphra-sonic-temple.jpg') },
  { from: join(REPO_ROOT, 'src', 'assets', 'logo-desktop-thrash.png'), to: join(OUT_DIR, 'assets', 'logo-desktop-thrash.png') },
  // logo que o site original usa no hero da home e no cabelho; sem ele o
  // <picture class="hero__logo"> do React ficava sem imagem (só o wordmark)
  { from: join(REPO_ROOT, 'src', 'assets', 'logo-desktop-thrash-flat.png'), to: join(OUT_DIR, 'assets', 'logo-desktop-thrash-flat.png') },
  { from: join(REPO_ROOT, 'src', 'assets', 'logo-mark-thrash-flat.png'), to: join(OUT_DIR, 'assets', 'logo-mark-thrash-flat.png') },
  { from: join(REPO_ROOT, 'src', 'assets', 'brazil-flag.png'), to: join(OUT_DIR, 'assets', 'brazil-flag.png') },
  { from: join(REPO_ROOT, 'src', 'assets', 'eua-flag.png'), to: join(OUT_DIR, 'assets', 'eua-flag.png') },
  { from: join(REPO_ROOT, 'dist', 'assets', 'search-index.json'), to: join(OUT_DIR, 'assets', 'search-index.json') },
];

function copyData() {
  const dataDir = join(OUT_DIR, 'data');
  mkdirSync(dataDir, { recursive: true });
  let copied = 0;
  for (const name of JSON_FILES) {
    const from = join(REPO_ROOT, 'data', name);
    if (!existsSync(from)) continue;
    copyFileSync(from, join(dataDir, name));
    copied += 1;
  }
  if (existsSync(CONTENT_JSON.from)) {
    copyFileSync(CONTENT_JSON.from, CONTENT_JSON.to);
    copied += 1;
  }
  if (existsSync(BLOG_JSON.from)) {
    copyFileSync(BLOG_JSON.from, BLOG_JSON.to);
    copied += 1;
  }
  const channelFrom = join(REPO_ROOT, 'social', 'maphrasquad.json');
  if (existsSync(channelFrom)) {
    copyFileSync(channelFrom, join(dataDir, 'channel.json'));
    copied += 1;
  }
  const analyticsFrom = join(REPO_ROOT, 'social', 'maphra-analytics.json');
  if (existsSync(analyticsFrom)) {
    copyFileSync(analyticsFrom, join(dataDir, 'maphra-analytics.json'));
    copied += 1;
  }
  return copied;
}

function copyDir(dir) {
  if (!existsSync(dir.from)) return 0;
  mkdirSync(dir.to, { recursive: true });
  let copied = 0;
  for (const entry of readdirSync(dir.from)) {
    const name = String(entry);
    if (!dir.filter.test(name)) continue;
    copyFileSync(join(dir.from, name), join(dir.to, name));
    copied += 1;
  }
  return copied;
}

/** Copia arvore de diretorios (galeria em albuns/subpastas). */
function copyTree(from, to, filter) {
  if (!existsSync(from)) return 0;
  mkdirSync(to, { recursive: true });
  let copied = 0;
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const name = String(entry.name);
    const source = join(from, name);
    const target = join(to, name);
    if (entry.isDirectory()) {
      copied += copyTree(source, target, filter);
      continue;
    }
    if (!filter.test(name)) continue;
    copyFileSync(source, target);
    copied += 1;
  }
  return copied;
}

function copyFiles() {
  let copied = 0;
  for (const file of FILES) {
    if (!existsSync(file.from)) continue;
    mkdirSync(dirname(file.to), { recursive: true });
    copyFileSync(file.from, file.to);
    copied += 1;
  }
  return copied;
}

/**
 * Indice de busca consolidado: junta o indice do site antigo (quando existir)
 * com todas as paginas geradas. Fica em dist/api/search-index.json, o caminho
 * que a busca universal consome.
 */
function buildSearchIndex() {
  const generated = [];
  const indexPath = join(OUT_DIR, 'data', 'index.json');
  if (existsSync(indexPath)) {
    try {
      const parsed = JSON.parse(readFileSync(indexPath, 'utf8'));
      for (const entry of parsed.entries ?? []) {
        generated.push({
          type: entry.type ?? 'Página',
          title: entry.title ?? '',
          description: entry.description ?? '',
          tags: [],
          url: entry.url.replace(/^https?:\/\/[^/]+/, ''),
        });
      }
    } catch {
      console.warn('[assets] data/index.json invalido, ignorando');
    }
  }

  let legacy = [];
  const legacyPath = join(OUT_DIR, 'assets', 'search-index.json');
  if (existsSync(legacyPath)) {
    try {
      legacy = JSON.parse(readFileSync(legacyPath, 'utf8'));
    } catch {
      legacy = [];
    }
  }

  const seen = new Set();
  const merged = [...generated, ...legacy].filter((item) => {
    const key = `${item.url}|${item.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  mkdirSync(join(OUT_DIR, 'api'), { recursive: true });
  writeFileSync(join(OUT_DIR, 'api', 'search-index.json'), JSON.stringify(merged));
  return merged.length;
}

const json = copyData();
const assets =
  DIRS.reduce((total, dir) => total + copyDir(dir), 0) +
  copyFiles() +
  copyTree(join(REPO_ROOT, 'images', 'gallery'), join(OUT_DIR, 'images', 'gallery'), /\.(jpe?g|png|webp|avif)$/i);
const indexed = buildSearchIndex();
console.log(`[assets] ${json} JSON, ${assets} arquivos copiados e ${indexed} itens no índice de busca`);
