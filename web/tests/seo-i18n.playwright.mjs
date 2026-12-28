/**
 * Valida SEO da Home, rotas bilíngues PT/EN (canonical/hreflang/lang),
 * ausência de ruído de contadores e menu duplicado no SSR, e sitemap.xml.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const DIST = resolve('dist');
const ORIGIN = 'https://maphrasquad-fan.club';

function readRoute(routePath) {
  const clean = routePath === '/' ? '' : routePath.replace(/^\/+|\/+$/g, '');
  const file = clean === '' ? join(DIST, 'index.html') : join(DIST, clean, 'index.html');
  assert.ok(existsSync(file), `HTML ausente para ${routePath}: ${file}`);
  return readFileSync(file, 'utf8');
}

test('home EN (/) traz lang, meta description, canonical, hreflang, JSON-LD, editorial e stats reais sem menu duplicado', () => {
  const html = readRoute('/');
  assert.match(html, /<html lang="en">/);
  assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN}/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${ORIGIN}/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="pt-BR" href="${ORIGIN}/pt/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="pt" href="${ORIGIN}/pt/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/" />`));
  assert.ok(html.includes('<meta property="og:locale" content="en_US" />'));

  const desc = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] ?? '';
  assert.ok(desc.length >= 120 && desc.length <= 180, `meta description fora da faixa ideal: ${desc.length}`);

  assert.ok(html.includes('"@type":"CollectionPage"'));
  assert.ok(html.includes('"@type":"Person","name":"MAPHRA"'));
  assert.ok(html.includes('https://www.youtube.com/@MaphraMusic'));

  // Bloco editorial visível na home
  assert.ok(html.includes('class="home-editorial"'));
  assert.ok(html.includes('About the unofficial MAPHRA fan archive'));

  // Contadores nao começam em 0 no HTML inicial
  assert.doesNotMatch(html, /data-count-to="[1-9]\d*"[^>]*>0<\/b>/);

  // Menu mobile não é duplicado no DOM fechado
  assert.ok(!html.includes('aria-label="Principal (mobile)"'));

  // Seletor PT/EN usa links reais
  assert.match(html, /href="\/pt\/" href[lL]ang="pt-BR"/);
});

test('home PT (/pt/) traz HTML inicial em português, canonical autorreferenciado e hreflang simétrico', () => {
  const html = readRoute('/pt/');
  assert.match(html, /<html lang="pt-BR">/);
  assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN}/pt/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${ORIGIN}/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="pt-BR" href="${ORIGIN}/pt/" />`));
  assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/" />`));
  assert.ok(html.includes('<meta property="og:locale" content="pt_BR" />'));
  assert.ok(html.includes('Sobre o arquivo não oficial de fãs da MAPHRA'));
  assert.doesNotMatch(html, /data-count-to="[1-9]\d*"[^>]*>0<\/b>/);
});

test('artigos de blog pareados 1:1 têm hreflang bidirecional e não usam /blog/en/', () => {
  const pt = readRoute('/blog/maphra-capitulo-1/');
  const en = readRoute('/blog/maphra-capitulo-1-en/');
  assert.match(pt, /<html lang="pt-BR">/);
  assert.match(en, /<html lang="en">/);
  assert.ok(pt.includes(`<link rel="alternate" hreflang="en" href="${ORIGIN}/blog/maphra-capitulo-1-en/" />`));
  assert.ok(en.includes(`<link rel="alternate" hreflang="pt-BR" href="${ORIGIN}/blog/maphra-capitulo-1/" />`));
  assert.ok(en.includes(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/blog/maphra-capitulo-1-en/" />`));
});

test('sitemap.xml, sitemaps/pages.xml e robots.txt cobrem todas as rotas reais com xhtml:link hreflang', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
  assert.ok(sitemap.includes('<xhtml:link rel="alternate" hreflang="pt-BR"'));
  assert.ok(!sitemap.includes('/blog/en/'));

  for (const required of [
    `${ORIGIN}/`,
    `${ORIGIN}/pt/`,
    `${ORIGIN}/biography/`,
    `${ORIGIN}/pt/biography/`,
    `${ORIGIN}/gallery/`,
    `${ORIGIN}/pt/gallery/`,
    `${ORIGIN}/forum/`,
    `${ORIGIN}/pt/forum/`,
    `${ORIGIN}/rankings/`,
    `${ORIGIN}/pt/rankings/`,
    `${ORIGIN}/blog/maphra-capitulo-1/`,
    `${ORIGIN}/blog/maphra-capitulo-1-en/`,
  ]) {
    assert.ok(sitemap.includes(`<loc>${required}</loc>`), `sitemap.xml sem ${required}`);
  }

  assert.ok(robots.includes('Sitemap: https://maphrasquad-fan.club/sitemap.xml'));
  assert.ok(robots.includes('Sitemap: https://maphrasquad-fan.club/sitemaps/pages.xml'));
});
