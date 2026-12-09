/**
 * Ponte entre o conteudo que ja existe em HTML e o front novo.
 *
 * O build antigo (`scripts/build-site.mjs`) escreve o conteudo editorial DIRETO
 * no HTML — biografia, manifesto, linha do tempo, textos de i18n, galeria. Nada
 * disso esta em JSON. Este script le o `dist/` antigo e grava um JSON
 * estruturado em `web/data/content.json`, que o front React consome.
 *
 * Somente leitura no `dist/` antigo. Escreve apenas em `web/data/` (versionado)
 * e, no build, tambem em `web/dist/data/`.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdtempSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const HERE = dirname(fileURLToPath(import.meta.url));
// este arquivo fica em web/scripts/ -> web/ e uma pasta acima
const WEB_ROOT = resolve(HERE, '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const LEGACY_DIST = join(REPO_ROOT, 'dist');
const DATA_DIR = join(WEB_ROOT, 'data');

/** Paginas do site antigo que tem conteudo proprio (nao so script). */
const PAGES = {
  biografia: 'biografia.html',
  visao: 'visao.html',
  galeria: 'galeria.html',
  analise: 'analise-vocal.html',
  sugestoes: 'musicas-para-cover.html',
  compilacoes: 'reaction-compilations.html',
  novidades: 'novidades.html',
  home: 'index.html',
};

function readDom(file) {
  const full = join(legacyRoot, file);
  if (!existsSync(full)) return null;
  return new JSDOM(readFileSync(full, 'utf8'));
}

/**
 * Paginas editoriais que ainda vivem no gerador antigo (`scripts/pages/*.mjs`).
 *
 * Desdo #125 o `dist/` publicado e montado a partir do build do React, entao os
 * HTMLs antigos nao existem mais. Quando falta o arquivo, geramos a pagina num
 * diretorio temporario apenas para extrair o conteudo — o build deixa de depender
 * de um `dist/` legado pre-existente (era isso que deixava biografia e visao
 * "ausentes" a cada `npm run content`).
 */
const LEGACY_GENERATORS = {
  biografia: { file: PAGES.biografia, module: 'scripts/pages/biography.mjs', fn: 'generateBiographyPage' },
  visao: { file: PAGES.visao, module: 'scripts/pages/vision.mjs', fn: 'generateVisionPage' },
};

let legacyRoot = LEGACY_DIST;

/** Garante as paginas legadas e devolve a funcao de limpeza. */
async function prepareLegacyRoot() {
  const missing = Object.values(LEGACY_GENERATORS).filter((page) => !existsSync(join(LEGACY_DIST, page.file)));
  if (missing.length === 0) return () => {};
  const dir = mkdtempSync(join(tmpdir(), 'maphra-legacy-'));
  // `pages/shared.mjs` resolve OUT no import: a variavel precisa existir antes.
  process.env.MAPHRA_OUT = dir;
  for (const page of missing) {
    const mod = await import(pathToFileURL(join(REPO_ROOT, page.module)).href);
    const generate = mod[page.fn];
    if (typeof generate !== 'function') throw new Error(`${page.module} nao exporta ${page.fn}`);
    generate();
  }
  legacyRoot = dir;
  console.log(`[content] paginas legadas geradas em ${dir}: ${missing.map((page) => page.file).join(', ')}`);
  return () => rmSync(dir, { recursive: true, force: true });
}

/** Texto limpo: colapsa espacos, preserva acentos. */
function text(node) {
  if (node === null || node === undefined) return '';
  return String(node.textContent ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** HTML interno sem atributos de animacao/cache e sem data-i18n. */
function cleanHtml(node) {
  if (node === null || node === undefined) return '';
  const clone = node.cloneNode(true);
  for (const el of clone.querySelectorAll('[style]')) el.removeAttribute('style');
  for (const el of clone.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-num],[data-count-to],[data-community]')) {
    el.removeAttribute('data-i18n');
    el.removeAttribute('data-i18n-html');
    el.removeAttribute('data-i18n-num');
    el.removeAttribute('data-count-to');
    el.removeAttribute('data-community');
  }
  return clone.innerHTML.replace(/\s+/g, ' ').trim();
}

/** Links de uma secao, com href relativo ao site antigo preservado. */
function links(node) {
  if (node === null || node === undefined) return [];
  return [...node.querySelectorAll('a[href]')].map((a) => ({
    label: text(a),
    href: a.getAttribute('href'),
  }));
}

/* ------------------------------ BIOGRAFIA -------------------------------- */

function extractBiography() {
  const dom = readDom(PAGES.biografia);
  if (dom === null) return null;
  const doc = dom.window.document;

  const stats = [...doc.querySelectorAll('.bio__stats > *')].map((el) => ({
    value: text(el.querySelector('b,strong,.bio__num,span')),
    label: text(el.querySelector('small,.bio__label')),
  }));

  const milestone = {
    title: text(doc.querySelector('#patamar .bio__h2')),
    paragraphs: [...doc.querySelectorAll('#patamar p')].map(cleanHtml),
  };

  const wikiSection = doc.querySelector('#wikipedia');
  const wiki = {
    title: text(wikiSection?.querySelector('.bio__h2')),
    historyTitle: text(wikiSection?.querySelector('.bio__h3')),
    paragraphs: [...(wikiSection?.querySelectorAll('p') ?? [])].map(cleanHtml),
    discography: [...(wikiSection?.querySelectorAll('li') ?? [])].map(text).filter(Boolean),
    externalLinks: links(wikiSection),
  };

  const covers = [...doc.querySelectorAll('#covers .bio__cover, #covers li, #covers article')].map((el) => ({
    title: text(el.querySelector('h3,h4,strong,a')),
    meta: text(el.querySelector('.bio__meta, small, .meta')),
    href: el.querySelector('a[href]')?.getAttribute('href') ?? null,
  }));

  // todos os cards editoriais (inclui "patamar", os covers historicos e o
  // capitulo atual): a ordem do HTML e a ordem cronologica da narrativa
  const timeline = [...doc.querySelectorAll('article.bio__body > section.bio__card[id]')]
    .map((el) => ({
      id: el.getAttribute('id'),
      title: text(el.querySelector('h2,h3')),
      paragraphs: [...el.querySelectorAll('p')].map(cleanHtml).filter(Boolean),
      href: el.querySelector('a[href]')?.getAttribute('href') ?? null,
    }))
    .filter((entry) => entry.paragraphs.length > 0);

  const references = [...doc.querySelectorAll('#referencias li')].map((el) => ({
    text: text(el),
    href: el.querySelector('a[href]')?.getAttribute('href') ?? null,
  }));

  return {
    title: text(doc.querySelector('.bio__title')),
    eyebrow: text(doc.querySelector('.bio__eyebrow')),
    lead: cleanHtml(doc.querySelector('.bio__lead')),
    stats: stats.filter((stat) => stat.value || stat.label),
    milestone,
    wiki,
    covers: covers.filter((cover) => cover.title),
    timeline,
    references,
  };
}

/* -------------------------------- VISÃO ---------------------------------- */

function extractVision() {
  const dom = readDom(PAGES.visao);
  if (dom === null) return null;
  const doc = dom.window.document;
  const main = doc.querySelector('main') ?? doc.body;

  return {
    title: text(main.querySelector('h1')),
    blocks: [...main.querySelectorAll('section, article, .manifesto__block')]
      .map((section) => ({
        title: text(section.querySelector('h2,h3')),
        paragraphs: [...section.querySelectorAll('p')].map(cleanHtml),
      }))
      .filter((block) => block.title || block.paragraphs.length > 0),
    quotes: [...main.querySelectorAll('blockquote')].map(cleanHtml),
  };
}

/* ------------------------------- GALERIA --------------------------------- */

function extractGallery() {
  const dom = readDom(PAGES.galeria);
  const doc = dom?.window.document ?? null;

  // fonte real das fotos: images/gallery/<album>/* e data/gallery.json
  const albumsDir = join(REPO_ROOT, 'images', 'gallery');
  const meta = readJson('data/gallery.json', { albums: {} });
  const albums = [];

  if (existsSync(albumsDir)) {
    for (const album of readdirSync(albumsDir)) {
      const albumName = String(album);
      const albumPath = join(albumsDir, albumName);
      const albumMeta = meta.albums?.[albumName] ?? {};
      if (albumMeta.hidden === true) continue;

      const files = readdirSync(albumPath).filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(String(file)));
      if (files.length === 0) continue;

      albums.push({
        id: albumName,
        author: albumMeta.author ?? null,
        license: albumMeta.license ?? 'unknown',
        description: albumMeta.description ?? null,
        photos: files.map((file) => ({
          id: `${albumName}/${file}`,
          src: `/images/gallery/${encodeURIComponent(albumName)}/${encodeURIComponent(String(file))}`,
          alt: String(file).replace(/\.[a-z0-9]+$/i, '').replace(/[-_]/g, ' '),
        })),
      });
    }
  }

  const allPhotos = albums.flatMap((album) => album.photos);

  if (doc === null) return albums.length > 0 ? { title: 'Galeria', albums, photos: allPhotos } : null;

  // fallback: fotos estaticas escritas direto no HTML da galeria
  const photos = [...doc.querySelectorAll('#gal-grid img, .gal-grid img')]
    .map((img, index) => ({
      id: img.closest('[data-photo]')?.getAttribute('data-photo') ?? `foto-${index + 1}`,
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') ?? '',
      caption: '',
    }))
    .filter((photo) => photo.src);

  return { title: text(doc.querySelector('h1')) || 'Galeria', albums, photos: allPhotos.length > 0 ? allPhotos : photos };
}

/* ------------------------------- I18N ------------------------------------ */

/**
 * Dicionario completo PT/EN do site antigo. E a maior fonte de texto que so
 * existe no JS/HMTL: reaproveitado pelo front para nao reescrever copy.
 */
function extractI18n() {
  const candidates = [join(LEGACY_DIST, 'assets', 'app.js'), join(REPO_ROOT, 'src', 'assets', 'app.js')];
  const file = candidates.find((path) => existsSync(path));
  if (file === undefined) return null;

  const source = readFileSync(file, 'utf8');
  const dict = { pt: {}, en: {} };
  let current = null;

  // percorre o objeto PT/EN do app.js linha a linha: `chave: 'texto',`
  for (const line of source.split(/\r?\n/)) {
    const header = line.match(/^\s*(pt|en)\s*:\s*\{\s*$/);
    if (header) {
      current = header[1];
      continue;
    }
    if (current !== null && /^\s*\},?\s*$/.test(line)) {
      current = null;
      continue;
    }
    if (current === null) continue;

    const entry = line.match(/^\s*['"]?([\w.]+)['"]?\s*:\s*(['"])((?:\\.|(?!\2).)*)\2\s*,?\s*$/);
    if (entry) {
      const [, key, , raw] = entry;
      dict[current][key] = raw.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, '\n');
    }
  }

  const total = Object.keys(dict.pt).length + Object.keys(dict.en).length;
  return total > 0 ? dict : null;
}

/* ------------------------------ ANALISES --------------------------------- */

/** Agrupa analysis.json por cover, no formato que a tela de analise usa. */
function groupAnalysis(data) {
  const songs = new Map();
  for (const entry of data) {
    const key = entry.songKey ?? 'outros';
    if (!songs.has(key)) songs.set(key, []);
    songs.get(key).push(entry);
  }
  return [...songs.entries()].map(([songKey, entries]) => ({
    songKey,
    entries: entries.sort((a, b) => (b.views ?? 0) - (a.views ?? 0)),
  }));
}

/* -------------------------------- MAIN ----------------------------------- */

function readJson(relative, fallback) {
  const full = join(REPO_ROOT, relative);
  if (!existsSync(full)) return fallback;
  try {
    return JSON.parse(readFileSync(full, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeContent() {
  const analysis = readJson('data/analysis.json', []);
  const suggestions = readJson('data/suggestions.json', []);

  const content = {
    generatedAt: new Date().toISOString(),
    source: 'dist/ do site antigo (scripts/build-site.mjs) + data/*.json',
    biography: extractBiography(),
    vision: extractVision(),
    gallery: extractGallery(),
    i18n: extractI18n(),
    analysis: groupAnalysis(analysis),
    suggestions,
  };

  const summary = {
    biografia: content.biography === null ? 'ausente' : `${content.biography.timeline.length} marcos, ${content.biography.references.length} refs`,
    visao: content.vision === null ? 'ausente' : `${content.vision.blocks.length} blocos`,
    galeria: content.gallery === null ? 'ausente' : `${content.gallery.photos.length} fotos`,
    i18n: content.i18n === null ? 'ausente' : `${Object.keys(content.i18n.pt).length} pt + ${Object.keys(content.i18n.en).length} en`,
    analises: `${content.analysis.length} covers agrupados`,
    sugestoes: `${content.suggestions.length} itens`,
  };

  mkdirSync(DATA_DIR, { recursive: true });
  const out = join(DATA_DIR, 'content.json');
  writeFileSync(out, `${JSON.stringify(content, null, 2)}\n`);

  // copia para o dist gerado, se existir (o build roda `assets` depois tambem)
  const distData = join(WEB_ROOT, 'dist', 'data');
  if (existsSync(distData)) writeFileSync(join(distData, 'content.json'), `${JSON.stringify(content)}\n`);

  // remove um content.json que tenha escapado para data/ na raiz do repo
  const strayRoot = join(REPO_ROOT, 'data', 'content.json');
  if (existsSync(strayRoot)) {
    rmSync(strayRoot, { force: true });
    console.log('[content] removi data/content.json da raiz (arquivo pertence a web/data/)');
  }

  console.log(`[content] web/data/content.json — ${Object.entries(summary).map(([k, v]) => `${k}: ${v}`).join(' | ')}`);
}

async function main() {
  const cleanup = await prepareLegacyRoot();
  try {
    writeContent();
  } finally {
    cleanup();
  }
}

await main();
