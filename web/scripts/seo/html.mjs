/**
 * Blocos de `<head>` para uma pagina estatica: titulo, descricao, canonical,
 * Open Graph, Twitter Card, hreflang, JSON-LD (schema.org) e o CSS critico.
 *
 * Cada pagina gerada carrega tudo isso como HTML puro, sem depender de JS:
 * e isso que buscador, crawler de IA e leitor de link (WhatsApp/X) enxergam.
 */
import { SEO, absolute, esc } from './config.mjs';

/** CSS minimo inline: a pagina e legivel e bonita sem baixar nada. */
export const CRITICAL_CSS = `*{box-sizing:border-box}body{margin:0;background:#050505;color:#f5f5f5;font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}a{color:#e6e6e6}a:hover{color:#fff}header.site{display:flex;flex-wrap:wrap;gap:16px;align-items:center;padding:14px clamp(12px,4vw,40px);border-bottom:1px solid #2b2b2b;position:sticky;top:0;background:rgba(5,5,5,.92);backdrop-filter:blur(8px);z-index:9}header.site>a.brand{font-family:Georgia,serif;font-size:1.2rem;text-decoration:none;letter-spacing:.02em}nav.crumbs{font-size:.78rem;color:#8c8c8c;letter-spacing:.05em;display:flex;gap:8px;flex-wrap:wrap}nav.crumbs a{text-decoration:none;color:#bfbfbf}main{max-width:920px;margin:0 auto;padding:clamp(18px,4vw,48px) clamp(12px,4vw,24px) 64px}h1{font-size:clamp(1.6rem,4vw,2.6rem);line-height:1.15;margin:.2em 0 .5em}h1,h2,h3{font-family:Georgia,serif;font-weight:600}.lead{color:#bfbfbf;font-size:1.05rem;margin:0 0 1.6em}.stats{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0;margin:0 0 1.8em}.stats li{border:1px solid #2b2b2b;border-radius:999px;padding:6px 12px;font-size:.82rem;color:#bfbfbf}.stats b{color:#f5f5f5}.card{border:1px solid #2b2b2b;border-radius:12px;padding:14px;margin:0 0 12px;background:#0b0b0b;display:grid;gap:6px}.card h3{margin:0;font-size:1rem}.card p{margin:0;color:#bfbfbf;font-size:.88rem}.card img{width:100%;height:auto;border-radius:8px;aspect-ratio:16/9;object-fit:cover;background:#111}.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}.meta{color:#8c8c8c;font-size:.78rem;text-transform:uppercase;letter-spacing:.08em}table{width:100%;border-collapse:collapse;font-size:.9rem}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #222}th{color:#8c8c8c;font-weight:500;font-size:.78rem;text-transform:uppercase}footer.site{border-top:1px solid #2b2b2b;padding:24px clamp(12px,4vw,40px);color:#8c8c8c;font-size:.82rem}footer.site nav{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:8px}.related{display:flex;gap:10px;flex-wrap:wrap;margin:24px 0 0}.related a{border:1px solid #2b2b2b;border-radius:999px;padding:6px 12px;text-decoration:none;font-size:.82rem}.skip{position:absolute;left:-9999px}.skip:focus{left:8px;top:8px;background:#fff;color:#000;padding:8px}`;

/**
 * Head completo de uma pagina.
 * @param {object} page
 * @param {string} page.title titulo da aba/Google
 * @param {string} page.description meta description (<= 160 chars recomendado)
 * @param {string} page.path caminho canonico ("/covers/x/")
 * @param {string} [page.image] URL absoluta da imagem social
 * @param {string} [page.type] og:type
 * @param {string} [page.locale] og:locale
 * @param {Array<object>} [page.jsonLd] blocos schema.org
 * @param {Array<{hreflang:string, href:string}>} [page.alternates]
 * @param {string} [page.robots]
 */
export function renderHead(page) {
  const url = absolute(page.path);
  const locale = page.locale ?? SEO.locale;

  const alternates = (page.alternates ?? [])
    .map((alt) => `<link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(absolute(alt.href))}" />`)
    .join('\n    ');

  const jsonLd = (page.jsonLd ?? [])
    .map(
      (block) =>
        `<script type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ');

  const image = page.image ?? absolute('/assets/logo-desktop-thrash.png');

  return `<title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta name="robots" content="${esc(page.robots ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')}" />
    <meta name="author" content="${esc(SEO.siteName)}" />
    <meta name="theme-color" content="#050505" />
    <meta property="og:type" content="${esc(page.type ?? 'website')}" />
    <meta property="og:site_name" content="${esc(SEO.siteName)}" />
    <meta property="og:locale" content="${esc(locale === 'en' ? 'en_US' : 'pt_BR')}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:alt" content="${esc(page.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    ${alternates}
    ${jsonLd}`;
}

/** Navegacao de migalhas visivel e em JSON-LD (BreadcrumbList). */
export function breadcrumbs(items) {
  const visible = items
    .map((item, index) => {
      const isLast = index === items.length - 1;
      return isLast
        ? `<span aria-current="page">${esc(item.name)}</span>`
        : `<a href="${esc(item.path)}">${esc(item.name)}</a>`;
    })
    .join(' <span aria-hidden="true">›</span> ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };

  return { html: `<nav class="crumbs" aria-label="Você está aqui">${visible}</nav>`, jsonLd };
}

/** Rodape com links internos (entrelacamento para crawler). */
export function renderFooter(extraLinks = []) {
  const links = [
    { href: '/', label: 'Início' },
    { href: '/covers/', label: 'Covers' },
    { href: '/reactions/', label: 'Reações' },
    { href: '/analysis/', label: 'Análises vocais' },
    { href: '/suggestions/', label: 'Músicas para cover' },
    { href: '/blog/', label: 'Blog' },
    { href: '/sitemap.xml', label: 'Sitemap' },
    { href: '/llms.txt', label: 'llms.txt' },
    ...extraLinks,
  ];
  return `<footer class="site"><nav aria-label="Rodapé">${links
    .map((link) => `<a href="${esc(link.href)}">${esc(link.label)}</a>`)
    .join('')}</nav><p>© ${SEO.buildYear} ${esc(SEO.siteName)} — arquivo não oficial de fãs sobre os covers vocais de ${esc(SEO.artist)}. Todos os vídeos e músicas pertencem aos seus autores.</p></footer>`;
}

/** Esqueleto HTML completo. */
export function renderPage(options) {
  const { head, body, lang = 'pt-BR', headerActive = '' } = options;
  return `<!doctype html>
<html lang="${esc(lang)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    ${head}
    <link rel="alternate" type="application/json" href="/data/site.json" title="Catálogo em JSON" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <style>${CRITICAL_CSS}</style>
  </head>
  <body>
    <a class="skip" href="#conteudo">Pular para o conteúdo</a>
    <header class="site">
      <a class="brand" href="/">${esc(SEO.siteName)}</a>
      <nav aria-label="Principal">
        <a href="/covers/">Covers</a> ·
        <a href="/reactions/">Reações</a> ·
        <a href="/analysis/">Análises</a> ·
        <a href="/suggestions/">Sugestões</a> ·
        <a href="/blog/">Blog</a> ·
        <a href="/search/">Buscar</a>
      </nav>
    </header>
    <main id="conteudo" data-active="${esc(headerActive)}">
${body}
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

/** Bloco "veja também" — links internos contextuais. */
export function relatedLinks(title, links) {
  if (links.length === 0) return '';
  return `<aside aria-label="${esc(title)}"><h2>${esc(title)}</h2><div class="related">${links
    .map((link) => `<a href="${esc(link.href)}">${esc(link.label)}</a>`)
    .join('')}</div></aside>`;
}
