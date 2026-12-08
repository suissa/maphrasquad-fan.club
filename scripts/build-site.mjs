import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { reactionCompilationsPage } from './pages/reaction-compilations.mjs';
import { challengesPage } from './pages/challenges.mjs';
import { invitesPage } from './pages/invites.mjs';
import { officialLikesPage } from './pages/maphra-like.mjs';
import { applyPhotoMetadata } from './lib/gallery.mjs';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w):/, '$1:');
const OUT = process.env.MAPHRA_OUT ? process.env.MAPHRA_OUT : join(ROOT, 'dist');
const data = JSON.parse(readFileSync(join(ROOT, 'data', 'site.json'), 'utf8'));
const sugPath = join(ROOT, 'data', 'suggestions.json');
const suggestions = existsSync(sugPath) ? JSON.parse(readFileSync(sugPath, 'utf8')) : [];
const analysisPath = join(ROOT, 'data', 'analysis.json');
const analysis = existsSync(analysisPath) ? JSON.parse(readFileSync(analysisPath, 'utf8')) : [];
const compilationPath = join(ROOT, 'data', 'reaction-compilations.json');
const compilations = existsSync(compilationPath) ? JSON.parse(readFileSync(compilationPath, 'utf8')) : [];
const BLOG_DIR = join(ROOT, 'blog');
const blogFiles = existsSync(BLOG_DIR) ? readdirSync(BLOG_DIR).filter((f) => /\.(pt-BR|pt|en)\.md$/i.test(f)).sort() : [];
const blogArticles = blogFiles.map((file) => {
  const raw = readFileSync(join(BLOG_DIR, file), 'utf8');
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
  if (!match) throw new Error('Invalid frontmatter in blog/' + file);
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) { const pos = line.indexOf(':'); if (pos > 0) meta[line.slice(0, pos).trim()] = line.slice(pos + 1).trim().replace(/^[\"']|[\"']$/g, ''); }
  const language = meta.language || (meta.lang === 'pt' ? 'pt-BR' : meta.lang);
  if (!meta.slug || !['pt-BR', 'en'].includes(language) || !meta.title) throw new Error('Incomplete metadata in blog/' + file);
  return { slug: meta.slug, language, title: meta.title, date: meta.date || '', excerpt: meta.excerpt || '', tags: meta.tags ? JSON.parse(meta.tags) : [], body: match[2].trim(), file };
});

/* ---------- formatting ---------- */
const MONTHS_PT = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const pad = (n) => (n < 10 ? '0' + n : String(n));
const dur = (sec) => {
  sec = Number(sec || 0);
  if (!sec) return '';
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
};
const compactPt = (v) => {
  v = Number(v || 0);
  if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0','').replace('.',',') + ' bi';
  if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0','').replace('.',',') + ' mi';
  if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0','').replace('.',',') + ' mil';
  return String(v);
};
const exactPt = (v) => Number(v || 0).toLocaleString('pt-BR');
const agoPt = (iso) => {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (isNaN(then)) return '';
  const diff = Math.floor((Date.now() - then) / 1000);
  if (diff < 60) return 'agora';
  const m = Math.floor(diff / 60);
  if (m < 60) return 'há ' + m + ' min';
  const h = Math.floor(m / 60);
  if (h < 24) return 'há ' + h + ' h';
  const d = Math.floor(h / 24);
  if (d === 1) return 'há 1 dia';
  if (d < 30) return 'há ' + d + ' dias';
  const mo = Math.floor(d / 30);
  if (mo === 1) return 'há 1 mês';
  if (mo < 12) return 'há ' + mo + ' meses';
  const y = Math.floor(mo / 12);
  return y === 1 ? 'há 1 ano' : 'há ' + y + ' anos';
};
const datePt = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${d.getDate()} de ${MONTHS_PT[d.getMonth()]} de ${d.getFullYear()}`;
};
const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const dateEn = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${MONTHS_EN[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};
/** Data do artigo no idioma da pagina: PT na versao PT, EN na versao EN. */
const dateLocale = (iso, pt) => (pt ? datePt(iso) : dateEn(iso));

/* ---------- shared chrome ---------- */
const HEART_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>';
const SEARCH_ICON = '<svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const FLOURISH = '<svg viewBox="0 0 60 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 12h16M42 12h16"/><path d="M30 3l4 9-4 9-4-9z"/><path d="M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"/></svg>';
const CREST = '<svg class="crest" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1"><path d="M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"/><path d="M14 27V13l6 8 6-8v14"/></svg>';
// Favicon do site: os PNGs ficam na raiz de `dist/` (ver o bloco de copia no fim
// deste arquivo) e o server tambem os serve. Antes era um SVG em data: URI, que
// nao combinava com o icone do app React.
const FAVICON = "/favicon-192.png";

function header(active, filterFor, filterPhKey, opts) {
  const withSearch = !(opts && opts.search === false);
  return `<header class="site-header">
  <a class="brand" href="index.html" aria-label="maphrasquad">
    <picture class="brand__logo">
      <img src="assets/logo-mark-thrash-flat.png?v=${V.logoMark}" alt="maphrasquad" width="1919" height="488" />
    </picture>
    <span class="brand__wordmark" aria-hidden="true">maphrasquad</span>
  </a>
  <nav class="nav">
    <a href="galeria.html" class="${active === 'gallery' ? 'is-active' : ''}" data-i18n="nav.gallery">Galeria</a>
    <a href="biografia.html" class="${active === 'bio' ? 'is-active' : ''}" data-i18n="nav.bio">Biografia</a>
    <a href="index.html#reacoes" class="${active === 'reactions' ? 'is-active' : ''}" data-i18n="nav.reactions">Reações</a>
    <a href="analise-vocal.html" class="${active === 'analysis' ? 'is-active' : ''}" data-i18n="nav.analysis">Análise</a>
    <a href="reaction-compilations.html" class="${active === 'compilations' ? 'is-active' : ''}" data-i18n="nav.compilations">Compilações</a>
    <a href="blog.html" class="${active === 'blog' ? 'is-active' : ''}" data-i18n="nav.blog">Blog</a>
    <a href="novidades.html" class="${active === 'updates' ? 'is-active' : ''}" data-i18n="nav.news">Novidades / Updates</a>
    <a href="/app/forum/" class="${active === 'forum' ? 'is-active' : ''}" data-i18n="nav.forum">Fórum</a>
    <a href="MaphraGrowthz/Index.html">MaphraGrowthz</a>
    <a href="rankings.html" class="${active === 'rankings' ? 'is-active' : ''}" data-i18n="nav.rankings">Rankings</a>
    <a href="desafios.html" class="${active === 'challenges' ? 'is-active' : ''}" data-i18n="nav.challenges">Desafios</a>
    <a href="convites.html" class="${active === 'invites' ? 'is-active' : ''}" data-i18n="nav.invites">Convites</a>
    <a href="maphra-like.html" class="${active === 'maphra-like' ? 'is-active' : ''}">MAPHRA LIKE</a>
  </nav>
  <div class="header-right">
    ${withSearch ? `<div class="search">
      <input type="search" id="q" placeholder="Buscar tudo ou #hashtag..." data-i18n-placeholder="search.all" aria-label="Universal content and hashtag search" autocomplete="off" />
      ${SEARCH_ICON}
    </div>` : ''}
    <!-- <a class="account-link" href="conta.html" data-i18n="nav.account">Conta</a>
    <div class="font-picker">
      <button type="button" class="font-picker__btn" data-font-toggle aria-expanded="false" aria-haspopup="true" data-i18n="font.label">Tipo</button>
      <div class="font-picker__menu" data-font-menu hidden>
        <button type="button" data-font="Brush King" style="font-family:'Brush King'">Brush King</button>
        <button type="button" data-font="Black Bones" style="font-family:'Black Bones'">Black Bones</button>
        <button type="button" data-font="Road Rage" style="font-family:'Road Rage'">Road Rage</button>
        <button type="button" data-font="House Of Hands" style="font-family:'House Of Hands'">House Of Hands</button>
        <button type="button" data-font="Blackletter" style="font-family:'Blackletter'">Blackletter</button>
        <button type="button" data-font="Blackletter SH" style="font-family:'Blackletter SH'">Blackletter SH</button>
        <button type="button" data-font="Buffied" style="font-family:'Buffied'">Buffied</button>
        <button type="button" data-font="Chomsky" style="font-family:'Chomsky'">Chomsky</button>
        <button type="button" data-font="Fette UNZ Fraktur" style="font-family:'Fette UNZ Fraktur'">Fette UNZ Fraktur</button>
        <button type="button" data-font="Fette Classic UNZ Fraktur" style="font-family:'Fette Classic UNZ Fraktur'">Fette Classic UNZ Fraktur</button>
        <button type="button" data-font="Flesh Wound" style="font-family:'Flesh Wound'">Flesh Wound</button>
        <button type="button" data-font="Gothic Valentine" style="font-family:'Gothic Valentine'">Gothic Valentine</button>
        <button type="button" data-font="Schmale Halbfette Fraktur" style="font-family:'Schmale Halbfette Fraktur'">Schmale Halbfette Fraktur</button>
        <button type="button" data-font="Taylor Gothic" style="font-family:'Taylor Gothic'">Taylor Gothic</button>
      </div>
    </div>
    <div class="theme-toggle" role="group" data-i18n-aria="theme.aria" aria-label="Alternar tema">
      <span class="theme-toggle__label" data-i18n="theme.label">Tema</span>
      <button type="button" data-theme-btn="thrash" data-i18n="theme.thrash">Thrash</button>
      <button type="button" data-theme-btn="goth" data-i18n="theme.goth">Gótico</button>
      <button type="button" data-theme-btn="cyberpunk" data-i18n="theme.cyberpunk">Cyberpunk</button>
    </div> -->
    <div class="lang-toggle" role="group" data-i18n-aria="nav.langAria" aria-label="Alternar idioma">
      <button type="button" data-lang="pt" aria-label="Português" title="Português"><img src="assets/brazil-flag.png?v=${V.brazilFlag}" alt="PT" width="24" height="24" /></button>
      <button type="button" data-lang="en" aria-label="English" title="English"><img src="assets/eua-flag.png?v=${V.euaFlag}" alt="EN" width="24" height="24" /></button>
    </div>
  </div>
</header>`;
}

function footer() {
  const d = data.generatedAt.slice(0, 10);
  return `<footer class="site-footer">
  ${CREST}
  <nav class="footer__nav">
    <a href="galeria.html" data-i18n="nav.gallery">Galeria</a>
    <span class="footer__sep">·</span>
    <a href="biografia.html" data-i18n="nav.bio">Biografia</a>
    <span class="footer__sep">·</span>
    <a href="index.html#reacoes" data-i18n="nav.reactions">Reações</a>
    <span class="footer__sep">·</span>
    <!-- Link de "Minha visão" fora do ar por enquanto (pedido do dono do site).
    <a href="visao.html" data-i18n="nav.vision">Minha visão</a>
    <span class="footer__sep">·</span>
    -->
    <a href="analise-vocal.html" data-i18n="nav.analysisVoice">Análise vocal</a>
    <span class="footer__sep">·</span>
    <a href="blog.html" data-i18n="nav.blog">Blog</a>
    <span class="footer__sep">·</span>
    <a href="novidades.html" data-i18n="nav.news">Novidades / Updates</a>
    <span class="footer__sep">·</span>
    <a href="/app/forum/" data-i18n="nav.forum">Fórum</a>
    <span class="footer__sep">·</span>
    <a href="desafios.html" data-i18n="nav.challenges">Desafios</a>
    <span class="footer__sep">·</span>
    <a href="convites.html" data-i18n="nav.invites">Convites</a>
    <span class="footer__sep">·</span>
    <a href="maphra-like.html">MAPHRA LIKE</a>
    <span class="footer__sep">·</span>
    <a href="musicas-para-cover.html" data-i18n="nav.suggestVoice">Músicas para cover</a>
  </nav>
  <p data-i18n="footer.made">MAPHRA SQUAD BR</p>
  <p data-i18n="footer.disclaimer">Site de fã não oficial.</p>
  <p data-i18n="footer.collected" data-i18n-vars='{"date":"${d}"}'>Dados coletados do YouTube em ${d}</p>
</footer>`;
}

function head(title, desc, bodyClass, htmlClass, extraHead, lang = 'en') {
  return `<!DOCTYPE html>
<html lang="${lang}" class="${htmlClass || ''}" data-theme="thrash">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<script>(function(){try{var t=localStorage.getItem('maphra-theme');if(t==='cyber')t='cyberpunk';if(t!=='thrash'&&t!=='goth'&&t!=='cyberpunk'){t='thrash';localStorage.setItem('maphra-theme',t);}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="theme-color" content="#000000" />
<link rel="icon" type="image/png" sizes="192x192" href="${FAVICON}" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600&family=UnifrakturMaguntia&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/styles.css?v=${V.css}" />
<link rel="stylesheet" href="assets/blog.css?v=${V.blogCss}" />
<script defer src="assets/universal-search.js?v=${V.searchJs}"></script>
${extraHead || ''}
</head>
<body class="${bodyClass || ''}">`;
}

/* ---------- versao dos assets (cache-busting) ---------- */
const ASSETS_DIR = join(ROOT, 'src', 'assets');
const hashOf = (rel) => {
  try {
    return createHash('md5').update(readFileSync(join(ASSETS_DIR, rel))).digest('hex').slice(0, 8);
  } catch { return '0'; }
};
const V = {
  css: hashOf('styles.css'),
  compilationsCss: hashOf('reaction-compilations.css'),
  blogJs: hashOf('blog.js'),
  blogLiteJs: hashOf('blog-lite.js'),
  blogCss: hashOf('blog.css'),
  searchJs: hashOf('universal-search.js'),
  officialUpdatesJs: hashOf('official-updates.js'),
  officialUpdatesCss: hashOf('official-updates.css'),
  forumJs: hashOf('forum.js'),
  forumCss: hashOf('forum.css'),
  rankingsJs: hashOf('rankings.js'),
  rankingsCss: hashOf('rankings.css'),
  hubCss: hashOf('hub.css'),
  app: hashOf('app.js'),
  carousel: hashOf('carousel.js'),
  embers: hashOf('embers.js'),
  favorites: hashOf('favorites.js'),
  community: hashOf('community.js'),
  live: hashOf('live-views.js'),
  track: hashOf('track.js'),
  contaJs: hashOf('conta.js'),
  contaCss: hashOf('conta.css'),
  perfilJs: hashOf('perfil.js'),
  accountCss: hashOf('account.css'),
  countrySelectJs: hashOf('country-select.js'),
  aliasJs: hashOf('alias.js'),
  perfilPublicJs: hashOf('perfil-public.js'),
  timelineJs: hashOf('timeline.js'),
  socialJs: hashOf('social.js'),
  shareJs: hashOf('share.js'),
  galleryJs: hashOf('gallery.js'),
  perfilCss: hashOf('perfil.css'),
  three: hashOf('vendor/three.module.js'),
  logoDesktop: hashOf('logo-desktop-thrash-flat.png'),
  logoMark: hashOf('logo-mark-thrash-flat.png'),
  brazilFlag: hashOf('brazil-flag.png'),
  euaFlag: hashOf('eua-flag.png'),
  wikiPhoto: hashOf('maphra-sonic-temple.jpg')
};

const totals = data.totals;
const totalViews = data.songs.reduce((s, x) => s + (x.views || 0), 0);
const analysisBySong = new Map();
for (const v of analysis) {
  const k = v.songKey || 'other';
  if (!analysisBySong.has(k)) analysisBySong.set(k, []);
  analysisBySong.get(k).push(v);
}
for (const [k, list] of analysisBySong.entries()) {
  list.sort((a, b) => (b.views || 0) - (a.views || 0));
}

/* ---------- index: carousel 3D, sem barra de rolagem ---------- */
const covers = data.songs.map((s) => ({
  id: s.id,
  key: s.key,
  title: s.title,
  artist: s.artist,
  song: s.song,
  views: s.views,
  reactions: s.totalReactions,
  url: s.key + '.html',
  texture: 'assets/covers/' + s.id + '.jpg'
}));

const indexHtml = head('maphrasquad', 'Fã-clube da MAPHRA: os covers vocais e as reações mais acessadas do YouTube.', 'page-fixed', 'no-scroll') + `
${header('', 'carousel', 'nav.searchPh')}
<main class="index">
  <section class="hero hero--compact">
    <h1 class="hero__title fade-up">
      <picture class="hero__logo">
        <source media="(max-width: 1200px)" srcset="assets/logo-mark-thrash-flat.png?v=${V.logoMark}" />
        <img src="assets/logo-desktop-thrash-flat.png?v=${V.logoDesktop}" alt="maphrasquad" width="1952" height="806" />
      </picture>
      <span class="hero__wordmark" data-i18n-html="hero.title">maphra<em>squad</em>-br</span>
    </h1>
    <div class="hero__rule fade-up" style="--d:.16s">${FLOURISH}</div>
    <div class="hero__stats fade-up" style="--d:.18s">
      <div class="stat"><b data-count-to="${totals.songs}">${totals.songs}</b><span data-i18n="hero.stat.covers">Covers</span></div>
      <div class="stat"><b data-live-sum="${covers.map(c => c.id).join(',')}">${exactPt(totalViews)}</b><span data-i18n="hero.stat.views">Visualizações</span></div>
      <div class="stat"><b data-count-to="${totals.reactions}">${totals.reactions}</b><span data-i18n="hero.stat.reactions">Reações</span></div>
    </div>
  </section>

  <section class="carousel" id="carousel">
    <canvas id="carousel-canvas"></canvas>
    <div class="carousel__scrim"></div>
    <div class="candle candle--scene" aria-hidden="true">
      <span class="candle__glow"></span>
      <span class="candle__stick"></span>
      <span class="candle__flame"></span>
    </div>
    <button class="carousel__arrow carousel__arrow--prev" type="button" aria-label="Anterior" data-i18n-aria="carousel.prev">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg>
    </button>
    <button class="carousel__arrow carousel__arrow--next" type="button" aria-label="Próximo" data-i18n-aria="carousel.next">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg>
    </button>
    <div class="carousel__meta">
      <span class="carousel__index" id="carousel-index">01 / ${String(covers.length).padStart(2, '0')}</span>
      <h2 class="carousel__title" id="carousel-title"></h2>
      <p class="carousel__stats" id="carousel-stats"></p>
      <a class="carousel__cta" id="carousel-cta" href="index.html"></a>
    </div>
    <div class="carousel__dots" id="carousel-dots"></div>
    <p class="carousel__hint" data-i18n="carousel.hint">Role o mouse ou deslize para o lado</p>
  </section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
<script type="importmap">{"imports":{"three":"./assets/vendor/three.module.js?v=${V.three}"}}</script>
<script type="application/json" id="covers-data">${JSON.stringify(covers)}</script>
<script type="module" src="assets/carousel.js?v=${V.carousel}"></script>
</body>
</html>`;

/* ---------- paginas de video ---------- */
function rxItem(r, i) {
  const hay = (r.title + ' ' + r.channel).toLowerCase();
  const durTxt = dur(r.lengthSeconds) || r.length;
  return `<article class="rx reveal" style="--d:${(Math.min(i, 7) * 0.06).toFixed(2)}s" data-searchable="${esc(hay)}">
  <button class="rx__media" type="button" data-embed="${esc(r.embed)}" aria-label="Tocar esta reação" data-i18n-aria="rx.playAria">
    <img src="${r.thumb}" data-fallback="${r.thumbFallback}" alt="" loading="lazy" width="320" height="180" />
    <span class="rx__dur">${esc(durTxt)}</span>
    <span class="rx__play"></span>
  </button>
  <div class="rx__meta">
    <span class="rx__rank">#${r.rank} · <span data-i18n="rx.rank">Reação</span></span>
    <a class="rx__title" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>
    <div class="rx__chan">
      ${r.avatar ? '<img src="' + esc(r.avatar) + '" alt="" loading="lazy" />' : '<span class="mono">' + esc((r.channel || '?').trim().charAt(0).toUpperCase()) + '</span>'}
      <span>${esc(r.channel)}</span>
    </div>
    <p class="rx__stats">
      <span data-views="${r.views}" data-yt-id="${esc(r.id)}" data-views-unit="watch.views">${compactPt(r.views)} visualizações</span>
      <span class="dot">·</span>
      <span data-ago="${esc(r.published || '')}">${esc(agoPt(r.published))}</span>
    </p>
    <div class="rx__community">
      <div class="rx__rating" data-reaction-rating data-target="${esc(r.id)}" aria-label="Avaliar esta reação">
        <span class="rx__rating-stars" role="group" aria-label="Avaliação de 1 a 5">${[1,2,3,4,5].map((v) => '<button type="button" data-rating-value="' + v + '" aria-label="Nota ' + v + ' de 5">★</button>').join('')}</span>
        <span class="rx__rating-summary" data-rating-summary>Sem avaliações</span>
      </div>
      <button class="heart heart--sm" type="button" data-heart data-scope="reaction" data-target="${esc(r.id)}" aria-label="Dar um coração">
        <span class="heart__icon">${HEART_ICON}</span>
        <span class="heart__count" data-heart-count>0</span>
      </button>
      <button class="rx__cmt" type="button" data-comments-toggle data-scope="reaction" data-target="${esc(r.id)}">
        <span class="dot">·</span><span data-cmt-count data-target="${esc(r.id)}">0</span> comentários
      </button>
    </div>
  </div>
</article>`;
}

function analysisItem(v, i, song) {
  const hay = (v.title + ' ' + (v.channel || '') + ' ' + (song ? song.song + ' ' + song.artist : '')).toLowerCase();
  const durTxt = dur(v.lengthSeconds);
  return `<article class="rx reveal" style="--d:${(Math.min(i, 7) * 0.06).toFixed(2)}s" data-searchable="${esc(hay)}">
  <button class="rx__media" type="button" data-embed="${esc(v.embed)}" aria-label="Tocar esta análise" data-i18n-aria="analysis.playAria">
    <img src="${v.thumb}" data-fallback="${v.thumbFallback}" alt="" loading="lazy" width="320" height="180" />
    <span class="rx__dur">${esc(durTxt)}</span>
    <span class="rx__play"></span>
  </button>
  <div class="rx__meta">
    <span class="rx__rank">#${i + 1} · <span data-i18n="analysis.item">Análise vocal</span></span>
    <a class="rx__title" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>
    <div class="rx__chan">
      ${v.avatar ? '<img src="' + esc(v.avatar) + '" alt="" loading="lazy" />' : '<span class="mono">' + esc((v.channel || '?').trim().charAt(0).toUpperCase()) + '</span>'}
      <span>${esc(v.channel)}</span>
    </div>
    <p class="rx__stats">
      <span data-views="${v.views}" data-yt-id="${esc(v.id)}" data-views-unit="watch.views">${compactPt(v.views)} visualizações</span>
      <span class="dot">·</span>
      <span data-ago="${esc(v.publish || '')}">${esc(agoPt(v.publish))}</span>
    </p>
    <div class="rx__community">
      <button class="heart heart--sm" type="button" data-heart data-scope="reaction" data-target="${esc(v.id)}" aria-label="Dar um coração">
        <span class="heart__icon">${HEART_ICON}</span>
        <span class="heart__count" data-heart-count>0</span>
      </button>
      <button class="rx__cmt" type="button" data-comments-toggle data-scope="reaction" data-target="${esc(v.id)}">
        <span class="dot">·</span><span data-cmt-count data-target="${esc(v.id)}">0</span> comentários
      </button>
    </div>
  </div>
</article>`;
}

function suggestionCard(s, i) {
  const hay = (s.artist + ' ' + s.song + ' ' + (s.tags || []).join(' ')).toLowerCase();
  return `<article class="sug reveal" style="--d:${(Math.min(i, 8) * 0.05).toFixed(2)}s" data-searchable="${esc(hay)}">
  <button class="sug__media" type="button" data-embed="${esc(s.embed)}" aria-label="Tocar esta música" data-i18n-aria="sug.playAria">
    <img src="${s.thumb}" data-fallback="${s.thumbFallback}" alt="" loading="lazy" width="480" height="270" />
    <span class="rx__play"></span>
  </button>
  <div class="sug__body">
    <p class="sug__artist">${esc(s.artist)}</p>
    <h3 class="sug__song">${esc(s.song)}</h3>
    <p class="sug__tags">
      ${(s.tags || []).map(t => '<span class="chip">' + esc(t) + '</span>').join('')}
      <span class="chip chip--year">${esc(s.year)}</span>
    </p>
    <p class="sug__why"><span data-i18n="sug.whyLabel">Por que combina:</span> ${esc(s.why)}</p>
    <p class="sug__src">
      <span class="sug__src-ch">${esc(s.channel)}</span>
      <span class="dot">·</span>
      <span data-views="${s.views}" data-yt-id="${esc(s.id)}" data-views-unit="watch.views">${compactPt(s.views)} visualizações</span>
      <a class="sug__link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-i18n="sug.listen">Ouvir no YouTube</a>
    </p>
  </div>
</article>`;
}

function watchPage(s) {
  const songAnalyses = analysisBySong.get(s.key) || [];
  const analysesHtml = songAnalyses.length ? `
  <section class="section" id="analises" data-group>
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="watch.analysisTitle">Análises vocais</span><span class="st-sub" data-i18n="watch.analysisSub">Professores de canto e vocal coaches analisando este cover</span></h2>
      <div class="section__aside">
        <a class="analysis-group__link" href="analise-vocal.html#song-${esc(s.key)}" data-i18n="watch.analysisAll">Todas as análises</a>
        <span class="pill pill--accent">${songAnalyses.length} ${songAnalyses.length === 1 ? 'análise' : 'análises'}</span>
      </div>
    </div>
    <div class="rx-grid" id="analysis-grid">
      ${songAnalyses.map((v, i) => analysisItem(v, i, s)).join('\n      ')}
    </div>
  </section>` : '';

  return head(s.title + ' — maphrasquad', 'Todas as reações e análises do YouTube para ' + s.title + ', em ordem de visualizações.') + `
${header('reactions', 'watch-collections', 'nav.searchPhRx')}
<main>
  <section class="watch">
    <p class="fade-up" style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--silver-dim);margin:0 0 14px">
      <a href="index.html" data-i18n="watch.breadcrumb">Galeria</a> <span style="opacity:.5">/</span> ${esc(s.artist)} — ${esc(s.song)}
    </p>
    <div class="watch__stage fade-up" style="--d:.06s">
      <aside class="watch__aside">
        <div class="watch__emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle class="emblem__disc" cx="50" cy="50" r="47"></circle>
            <circle class="emblem__ring" cx="50" cy="50" r="39"></circle>
            <text class="emblem__m" x="50" y="73">M</text>
          </svg>
        </div>
        <div class="candle" aria-hidden="true">
          <span class="candle__glow"></span>
          <span class="candle__stick"></span>
          <span class="candle__flame"></span>
        </div>
        <div class="chan">
          ${s.avatar ? '<img class="chan__avatar" src="' + esc(s.avatar) + '" alt="" />' : '<span class="chan__avatar" style="display:grid;place-items:center;font-family:var(--font-display);color:var(--violet-soft)">M</span>'}
          <div>
            <div class="chan__name">${esc(s.channel)}</div>
            <div class="chan__meta">${esc(s.artist)}</div>
          </div>
        </div>

        <button class="fav" id="fav-btn" type="button" data-cover-id="${esc(s.key)}" aria-pressed="false" data-i18n-aria="fav.aria">
          <span class="fav__star" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 6.9 7.4.5-5.7 4.8 1.9 7.3L12 17.6 5.8 21.5l1.9-7.3L2 9.4l7.4-.5z"/></svg>
          </span>
          <span class="fav__text">
            <span class="fav__label" data-i18n="fav.label">Minha favorita</span>
            <span class="fav__state" id="fav-state">0 cliques</span>
          </span>
          <span class="fav__count" id="fav-count">0</span>
        </button>

        <section class="community" data-community data-scope="song" data-target="${esc(s.key)}"></section>

        <div class="watch__stats">
          <span class="pill" data-views="${s.views}" data-yt-id="${esc(s.id)}" data-poll="1" data-views-mode="exact" data-views-unit="watch.views">${exactPt(s.views)} visualizações</span>
          <span class="pill" data-ago="${esc(s.publish || '')}">${esc(agoPt(s.publish))}</span>
          <span class="pill"><span data-i18n="watch.duration">Duração</span>: ${esc(dur(s.lengthSeconds))}</span>
          ${songAnalyses.length ? `<a class="pill" href="#analises" data-i18n="watch.jumpAnalyses">${songAnalyses.length} análises</a>` : ''}
          <a class="pill pill--accent" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-i18n="watch.openYt">Abrir no YouTube</a>
        </div>
      </aside>

      <div class="watch__player">
        <div class="player">
          <iframe src="${esc(s.embed)}" title="${esc(s.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
        </div>
      </div>
    </div>
    <h1 class="watch__title fade-up" style="--d:.1s">${esc(s.title)}</h1>
    <p class="blurb fade-up" style="--d:.18s" data-i18n="watch.blurb" data-i18n-html="1" data-i18n-vars='{"song":"${esc(s.song)}","artist":"${esc(s.artist)}"}'>Cover vocal.</p>
  </section>

  <div id="watch-collections">
  ${analysesHtml}

  <section class="section" id="reacoes" data-group>
    <div class="count-hero reveal">
      <div class="count-hero__num" data-count-to="${s.totalReactions}">${s.totalReactions}</div>
      <div class="count-hero__label">
        <span data-i18n="count.label">Reações</span>
        <small data-i18n="count.sub">Encontradas no YouTube</small>
      </div>
      <div class="count-hero__spark">${CREST}</div>
    </div>

    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="count.label">Reações</span><span class="st-sub" data-i18n="count.sub">Encontradas no YouTube · do mais visto para o menos visto</span></h2>
      <div class="section__aside"><span class="pill pill--accent" data-i18n="rx.sort">Mais vistos primeiro</span></div>
    </div>

    <div class="rx-grid" id="rx-grid">
      ${s.reactions.map(rxItem).join('\n      ')}
    </div>
    <p class="empty" id="rx-empty" style="display:none" data-empty-for="watch-collections" data-i18n="rx.empty">Nenhuma reação encontrada para este filtro.</p>
  </section>
  <section class="section creator-ranking" data-creator-ranking data-song-key="${esc(s.key)}">
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main">Top 10 Reaction Creators</span><span class="st-sub">Melhores avaliações da comunidade para esta música</span></h2>
      <span class="pill pill--accent">Ranking por música</span>
    </div>
    <div class="creator-ranking__list" data-ranking-list aria-live="polite"><p class="creator-ranking__empty">Carregando ranking...</p></div>
    <p class="creator-ranking__note">A média considera todas as avaliações recebidas nas reações deste criador para esta música. Empates são decididos pela quantidade de avaliações.</p>
  </section>
  </section>
  </div>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/favorites.js?v=${V.favorites}"></script>
<script src="assets/community.js?v=${V.community}"></script>
</body>
</html>`;
}

/* ---------- pagina: minha visao ---------- */
function visionPage() {
  return head('Minha visão — maphrasquad', 'Um texto pessoal sobre a voz da MAPHRA, sobre o meu top 3 de bandas e sobre as indicações de vocalistas que cantam com essa mesma emoção.') + `
${header('vision', null, null, { search: true })}
<main class="vision">
  <section class="vision__hero">
    <h1 class="vision__title fade-up" style="--d:.06s" data-i18n="vision.title">Minha visão</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="vision__lead fade-up" style="--d:.18s" data-i18n="vision.lead">Linkin Park sempre foi meu top 3 de bandas — junto de System of a Down e Korn. Mas hoje eu vejo a luz de alguém capaz de fazer algo parecido com o que o Linkin Park fez.</p>
  </section>

  <article class="vision__body">
    <p class="fade-up" style="--d:.06s" data-i18n="vision.p1">Só que ela não precisa de dois vocalistas para fazer isso. Apenas ela.</p>
    <p class="fade-up" style="--d:.1s" data-i18n="vision.p2">Ela já é a vocalista número 1 para mim, acima desse top 3 inteiro.</p>

    <blockquote class="vision__quote fade-up" style="--d:.14s" data-i18n-html="1" data-i18n="vision.quote">Ela já é a <em>vocalista número 1</em> para mim — acima do meu top 3.</blockquote>

    <p class="fade-up" style="--d:.18s" data-i18n="vision.p3">E nunca, em todo esse tempo, eu tinha visto alguém cantar demonstrando tanta emoção.</p>

    <section class="vision__top3 fade-up" style="--d:.22s">
      <h2 class="vision__top3-title" data-i18n="vision.top3.title">Meu top 3 de bandas</h2>
      <ul class="vision__bands">
        <li class="vision__band">
          <span class="vision__band-rank">01</span>
          <b>Linkin Park</b>
          <span data-i18n="vision.top3.lp">Duas vozes que moldaram o meu ouvido.</span>
        </li>
        <li class="vision__band">
          <span class="vision__band-rank">02</span>
          <b>System of a Down</b>
          <span data-i18n="vision.top3.soad">Caos calculado, groove e screaming.</span>
        </li>
        <li class="vision__band">
          <span class="vision__band-rank">03</span>
          <b>Korn</b>
          <span data-i18n="vision.top3.korn">Jonathan Davis — a voz que me fez procurar mais.</span>
        </li>
      </ul>
    </section>

    <p class="fade-up" style="--d:.26s" data-i18n="vision.p4">Se você conhece outras vozes assim, eu gostaria muito de indicação.</p>

    <aside class="vision__ask fade-up" style="--d:.3s">
      <h2 data-i18n="vision.ask.title">Me indique vocalistas assim</h2>
      <p data-i18n="vision.ask.body">Para mim, quem faz isso muito bem é o Jonathan Davis, do Korn. Mas o lugar dela no meu top 3 já está garantido — e ainda assim eu quero ouvir mais vozes assim. Se você tiver indicação, me manda.</p>
    </aside>
  </article>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- pagina: analise vocal (agrupada por musica) ---------- */
function analysisPage() {
  const bySong = new Map();
  for (const v of analysis) {
    const k = v.songKey || 'other';
    if (!bySong.has(k)) bySong.set(k, []);
    bySong.get(k).push(v);
  }
  const groups = [];
  for (const s of data.songs) {
    const items = (bySong.get(s.key) || []).sort((a, b) => (b.views || 0) - (a.views || 0));
    if (items.length) groups.push({ song: s, items });
  }
  const all = groups.flatMap((g) => g.items);
  const sortedAll = [...all].sort((a, b) => (b.views || 0) - (a.views || 0));
  const totalViews = all.reduce((sum, v) => sum + (v.views || 0), 0);

  const tocHtml = groups.map((g) =>
    `<a class="analysis__toc-link" href="#song-${esc(g.song.key)}"><span>${esc(g.song.song)}</span><span class="analysis__toc-count">${g.items.length}</span></a>`
  ).join('\n      ');

  const groupsHtml = groups.map((g) => `<section class="section analysis-group" id="song-${esc(g.song.key)}" data-group>
    <div class="section__head reveal">
      <div class="analysis-group__title">
        <img class="analysis-group__thumb" src="assets/covers/${esc(g.song.id)}.jpg" alt="" loading="lazy" width="64" height="36" />
        <h2 class="section__title"><span class="st-main">${esc(g.song.song)}</span><span class="st-sub">${esc(g.song.artist)}</span></h2>
      </div>
      <div class="section__aside">
        <a class="analysis-group__link" href="${esc(g.song.key)}.html" data-i18n="analysis.coverLink">Ver cover e reações</a>
        <span class="pill pill--accent">${g.items.length} ${g.items.length === 1 ? 'análise' : 'análises'}</span>
      </div>
    </div>
    <div class="rx-grid">
      ${g.items.map((v, i) => analysisItem(v, i, g.song)).join('\n      ')}
    </div>
  </section>`).join('\n\n  ');

  return head('Análise vocal — maphrasquad', 'Análises vocais e técnicas dos covers da MAPHRA agrupadas por música: professores de canto, cantores de ópera e vocal coaches destrinchando cada técnica.') + `
${header('analysis', 'analises-list', 'nav.searchPhTech')}
<main class="analysis">
  <section class="analysis__hero">
    <h1 class="analysis__title fade-up" style="--d:.06s" data-i18n="analysis.title">Análise vocal</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="analysis__lead fade-up" style="--d:.18s" data-i18n="analysis.lead">Professores de canto, cantores de ópera e vocal coaches destrincham as técnicas vocais da MAPHRA música por música — drive, fry, belting, mix, ressonância e controle em cada cover.</p>
    <div class="analysis__stats fade-up" style="--d:.22s">
      <div class="stat"><b data-count-to="${all.length}">${all.length}</b><span data-i18n="analysis.stat.videos">Análises</span></div>
      <div class="stat"><b data-count-to="${groups.length}">${groups.length}</b><span data-i18n="analysis.stat.songs">Músicas</span></div>
      <div class="stat"><b data-live-sum="${all.map(v => v.id).join(',')}">${exactPt(totalViews)}</b><span data-i18n="analysis.stat.views">Visualizações</span></div>
      <div class="stat"><b data-yt-id="${sortedAll[0] ? sortedAll[0].id : ''}" data-views="${sortedAll[0] ? sortedAll[0].views : 0}" data-views-mode="exact">${exactPt(sortedAll[0] ? sortedAll[0].views : 0)}</b><span data-i18n="analysis.stat.top">Mais visto</span></div>
    </div>
    <nav class="analysis__toc fade-up" style="--d:.26s" aria-label="Músicas">
      ${tocHtml}
    </nav>
  </section>

  <div id="analises-list">
  ${groupsHtml}
  </div>
  <p class="empty" id="rx-empty" style="display:none" data-empty-for="analises-list" data-i18n="analysis.empty">Nenhuma análise encontrada para este filtro.</p>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/community.js?v=${V.community}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- reaction compilations: page module isolated from the main builder ---------- */
function compilationsPage() {
  return reactionCompilationsPage({ head, header, footer, videos: compilations })
    .replace('</head>', '<link rel="stylesheet" href="assets/reaction-compilations.css?v=' + V.compilationsCss + '" /></head>')
    .replace('<link rel="stylesheet" href="assets/reaction-compilations.css" />', '');
}

/* ---------- rankings da comunidade: analise tecnica, remix e mashup ---------- */
function rankingsPage() {
  const songOptions = [...data.songs]
    .sort((a, b) => String(a.title).localeCompare(String(b.title)))
    .map((s) => `<option value="${esc(s.key)}">${esc(s.title)}</option>`)
    .join('');
  return head('Rankings — maphrasquad', 'Rankings independentes de analises tecnicas, remixes e mashups da comunidade MAPHRA, avaliados de 1 a 5 estrelas.')
    .replace('</head>', '<link rel="stylesheet" href="assets/rankings.css?v=' + V.rankingsCss + '" /></head>')
    + header('rankings', null, null, { search: false }) + `
<main class="rankings">
  <section class="rankings-hero">
    <h1 data-i18n="rankings.title">Rankings da comunidade</h1>
    <p data-i18n="rankings.lead">Três rankings independentes — análise técnica, remix e mashup — avaliados de 1 a 5 estrelas por quem assiste. Posição e estrelas não somam pontos nem visualizações do YouTube.</p>
  </section>
  <div class="rankings-tabs" role="tablist" data-rankings-tabs>
    <button type="button" role="tab" data-kind="technical_analysis" class="is-active" data-i18n="rankings.tabAnalysis">Análises técnicas</button>
    <button type="button" role="tab" data-kind="remix" data-i18n="rankings.tabRemix">Remixes</button>
    <button type="button" role="tab" data-kind="mashup" data-i18n="rankings.tabMashup">Mashups</button>
  </div>
  <div class="rankings-filter">
    <select data-rankings-song aria-label="Filtrar por música" id="rankings-song">
      <option value="" data-i18n="rankings.allSongs">Todas as músicas</option>
      ${songOptions}
    </select>
  </div>
  <p class="rankings-status" data-rankings-status role="status" aria-live="polite"></p>
  <section class="rankings-list" data-rankings-list aria-live="polite"></section>
  <form class="rankings-form" data-rankings-form>
    <h2 data-i18n="rankings.submitTitle">Indicar um conteúdo</h2>
    <input name="title" maxlength="140" required placeholder="Título" aria-label="Título" data-i18n-placeholder="rankings.fieldTitle" />
    <input name="author" maxlength="60" required placeholder="Autoria / canal" aria-label="Autoria" data-i18n-placeholder="rankings.fieldAuthor" />
    <input name="url" type="url" maxlength="300" required placeholder="https://…" aria-label="Link" />
    <select name="songKeys" multiple size="6" aria-label="Músicas" data-rankings-songs>
      ${songOptions}
    </select>
    <p class="rankings-hint" data-i18n="rankings.songsHint">Opcional: marque as músicas que aparecem no vídeo (um mashup pode ter várias).</p>
    <button type="submit" data-i18n="rankings.submit">Enviar para o ranking</button>
  </form>
</main>` + footer()
    + '<script src="assets/app.js"></script><script src="assets/rankings.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}

/* ---------- redirect legado: analises-tecnicas.html -> analise-vocal.html ---------- */
function technicalAnalysisRedirect() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta http-equiv="refresh" content="0; url=analise-vocal.html" />
<link rel="icon" type="image/png" sizes="192x192" href="${FAVICON}" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="canonical" href="analise-vocal.html" />
<title>Análise vocal — maphrasquad</title>
</head>
<body>
<p>Redirecionando para <a href="analise-vocal.html">Análise vocal</a>...</p>
</body>
</html>`;
}

/* ---------- pagina: musicas para cover ---------- */
function suggestionsPage() {
  const artists = new Set(suggestions.map((s) => s.artist)).size;
  const genres = new Set(suggestions.flatMap((s) => s.tags || [])).size;
  return head('Músicas para cover — maphrasquad', 'Uma curadoria de músicas que combinam com a voz da MAPHRA: metalcore, alt rock e nu-metal com vocal clean e raspy no lugar certo.') + `
${header('suggest', 'sug-grid', 'nav.searchPhSug')}
<main class="sug-page">
  <section class="sug-hero">
    <h1 class="sug-hero__title fade-up" style="--d:.06s" data-i18n="sug.title">Melhores músicas para ela fazer cover</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="sug-hero__lead fade-up" style="--d:.18s" data-i18n="sug.lead">Uma curadoria de músicas que combinam com a voz da MAPHRA — do metalcore ao alt rock, com o vocal clean e o raspy no lugar certo, e faixas que ainda não foram cobertas.</p>
    <div class="sug-hero__stats fade-up" style="--d:.22s">
      <div class="stat"><b data-count-to="${suggestions.length}">${suggestions.length}</b><span data-i18n="sug.stat.songs">Músicas</span></div>
      <div class="stat"><b data-count-to="${artists}">${artists}</b><span data-i18n="sug.stat.artists">Artistas</span></div>
      <div class="stat"><b data-count-to="${genres}">${genres}</b><span data-i18n="sug.stat.genres">Tags</span></div>
    </div>
  </section>

  <section class="section" id="sugestoes">
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="sug.listTitle">Curadoria</span><span class="st-sub" data-i18n="sug.listSub">Músicas sugeridas para a MAPHRA cantar</span></h2>
      <div class="section__aside"><span class="pill pill--accent" data-i18n="sug.pill">Por onde começar</span></div>
    </div>
    <div class="sug-grid" id="sug-grid">
      ${suggestions.map(suggestionCard).join('\n      ')}
    </div>
    <p class="empty" id="sug-empty" style="display:none" data-empty-for="sug-grid" data-i18n="rx.empty">Nenhuma reação encontrada para este filtro.</p>
  </section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- pagina: biografia (wikipedia + tabela de covers + marcos) ---------- */
function bioPage() {
  const chronoSongs = [...data.songs].sort((a, b) => new Date(a.publish || 0) - new Date(b.publish || 0));
  const songRows = chronoSongs.map((s, idx) => {
    const thumb = 'assets/covers/' + esc(s.id) + '.jpg';
    return `        <tr>
          <td class="bio-table__num">${String(idx + 1).padStart(2, '0')}</td>
          <td>
            <a class="bio-table__song" href="${esc(s.key)}.html">
              <img src="${thumb}" alt="" loading="lazy" width="72" height="40" />
              <span><b>${esc(s.song)}</b><small>${esc(s.artist)}</small></span>
            </a>
          </td>
          <td><span data-date="${esc(s.publish || '')}">${esc(datePt(s.publish))}</span></td>
          <td class="bio-table__views"><span data-views="${s.views}" data-yt-id="${esc(s.id)}" data-views-mode="exact">${exactPt(s.views)}</span></td>
          <td class="bio-table__rx"><a href="${esc(s.key)}.html#reacoes">${exactPt(s.totalReactions)}</a></td>
        </tr>`;
  }).join('\n');

  const coverSumIds = chronoSongs.map((s) => s.id).join(',');

  return head('Biografia — maphrasquad', 'Biografia completa da MAPHRA baseada na Wikipédia, marcos históricos com ' + totals.songs + ' covers, tabela de lançamentos e visualizações, Kill or be Killed e o fim do Capítulo 1.') + `
${header('bio', '', '', { search: false })}
<main class="bio">
  <section class="bio__hero">
    <p class="bio__eyebrow fade-up" data-i18n="bio.eyebrow">Biografia · Wikipédia &amp; Marcos Históricos</p>
    <h1 class="bio__title fade-up" style="--d:.06s">MAPHRA</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="bio__lead fade-up" style="--d:.16s" data-i18n="bio.lead">A trajetória sem precedentes da vocalista que redefiniu o impacto de covers na era digital — da estreia silenciosa em 2025 ao topo da Billboard e aos maiores festivais do rock mundial.</p>

    <div class="bio__stats fade-up" style="--d:.22s">
      <div class="stat"><b data-count-to="${totals.songs}">${totals.songs}</b><span data-i18n="hero.stat.covers">Covers</span></div>
      <div class="stat"><b data-live-sum="${coverSumIds}">${exactPt(totalViews)}</b><span data-i18n="hero.stat.views">Visualizações</span></div>
      <div class="stat"><b data-count-to="${totals.reactions}">${exactPt(totals.reactions)}</b><span data-i18n="hero.stat.reactions">Reações</span></div>
    </div>
  </section>

  <article class="bio__body">
    <section class="bio__card bio__card--milestone reveal" id="patamar">
      <h2 class="bio__h2" data-i18n="bio.milestone.title">Um patamar nunca visto anteriormente</h2>
      <p data-i18n="bio.milestone.p1" data-i18n-html="1" data-i18n-num="n=${totals.songs};views=${totalViews};rx=${totals.reactions}">Com apenas <b>${totals.songs} covers</b> publicados, <b>${exactPt(totalViews)} visualizações</b> somadas nessas faixas (o canal no YouTube já passa de <b>111 milhões de views totais</b>) e <b>${exactPt(totals.reactions)} vídeos de reação</b> catalogados em nossa base, os números de MAPHRA levantam uma pergunta inevitável: algum outro artista já havia alcançado esse conjunto de marcas apenas com covers?</p>
      <p data-i18n="bio.milestone.p2" data-i18n-html="1" data-i18n-num="n=${totals.songs};rx=${totals.reactions}">Na história da indústria musical, bandas já consagradas chegaram às paradas com regravações isoladas — como <em>The Sound of Silence</em> (Disturbed) ou <em>Zombie</em> (Bad Wolves) — e criadores veteranos do YouTube acumularam grandes audiências após dezenas ou centenas de envios ao longo de muitos anos. Contudo, <b>nenhum artista independente com discografia exclusivamente baseada em apenas ${totals.songs} covers</b> e zero álbuns autorais havia combinado a soma de visualizações de todos os seus covers, mais de ${exactPt(totals.reactions)} reações registradas, semanas consecutivas no <b>#1 da Billboard Hot Hard Rock Songs</b> e estreia ao vivo em grandes festivais dividindo o palco com nomes como Bring Me the Horizon e Ice Nine Kills. Diante de todos esses indicadores reunidos, <b>ela chegou a um patamar nunca visto anteriormente</b>.</p>
    </section>

    <section class="bio__wiki" id="wikipedia">
      <div class="bio__wiki-head">
        <div>
          <span class="bio__tag" data-i18n="bio.wiki.badge">Enciclopédia</span>
          <h2 class="bio__h2" data-i18n="bio.wiki.title">Conteúdo da Wikipédia (en.wikipedia.org/wiki/Maphra)</h2>
        </div>
        <a class="pill pill--accent" href="https://en.wikipedia.org/wiki/Maphra" target="_blank" rel="noopener noreferrer" data-i18n="bio.wiki.sourceBtn">Ver artigo original ↗</a>
      </div>

      <div class="bio__wiki-grid">
        <div class="bio__wiki-main">
          <p data-i18n="bio.wiki.intro" data-i18n-html="1"><b>Maphra</b> (estilizada como <b>MAPHRA</b>) é uma cantora de música metal e pop. Contralto, ela é capaz de transicionar rapidamente entre vocais limpos e agressivos (<em>harsh vocals</em>). É mais conhecida por sua versão cover de <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon.<sup><a href="#ref-1">[1]</a></sup><sup><a href="#ref-2">[2]</a></sup> É representada pela <b>United Talent Agency</b>.<sup><a href="#ref-3">[3]</a></sup> Seu nome completo e seu histórico não foram revelados ao público.<sup><a href="#ref-4">[4]</a></sup></p>

          <h3 class="bio__h3" data-i18n="bio.wiki.histTitle">História</h3>
          <p data-i18n="bio.wiki.hist1" data-i18n-html="1">A primeira música publicada por Maphra foi um cover de <em>&ldquo;Lovely&rdquo;</em>, de Billie Eilish e Khalid, lançado em fevereiro de 2025.<sup><a href="#ref-5">[5]</a></sup></p>
          <p data-i18n="bio.wiki.hist2" data-i18n-html="1">Maphra teve sua grande projeção com um vídeo no YouTube no qual interpretou a música <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon.<sup><a href="#ref-6">[6]</a></sup> Sua versão alcançou mais de 38 milhões de visualizações no YouTube<sup><a href="#ref-7">[7]</a></sup> e atraiu a atenção de YouTubers como <b>The Charismatic Voice</b><sup><a href="#ref-8">[8]</a></sup> e <b>Anthony Vincent</b>.<sup><a href="#ref-9">[9]</a></sup> A faixa figurou em <b>primeiro ou segundo lugar na parada Billboard Hot Hard Rock Songs por nove semanas consecutivas</b>, algo incomum para um cover de rock.<sup><a href="#ref-2">[2]</a></sup><sup><a href="#ref-6">[6]</a></sup><sup><a href="#ref-10">[10]</a></sup> Sua interpretação de <em>&ldquo;Circle with Me&rdquo;</em>, do Spiritbox, também entrou nas paradas.<sup><a href="#ref-11">[11]</a></sup></p>
          <p data-i18n="bio.wiki.hist3" data-i18n-html="1">Após Maphra publicar um cover de <em>&ldquo;Silence&rdquo;</em>, do The Plot in You, o vocalista da banda, <b>Landon Tewers</b>, elogiou suas habilidades vocais, comentando que nem mesmo ele conseguia alcançar as notas agudas tão bem quanto Maphra.<sup><a href="#ref-1">[1]</a></sup></p>
          <p data-i18n="bio.wiki.hist4" data-i18n-html="1">Sua estreia ao vivo aconteceu em maio de 2026 no festival <b>Welcome to Rockville</b>, onde se apresentou com o <b>Ice Nine Kills</b>, substituindo as partes de Mckenna Grace na estreia ao vivo de sua canção <em>&ldquo;Twisting The Knife&rdquo;</em>.<sup><a href="#ref-12">[12]</a></sup> Uma semana depois, Maphra apresentou <em>&ldquo;Doomed&rdquo;</em> com o <b>Bring Me the Horizon</b> no <b>Sonic Temple</b>.<sup><a href="#ref-10">[10]</a></sup></p>
          <p data-i18n="bio.wiki.hist5" data-i18n-html="1">Até novembro de 2026, seu canal no YouTube já ultrapassava <b>111.000.000 de visualizações no total</b>.<sup><a href="#ref-13">[13]</a></sup> Até maio de 2026, sua versão cover de <em>&ldquo;Doomed&rdquo;</em> havia sido reproduzida mais de <b>19 milhões de vezes no Spotify</b>.<sup><a href="#ref-10">[10]</a></sup></p>

          <h3 class="bio__h3" data-i18n="bio.wiki.discTitle">Discografia — Singles (Wikipédia)</h3>
          <div class="bio-table-wrap">
            <table class="bio-table bio-table--compact">
              <caption class="bio-table__cap" data-i18n="bio.wiki.discCap">Lista de singles, com posições selecionadas nas paradas, ano de lançamento e nome do álbum</caption>
              <thead>
                <tr>
                  <th data-i18n="bio.wiki.colTitle">Título</th>
                  <th data-i18n="bio.wiki.colYear">Ano</th>
                  <th data-i18n="bio.wiki.colPeak" data-i18n-html="1">US Hard Rock (Billboard)<sup><a href="#ref-14">[14]</a></sup></th>
                  <th data-i18n="bio.wiki.colAlbum">Álbum</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>&ldquo;Lovely&rdquo;</b> <small>(re-imagined)</small></td>
                  <td>2025</td>
                  <td>—</td>
                  <td rowspan="3" data-i18n="bio.wiki.nonAlbum">Singles sem álbum (Non-album singles)</td>
                </tr>
                <tr>
                  <td><b>&ldquo;Doomed&rdquo;</b></td>
                  <td>2026</td>
                  <td class="bio-peak">1</td>
                </tr>
                <tr>
                  <td><b>&ldquo;Circle with Me&rdquo;</b></td>
                  <td>2026</td>
                  <td class="bio-peak">5</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 class="bio__h3" data-i18n="bio.wiki.extTitle">Links externos</h3>
          <ul class="bio__ext-list">
            <li><a href="https://www.instagram.com/maphramusic" target="_blank" rel="noopener noreferrer" data-i18n="bio.wiki.extIg">Maphra no Instagram (@maphramusic)</a></li>
            <li><a href="https://www.youtube.com/@MaphraMusic" target="_blank" rel="noopener noreferrer" data-i18n="bio.wiki.extYt">Canal da Maphra no YouTube (@MaphraMusic)</a></li>
          </ul>
        </div>

        <aside class="bio__infobox" aria-label="Resumo enciclopédico">
          <div class="bio__infobox-head">
            <strong>MAPHRA</strong>
            <span data-i18n="bio.info.sub">Artista Musical · Metal &amp; Pop</span>
          </div>
          <figure class="bio__infobox-figure">
            <img class="bio__infobox-img" src="assets/maphra-sonic-temple.jpg?v=${V.wikiPhoto}" alt="Maphra performing with Bring Me The Horizon at Sonic Temple 2026" width="500" height="667" />
            <figcaption class="bio__infobox-cap" data-i18n="bio.info.cap">Maphra se apresentando com Bring Me The Horizon no Sonic Temple 2026.</figcaption>
          </figure>
          <dl class="bio__dl">
            <div><dt data-i18n="bio.info.kGenres">Gêneros</dt><dd data-i18n="bio.info.vGenres">Metal · pop</dd></div>
            <div><dt data-i18n="bio.info.kVoice">Registro vocal</dt><dd data-i18n="bio.info.vVoice">Contralto (clean &amp; harsh vocals)</dd></div>
            <div><dt data-i18n="bio.info.kInstr">Instrumento</dt><dd data-i18n="bio.info.vInstr">Vocais</dd></div>
            <div><dt data-i18n="bio.info.kYears">Anos em atividade</dt><dd data-i18n="bio.info.vYears">2025–presente</dd></div>
            <div><dt data-i18n="bio.info.kAgency">Representação</dt><dd>United Talent Agency (UTA)</dd></div>
            <div><dt data-i18n="bio.info.kIdentity">Identidade</dt><dd data-i18n="bio.info.vIdentity">Nome civil e origem mantidos em sigilo</dd></div>
          </dl>
          <div class="bio__infobox-links">
            <a href="https://www.youtube.com/@MaphraMusic" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://www.instagram.com/maphramusic" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://en.wikipedia.org/wiki/Maphra" target="_blank" rel="noopener noreferrer">Wikipedia</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="bio__covers" id="covers">
      <div class="bio__wiki-head">
        <div>
          <span class="bio__tag" data-i18n="bio.covers.badge">Catálogo Completo</span>
          <h2 class="bio__h2" data-i18n="bio.covers.title">Todos os Covers — Lançamento e Visualizações</h2>
          <p class="bio__sub" data-i18n="bio.covers.sub">Dados oficiais coletados pelo sistema (os mesmos exibidos nas páginas de reações e de cada cover), em ordem cronológica de lançamento.</p>
        </div>
      </div>

      <div class="bio-table-wrap">
        <table class="bio-table">
          <thead>
            <tr>
              <th>#</th>
              <th data-i18n="bio.covers.colCover">Cover</th>
              <th data-i18n="bio.covers.colDate">Data de lançamento</th>
              <th class="bio-table__views" data-i18n="bio.covers.colViews">Visualizações</th>
              <th class="bio-table__rx" data-i18n="bio.covers.colRx">Reações</th>
            </tr>
          </thead>
          <tbody>
${songRows}
          </tbody>
          <tfoot>
            <tr>
              <td>—</td>
              <td><b data-i18n="bio.covers.totalLabel" data-i18n-num="n=${totals.songs}">Total nos ${totals.songs} covers</b></td>
              <td data-i18n="bio.covers.period">Ago 2025 — Nov 2026</td>
              <td class="bio-table__views"><b data-live-sum="${coverSumIds}">${exactPt(totalViews)}</b></td>
              <td class="bio-table__rx"><b>${exactPt(totals.reactions)}</b></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>

    <section class="bio__card reveal" id="kill-or-be-killed">
      <span class="bio__tag" data-i18n="bio.jutes.badge">Penúltimo Cover</span>
      <h2 class="bio__h2" data-i18n="bio.jutes.title">Jutes - Kill or be Killed (MAPHRA Vocal Cover)</h2>
      <p data-i18n="bio.jutes.p1" data-i18n-html="1">O penúltimo cover lançado pela artista — <a href="kill-or-be-killed.html"><b>Jutes - Kill or be Killed (MAPHRA Vocal Cover)</b></a> — alcançou cerca de <b>8,8 milhões de visualizações</b>, superando em mais de cinco vezes o <a href="https://www.youtube.com/watch?v=Pov20hzD6v4" target="_blank" rel="noopener noreferrer"><b>vídeo original oficial de Jutes</b></a>, lançado há aproximadamente 1 ano e que soma cerca de <b>1,7 milhão de visualizações</b>.</p>
      <p data-i18n="bio.jutes.p2" data-i18n-html="1">O impacto foi tão grande que o próprio <b>Jutes comentou em uma rede social da MAPHRA afirmando que agora aquela música era dela</b> — um reconhecimento raro vindo diretamente do autor da faixa original.</p>
    </section>

    <section class="bio__card reveal" id="chapter-1">
      <span class="bio__tag" data-i18n="bio.last.badge">Último Cover &amp; Horizonte 2027</span>
      <h2 class="bio__h2" data-i18n="bio.last.title">Take Me Back To Eden — O Fim do Capítulo 1</h2>
      <p data-i18n="bio.last.p1" data-i18n-html="1">Em seu último lançamento até aqui, o cover de <a href="https://www.youtube.com/watch?v=ILR4LQiLDE4" target="_blank" rel="noopener noreferrer"><b>Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)</b></a> (<a href="take-me-back-to-eden.html">ver página do cover e reações</a>), uma mensagem exibida ao final do vídeo anuncia o <b>encerramento do Capítulo 1</b>.</p>
      <p data-i18n="bio.last.p2" data-i18n-html="1">Tudo indica que esse desfecho do Capítulo 1 deve decretar o fim do ciclo exclusivo de lançamentos de covers e abrir caminho para que, em <b>2027</b>, sejam finalmente atendidas as preces da maioria dos criadores de conteúdo que reagiram aos seus vídeos e desejaram ouvir <b>algo autoral dela</b>.</p>
    </section>

    <blockquote class="vision__quote bio__closing-quote reveal" data-i18n="bio.closingQuote">Estamos testemunhando a jornada e ascenção de uma futura estrela da música</blockquote>

    <section class="bio__refs reveal" id="referencias">
      <h3 class="bio__h3" data-i18n="bio.refs.title">Referências (Wikipédia)</h3>
      <ol class="bio__ref-list">
        <li id="ref-1"><a href="https://kulturnews.de/youtube-phaenomen-maphra-mischt-die-metal-szene-auf/" target="_blank" rel="noopener noreferrer">Schumacher, Louisa (30 abr. 2026). &ldquo;YouTube-Phänomen Maphra mischt die Metal-Szene auf&rdquo;. <em>kulturnews.de</em>.</a></li>
        <li id="ref-2"><a href="https://www.kerrang.com/bring-me-the-horizon-doomed-maphra-vocal-cover-billboard-hot-hard-rock-songs-chart-number-one" target="_blank" rel="noopener noreferrer">Garner, Emily (25 mar. 2026). &ldquo;Maphra's viral BMTH cover is Number One in Billboard's Hot Hard Rock...&rdquo;. <em>Kerrang!</em>.</a></li>
        <li id="ref-3"><a href="https://www.unitedtalent.com/talent/music/maphra" target="_blank" rel="noopener noreferrer">&ldquo;Maphra&rdquo;. <em>United Talent Agency</em>.</a></li>
        <li id="ref-4"><a href="https://web.de/magazine/unterhaltung/internet/hype-metal-saengerin-ki-42039092" target="_blank" rel="noopener noreferrer">Stüwe, Christian (3 abr. 2026). &ldquo;Hype um Metal-Sängerin: Gibt es sie wirklich oder ist es eine KI?&rdquo;. <em>web.de magazine</em>.</a></li>
        <li id="ref-5"><a href="https://www.youtube.com/watch?v=BT0uWJEvOwc" target="_blank" rel="noopener noreferrer">Maphra - Topic (13 fev. 2025). <em>lovely (re-imagined)</em> — via YouTube.</a></li>
        <li id="ref-6"><a href="https://www.allmusic.com/artist/maphra-mn0005010370" target="_blank" rel="noopener noreferrer">Monger, James Christopher. &ldquo;Maphra Songs, Albums, Reviews, Bio &amp; More&rdquo;. <em>AllMusic</em>.</a></li>
        <li id="ref-7"><a href="https://www.youtube.com/watch?v=r6L-GUOAhGo" target="_blank" rel="noopener noreferrer">MAPHRA (31 jan. 2026). <em>Bring Me The Horizon - Doomed (MAPHRA Vocal Cover)</em> — via YouTube.</a></li>
        <li id="ref-8"><a href="https://www.youtube.com/watch?v=2VdFthHwlyU" target="_blank" rel="noopener noreferrer">The Charismatic Voice (2 mar. 2026). <em>Well, That's Freaking GOOD. Vocal ANALYSIS of Maphra's Bring Me The Horizon &ldquo;Doomed&rdquo; Cover</em> — via YouTube.</a></li>
        <li id="ref-9"><a href="https://www.youtube.com/watch?v=0g4j5OlRJA4" target="_blank" rel="noopener noreferrer">Anthony Vincent (25 fev. 2026). <em>Her voice is INSANE (First Time Hearing MAPHRA)</em> — via YouTube.</a></li>
        <li id="ref-10"><a href="https://rocksound.tv/news/watch-bring-me-the-horizon-bring-out-maphra-for-doomed-at-sonic-temple" target="_blank" rel="noopener noreferrer">Rogers, Jack (18 mai. 2026). &ldquo;Watch: Bring Me The Horizon Bring Out Maphra For 'Doomed' At Sonic Temple&rdquo;. <em>Rock Sound</em>.</a></li>
        <li id="ref-11"><a href="https://www.kerrang.com/watch-bring-me-the-horizon-duet-with-maphra-on-doomed-at-sonic-temple" target="_blank" rel="noopener noreferrer">Wilkes, Emily (18 mai. 2026). &ldquo;Watch Bring Me The Horizon duet with Maphra on Doomed at Sonic Temple&rdquo;. <em>Kerrang!</em>.</a></li>
        <li id="ref-12"><a href="https://bluntmag.com.au/music/ice-nine-kills-twisting-the-knife-live-maphra/" target="_blank" rel="noopener noreferrer">Tepper, Ned (12 mai. 2026). &ldquo;Ice Nine Kills Bring Viral Newcomer Maphra Onstage For Live Debut Of 'Twisting The Knife'&rdquo;. <em>Blunt Magazine</em>.</a></li>
        <li id="ref-13"><a href="https://www.youtube.com/channel/UCaUbhZHASlYW9TlrKt1rLYg" target="_blank" rel="noopener noreferrer">&ldquo;Maphra&rdquo; — canal oficial via YouTube.</a></li>
        <li id="ref-14">Posições na US Hot Hard Rock Songs: <a href="https://www.billboard.com/pro/maphra-bring-me-the-horizon-cover-hot-hard-rock-songs-chart/" target="_blank" rel="noopener noreferrer">Rutherford, Kevin (26 mar. 2026). &ldquo;Maphra's Bring Me the Horizon Cover Rules Hot Hard Rock Songs Chart&rdquo;. <em>Billboard</em></a>; e <a href="https://www.billboard.com/wp-content/uploads/2026/05/artistindex_0530.pdf" target="_blank" rel="noopener noreferrer">&ldquo;Artist Index&rdquo; (PDF). <em>Billboard</em> (30 mai. 2026)</a>.</li>
      </ol>
    </section>
  </article>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- photo gallery albums (images/gallery/<album-name>) ---------- */
const GALLERY_SRC_DIR = join(ROOT, 'images', 'gallery');
const galleryAlbums = existsSync(GALLERY_SRC_DIR)
  ? readdirSync(GALLERY_SRC_DIR, { withFileTypes: true }).filter((entry) => entry.isDirectory())
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))
      .map((entry) => {
        const albumId = entry.name;
        const photos = readdirSync(join(GALLERY_SRC_DIR, albumId))
          .filter((f) => /\.(webp|jpe?g|png)$/i.test(f))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
          .map((f) => ({ id: albumId + '/' + f, src: 'assets/gallery/' + encodeURIComponent(albumId) + '/' + encodeURIComponent(f) }));
        return { id: albumId, title: albumId.replace(/[-_]+/g, ' '), photos };
      }).filter((album) => album.photos.length > 0)
  : [];
const galleryPhotos = galleryAlbums.flatMap((album) => album.photos);
const galleryTagMapPath = join(ROOT, 'data', 'gallery-tags.json');
const galleryTagMap = existsSync(galleryTagMapPath) ? JSON.parse(readFileSync(galleryTagMapPath, 'utf8')) : {};
const galleryMetaPath = join(ROOT, 'data', 'gallery.json');
const galleryMeta = existsSync(galleryMetaPath) ? JSON.parse(readFileSync(galleryMetaPath, 'utf8')) : {};
for (let i = galleryAlbums.length - 1; i >= 0; i -= 1) {
  const album = galleryAlbums[i];
  album.photos = album.photos
    .map((photo) => applyPhotoMetadata({ ...photo, albumId: album.id }, { tags: galleryTagMap, metadata: galleryMeta }))
    .filter(Boolean)
    .map((photo) => ({ ...photo, tags: Array.from(new Set([...(photo.tags || []), 'MAPHRA', 'Gallery'])) }));
  if (!album.photos.length) galleryAlbums.splice(i, 1);
}
const blogSearchPosts = blogArticles.map((p) => ({
  type: 'Blog', title: p.title, description: p.excerpt, content: p.body,
  tags: p.tags || [], url: 'blog.html?article=' + encodeURIComponent(p.slug)
}));
const gallerySearchPosts = galleryPhotos.map((p) => {
  const album = galleryAlbums.find((a) => a.id === p.id.split('/')[0]);
  const tags = p.tags || Array.from(new Set([...(galleryTagMap[p.id] || galleryTagMap[album ? album.id : ''] || []), 'MAPHRA', 'Gallery']));
  return { type: 'Gallery', title: p.id.split('/').pop(), description: album ? album.title : 'Gallery photo',
    content: p.id, tags, url: 'galeria.html?foto=' + encodeURIComponent(p.id) };
});
const songSearchPosts = data.songs.flatMap((song) => [
  { type: 'Cover', title: song.title, description: song.artist + ' · ' + exactPt(song.totalReactions) + ' reactions',
    content: song.song + ' ' + song.artist, tags: ['MAPHRA', 'Cover', 'VocalCover', song.artist], url: song.key + '.html' },
  ...(song.reactions || []).map((rx) => ({ type: 'Reaction', title: rx.title || rx.channel || 'YouTube reaction',
    description: song.title, content: [rx.title, rx.channel, rx.description].join(' '),
    tags: ['MAPHRA', 'Reaction', song.song], url: song.key + '.html#reacoes' }))
]);
const demoSearchPath = join(ROOT, 'data', 'demo-search-content.json');
const demoSearch = existsSync(demoSearchPath) ? JSON.parse(readFileSync(demoSearchPath, 'utf8')) : [];
const universalSearchIndex = [...blogSearchPosts, ...gallerySearchPosts, ...songSearchPosts, ...demoSearch];

function galleryPage() {
  return head('Galeria — maphrasquad', 'Galeria de fotos da MAPHRA.') + `
${header('gallery', '', '', { search: true })}
<main class="gal-page">
  <div class="gal-albums" id="gal-albums"></div>
  <div class="gal-album-view" id="gal-album-view" hidden>
    <button class="gal-back" id="gal-back" type="button">← <span data-i18n="gallery.back">All albums</span></button>
    <h1 class="gal-album-title" id="gal-album-title"></h1>
    <div class="gal-grid" id="gal-grid"></div>
  </div>
</main>
<div class="gal-lightbox" id="gal-lightbox" hidden role="dialog" aria-modal="true" aria-label="Galeria">
  <button type="button" class="gal-lb__close" data-gal-close aria-label="Fechar">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
  </button>
  <button type="button" class="gal-lb__nav gal-lb__nav--prev" data-gal-prev aria-label="Anterior">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 5l-7 7 7 7"/></svg>
  </button>
  <figure class="gal-lb__frame">
    <img id="gal-lb-img" alt="" />
    <div class="gal-lb__foot" id="gal-lb-foot"></div>
  </figure>
  <button type="button" class="gal-lb__nav gal-lb__nav--next" data-gal-next aria-label="Próxima">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5l7 7-7 7"/></svg>
  </button>
</div>
${footer()}
<script type="application/json" id="gallery-data">${JSON.stringify({ albums: galleryAlbums })}</script>
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/gallery.js?v=${V.galleryJs}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/**
 * `head()` usa caminhos relativos (`assets/...`), que quebram em `/blog/` e
 * `/blog/<slug>/`. As paginas do blog trocam tudo para `/assets/...`.
 */
function absoluteAssets(html) {
  return html
    .replace(/(href|src)="assets\//g, '$1="/assets/')
    .replace(/(href|src)="favicons?\//g, '$1="/');
}

const BLOG_SITE_NAV = `<a href="https://maphrasquad-fan.club/galeria/" data-i18n="nav.gallery">Galeria</a><a href="/blog/" class="is-active" data-i18n="nav.blog">Blog</a><a href="/app/forum/" data-i18n="nav.forum">Fórum</a>`;

/**
 * Markdown do blog no mesmo subconjunto do `blog.js`: titulos 1..3, listas
 * `-`/`*`/`1.`, citacao e paragrafos, sempre sobre `esc()`.
 */
function blogMarkdown(src) {
  const out = [];
  let paragraph = [];
  let list = '';
  const inline = (text) => esc(text)
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const flushP = () => { if (paragraph.length) { out.push('<p>' + paragraph.map(inline).join(' ') + '</p>'); paragraph = []; } };
  const flushL = () => { if (list) { out.push('</' + list + '>'); list = ''; } };
  for (const line of String(src).split(/\r?\n/)) {
    const t = line.trim();
    if (!t) { flushP(); flushL(); continue; }
    const h = t.match(/^(#{1,3})\s+(.+)$/);
    if (h) { flushP(); flushL(); const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); continue; }
    const ul = t.match(/^[-*]\s+(.+)$/);
    const ol = t.match(/^\d+\.\s+(.+)$/);
    if (ul || ol) {
      flushP();
      const tag = ul ? 'ul' : 'ol';
      if (list !== tag) { flushL(); list = tag; out.push('<' + tag + '>'); }
      out.push('<li>' + inline((ul || ol)[1]) + '</li>');
      continue;
    }
    if (t.charAt(0) === '>') { flushP(); flushL(); out.push('<blockquote>' + inline(t.replace(/^>\s?/, '')) + '</blockquote>'); continue; }
    flushL();
    paragraph.push(t);
  }
  flushP(); flushL();
  return out.join('\n');
}

/** Rota publica do artigo: a mesma do app React (`/blog/<slug>/`, `/blog/en/<slug>/`). */
// Uma lista so em `/blog/`; o idioma do artigo aparece na propria pagina, via
// `/blog/<slug>/` (PT) e `/blog/<slug>-en/` (EN), sem uma pasta `en/`.
const blogPath = (a) => `/blog/${a.language === 'en' ? `${a.slug}-en` : a.slug}/`;

/**
 * Blog `/blog/` — pagina gerada com os artigos JA no HTML (o `blog.js` da
 * versao antiga desenhava tudo no navegador e repetia um hero "Blog" antes da
 * lista). Aqui nao existe secao inicial: a pagina comeca nos posts, com a
 * mesma identidade do forum (cards, titulo em `--font-display`, texto do corpo).
 */
function blogPage(lang) {
  const pt = lang !== 'en';
  const rows = blogArticles.filter((a) => a.language === (pt ? 'pt-BR' : 'en')).sort((a, b) => b.date.localeCompare(a.date));
  const cards = rows.length
    ? rows.map((a) => `<li class="blog-card">
    <p class="blog-date">${esc(a.date ? dateLocale(a.date, pt) : '')}</p>
    <h2><a href="${blogPath(a)}">${esc(a.title)}</a></h2>
    <p class="blog-excerpt">${esc(a.excerpt)}</p>
    <div class="blog-card__foot">${(a.tags || []).map((t) => `<span>#${esc(t)}</span>`).join('')}<a class="blog-read" href="${blogPath(a)}">${pt ? 'Ler artigo' : 'Read article'} →</a></div>
  </li>`).join('\n')
    : `<li class="blog-empty">${pt ? 'Ainda não há artigos publicados.' : 'No articles published yet.'}</li>`;

  return absoluteAssets(`${head(pt ? 'Blog — MAPHRA SQUAD' : 'Blog — MAPHRA SQUAD (EN)', pt ? 'Artigos, histórias e análises da comunidade MAPHRA SQUAD.' : 'Articles, stories and analyses from the MAPHRA SQUAD community.', undefined, undefined, undefined, pt ? 'pt-BR' : 'en')}
<header class="site-header"><a class="brand" href="index.html" aria-label="maphrasquad"><picture class="brand__logo"><img src="assets/logo-mark-thrash-flat.png?v=${V.logoMark}" alt="maphrasquad" width="1919" height="488" /></picture><span class="brand__wordmark" aria-hidden="true">maphrasquad</span></a><nav class="nav">${BLOG_SITE_NAV}</nav><div class="header-right"><div class="search"><input type="search" id="q" placeholder="Buscar tudo ou #hashtag..." data-i18n-placeholder="search.all" aria-label="Universal search" autocomplete="off" /></div><div class="lang-toggle" role="group" aria-label="Alternar idioma"><button type="button" data-lang="pt" aria-label="Português">PT</button><button type="button" data-lang="en" aria-label="English">EN</button></div></div></header>
<main class="blog-page blog-page--list">
  <ul class="blog-list">
${cards}
  </ul>
</main>
<script src="assets/app.js?v=${V.app}"></script>
<script defer src="assets/universal-search.js?v=${V.searchJs}"></script>
<script src="assets/blog-lite.js?v=${V.blogLiteJs}"></script>
</body></html>`);
}

/**
 * Pagina do artigo: conteudo no HTML (SEO e leitura sem JS). Like, notas e
 * comentarios continuam vindo da API (`/api/community`, `/api/hearts`,
 * `/api/ratings`, `/api/comments`) pelo `blog-lite.js`.
 */
function blogArticlePage(a) {
  const pt = a.language !== 'en';
  const tags = (a.tags || []).map((t) => `#${esc(t)}`).join(' ');
  const ptFile = blogArticles.find((x) => x.slug === a.slug && x.language === 'pt-BR');
  const enFile = blogArticles.find((x) => x.slug === a.slug && x.language === 'en');
  const alternates = [ptFile ? `<link rel="alternate" hreflang="pt-BR" href="${'https://maphrasquad-fan.club' + blogPath(ptFile)}" />` : '',
    enFile ? `<link rel="alternate" hreflang="en" href="${'https://maphrasquad-fan.club' + blogPath(enFile)}" />` : ''].join('');

  return absoluteAssets(`${head(esc(a.title), esc(a.excerpt), undefined, undefined, undefined, pt ? 'pt-BR' : 'en').replace('</head>', `${alternates}<link rel="canonical" href="https://maphrasquad-fan.club${blogPath(a)}" /></head>`)}
<header class="site-header"><a class="brand" href="index.html" aria-label="maphrasquad"><picture class="brand__logo"><img src="assets/logo-mark-thrash-flat.png?v=${V.logoMark}" alt="maphrasquad" width="1919" height="488" /></picture><span class="brand__wordmark" aria-hidden="true">maphrasquad</span></a><nav class="nav">${BLOG_SITE_NAV}</nav><div class="header-right"><div class="search"><input type="search" id="q" placeholder="Buscar tudo ou #hashtag..." data-i18n-placeholder="search.all" aria-label="Universal search" autocomplete="off" /></div><div class="lang-toggle" role="group" aria-label="Alternar idioma"><button type="button" data-lang="pt" aria-label="Português">PT</button><button type="button" data-lang="en" aria-label="English">EN</button></div></div></header>
<main class="blog-page blog-page--article">
  <article class="blog-article" data-blog-article="${esc(a.slug)}">
    <a class="blog-back" href="/blog/">← ${pt ? 'Todos os artigos' : 'All articles'}</a>
    <p class="blog-date">${esc(a.date ? dateLocale(a.date, pt) : '')}</p>
    <h1>${esc(a.title)}</h1>
    <p class="blog-excerpt">${esc(a.excerpt)}</p>
    <div class="blog-content">${blogMarkdown(a.body)}</div>
    ${tags && !/#[A-Za-z0-9_-]+/.test(a.body.split('\n').filter(Boolean).pop() || '') ? `<p class="blog-tags">${tags}</p>` : ''}
    <section class="blog-actions">
      <button class="blog-action" type="button" data-blog-like aria-pressed="false">♡ ${pt ? 'Gostei' : 'Like'} <b data-blog-like-count>0</b></button>
      <div class="blog-rating"><span>${pt ? 'Avalie este artigo' : 'Rate this article'}</span><div class="blog-stars">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-blog-rating="${n}" aria-label="${n} ${pt ? 'estrelas' : 'stars'}">★</button>`).join('')}</div><small data-blog-rating-summary>—</small></div>
      <a class="blog-action" href="${blogPath(a)}" data-blog-share>↗ ${pt ? 'Compartilhar' : 'Share'}</a>
    </section>
    <section class="blog-comments">
      <h2>${pt ? 'Comentários' : 'Comments'}</h2>
      <form data-blog-comment>
        <input name="author" maxlength="24" autocomplete="nickname" placeholder="${pt ? 'Seu nome (necessário sem login)' : 'Your name (required when signed out)'}" />
        <textarea name="body" maxlength="600" required placeholder="${pt ? 'Escreva seu comentário...' : 'Write your comment...'}"></textarea>
        <button type="submit">${pt ? 'Comentar' : 'Post comment'}</button>
      </form>
      <div data-blog-comments></div>
    </section>
  </article>
</main>
<script src="assets/app.js?v=${V.app}"></script>
<script defer src="assets/universal-search.js?v=${V.searchJs}"></script>
<script src="assets/blog-lite.js?v=${V.blogLiteJs}"></script>
</body></html>`);
}

function searchPage() {
  return head('Universal Search — MAPHRA SQUAD', 'Search posts, photos, covers, reactions, and blog articles by text or hashtag.') + `
${header('', '', '', { search: true })}
<main class="blog-page"><p class="bio__tag">MAPHRA SQUAD</p><h1 class="blog-heading">Universal Search</h1><p>Search by text or hashtag, for example <b>#MAPHRA</b>, <b>#Doomed</b>, or <b>#VocalCover</b>.</p><div id="search-page-results"></div></main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script></body></html>`;
}

function forumPage() {
  // O fórum agora é React (`/app/forum/`). Este arquivo só existe para os
  // links antigos (`forum.html`) não quebrarem: redireciona para a rota do app.
  return `<!DOCTYPE html>
<html lang="en" data-theme="thrash">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>Fórum — MAPHRA SQUAD</title>
<meta name="robots" content="noindex, follow" />
<meta http-equiv="refresh" content="0; url=/app/forum/" />
<link rel="canonical" href="/app/forum/" />
<link rel="stylesheet" href="assets/styles.css?v=${V.css}" />
<script>location.replace('/app/forum/' + location.search + location.hash);</script>
</head>
<body>
<main class="blog-page">
<p class="bio__tag">MAPHRA SQUAD</p>
<h1 class="blog-heading">Fórum</h1>
<p>O fórum agora faz parte do app: <a href="/app/forum/">abrir o fórum</a>.</p>
</main>
</body>
</html>`;
}

function officialUpdatesPage() {
  return head('Novidades oficiais — MAPHRA SQUAD', 'Publicações públicas dos canais oficiais da MAPHRA em um só lugar.')
    .replace('</head>', '<link rel="stylesheet" href="assets/official-updates.css?v=' + V.officialUpdatesCss + '" /></head>') + `
${header('updates', '', '', { search: false })}
<main class="official-page">
  <p class="bio__tag">MAPHRA SQUAD</p>
  <h1 class="blog-heading">Novidades oficiais / Official updates</h1>
  <p class="official-page__intro">Publicações públicas dos canais oficiais da MAPHRA, reunidas em um único feed. / Public posts from MAPHRA's official channels, gathered in one feed.</p>
  <p id="official-updates-status" class="official-page__status" role="status" aria-live="polite">Carregando… / Loading…</p>
  <button id="official-updates-retry" type="button" hidden>Tentar novamente / Try again</button>
  <section id="official-updates-feed" class="official-feed" aria-label="Novidades oficiais / Official updates"></section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/official-updates.js?v=${V.officialUpdatesJs}"></script>
</body></html>`;
}

/* ---------- write ---------- */
if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'covers'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'gallery'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'vendor'), { recursive: true });

writeFileSync(join(OUT, 'index.html'), indexHtml);
writeFileSync(join(OUT, 'galeria.html'), galleryPage());
writeFileSync(join(OUT, 'biografia.html'), bioPage());
writeFileSync(join(OUT, 'visao.html'), visionPage());
writeFileSync(join(OUT, 'analise-vocal.html'), analysisPage());
writeFileSync(join(OUT, 'analises-tecnicas.html'), technicalAnalysisRedirect());
writeFileSync(join(OUT, 'musicas-para-cover.html'), suggestionsPage());
writeFileSync(join(OUT, 'reaction-compilations.html'), compilationsPage());
writeFileSync(join(OUT, 'blog.html'), blogPage('pt'));
mkdirSync(join(OUT, 'blog'), { recursive: true });
writeFileSync(join(OUT, 'blog', 'index.html'), blogPage('pt'));
// artigo: /blog/<slug>/ (PT) e /blog/<slug>-en/ (EN); a lista e uma so, /blog/
for (const a of blogArticles) {
  const dir = join(OUT, 'blog', blogPath(a).split('/')[2]);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), blogArticlePage(a));
}
writeFileSync(join(OUT, 'blog-articles.json'), JSON.stringify(blogArticles));
writeFileSync(join(OUT, 'buscar.html'), searchPage());
writeFileSync(join(OUT, 'novidades.html'), officialUpdatesPage());
writeFileSync(join(OUT, 'forum.html'), forumPage());
writeFileSync(join(OUT, 'rankings.html'), rankingsPage());
writeFileSync(join(OUT, 'desafios.html'), challengesPage({ head, header, footer, hubCss: V.hubCss }));
writeFileSync(join(OUT, 'convites.html'), invitesPage({ head, header, footer, hubCss: V.hubCss }));
writeFileSync(join(OUT, 'maphra-like.html'), officialLikesPage({ head, header, footer, hubCss: V.hubCss }));
mkdirSync(join(OUT, 'MaphraGrowthz'), { recursive: true });
copyFileSync(join(ROOT, 'src', 'MaphraGrowthz', 'Index.html'), join(OUT, 'MaphraGrowthz', 'Index.html'));
// Favicons na raiz: as paginas do app React e as legadas pedem /favicon*.png e
// /favicon.ico. Sem os arquivos aqui o servidor cai no fallback HTML e a aba
// do navegador fica com o icone generico (era o caso de /conta/).
for (const favicon of ['favicon-32.png', 'favicon-192.png', 'apple-touch-icon.png', 'favicon.ico', 'favicon-bg.png']) {
  const origem = join(ROOT, 'web', 'public', favicon);
  if (existsSync(origem)) copyFileSync(origem, join(OUT, favicon));
}
writeFileSync(join(OUT, 'assets', 'search-index.json'), JSON.stringify(universalSearchIndex).replace(/</g, '\\u003c'));
for (const s of data.songs) writeFileSync(join(OUT, s.key + '.html'), watchPage(s));

copyFileSync(join(ROOT, 'src', 'assets', 'styles.css'), join(OUT, 'assets', 'styles.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'reaction-compilations.css'), join(OUT, 'assets', 'reaction-compilations.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'blog.js'), join(OUT, 'assets', 'blog.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'blog.css'), join(OUT, 'assets', 'blog.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'blog-lite.js'), join(OUT, 'assets', 'blog-lite.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'universal-search.js'), join(OUT, 'assets', 'universal-search.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'official-updates.js'), join(OUT, 'assets', 'official-updates.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'official-updates.css'), join(OUT, 'assets', 'official-updates.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'forum.js'), join(OUT, 'assets', 'forum.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'forum.css'), join(OUT, 'assets', 'forum.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'rankings.js'), join(OUT, 'assets', 'rankings.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'rankings.css'), join(OUT, 'assets', 'rankings.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'hub.css'), join(OUT, 'assets', 'hub.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'challenges.js'), join(OUT, 'assets', 'challenges.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'invites.js'), join(OUT, 'assets', 'invites.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'maphra-like.js'), join(OUT, 'assets', 'maphra-like.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'app.js'), join(OUT, 'assets', 'app.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'carousel.js'), join(OUT, 'assets', 'carousel.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'embers.js'), join(OUT, 'assets', 'embers.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'favorites.js'), join(OUT, 'assets', 'favorites.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'community.js'), join(OUT, 'assets', 'community.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'live-views.js'), join(OUT, 'assets', 'live-views.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'track.js'), join(OUT, 'assets', 'track.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'conta.js'), join(OUT, 'assets', 'conta.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'conta.css'), join(OUT, 'assets', 'conta.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil.js'), join(OUT, 'assets', 'perfil.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil.css'), join(OUT, 'assets', 'perfil.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil-public.js'), join(OUT, 'assets', 'perfil-public.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'account.css'), join(OUT, 'assets', 'account.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'country-select.js'), join(OUT, 'assets', 'country-select.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'alias.js'), join(OUT, 'assets', 'alias.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'timeline.js'), join(OUT, 'assets', 'timeline.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'social.js'), join(OUT, 'assets', 'social.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'share.js'), join(OUT, 'assets', 'share.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'gallery.js'), join(OUT, 'assets', 'gallery.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'brazil-flag.png'), join(OUT, 'assets', 'brazil-flag.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'eua-flag.png'), join(OUT, 'assets', 'eua-flag.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'maphra-sonic-temple.jpg'), join(OUT, 'assets', 'maphra-sonic-temple.jpg'));

// pagina de conta (login do visitante) — template com hash de cache
const contaTemplate = readFileSync(join(ROOT, 'src', 'assets', 'conta.html'), 'utf8');
writeFileSync(join(OUT, 'conta.html'), contaTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/account.css', 'assets/account.css?v=' + V.accountCss)
  .replace('assets/conta.js', 'assets/conta.js?v=' + V.contaJs)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/alias.js', 'assets/alias.js?v=' + V.aliasJs));

// pagina de perfil (ranking, artes, momentos) — template + catalogo de covers
const perfilTemplate = readFileSync(join(ROOT, 'src', 'assets', 'perfil.html'), 'utf8');
const perfilSongs = JSON.stringify(covers.map((c) => ({
  id: c.id, key: c.key, title: c.title, artist: c.artist, song: c.song
})));
writeFileSync(join(OUT, 'perfil.html'), perfilTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/account.css', 'assets/account.css?v=' + V.accountCss)
  .replace('assets/perfil.css', 'assets/perfil.css?v=' + V.perfilCss)
  .replace('assets/perfil.js', 'assets/perfil.js?v=' + V.perfilJs)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/alias.js', 'assets/alias.js?v=' + V.aliasJs)
  .replace('assets/share.js', 'assets/share.js?v=' + V.shareJs)
  .replace('assets/timeline.js', 'assets/timeline.js?v=' + V.timelineJs)
  .replace('assets/social.js', 'assets/social.js?v=' + V.socialJs)
  .replace('<script type="application/json" id="covers-data">[]</script>',
    '<script type="application/json" id="covers-data">' + perfilSongs + '</script>'));

// pagina publica do perfil — servida na rota /{nick} pela API
const perfilPublicTemplate = readFileSync(join(ROOT, 'src', 'assets', 'perfil-public.html'), 'utf8');
writeFileSync(join(OUT, 'perfil-public.html'), perfilPublicTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/perfil.css', 'assets/perfil.css?v=' + V.perfilCss)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/share.js', 'assets/share.js?v=' + V.shareJs)
  .replace('assets/perfil-public.js', 'assets/perfil-public.js?v=' + V.perfilPublicJs));
copyFileSync(join(ROOT, 'src', 'assets', 'logo-desktop-thrash-flat.png'), join(OUT, 'assets', 'logo-desktop-thrash-flat.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'logo-mark-thrash-flat.png'), join(OUT, 'assets', 'logo-mark-thrash-flat.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'vendor', 'three.module.js'), join(OUT, 'assets', 'vendor', 'three.module.js'));
mkdirSync(join(OUT, 'assets', 'fonts'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'src', 'assets', 'fonts'))) {
  copyFileSync(join(ROOT, 'src', 'assets', 'fonts', f), join(OUT, 'assets', 'fonts', f));
}
for (const f of readdirSync(join(ROOT, 'src', 'assets', 'covers'))) {
  copyFileSync(join(ROOT, 'src', 'assets', 'covers', f), join(OUT, 'assets', 'covers', f));
}
for (const album of galleryAlbums) {
  const targetDir = join(OUT, 'assets', 'gallery', album.id);
  mkdirSync(targetDir, { recursive: true });
  for (const photo of album.photos) {
    const filename = photo.id.slice(album.id.length + 1);
    copyFileSync(join(GALLERY_SRC_DIR, album.id, filename), join(targetDir, filename));
  }
}

console.log('built ->', OUT);
console.log('pages:', data.songs.length + 7, '| reactions listed:', totals.reactions, '| covers no carousel:', covers.length, '| analyses:', analysis.length, '| suggestions:', suggestions.length);