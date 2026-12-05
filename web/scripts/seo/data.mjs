/**
 * Leitura dos dados do pipeline usados na geracao estatica.
 * Somente leitura: nada aqui escreve em data/, src/ ou no dist/ antigo.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const WEB_ROOT = resolve(HERE, '../..');
export const REPO_ROOT = resolve(WEB_ROOT, '..');

function readJson(relative, fallback) {
  const full = resolve(REPO_ROOT, relative);
  if (!existsSync(full)) return fallback;
  try {
    return JSON.parse(readFileSync(full, 'utf8'));
  } catch {
    console.warn(`[seo] JSON invalido, ignorando: ${relative}`);
    return fallback;
  }
}

function readText(relative, fallback) {
  const full = resolve(REPO_ROOT, relative);
  return existsSync(full) ? readFileSync(full, 'utf8') : fallback;
}

/** Frontmatter minimo dos artigos do blog (`blog/*.md`). */
function parseArticle(file, raw) {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
  if (!match) return null;

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pos = line.indexOf(':');
    if (pos > 0) {
      meta[line.slice(0, pos).trim()] = line
        .slice(pos + 1)
        .trim()
        .replace(/^["']|["']$/g, '');
    }
  }
  if (!meta.slug || !meta.title) return null;

  const language = meta.language || (meta.lang === 'pt' ? 'pt-BR' : meta.lang) || 'pt-BR';
  let tags = [];
  try {
    tags = meta.tags ? JSON.parse(meta.tags) : [];
  } catch {
    tags = [];
  }

  return {
    file,
    slug: meta.slug,
    title: meta.title,
    language: language === 'en' ? 'en' : 'pt-BR',
    date: meta.date || '',
    excerpt: meta.excerpt || '',
    tags,
    body: match[2].trim(),
  };
}

export function loadData() {
  const site = readJson('data/site.json', {
    songs: [],
    channel: {},
    totals: {},
    generatedAt: '',
  });
  const analysis = readJson('data/analysis.json', []);
  const suggestions = readJson('data/suggestions.json', []);
  const compilations = readJson('data/reaction-compilations.json', []);

  const articles = [];
  const blogDir = resolve(REPO_ROOT, 'blog');
  if (existsSync(blogDir)) {
    for (const entry of readdirSync(blogDir)) {
      const name = String(entry);
      if (name === 'README.md' || !/\.md$/i.test(name)) continue;
      const parsed = parseArticle(name, readFileSync(resolve(blogDir, name), 'utf8'));
      if (parsed !== null) articles.push(parsed);
    }
  }

  return { site, analysis, suggestions, compilations, articles };
}
