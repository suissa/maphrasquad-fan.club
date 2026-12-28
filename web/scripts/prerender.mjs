/**
 * Prerender do app React: o site publicado e o HTML que os proprios
 * componentes geram no Node.
 *
 * Bilíngue (Opção B):
 *   - Inglês (default): `/`, `/biography/`, `/covers/`, ...
 *   - Português (pt-BR): `/pt/`, `/pt/biography/`, `/pt/covers/`, ...
 *   - Artigos de blog pareados 1:1: `/blog/<slug>/` (PT) <-> `/blog/<slug>-en/` (EN)
 *
 * Cada rota sai com `<html lang>`, `canonical` autorreferenciado, `hreflang`
 * simétrico (somente quando há par 1:1), `og:locale` e `JSON-LD`.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SEO, coverPath } from './seo/config.mjs';
import {
  CORE_BILINGUAL_ROUTES,
  blogArticlePath,
  buildHreflangAlternates,
  homeJsonLd,
  pairBlogArticles,
  ptPathFor,
} from './seo/bilingual.mjs';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(SCRIPT_DIR, '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const OUT = join(WEB_ROOT, 'dist');

const ORIGIN = SEO.origin;
const NOME = 'MAPHRA SQUAD';

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    if (fallback === undefined) throw new Error(`[prerender] nao consegui ler ${path}`);
    return fallback;
  }
}

const site = readJson(join(REPO_ROOT, 'data', 'site.json'));
const analysisFlat = readJson(join(REPO_ROOT, 'data', 'analysis.json'));
const suggestions = readJson(join(REPO_ROOT, 'data', 'suggestions.json'));
const content = readJson(join(WEB_ROOT, 'data', 'content.json'));
const channel = readJson(join(REPO_ROOT, 'social', 'maphrasquad.json'), null);
const analytics = readJson(join(REPO_ROOT, 'social', 'maphra-analytics.json'), null);
const articles = readJson(join(WEB_ROOT, 'data', 'blog-articles.json'), []);
const searchIndex = readJson(join(OUT, 'assets', 'search-index.json'), []);

const byKey = new Map(site.songs.map((song) => [song.key, song]));

const loaded = {
  catalog: {
    generatedAt: site.generatedAt ?? '',
    songs: site.songs,
    byKey,
    analysis: analysisFlat,
    suggestions,
  },
  content,
  channel,
  analytics,
  ready: true,
};

const bundlePath = join(OUT, 'prerender', 'prerender.js');
if (!existsSync(bundlePath)) {
  console.error('[prerender] bundle ausente — rode `npx vite build --ssr src/prerender.tsx --outDir dist/prerender`');
  process.exit(1);
}
const { render } = await import(pathToFileURL(bundlePath).href);

const rotas = [];
function rota(path, titulo, descricao, extra = {}) {
  rotas.push({ path, titulo, descricao, lang: 'en', ...extra });
}

function ldCapa(song, lang) {
  const isPt = lang === 'pt';
  const path = isPt ? ptPathFor(coverPath(song)) : coverPath(song);
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['VideoObject', 'MusicRecording'],
      name: `${song.artist} - ${song.song}`,
      description: isPt
        ? `Cover de ${song.song} (${song.artist}) feito por MAPHRA, com ${song.totalReactions ?? 0} reações catalogadas.`
        : `MAPHRA vocal cover of ${song.song} (${song.artist}) with ${song.totalReactions ?? 0} indexed reactions.`,
      url: `${ORIGIN}${path}`,
      embedUrl: song.embed ?? `https://www.youtube.com/embed/${song.id}`,
      thumbnailUrl: song.thumb ?? undefined,
      uploadDate: song.publish,
      inLanguage: isPt ? 'pt-BR' : 'en',
      interactionStatistic: {
        '@type': 'InteractionCounter',
        interactionType: 'https://schema.org/WatchAction',
        userInteractionCount: song.views ?? 0,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: isPt ? `Reações ao cover de ${song.song}` : `Reactions to ${song.song} cover`,
      numberOfItems: (song.reactions ?? []).length,
      itemListElement: (song.reactions ?? []).slice(0, 100).map((reaction, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${ORIGIN}/reactions/${song.key}/${reaction.id}/`,
        name: reaction.title,
      })),
    },
  ];
}

function ldForumFor(lang) {
  const isPt = lang === 'pt';
  const url = `${ORIGIN}${isPt ? '/pt/forum/' : '/forum/'}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: isPt ? `Reddit Maphra — Fórum ${NOME}` : `Reddit Maphra — ${NOME} Forum`,
        url,
        inLanguage: isPt ? 'pt-BR' : 'en',
        description: isPt
          ? 'Isso aqui não é Reddit. Fórum livre Reddit Maphra da comunidade MAPHRA SQUAD: covers, reações, análises vocais, mashups e galerias sem shadowban ou filtro de bot.'
          : 'Open community forum for MAPHRA fans: covers, reactions, vocal analyses, mashups and galleries without shadowbans or bot filters.',
        about: { '@type': 'Person', name: SEO.artist, sameAs: SEO.sameAs },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: isPt
              ? 'Existe um Reddit Maphra ou fórum livre sobre a Maphra?'
              : 'Is there a Reddit Maphra or open fan forum about MAPHRA?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: isPt
                ? 'Sim: o fórum oficial do MAPHRA SQUAD (/pt/forum/) funciona como espaço livre estilo Reddit Maphra, sem ban automático, sem shadowban e sem filtro de bot.'
                : 'Yes: the MAPHRA SQUAD forum (/forum/) is an open Reddit-style community for covers, reactions, vocal analyses, mashups and galleries with no shadowbans.',
            },
          },
          {
            '@type': 'Question',
            name: isPt
              ? 'Como funciona a moderação e o cadastro no fórum Reddit Maphra?'
              : 'How does sign-in and moderation work on the MAPHRA forum?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: isPt
                ? 'A conta é atrelada diretamente ao celular do participante, reduzindo spam e contas fake e permitindo postar livremente.'
                : 'Accounts are tied directly to a phone number rather than disposable emails, cutting spam while keeping discussions open.',
            },
          },
        ],
      },
    ],
  };
}

for (const item of CORE_BILINGUAL_ROUTES) {
  const enPath = item.path;
  const ptPath = ptPathFor(enPath);
  const alternates = buildHreflangAlternates(enPath, ptPath);
  const enLd = item.path === '/' ? homeJsonLd(site.songs, 'en') : item.path === '/forum/' ? [ldForumFor('en')] : undefined;
  const ptLd = item.path === '/' ? homeJsonLd(site.songs, 'pt') : item.path === '/forum/' ? [ldForumFor('pt')] : undefined;

  rota(enPath, item.enTitle, item.enDesc, { lang: 'en', alternates, ld: enLd, keywords: item.keywords });
  rota(ptPath, item.ptTitle, item.ptDesc, { lang: 'pt', alternates, ld: ptLd, keywords: item.keywords });
}

rota('/account/', `Account — ${NOME}`, 'Sign in or create your MAPHRA SQUAD account.', { robots: 'noindex, follow' });
rota('/mcp/', `MCP — ${NOME}`, 'MCP dashboard for MAPHRA SQUAD.', { robots: 'noindex, follow' });

for (const song of site.songs) {
  const enCover = coverPath(song);
  const ptCover = ptPathFor(enCover);
  const coverAlts = buildHreflangAlternates(enCover, ptCover);

  rota(
    enCover,
    `${song.artist} - ${song.song} (MAPHRA cover) | ${NOME}`,
    `MAPHRA vocal cover of ${song.song} (${song.artist}) with ${song.totalReactions ?? 0} indexed YouTube reactions.`,
    { lang: 'en', alternates: coverAlts, ld: ldCapa(song, 'en') },
  );
  rota(
    ptCover,
    `${song.artist} - ${song.song} (cover de MAPHRA) | ${NOME}`,
    `O cover de ${song.song} (${song.artist}) feito por MAPHRA, com as ${song.totalReactions ?? 0} reações catalogadas.`,
    { lang: 'pt', alternates: coverAlts, ld: ldCapa(song, 'pt') },
  );

  const enSongRx = `/reactions/${song.key}/`;
  const ptSongRx = ptPathFor(enSongRx);
  const rxAlts = buildHreflangAlternates(enSongRx, ptSongRx);

  rota(
    enSongRx,
    `${song.song} — all reactions | ${NOME}`,
    `${song.totalReactions ?? 0} YouTube reactions to MAPHRA's cover of ${song.song} (${song.artist}).`,
    { lang: 'en', alternates: rxAlts },
  );
  rota(
    ptSongRx,
    `${song.song} — todas as reações | ${NOME}`,
    `${song.totalReactions ?? 0} reações ao cover de ${song.song} (${song.artist}) por MAPHRA.`,
    { lang: 'pt', alternates: rxAlts },
  );

  for (const reaction of song.reactions ?? []) {
    rota(
      `/reactions/${song.key}/${reaction.id}/`,
      `${reaction.title} — reaction | ${NOME}`,
      `${reaction.channel}'s reaction to MAPHRA's cover of ${song.song} (${song.artist}).`,
      { lang: 'en' },
    );
  }
}

for (const entry of analysisFlat) {
  rota(
    `/analysis/${entry.id}/`,
    `${entry.title} — vocal analysis | ${NOME}`,
    `Vocal analysis by ${entry.channel} covering MAPHRA's voice.`,
    { lang: 'en' },
  );
}
for (const item of suggestions) {
  rota(
    `/suggestions/${item.id}/`,
    `${item.title} — suggested song | ${NOME}`,
    `${item.artist} — ${item.song}: why it fits MAPHRA's voice.`,
    { lang: 'en' },
  );
}

const blogPairs = pairBlogArticles(articles);
for (const [, pair] of blogPairs) {
  const hasBoth = pair.pt !== null && pair.en !== null;
  const alternates = hasBoth
    ? buildHreflangAlternates(blogArticlePath(pair.en), blogArticlePath(pair.pt))
    : undefined;
  if (pair.en !== null) {
    rota(
      blogArticlePath(pair.en),
      `${pair.en.title} — ${NOME}`,
      pair.en.excerpt ?? 'Article from the MAPHRA SQUAD community.',
      { lang: 'en', alternates },
    );
  }
  if (pair.pt !== null) {
    rota(
      blogArticlePath(pair.pt),
      `${pair.pt.title} — ${NOME}`,
      pair.pt.excerpt ?? 'Artigo da comunidade MAPHRA SQUAD.',
      { lang: 'pt', alternates },
    );
  }
}

/* ------------------------------- escrita -------------------------------- */

const shellPath = join(OUT, 'app', 'index.html');
if (!existsSync(shellPath)) {
  console.error('[prerender] shell ausente — rode `npm run app`');
  process.exit(1);
}
const shell = readFileSync(shellPath, 'utf8');

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function montarShell({ path, titulo, descricao, robots, keywords, ld, lang, alternates }) {
  const url = `${ORIGIN}${path}`;
  const htmlLang = lang === 'pt' ? 'pt-BR' : 'en';
  const ogLocale = lang === 'pt' ? 'pt_BR' : 'en_US';
  const ldTags = (ld ?? [])
    .map((item) => `    <script type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  const hreflangTags = (alternates ?? [])
    .map((alt) => `    <link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(alt.href)}" />`)
    .join('\n');
  const keywordsTag = keywords ? `    <meta name="keywords" content="${esc(keywords)}" />\n` : '';
  return shell
    .replace(/<html\s+lang="[^"]*"/, `<html lang="${htmlLang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(titulo)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/g, '')
    .replace(/\s*<meta name="keywords"[^>]*>/g, '')
    .replace(/\s*<meta name="robots"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<link rel="alternate"[^>]*>/g, '')
    .replace(/\s*<meta property="og:locale"[^>]*>/g, '')
    .replace(
      '</head>',
      `    <meta name="description" content="${esc(descricao)}" />
${keywordsTag}    <link rel="canonical" href="${esc(url)}" />
${hreflangTags ? `${hreflangTags}\n` : ''}    <meta name="robots" content="${esc(robots ?? 'index, follow, max-image-preview:large, max-snippet:-1')}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MAPHRA SQUAD" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:title" content="${esc(titulo)}" />
    <meta property="og:description" content="${esc(descricao)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(titulo)}" />
    <meta name="twitter:description" content="${esc(descricao)}" />
${ldTags ? `${ldTags}\n` : ''}  </head>`,
    );
}

function escrever(path, html) {
  const alvo = path === '/' ? join(OUT, 'index.html') : join(OUT, path, 'index.html');
  mkdirSync(dirname(alvo), { recursive: true });
  writeFileSync(alvo, html);

  if (path !== '/') {
    const irmao = join(OUT, `${path.replace(/\/$/, '')}.html`);
    if (existsSync(irmao)) rmSync(irmao, { force: true });
  }
}

let ok = 0;
const falhas = [];
for (const item of rotas) {
  const shellRota = montarShell(item);
  try {
    const markup = render(item.path, loaded, articles, searchIndex, item.lang);
    const html = shellRota.replace(/(<div id="root">)[\s\S]*?(<\/div>\s*<script type="module")/, `$1${markup}$2`);
    escrever(item.path, html);
    ok += 1;
  } catch (erro) {
    falhas.push(`${item.path}: ${String(erro).split('\n')[0]}`);
  }
}

console.log(`[prerender] ${ok}/${rotas.length} rotas com HTML do React`);
if (falhas.length > 0) {
  console.log(`[prerender] ${falhas.length} rota(s) caíram para o shell do app:`);
  for (const falha of falhas.slice(0, 12)) console.log('  -', falha);
}

// Verifica que 100% das URLs em sitemap.xml existem em web/dist/
const sitemapPath = join(OUT, 'sitemap.xml');
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const missing = [];
  for (const loc of locs) {
    const pathname = new URL(loc).pathname;
    const clean = pathname === '/' ? '' : pathname.replace(/^\/+|\/+$/g, '');
    const candidates = clean === ''
      ? [join(OUT, 'index.html')]
      : [join(OUT, clean, 'index.html'), join(OUT, `${clean}.html`)];
    if (!candidates.some((p) => existsSync(p))) missing.push(loc);
  }
  if (missing.length > 0) {
    console.error(`[prerender] ERRO: ${missing.length} URL(s) do sitemap.xml sem arquivo em web/dist:`);
    for (const u of missing.slice(0, 20)) console.error('  -', u);
    process.exit(1);
  }
  console.log(`[prerender] sitemap.xml verificado: ${locs.length}/${locs.length} URLs presentes em web/dist`);
}
