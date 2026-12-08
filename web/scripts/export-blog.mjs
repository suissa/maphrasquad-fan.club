/**
 * Gera `web/data/blog-articles.json` — a ponte dos artigos do blog para o app
 * React (`pages/blog.tsx`).
 *
 * Fonte de verdade: `blog/*.md` (frontmatter + Markdown), exatamente os mesmos
 * arquivos que o gerador estatico (`scripts/seo/data.mjs`) le. O app nao tem
 * acesso ao filesystem, entao o conteudo precisa virar JSON no build.
 *
 * Somente leitura no repositorio: escreve apenas em `web/data/`.
 *
 *   node scripts/export-blog.mjs
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(SCRIPT_DIR, '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const BLOG_DIR = join(REPO_ROOT, 'blog');
const OUT_FILE = join(WEB_ROOT, 'data', 'blog-articles.json');

function unquote(value) {
  return value.replace(/^["']|["']$/g, '');
}

function parseTags(raw) {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((tag) => typeof tag === 'string') : [];
  } catch {
    return raw
      .split(',')
      .map((tag) => unquote(tag.trim()))
      .filter(Boolean);
  }
}

/** Mesma tolerancia do gerador estatico e de `web/src/features/blog.ts`. */
function parseArticle(file, raw) {
  const match = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/.exec(raw.trim());
  if (!match) return null;

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pos = line.indexOf(':');
    if (pos > 0) meta[line.slice(0, pos).trim()] = unquote(line.slice(pos + 1).trim());
  }

  const slug = meta.slug || '';
  const title = meta.title || '';
  if (!slug || !title) return null;

  const languageRaw = meta.language || (meta.lang === 'en' ? 'en' : 'pt-BR');
  return {
    slug,
    title,
    date: meta.date || '',
    excerpt: meta.excerpt || '',
    tags: parseTags(meta.tags),
    language: languageRaw === 'en' ? 'en' : 'pt-BR',
    file,
    body: match[2].trim(),
  };
}

const articles = [];
if (existsSync(BLOG_DIR)) {
  for (const entry of readdirSync(BLOG_DIR)) {
    const name = String(entry);
    if (name === 'README.md' || !/\.md$/i.test(name)) continue;
    const parsed = parseArticle(name, readFileSync(join(BLOG_DIR, name), 'utf8'));
    if (parsed !== null) articles.push(parsed);
  }
}

articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`[blog] ${articles.length} artigos exportados para web/data/blog-articles.json`);
