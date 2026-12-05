/**
 * Curtida (coração) e "Minha favorita" no app React.
 *
 * Regras verificadas aqui:
 *  - o coração aparece em todos os tipos de post de usuário e na página de cover;
 *  - a curtida persiste via API e volta ao abrir a página;
 *  - **"Minha favorita" é exclusiva**: favoritar outro cover troca o voto e
 *    nunca deixa dois ativos.
 *
 * Roda contra o dev server do app (MAPHRA_APP, padrão http://127.0.0.1:5199)
 * com proxy para a API real (:8118).
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';
/**
 * Base da API. As chamadas dentro da página NÃO podem ser relativas: o app pode
 * ser servido por um host estático (`scripts/serve.mjs`, que não tem proxy para
 * `/api`) e aí `fetch('/api/favorites')` responde "Not found"/"Method not
 * allowed" em HTML — e o `.json()` estoura. Com o dev server do Vite o proxy
 * cobre, por isso a variável, com o mesmo padrão dos outros testes.
 */
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';

let browser;

async function appUp() {
  try {
    const response = await fetch(`${APP}/app/covers/`, { signal: AbortSignal.timeout(4000) });
    return response.ok;
  } catch {
    return false;
  }
}

before(async () => {
  browser = await chromium.launch();
  /**
   * Exigir o ambiente em vez de pular em silêncio: um teste pulado parece verde
   * e esconde justamente o que ele cobre. `TOUR_ALLOW_SKIP=1` é a saída para
   * rodar a suíte num CI sem app no ar.
   */
  if (process.env['MAPHRA_REQUIRE_APP'] === '0') return;
  const pronto = await appUp();
  if (!pronto) {
    throw new Error(
      `app nao respondeu em ${APP}/app/covers/ — suba com \`npm run dev\` (ou defina MAPHRA_APP). ` +
        'Para rodar sem o app, use MAPHRA_REQUIRE_APP=0.',
    );
  }
});

after(async () => {
  await browser?.close();
});

/** Contexto reduzido: o componente usa o fallback SVG e nao abre WebGL. */
async function newPage() {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const visitor = `e2e-like-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  // Semeia o visitante UMA vez. Um init script que sempre regrava
  // `maphra-visitor` cria um visitante novo a cada navegação e faz qualquer
  // curtida parecer perdida no reload — a suíte não pode mascarar isso.
  await page.addInitScript((id) => {
    if (localStorage.getItem('maphra-visitor') === null) localStorage.setItem('maphra-visitor', id);
  }, visitor);
  return { context, page, visitor };
}

test('cover: mostra favorita e coração com estado vindo da API', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP} (rode: cd web && npm run dev)`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/covers/doomed/`, { waitUntil: 'domcontentloaded' });

  await page.waitForSelector('.heart-like', { timeout: 20_000 });
  const fav = page.locator('[data-fav-key="doomed"]');
  assert.equal(await fav.count(), 1, 'a página de cover precisa do botão de favorita');

  const heart = page.locator('.heart-like--cover .elemental-heart-button').first();
  assert.equal(await heart.getAttribute('aria-pressed'), 'false');
  assert.match((await heart.getAttribute('aria-label')) ?? '', /Curtir/);

  await context.close();
});

test('cover: curtir grava na API e continua curtido ao reabrir', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/covers/silence/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.heart-like--cover', { timeout: 20_000 });

  const heart = page.locator('.heart-like--cover .elemental-heart-button').first();
  await heart.click();
  await page.waitForFunction(() => document.querySelector('.heart-like--cover button')?.getAttribute('aria-pressed') === 'true', { timeout: 15_000 });

  const remote = await page.evaluate(async (api) => {
    const visitor = encodeURIComponent(localStorage.getItem('maphra-visitor') ?? '');
    const response = await fetch(`${api}/api/community?scope=song&target=silence&visitorId=${visitor}`);
    return response.json();
  }, API);
  assert.equal(remote.hearts.mine, true, 'a curtida precisa persistir na API');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.heart-like--cover', { timeout: 20_000 });
  await page.waitForFunction(() => document.querySelector('.heart-like--cover button')?.getAttribute('aria-pressed') === 'true', { timeout: 15_000 });

  // desfaz, para o teste poder repetir
  await page.locator('.heart-like--cover .elemental-heart-button').first().click();
  await context.close();
});

test('favorita: só uma por vez — favoritar outra troca o voto', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page, visitor } = await newPage();
  await page.goto(`${APP}/app/covers/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-fav-key]', { timeout: 20_000 });
  // o carrossel monta os 10 cards; garante que os botões estão interativos
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key]').length >= 10, undefined, { timeout: 20_000 });
  await page.waitForTimeout(1200);

  const ativos = () => page.locator('[data-fav-key][aria-pressed="true"]');
  const click = (key) => page.locator(`[data-fav-key="${key}"]`).click();
  const estado = (id) =>
    page.evaluate(
      async ([api, v]) => (await (await fetch(`${api}/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()),
      [API, id],
    );

  await click('doomed');
  await page.waitForFunction(() => {
    const on = Array.from(document.querySelectorAll('[data-fav-key][aria-pressed="true"]'));
    return on.length === 1 && on[0]?.getAttribute('data-fav-key') === 'doomed';
  }, { timeout: 10_000 });

  await click('silence');
  await page.waitForFunction(() => {
    const on = Array.from(document.querySelectorAll('[data-fav-key][aria-pressed="true"]')).map((el) => el.getAttribute('data-fav-key'));
    return on.length === 1 && on[0] === 'silence';
  }, { timeout: 10_000 });

  // A interface NUNCA mostra duas favoritas, e a API concorda.
  assert.equal(await ativos().count(), 1);
  const remoto = await estado(visitor);
  assert.equal(remoto.favoriteId, 'silence', 'a API precisa ter trocado a favorita, não somado');

  await context.close();
});

test('favorita: cada visitante tem a sua (não vaza entre pessoas)', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/covers/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-fav-key]', { timeout: 20_000 });
  // o carrossel monta os 10 cards; garante que os botões estão interativos
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key]').length >= 10, undefined, { timeout: 20_000 });

  const a = `e2e-fav-a-${Date.now()}`;
  const b = `e2e-fav-b-${Date.now()}`;

  // Identidade é a CHAVE do cover (`coverId`), nunca o id do YouTube.
  const votar = (quem, coverId) =>
    page.evaluate(async ([api, v, id]) => {
      const response = await fetch(`${api}/api/favorites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverId: id, visitorId: v, on: true }),
      });
      return response.json();
    }, [API, quem, coverId]);

  const ler = (quem) =>
    page.evaluate(
      async ([api, v]) => (await (await fetch(`${api}/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()),
      [API, quem],
    );

  await votar(a, 'doomed');
  await votar(b, 'silence');

  assert.equal((await ler(a)).favoriteId, 'doomed', 'o voto de B não pode apagar o de A');
  assert.equal((await ler(b)).favoriteId, 'silence');

  // limpa
  await votar(a, 'doomed');
  await votar(b, 'silence');
  await context.close();
});

test('favorita: clicar na favorita atual desmarca', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page, visitor } = await newPage();
  await page.goto(`${APP}/app/covers/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-fav-key]', { timeout: 20_000 });
  // o carrossel monta os 10 cards; garante que os botões estão interativos
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key]').length >= 10, undefined, { timeout: 20_000 });
  await page.waitForTimeout(1200);

  await page.locator('[data-fav-key="doomed"]').click();
  await page.waitForFunction(() => document.querySelector('[data-fav-key="doomed"]')?.getAttribute('aria-pressed') === 'true', { timeout: 10_000 });

  const antes = await page.evaluate(
    async ([api, v]) => (await (await fetch(`${api}/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()),
    [API, visitor],
  );
  await page.locator('[data-fav-key="doomed"]').click();
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key][aria-pressed="true"]').length === 0, { timeout: 10_000 });

  const depois = await page.evaluate(
    async ([api, v]) => (await (await fetch(`${api}/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()),
    [API, visitor],
  );
  assert.equal(depois.favoriteId, null, 'desmarcar precisa zerar a favorita da pessoa');
  assert.ok((depois.votes['doomed'] ?? 0) < (antes.votes['doomed'] ?? 0), 'o voto do cover precisa cair em 1');

  await context.close();
});

test('posts: todo tipo de post de usuário tem coração', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/timeline/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);

  const posts = await page.locator('[data-post]').count();
  if (posts === 0) {
    // sem sessão o feed pode não listar posts; a página informa
    const erro = await page.locator('[data-timeline-error]').count();
    assert.ok(erro > 0, 'sem posts, a página precisa explicar o motivo');
    await context.close();
    return;
  }

  const semCoracao = await page.locator('[data-post]').evaluateAll((els) =>
    els.filter((el) => el.querySelector('.heart-like') === null).map((el) => el.getAttribute('data-post-kind')),
  );
  assert.deepEqual(semCoracao, [], 'todo post de usuário precisa de coração');
  await context.close();
});

test('perfil: mostra a favorita que a API entrega e respeita perfil privado', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/perfil/`, { waitUntil: 'domcontentloaded' });

  // Descobre um perfil que realmente tem favorita (o dado é do banco).
  const alvo = await page.evaluate(async (api) => {
    for (const nick of ['kaitomori', 'lunavox', 'mirahex']) {
      const res = await fetch(`${api}/api/profiles/${nick}`);
      if (!res.ok) continue;
      const json = await res.json();
      if (json.favorite) return { nick, key: json.favorite.id, page: json.favorite.page, image: json.favorite.image };
    }
    return null;
  }, API);

  if (alvo === null) {
    t.skip('nenhum perfil de demonstração tem favorita');
    await context.close();
    return;
  }

  await page.goto(`${APP}/app/perfil/${alvo.nick}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-profile]', { timeout: 20_000 });
  const bloco = page.locator('[data-profile-favorite]');
  await bloco.waitFor({ timeout: 10_000 });
  assert.equal(await bloco.getAttribute('data-profile-favorite'), alvo.key, 'a favorita usa o id do cover');
  assert.ok((await page.locator('.profile-favorite__row strong').textContent())?.length > 0, 'a favorita precisa mostrar o título');

  // A capa vem do servidor (`favorite.image`), não de uma URL montada pelo front.
  const capa = await page.locator('.profile-favorite__row img').getAttribute('src');
  assert.equal(capa, alvo.image);
  const resp = await page.request.get(`${APP}${capa}`);
  assert.equal(resp.status(), 200, 'a imagem da capa precisa carregar');

  // Perfil privado: 404 vira mensagem, nunca o conteúdo.
  await page.goto(`${APP}/app/perfil/mirahex/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  const erro = page.locator('[data-profile-error]');
  if ((await erro.count()) > 0) {
    assert.equal(await page.locator('[data-profile-favorite]').count(), 0, 'perfil privado não pode vazar a favorita');
  }

  await context.close();
});

test('favorita: id de vídeo do YouTube não é identidade de cover', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const { context, page } = await newPage();
  await page.goto(`${APP}/app/covers/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-fav-key]', { timeout: 20_000 });
  // o carrossel monta os 10 cards; garante que os botões estão interativos
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key]').length >= 10, undefined, { timeout: 20_000 });

  const resultado = await page.evaluate(async (api) => {
    const enviar = async (corpo) => {
      const response = await fetch(`${api}/api/favorites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpo),
      });
      return { status: response.status, body: await response.json() };
    };
    const visitorId = localStorage.getItem('maphra-visitor') ?? 'e2e-cover-id';
    // id de vídeo do YouTube (não é cover) e o nome antigo do campo
    const videoId = await enviar({ coverId: 'uGSxkRifGPc', visitorId, on: true });
    const campoAntigo = await enviar({ videoId: 'unethical', visitorId, on: true });
    const certo = await enviar({ coverId: 'unethical', visitorId, on: true });
    await enviar({ coverId: 'unethical', visitorId, on: false });
    return { videoId, campoAntigo, certo };
  }, API);

  assert.equal(resultado.videoId.status, 400, 'id de vídeo precisa ser recusado como cover');
  assert.equal(resultado.campoAntigo.status, 400, 'o campo antigo `videoId` não existe mais');
  assert.equal(resultado.certo.status, 200, 'a chave do cover é aceita');

  await context.close();
});
