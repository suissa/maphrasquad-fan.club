import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w):/, '$1:');
const OUT = join(ROOT, 'dist');
const data = JSON.parse(readFileSync(join(ROOT, 'data', 'site.json'), 'utf8'));
const sugPath = join(ROOT, 'data', 'suggestions.json');
const suggestions = existsSync(sugPath) ? JSON.parse(readFileSync(sugPath, 'utf8')) : [];
const analysisPath = join(ROOT, 'data', 'analysis.json');
const analysis = existsSync(analysisPath) ? JSON.parse(readFileSync(analysisPath, 'utf8')) : [];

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

/* ---------- shared chrome ---------- */
const HEART_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>';
const SEARCH_ICON = '<svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const FLOURISH = '<svg viewBox="0 0 60 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 12h16M42 12h16"/><path d="M30 3l4 9-4 9-4-9z"/><path d="M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"/></svg>';
const CREST = '<svg class="crest" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1"><path d="M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"/><path d="M14 27V13l6 8 6-8v14"/></svg>';
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23050505'/%3E%3Ctext x='32' y='45' font-size='38' text-anchor='middle' fill='%23ffffff' font-family='Georgia,serif'%3EM%3C/text%3E%3C/svg%3E";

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
  </nav>
  <div class="header-right">
    ${withSearch ? `<div class="search">
      <input type="search" id="q" placeholder="Buscar covers..." data-i18n-placeholder="${filterPhKey}" data-filter-for="${filterFor}" aria-label="search" />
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
    <a href="visao.html" data-i18n="nav.vision">Minha visão</a>
    <span class="footer__sep">·</span>
    <a href="analise-vocal.html" data-i18n="nav.analysisVoice">Análise vocal</a>
    <span class="footer__sep">·</span>
    <a href="musicas-para-cover.html" data-i18n="nav.suggestVoice">Músicas para cover</a>
  </nav>
  <p data-i18n="footer.made">MAPHRA SQUAD BR</p>
  <p data-i18n="footer.disclaimer">Site de fã não oficial.</p>
  <p data-i18n="footer.collected" data-i18n-vars='{"date":"${d}"}'>Dados coletados do YouTube em ${d}</p>
</footer>`;
}

function head(title, desc, bodyClass, htmlClass) {
  return `<!DOCTYPE html>
<html lang="pt" class="${htmlClass || ''}" data-theme="thrash">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<script>(function(){try{var t=localStorage.getItem('maphra-theme');if(t==='cyber')t='cyberpunk';if(t!=='thrash'&&t!=='goth'&&t!=='cyberpunk'){t='thrash';localStorage.setItem('maphra-theme',t);}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="theme-color" content="#000000" />
<link rel="icon" href="${FAVICON}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600&family=UnifrakturMaguntia&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/styles.css?v=${V.css}" />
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
  euaFlag: hashOf('eua-flag.png')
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

        <button class="fav" id="fav-btn" type="button" data-video="${esc(s.key)}" aria-pressed="false" data-i18n-aria="fav.aria">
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
${header('vision', null, null, { search: false })}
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

/* ---------- redirect legado: analises-tecnicas.html -> analise-vocal.html ---------- */
function technicalAnalysisRedirect() {
  return `<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="utf-8" />
<meta http-equiv="refresh" content="0; url=analise-vocal.html" />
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

/* ---------- galeria de fotos (images/gallery) ---------- */
const GALLERY_SRC_DIR = join(ROOT, 'images', 'gallery');
const galleryFiles = existsSync(GALLERY_SRC_DIR)
  ? readdirSync(GALLERY_SRC_DIR)
      .filter((f) => /\.(webp|jpe?g|png)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  : [];
const galleryPhotos = galleryFiles.map((f) => ({
  id: f,
  src: 'assets/gallery/' + encodeURIComponent(f)
}));

function galleryPage() {
  return head('Galeria — maphrasquad', 'Galeria de fotos da MAPHRA.') + `
${header('gallery', '', '', { search: false })}
<main class="gal-page">
  <div class="gal-grid" id="gal-grid"></div>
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
<script type="application/json" id="gallery-data">${JSON.stringify(galleryPhotos)}</script>
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/gallery.js?v=${V.galleryJs}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- write ---------- */
if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'covers'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'gallery'), { recursive: true });
mkdirSync(join(OUT, 'assets', 'vendor'), { recursive: true });

writeFileSync(join(OUT, 'index.html'), indexHtml);
writeFileSync(join(OUT, 'galeria.html'), galleryPage());
writeFileSync(join(OUT, 'visao.html'), visionPage());
writeFileSync(join(OUT, 'analise-vocal.html'), analysisPage());
writeFileSync(join(OUT, 'analises-tecnicas.html'), technicalAnalysisRedirect());
writeFileSync(join(OUT, 'musicas-para-cover.html'), suggestionsPage());
for (const s of data.songs) writeFileSync(join(OUT, s.key + '.html'), watchPage(s));

copyFileSync(join(ROOT, 'src', 'assets', 'styles.css'), join(OUT, 'assets', 'styles.css'));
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
for (const f of galleryFiles) {
  copyFileSync(join(GALLERY_SRC_DIR, f), join(OUT, 'assets', 'gallery', f));
}

console.log('built ->', OUT);
console.log('pages:', data.songs.length + 4, '| reactions listed:', totals.reactions, '| covers no carousel:', covers.length, '| analyses:', analysis.length, '| suggestions:', suggestions.length);
