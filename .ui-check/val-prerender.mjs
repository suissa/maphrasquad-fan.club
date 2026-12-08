import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:4399';
const rotas = [
  '/',
  '/search/',
  '/search/?q=doomed',
  '/novidades/',
  '/analysis/',
  '/analysis/-99QlCCyl5s/',
  '/reactions/take-me-back-to-eden/',
  '/reactions/take-me-back-to-eden/ZiyBMycuMWU/',
  '/suggestions/Ow_qI_F2ZJI/',
  '/gallery/',
  '/biography/',
  '/blog/',
  '/forum/',
  '/rankings/',
  '/cover/sleep_token-take_me_back_to_eden/',
  '/MaphraGrowthz/',
];

const browser = await chromium.launch();
for (const rota of rotas) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const erros = [];
  page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text().slice(0, 100)); });
  page.on('pageerror', (e) => erros.push('pageerror: ' + String(e).slice(0, 100)));
  const resposta = await page.goto(BASE + rota, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  const h1 = (await page.locator('h1').first().textContent().catch(() => null))?.trim() ?? '(sem h1)';
  const chars = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ').trim().length;
  console.log(`${rota.padEnd(38)} ${resposta?.status()} | h1: ${h1.slice(0, 52)} | ${chars} chars | erros: ${erros.length}`);
  if (erros.length) console.log('    ', erros.slice(0, 3).join(' | '));
  await page.close();
}
await browser.close();
