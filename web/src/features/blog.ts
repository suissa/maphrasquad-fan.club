/**
 * Regras do blog em React: parsing dos artigos (frontmatter + Markdown) e a
 * selecao de idioma.
 *
 * Port de `src/assets/blog.js` — mesmo contrato, mesma lib de Markdown (sem
 * dependencia, `html` ja escapado) e as mesmas convencoes de frontmatter do
 * gerador estatico (`web/scripts/seo/data.mjs`): `slug`, `title`, `date`,
 * `excerpt`, `tags` e `language` (ou `lang`).
 *
 * A diferenca e que o conteudo vem do HTML estatico (gerado pelo pipeline a
 * partir de `blog/*.md` e publicado em `web/dist/blog.html`, onde roda o
 * script antigo). O app so LE — nada e escrito no repositorio.
 */
import { esc } from '../lib/escape.js';
import type { Lang } from '../lib/i18n.js';

export interface BlogArticle {
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly excerpt: string;
  readonly tags: readonly string[];
  /** Corpo em Markdown, sem o frontmatter. */
  readonly body: string;
  /** Idioma do arquivo (`pt-BR` ou `en`). */
  readonly language: 'pt-BR' | 'en';
}

/** Fragmento de artigo embutido no HTML estatico (posts como `post-<slug>`). */
export const BLOG_HTML_PATH = '/blog.html';

/**
 * A pagina antiga tem uma instancia de `blog.js` por documento. Ela guarda os
 * artigos no escopo da IIFE, entao o texto de cada post vem de um `<article>`
 * com `id="post-<slug>"` (ou `data-blog-post`) e o frontmatter num `<script
 * type="application/json" data-blog-article>`. `#blog-root` e a lista.
 */
export function blogHtmlUrl(): string {
  return BLOG_HTML_PATH;
}

/* ------------------------------- frontmatter ------------------------------ */

function unquote(value: string): string {
  return value.replace(/^["']|["']$/g, '');
}

function parseTags(raw: string | undefined): string[] {
  if (raw === undefined || raw.length === 0) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((tag): tag is string => typeof tag === 'string') : [];
  } catch {
    return raw
      .split(',')
      .map((tag) => unquote(tag.trim()))
      .filter((tag) => tag.length > 0);
  }
}

/**
 * Separa o frontmatter YAML simplificado do corpo. Devolve `null` quando nao ha
 * bloco `---` ou quando faltam `slug`/`title` — mesma tolerancia do gerador.
 */
export function parseArticle(raw: string, fallbackSlug = ''): BlogArticle | null {
  const match = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/.exec(raw.trim());
  if (match === null) {
    // artigo sem frontmatter: so o corpo, com o slug do nome do arquivo
    const body = raw.trim();
    return body.length === 0 || fallbackSlug.length === 0
      ? null
      : { slug: fallbackSlug, title: fallbackSlug, date: '', excerpt: '', tags: [], body, language: 'pt-BR' };
  }

  const meta: Record<string, string> = {};
  for (const line of (match[1] ?? '').split(/\r?\n/)) {
    const pos = line.indexOf(':');
    if (pos > 0) meta[line.slice(0, pos).trim()] = unquote(line.slice(pos + 1).trim());
  }

  const slug = meta['slug'] ?? fallbackSlug;
  const title = meta['title'] ?? '';
  if (slug.length === 0 || title.length === 0) return null;

  const languageRaw = meta['language'] ?? meta['lang'] ?? 'pt-BR';
  const language: 'pt-BR' | 'en' = languageRaw === 'en' || languageRaw === 'english' ? 'en' : 'pt-BR';

  return {
    slug,
    title,
    date: meta['date'] ?? '',
    excerpt: meta['excerpt'] ?? '',
    tags: parseTags(meta['tags']),
    body: (match[2] ?? '').trim(),
    language,
  };
}

/* --------------------------------- markdown ------------------------------- */

/** Links `[texto](https)` + `**negrito**` + `*italico*`, sempre sobre `esc()`. */
function inline(text: string): string {
  return esc(text)
    .replace(
      /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/**
 * Markdown minimo do blog antigo: titulos 1..3, listas `-`/`*`/`1.`, citacao
 * com `>` e paragrafos. O retorno ja vem escapado; e o unico lugar do app que
 * injeta HTML (`dangerouslySetInnerHTML`), por isso o `esc()` de cada linha.
 */
export function renderMarkdown(source: string): string {
  const out: string[] = [];
  let paragraph: string[] = [];
  let list: 'ul' | 'ol' | '' = '';

  const flushParagraph = (): void => {
    if (paragraph.length > 0) {
      out.push(`<p>${paragraph.map(inline).join(' ')}</p>`);
      paragraph = [];
    }
  };
  const flushList = (): void => {
    if (list !== '') {
      out.push(`</${list}>`);
      list = '';
    }
  };

  for (const line of source.split(/\r?\n/)) {
    const text = line.trim();
    if (text.length === 0) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = /^(#{1,3})\s+(.+)$/.exec(text);
    if (heading !== null) {
      flushParagraph();
      flushList();
      const level = (heading[1] ?? '#').length;
      out.push(`<h${level}>${inline(heading[2] ?? '')}</h${level}>`);
      continue;
    }

    const bullet = /^[-*]\s+(.+)$/.exec(text);
    const ordered = /^\d+\.\s+(.+)$/.exec(text);
    if (bullet !== null || ordered !== null) {
      flushParagraph();
      const tag: 'ul' | 'ol' = bullet !== null ? 'ul' : 'ol';
      if (list !== tag) {
        flushList();
        list = tag;
        out.push(`<${tag}>`);
      }
      out.push(`<li>${inline((bullet ?? ordered)?.[1] ?? '')}</li>`);
      continue;
    }

    if (text.startsWith('>')) {
      flushParagraph();
      flushList();
      out.push(`<blockquote>${inline(text.replace(/^>\s?/, ''))}</blockquote>`);
      continue;
    }

    flushList();
    paragraph.push(text);
  }

  flushParagraph();
  flushList();
  return out.join('\n');
}

/* -------------------------------- selecao --------------------------------- */

/** Idioma do arquivo para o idioma da UI: `pt` -> `pt-BR`, `en` -> `en`. */
export function articleLanguage(lang: Lang): 'pt-BR' | 'en' {
  return lang === 'en' ? 'en' : 'pt-BR';
}

/** Mais recentes primeiro, como no indice gerado (`blogIndexPage`). */
export function articlesInLang(articles: readonly BlogArticle[], lang: Lang): BlogArticle[] {
  const wanted = articleLanguage(lang);
  return articles
    .filter((article) => article.language === wanted)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function findArticle(
  articles: readonly BlogArticle[],
  slug: string,
  lang: Lang,
): BlogArticle | undefined {
  const wanted = articleLanguage(lang);
  return articles.find((article) => article.slug === slug && article.language === wanted);
}

/**
 * Rota canonica do artigo: `/blog/<slug>/` e, em ingles, `/blog/<slug>-en/`.
 * Uma lista so (`/blog/`), sem pasta `en/` propria.
 */
export function articlePath(slug: string, language: 'pt-BR' | 'en'): string {
  return language === 'en' ? `/blog/${slug}-en/` : `/blog/${slug}/`;
}
