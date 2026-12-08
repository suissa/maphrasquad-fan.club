import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { reactionCompilationsPage } from './reaction-compilations.mjs';
import { applyPhotoMetadata } from '../lib/gallery.mjs';
import { rankingSearchEntries } from '../lib/rankings-search.mjs';
export { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage };
export const ROOT = new URL('../..', import.meta.url).pathname.replace(/^\/(\w):/, '$1:');
// MAPHRA_OUT permite gerar em outro diretorio (usado pelo verify modular,
// para nunca sobrescrever o dist/ de verdade).
export const OUT = process.env.MAPHRA_OUT ? process.env.MAPHRA_OUT : join(ROOT, 'dist');
export const data = JSON.parse(readFileSync(join(ROOT, 'data', 'site.json'), 'utf8'));
export const sugPath = join(ROOT, 'data', 'suggestions.json');
export const suggestions = existsSync(sugPath) ? JSON.parse(readFileSync(sugPath, 'utf8')) : [];
export const analysisPath = join(ROOT, 'data', 'analysis.json');
export const analysis = existsSync(analysisPath) ? JSON.parse(readFileSync(analysisPath, 'utf8')) : [];
export const compilationPath = join(ROOT, 'data', 'reaction-compilations.json');
export const compilations = existsSync(compilationPath) ? JSON.parse(readFileSync(compilationPath, 'utf8')) : [];
export const BLOG_DIR = join(ROOT, 'blog');
export const blogFiles = existsSync(BLOG_DIR) ? readdirSync(BLOG_DIR).filter((f) => /\.(pt-BR|pt|en)\.md$/i.test(f)).sort() : [];
export const blogArticles = blogFiles.map((file) => {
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
export const MONTHS_PT = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
export const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
export const pad = (n) => (n < 10 ? '0' + n : String(n));
export const dur = (sec) => {
  sec = Number(sec || 0);
  if (!sec) return '';
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
};
export const compactPt = (v) => {
  v = Number(v || 0);
  if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0','').replace('.',',') + ' bi';
  if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0','').replace('.',',') + ' mi';
  if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0','').replace('.',',') + ' mil';
  return String(v);
};
export const exactPt = (v) => Number(v || 0).toLocaleString('pt-BR');
export const agoPt = (iso) => {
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
export const datePt = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${d.getDate()} de ${MONTHS_PT[d.getMonth()]} de ${d.getFullYear()}`;
};

/* ---------- shared chrome ---------- */
export const HEART_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>';
export const SEARCH_ICON = '<svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
export const FLOURISH = '<svg viewBox="0 0 60 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 12h16M42 12h16"/><path d="M30 3l4 9-4 9-4-9z"/><path d="M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"/></svg>';
export const CREST = '<svg class="crest" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1"><path d="M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"/><path d="M14 27V13l6 8 6-8v14"/></svg>';
export // Favicon do site: os PNGs ficam na raiz de `dist/` (ver o bloco de copia no fim
// deste arquivo) e o server tambem os serve. Antes era um SVG em data: URI, que
// nao combinava com o icone do app React.
const FAVICON = "/favicon-192.png";

export function header(active, filterFor, filterPhKey, opts) {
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

export function footer() {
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

export function head(title, desc, bodyClass, htmlClass, extraHead) {
  return `<!DOCTYPE html>
<html lang="en" class="${htmlClass || ''}" data-theme="thrash">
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
export const ASSETS_DIR = join(ROOT, 'src', 'assets');
export const hashOf = (rel) => {
  try {
    return createHash('md5').update(readFileSync(join(ASSETS_DIR, rel))).digest('hex').slice(0, 8);
  } catch { return '0'; }
};
export const V = {
  css: hashOf('styles.css'),
  compilationsCss: hashOf('reaction-compilations.css'),
  blogJs: hashOf('blog.js'),
  blogCss: hashOf('blog.css'),
  searchJs: hashOf('universal-search.js'),
  officialUpdatesJs: hashOf('official-updates.js'),
  officialUpdatesCss: hashOf('official-updates.css'),
  forumJs: hashOf('forum.js'),
  forumCss: hashOf('forum.css'),
  rankingsJs: hashOf('rankings.js'),
  rankingsCss: hashOf('rankings.css'),
  hubCss: hashOf('hub.css'),
  wikiPhoto: hashOf('maphra-sonic-temple.jpg'),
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

export const totals = data.totals;
export const totalViews = data.songs.reduce((s, x) => s + (x.views || 0), 0);
export const analysisBySong = new Map();
for (const v of analysis) {
  const k = v.songKey || 'other';
  if (!analysisBySong.has(k)) analysisBySong.set(k, []);
  analysisBySong.get(k).push(v);
}
for (const [k, list] of analysisBySong.entries()) {
  list.sort((a, b) => (b.views || 0) - (a.views || 0));
}

/* ---------- index: carousel 3D, sem barra de rolagem ---------- */
export const covers = data.songs.map((s) => ({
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

export function rxItem(r, i) {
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

export function analysisItem(v, i, song) {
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

export function suggestionCard(s, i) {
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

export const GALLERY_SRC_DIR = join(ROOT, 'images', 'gallery');
export const galleryAlbums = existsSync(GALLERY_SRC_DIR)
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
export const galleryTagMapPath = join(ROOT, 'data', 'gallery-tags.json');
export const galleryTagMap = existsSync(galleryTagMapPath) ? JSON.parse(readFileSync(galleryTagMapPath, 'utf8')) : {};
export const galleryMetaPath = join(ROOT, 'data', 'gallery.json');
export const galleryMeta = existsSync(galleryMetaPath) ? JSON.parse(readFileSync(galleryMetaPath, 'utf8')) : {};

// mesma regra do gerador legado: albumId no registro da foto, metadados de
// direitos (author/license/hidden) e tags normalizadas
for (let i = galleryAlbums.length - 1; i >= 0; i -= 1) {
  const album = galleryAlbums[i];
  album.photos = album.photos
    .map((photo) => applyPhotoMetadata({ ...photo, albumId: album.id }, { tags: galleryTagMap, metadata: galleryMeta }))
    .filter(Boolean)
    .map((photo) => ({ ...photo, tags: Array.from(new Set([...(photo.tags || []), 'MAPHRA', 'Gallery'])) }));
  if (!album.photos.length) galleryAlbums.splice(i, 1);
}

export const galleryPhotos = galleryAlbums.flatMap((album) => album.photos);
export const blogSearchPosts = blogArticles.map((p) => ({
  type: 'Blog', title: p.title, description: p.excerpt, content: p.body,
  tags: p.tags || [], url: 'blog.html?article=' + encodeURIComponent(p.slug)
}));
export const gallerySearchPosts = galleryPhotos.map((p) => {
  const album = galleryAlbums.find((a) => a.id === p.id.split('/')[0]);
  const tags = p.tags || Array.from(new Set([...(galleryTagMap[p.id] || galleryTagMap[album ? album.id : ''] || []), 'MAPHRA', 'Gallery']));
  return { type: 'Gallery', title: p.id.split('/').pop(), description: album ? album.title : 'Gallery photo',
    content: p.id, tags, url: 'galeria.html?foto=' + encodeURIComponent(p.id) };
});
export const songSearchPosts = data.songs.flatMap((song) => [
  { type: 'Cover', title: song.title, description: song.artist + ' · ' + exactPt(song.totalReactions) + ' reactions',
    content: song.song + ' ' + song.artist, tags: ['MAPHRA', 'Cover', 'VocalCover', song.artist], url: song.key + '.html' },
  ...(song.reactions || []).map((rx) => ({ type: 'Reaction', title: rx.title || rx.channel || 'YouTube reaction',
    description: song.title, content: [rx.title, rx.channel, rx.description].join(' '),
    tags: ['MAPHRA', 'Reaction', song.song], url: song.key + '.html#reacoes' }))
]);
export const demoSearchPath = join(ROOT, 'data', 'demo-search-content.json');
export const demoSearch = existsSync(demoSearchPath) ? JSON.parse(readFileSync(demoSearchPath, 'utf8')) : [];
// #71: conteudos publicos dos tres rankings entram no indice; ocultos e
// excluidos ficam fora porque a extracao filtra no SQL.
export const universalSearchIndex = [...blogSearchPosts, ...gallerySearchPosts, ...songSearchPosts, ...demoSearch, ...rankingSearchEntries()];
export function prepareOutput() {
  if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, 'assets'), { recursive: true });
  mkdirSync(join(OUT, 'assets', 'covers'), { recursive: true });
  mkdirSync(join(OUT, 'assets', 'gallery'), { recursive: true });
  mkdirSync(join(OUT, 'assets', 'vendor'), { recursive: true });
}
export function writePage(relativePath, content) {
  const destination = join(OUT, relativePath);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, content);
}
