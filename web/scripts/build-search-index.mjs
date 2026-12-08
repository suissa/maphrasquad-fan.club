/**
 * Indice da busca universal, gerado a partir dos mesmos JSON do app.
 *
 * Antes o indice saia do gerador legado de HTML (`scripts/build-site.mjs`);
 * agora o build do React produz o proprio indice, sem depender de template.
 * Escreve em `web/dist/assets/search-index.json` (o caminho que o app le).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const WEB_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const OUT = join(WEB_ROOT, 'dist');

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return fallback;
  }
}

function slugPart(value) {
  return String(value)
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]+/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .toLowerCase();
}

const coverPath = (song) => `/cover/${slugPart(song.artist)}-${slugPart(song.song)}/`;
const compact = (value) => new Intl.NumberFormat('pt-BR').format(value);

const site = readJson(join(REPO_ROOT, 'data', 'site.json'), { songs: [] });
const analysis = readJson(join(REPO_ROOT, 'data', 'analysis.json'), []);
const suggestions = readJson(join(REPO_ROOT, 'data', 'suggestions.json'), []);
const articles = readJson(join(WEB_ROOT, 'data', 'blog-articles.json'), []);
const content = readJson(join(WEB_ROOT, 'data', 'content.json'), { gallery: null });

const itens = [];

for (const song of site.songs ?? []) {
  itens.push({
    type: 'Cover',
    title: song.title,
    description: `${song.artist} · ${compact(song.totalReactions ?? 0)} reações`,
    content: `${song.song} ${song.artist}`,
    tags: ['MAPHRA', 'Cover', 'VocalCover', song.artist],
    url: coverPath(song),
  });
  for (const reaction of song.reactions ?? []) {
    itens.push({
      type: 'Reaction',
      title: reaction.title || reaction.channel,
      description: song.title,
      content: `${reaction.title} ${reaction.channel}`,
      tags: ['MAPHRA', 'Reaction', song.song],
      url: `/reactions/${song.key}/${reaction.id}/`,
    });
  }
}

for (const entry of analysis) {
  itens.push({
    type: 'Analysis',
    title: entry.title,
    description: entry.channel,
    content: `${entry.title} ${entry.channel}`,
    tags: ['MAPHRA', 'Analysis', entry.songKey],
    url: `/analysis/${entry.id}/`,
  });
}

for (const item of suggestions) {
  itens.push({
    type: 'Suggestion',
    title: item.title,
    description: `${item.artist} — ${item.why ?? ''}`.slice(0, 200),
    content: `${item.song} ${item.artist} ${(item.tags ?? []).join(' ')}`,
    tags: ['MAPHRA', 'Suggestion', ...(item.tags ?? [])],
    url: `/suggestions/${item.id}/`,
  });
}

for (const article of articles) {
  itens.push({
    type: 'Blog',
    title: article.title,
    description: article.excerpt,
    content: article.body,
    tags: article.tags ?? [],
    url: `/blog/${article.language === 'en' ? `${article.slug}-en` : article.slug}/`,
  });
}

for (const album of content.gallery?.albums ?? []) {
  for (const photo of album.photos ?? []) {
    itens.push({
      type: 'Gallery',
      title: photo.id.split('/').pop() ?? photo.id,
      description: album.title,
      content: photo.id,
      tags: ['MAPHRA', 'Gallery', ...(photo.tags ?? [])],
      url: '/gallery/',
    });
  }
}

const alvo = join(OUT, 'assets', 'search-index.json');
if (!existsSync(dirname(alvo))) mkdirSync(dirname(alvo), { recursive: true });
writeFileSync(alvo, JSON.stringify(itens).replace(/</g, '\\u003c'));
console.log(`[search] ${itens.length} itens em assets/search-index.json`);
