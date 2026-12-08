/**
 * Print da home em viewport mobile com Playwright.
 *
 * Usado para validar o layout mobile do carrossel: abre a home, espera o
 * carrossel ficar pronto (`.carousel.is-ready`), tira o print e mede se a
 * pagina cabe na tela (rolagem vertical/horizontal).
 *
 * Uso: node web/scripts/shot-mobile.mjs [url] [arquivo.png] [largura] [altura]
 */
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://127.0.0.1:5175/app/';
const out = process.argv[3] ?? 'D:/www/Freelas/_____suissadev/Maphra/.ui-check/mobile-home.png';
const width = Number(process.argv[4] ?? 390);
const height = Number(process.argv[5] ?? 844);

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});

const errors = [];
page.on('pageerror', (error) => errors.push(String(error)));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForSelector('.carousel.is-ready', { timeout: 30000 }).catch(() => undefined);
await page.waitForTimeout(1600);

const metrics = await page.evaluate(() => {
  const doc = document.documentElement;
  const box = (sel) => {
    const el = document.querySelector(sel);
    if (el === null) return null;
    const r = el.getBoundingClientRect();
    return {
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      left: Math.round(r.left),
      right: Math.round(r.right),
      width: Math.round(r.width),
      height: Math.round(r.height),
    };
  };
  return {
    viewport: { w: window.innerWidth, h: window.innerHeight },
    scrollHeight: doc.scrollHeight,
    clientHeight: doc.clientHeight,
    scrollWidth: doc.scrollWidth,
    clientWidth: doc.clientWidth,
    overflowY: doc.scrollHeight - doc.clientHeight,
    overflowX: doc.scrollWidth - doc.clientWidth,
    scrolled: window.scrollY,
    bodyClass: document.body.className,
    htmlClass: doc.className,
    header: box('.site-header'),
    hero: box('.hero'),
    heroRule: box('.hero__rule'),
    heroStats: box('.hero__stats'),
    carousel: box('.carousel'),
    footer: box('.site-footer'),
  };
});

await page.screenshot({ path: out, fullPage: false });
console.log(JSON.stringify({ metrics, errors: errors.slice(0, 8), out }, null, 2));
await browser.close();
