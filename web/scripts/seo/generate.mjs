/**
 * Gerador estatico do site: transforma os JSON do pipeline em paginas HTML
 * completas (conteudo no HTML, sem depender de JS) + sitemap, robots, RSS,
 * llms.txt e um indice JSON.
 *
 * ROTAS: toda pagina e um arquivo por rota — `/covers/doomed/` gera
 * `covers/doomed.html` e `covers/doomed/index.html` (redirect). Assim a URL
 * funciona tanto em servidor que resolve rotas com extensao quanto em
 * hospedagem estatica de objeto (que so serve arquivo, nunca diretorio).
 *
 * Escreve APENAS em web/dist.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadData, WEB_ROOT } from './data.mjs';
import { SEO, coverPath, isoDate, route } from './config.mjs';
import {
  CORE_BILINGUAL_ROUTES,
  blogArticlePath,
  buildHreflangAlternates,
  pairBlogArticles,
  ptPathFor,
} from './bilingual.mjs';
import { CRITICAL_CSS } from './html.mjs';
import { writeAppPages } from './app-pages.mjs';
import {
  analysesIndexPage,
  analysisPage,
  blogArticlePage,
  blogIndexPage,
  coverPage,
  coversIndexPage,
  homePage,
  reactionPage,
  reactionsIndexPage,
  searchPage,
  songReactionsPage,
  suggestionPage,
  suggestionsIndexPage,
} from './pages.mjs';
import {
  renderIndexJson,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderRobots,
  renderRss,
  renderSitemap,
  renderSitemapIndex,
  renderVercelRoutes,
  renderNetlifyRedirects,
} from './feeds.mjs';

const OUT = join(WEB_ROOT, 'dist');

function write(relative, content) {
  const full = join(OUT, relative);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

/**
 * Emite a pagina em dois formatos para a mesma rota:
 *  - `rota.html`         — conteudo (URL final)
 *  - `rota/index.html`   — redirect para `rota.html` (compatibilidade)
 * A rota home (`/`) so gera `index.html`.
 */
function emitRoute(path, html) {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (clean.length === 0) {
    write('index.html', html);
    return;
  }
  write(`${clean}.html`, html);
  const target = `/${clean}.html`;
  write(
    `${clean}/index.html`,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="canonical" href="${SEO.origin}/${clean}/" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <meta name="robots" content="noindex, follow" />
  </head>
  <body>
    <p><a href="${target}">Go to ${target}</a></p>
  </body>
</html>
`,
  );
}

function buildPages(data) {
  const pages = [];
  const lastmod = isoDate(data.site.generatedAt);

  const home = homePage(data);
  pages.push({ ...home, meta: { title: 'Início', description: 'Arquivo completo dos covers vocais da MAPHRA e das reações do YouTube.', type: 'website', priority: 1.0, changefreq: 'daily', lastmod } });

  const covers = coversIndexPage(data);
  pages.push({ ...covers, meta: { title: 'Covers', description: 'Todos os covers vocais da MAPHRA.', type: 'collection', priority: 0.9, changefreq: 'weekly', lastmod } });

  for (const song of data.site.songs ?? []) {
    const page = coverPage(data, song);
    pages.push({
      ...page,
      meta: {
        title: song.title,
        description: `Cover de ${song.song ?? song.title} (${song.artist}) pela MAPHRA e suas reações.`,
        type: 'cover',
        priority: 0.9,
        changefreq: 'weekly',
        lastmod: isoDate(song.publish),
        images: [song.thumb, song.thumbFallback].filter(Boolean),
      },
    });
  }

  const reactions = reactionsIndexPage(data);
  pages.push({ ...reactions, meta: { title: 'Todas as reações', description: 'Reações do YouTube aos covers da MAPHRA.', type: 'collection', priority: 0.8, changefreq: 'weekly', lastmod } });

  for (const song of data.site.songs ?? []) {
    const page = songReactionsPage(data, song);
    pages.push({
      ...page,
      meta: {
        title: `Reações — ${song.song ?? song.title}`,
        description: `Todas as reações ao cover de ${song.song ?? song.title} (${song.artist}).`,
        type: 'reactions-by-cover',
        priority: 0.7,
        changefreq: 'weekly',
        lastmod: isoDate(song.publish),
      },
    });

    for (const reaction of song.reactions ?? []) {
      const page = reactionPage(data, song, reaction);
      pages.push({
        ...page,
        meta: {
          title: reaction.title,
          description: `Reação de ${reaction.channel} ao cover de ${song.song ?? song.title}.`,
          type: 'reaction',
          priority: 0.6,
          changefreq: 'monthly',
          lastmod: isoDate(reaction.published),
          images: [reaction.thumb, reaction.thumbFallback].filter(Boolean),
        },
      });
    }
  }

  const analyses = analysesIndexPage(data);
  pages.push({ ...analyses, meta: { title: 'Análises vocais', description: 'Análises da voz da MAPHRA.', type: 'collection', priority: 0.8, changefreq: 'weekly', lastmod } });

  for (const entry of data.analysis) {
    const page = analysisPage(data, entry);
    pages.push({
      ...page,
      meta: {
        title: entry.title,
        description: `Análise vocal de ${entry.channel}.`,
        type: 'analysis',
        priority: 0.6,
        changefreq: 'monthly',
        lastmod: isoDate(entry.publish),
        images: [entry.thumb, entry.thumbFallback].filter(Boolean),
      },
    });
  }

  const suggestions = suggestionsIndexPage(data);
  pages.push({ ...suggestions, meta: { title: 'Músicas para cover', description: 'Músicas que combinam com a voz da MAPHRA.', type: 'collection', priority: 0.7, changefreq: 'monthly', lastmod } });

  for (const item of data.suggestions ?? []) {
    const page = suggestionPage(data, item);
    pages.push({
      ...page,
      meta: {
        title: item.title,
        description: `${item.artist} — ${item.song}: por que combina com a MAPHRA.`,
        type: 'suggestion',
        priority: 0.5,
        changefreq: 'monthly',
        lastmod: isoDate(item.publish),
        images: [item.thumb].filter(Boolean),
      },
    });
  }

  const blog = blogIndexPage(data);
  pages.push({ ...blog, meta: { title: 'Blog', description: 'Artigos sobre a MAPHRA.', type: 'collection', priority: 0.7, changefreq: 'weekly', lastmod } });

  for (const article of data.articles) {
    const page = blogArticlePage(data, article);
    pages.push({
      ...page,
      meta: {
        title: article.title,
        description: article.excerpt,
        type: 'article',
        priority: 0.6,
        changefreq: 'monthly',
        lastmod: isoDate(article.date),
      },
    });
  }

  const search = searchPage(data);
  pages.push({ ...search, meta: { title: 'Buscar', description: 'Índice de busca do site.', type: 'page', priority: 0.4, changefreq: 'monthly', lastmod } });

  // normaliza todas as rotas para o formato canonico "/algo/"
  return pages.map((page) => ({ ...page, path: route(page.path) }));
}

function main() {
  const data = loadData();
  const pages = buildPages(data);

  // limpa o site gerado preservando o bundle do app (dist/app, feito pelo Vite)
  for (const entry of readdirSync(OUT, { withFileTypes: true })) {
    if (entry.name === 'app') continue;
    rmSync(join(OUT, entry.name), { recursive: true, force: true });
  }
  mkdirSync(OUT, { recursive: true });

  for (const page of pages) emitRoute(page.path, page.html);

  write(
    '404.html',
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><title>Not found | ${SEO.siteName}</title><meta name="robots" content="noindex"><style>${CRITICAL_CSS}</style></head><body><main><h1>404 — page not found</h1><p><a href="/">Back to the top</a> · <a href="/search/">Search</a> · <a href="/covers/">Covers</a></p></main></body></html>`,
  );

  const siteLastmod = isoDate(data.site.generatedAt);
  const sitemapMap = new Map();
  const addSitemapUrl = (entry) => {
    const normalized = route(entry.path);
    if (!sitemapMap.has(normalized)) {
      sitemapMap.set(normalized, { ...entry, path: normalized });
    }
  };

  for (const item of CORE_BILINGUAL_ROUTES) {
    const enPath = route(item.path);
    const ptPath = route(ptPathFor(item.path));
    const alternates = buildHreflangAlternates(enPath, ptPath);
    addSitemapUrl({ path: enPath, lastmod: siteLastmod, priority: item.priority, changefreq: item.changefreq, alternates });
    addSitemapUrl({ path: ptPath, lastmod: siteLastmod, priority: item.priority, changefreq: item.changefreq, alternates });
  }

  for (const song of data.site.songs ?? []) {
    const enCover = route(coverPath(song));
    const ptCover = route(ptPathFor(enCover));
    const coverAlts = buildHreflangAlternates(enCover, ptCover);
    const coverImages = [song.thumb, song.thumbFallback].filter(Boolean);
    const songMod = isoDate(song.publish) || siteLastmod;
    addSitemapUrl({ path: enCover, lastmod: songMod, priority: 0.9, changefreq: 'weekly', images: coverImages, alternates: coverAlts });
    addSitemapUrl({ path: ptCover, lastmod: songMod, priority: 0.9, changefreq: 'weekly', images: coverImages, alternates: coverAlts });

    const enSongRx = route(`/reactions/${song.key}/`);
    const ptSongRx = route(ptPathFor(enSongRx));
    const rxAlts = buildHreflangAlternates(enSongRx, ptSongRx);
    addSitemapUrl({ path: enSongRx, lastmod: songMod, priority: 0.7, changefreq: 'weekly', alternates: rxAlts });
    addSitemapUrl({ path: ptSongRx, lastmod: songMod, priority: 0.7, changefreq: 'weekly', alternates: rxAlts });
  }

  const blogPairs = pairBlogArticles(data.articles);
  for (const [, pair] of blogPairs) {
    const hasBoth = pair.pt !== null && pair.en !== null;
    const alternates = hasBoth
      ? buildHreflangAlternates(blogArticlePath(pair.en), blogArticlePath(pair.pt))
      : undefined;
    if (pair.en !== null) {
      addSitemapUrl({ path: blogArticlePath(pair.en), lastmod: isoDate(pair.en.date) || siteLastmod, priority: 0.7, changefreq: 'monthly', alternates });
    }
    if (pair.pt !== null) {
      addSitemapUrl({ path: blogArticlePath(pair.pt), lastmod: isoDate(pair.pt.date) || siteLastmod, priority: 0.7, changefreq: 'monthly', alternates });
    }
  }

  for (const page of pages) {
    if (page.meta.type === 'article') continue;
    addSitemapUrl({
      path: page.path,
      lastmod: page.meta.lastmod || siteLastmod,
      priority: page.meta.priority,
      changefreq: page.meta.changefreq,
      images: page.meta.images ?? [],
    });
  }

  const sitemapUrls = [...sitemapMap.values()];
  const corePaths = new Set(CORE_BILINGUAL_ROUTES.flatMap((r) => [route(r.path), route(ptPathFor(r.path))]));

  write('sitemap.xml', renderSitemap(sitemapUrls));
  write(
    'sitemaps/pages.xml',
    renderSitemap(
      sitemapUrls.filter((url) => corePaths.has(url.path) || url.path.startsWith('/blog/')),
    ),
  );
  write(
    'sitemaps/covers.xml',
    renderSitemap(
      sitemapUrls.filter(
        (url) =>
          url.path === '/' ||
          url.path === '/pt/' ||
          url.path.startsWith('/cover/') ||
          url.path.startsWith('/pt/cover/') ||
          url.path.startsWith('/covers/') ||
          url.path.startsWith('/pt/covers/'),
      ),
    ),
  );
  write(
    'sitemaps/reacoes.xml',
    renderSitemap(sitemapUrls.filter((url) => url.path.startsWith('/reactions/') || url.path.startsWith('/pt/reactions/'))),
  );
  write(
    'sitemap-index.xml',
    renderSitemapIndex([
      { path: '/sitemap.xml', lastmod: siteLastmod },
      { path: '/sitemaps/pages.xml', lastmod: siteLastmod },
      { path: '/sitemaps/covers.xml', lastmod: siteLastmod },
      { path: '/sitemaps/reacoes.xml', lastmod: siteLastmod },
    ]),
  );

  write('robots.txt', renderRobots());
  write('llms.txt', renderLlmsTxt(data));
  write('llms-full.txt', renderLlmsFullTxt(data));
  write('data/index.json', renderIndexJson(pages.map((page) => ({ ...page.meta, path: page.path }))));

  // pagina que entrega o app React (/app/)
  writeAppPages();

  // regras de rota para hospedagem sem servidor proprio (SEO: URL limpa e
  // rewrite interno; visitante nunca ve ".html")
  write('_redirects', renderNetlifyRedirects(pages.map((page) => page.path)));
  write('vercel.json', renderVercelRoutes(pages.map((page) => page.path)));

  const feedEntries = [
    ...(data.site.songs ?? []).map((song) => ({
      title: `${song.title} — cover da MAPHRA`,
      path: route(coverPath(song)),
      date: song.publish,
      description: `Cover de ${song.song ?? song.title} (${song.artist}) com ${song.totalReactions ?? 0} reações.`,
    })),
    ...data.articles.map((article) => ({
      title: article.title,
      path: route(blogArticlePath(article)),
      date: article.date,
      description: article.excerpt,
    })),
  ]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 50);
  write('feed.xml', renderRss(feedEntries));

  for (const name of ['site.json', 'analysis.json', 'suggestions.json', 'reaction-compilations.json']) {
    const from = join(WEB_ROOT, '..', 'data', name);
    if (existsSync(from)) write(`data/${name}`, readFileSync(from));
  }

  const byType = pages.reduce((acc, page) => {
    acc[page.meta.type] = (acc[page.meta.type] ?? 0) + 1;
    return acc;
  }, {});

  console.log(
    `[seo] ${pages.length} rotas geradas em web/dist — ${Object.entries(byType)
      .map(([type, count]) => `${count} ${type}`)
      .join(', ')}`,
  );
  console.log('[seo] cada rota em 2 arquivos (rota.html + rota/index.html), + sitemap, robots, llms.txt, feed, _redirects, vercel.json');
}

main();
