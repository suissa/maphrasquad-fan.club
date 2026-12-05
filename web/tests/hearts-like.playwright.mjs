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

  const remote = await page.evaluate(async () => {
    const visitor = encodeURIComponent(localStorage.getItem('maphra-visitor') ?? '');
    const response = await fetch(`/api/community?scope=song&target=silence&visitorId=${visitor}`);
    return response.json();
  });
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
  await page.waitForTimeout(1200);

  const ativos = () => page.locator('[data-fav-key][aria-pressed="true"]');
  const click = (key) => page.locator(`[data-fav-key="${key}"]`).click();
  const estado = (id) =>
    page.evaluate(async (v) => (await (await fetch(`/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()), id);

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

  const a = `e2e-fav-a-${Date.now()}`;
  const b = `e2e-fav-b-${Date.now()}`;

  // Identidade é a CHAVE do cover (`coverId`), nunca o id do YouTube.
  const votar = (quem, coverId) =>
    page.evaluate(async ([v, id]) => {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverId: id, visitorId: v, on: true }),
      });
      return response.json();
    }, [quem, coverId]);

  const ler = (quem) =>
    page.evaluate(async (v) => (await (await fetch(`/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()), quem);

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
  await page.waitForTimeout(1200);

  await page.locator('[data-fav-key="doomed"]').click();
  await page.waitForFunction(() => document.querySelector('[data-fav-key="doomed"]')?.getAttribute('aria-pressed') === 'true', { timeout: 10_000 });

  const antes = await page.evaluate(async (v) => (await (await fetch(`/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()), visitor);
  await page.locator('[data-fav-key="doomed"]').click();
  await page.waitForFunction(() => document.querySelectorAll('[data-fav-key][aria-pressed="true"]').length === 0, { timeout: 10_000 });

  const depois = await page.evaluate(async (v) => (await (await fetch(`/api/favorites?visitorId=${encodeURIComponent(v)}`)).json()), visitor);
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
  // precisa estar na origem do app para `fetch` relativo funcionar
  await page.goto(`${APP}/app/perfil/`, { waitUntil: 'domcontentloaded' });

  // Descobre um perfil que realmente tem favorita (o dado é do banco).
  const alvo = await page.evaluate(async () => {
    for (const nick of ['kaitomori', 'lunavox', 'mirahex']) {
      const res = await fetch(`/api/profiles/${nick}`);
      if (!res.ok) continue;
      const json = await res.json();
      if (json.favorite) return { nick, key: json.favorite.id, page: json.favorite.page, image: json.favorite.image };
    }
    return null;
  });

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

  const resultado = await page.evaluate(async () => {
    const enviar = async (corpo) => {
      const response = await fetch('/api/favorites', {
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
  });

  assert.equal(resultado.videoId.status, 400, 'id de vídeo precisa ser recusado como cover');
  assert.equal(resultado.campoAntigo.status, 400, 'o campo antigo `videoId` não existe mais');
  assert.equal(resultado.certo.status, 200, 'a chave do cover é aceita');

  await context.close();
});

test('main.ts: #fav-btn do HTML antigo sincroniza com o servidor (coverId)', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();

  // Reproduz a página do HTML antigo: só o botão, montado pelo `main.ts`.
  await page.route(`${APP}/__fav-btn__`, (route) =>
    route.fulfill({
      contentType: 'text/html',
      // `data-cover-id` é o nome atual (scripts/build-site.mjs, commit 69cb4c4)
      body: `<!doctype html><html><body>
        <button id="fav-btn" data-cover-id="unethical" aria-pressed="false">
          <span class="fav__count">0</span><span class="fav__state"></span>
        </button>
        <script type="module" src="/src/main.ts"></script>
      </body></html>`,
    }),
  );

  const posts = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/favorites') && request.method() === 'POST') {
      posts.push(JSON.parse(request.postData() ?? '{}'));
    }
  });

  await page.goto(`${APP}/__fav-btn__`, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('maphra-visitor', `e2e-favbtn-${Date.now()}`);
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);

  const remoto = () =>
    page.evaluate(async () => (await (await fetch(`/api/favorites?visitorId=${encodeURIComponent(localStorage.getItem('maphra-visitor') ?? '')}`)).json()).favoriteId);

  await page.click('#fav-btn');
  await page.waitForTimeout(2000);
  assert.equal(await page.getAttribute('#fav-btn', 'aria-pressed'), 'true');
  assert.equal(await remoto(), 'unethical', 'a favorita precisa chegar ao servidor, não ficar só no localStorage');

  await page.click('#fav-btn');
  await page.waitForTimeout(2000);
  assert.equal(await page.getAttribute('#fav-btn', 'aria-pressed'), 'false');
  assert.equal(await remoto(), null, 'desmarcar precisa remover no servidor');

  // `data-cover-id` carrega a chave do cover; o POST usa `coverId` com o sinal certo.
  assert.deepEqual(posts.map((body) => body['on']), [true, false]);
  assert.ok(posts.every((body) => body['coverId'] === 'unethical'), 'precisa enviar coverId, nunca videoId');

  await context.close();
});

test('#fav-btn: lê data-cover-id do HTML gerado (e aceita data-video em cache)', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();

  const montar = (attr) => async (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html><body>
        <button id="fav-btn" ${attr}="unethical" aria-pressed="false">
          <span class="fav__count">0</span><span class="fav__state"></span>
        </button>
        <script type="module" src="/src/main.ts"></script>
      </body></html>`,
    });

  for (const [atributo, rota] of [['data-cover-id', '/__fav-btn-novo__'], ['data-video', '/__fav-btn-antigo__']]) {
    await page.route(`${APP}${rota}`, montar(atributo));
    await page.goto(`${APP}${rota}`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('maphra-visitor', `e2e-attr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2200);

    await page.click('#fav-btn');
    await page.waitForTimeout(1800);
    const remoto = await page.evaluate(async () => {
      const visitante = encodeURIComponent(localStorage.getItem('maphra-visitor') ?? '');
      return (await (await fetch(`/api/favorites?visitorId=${visitante}`)).json()).favoriteId;
    });
    assert.equal(remoto, 'unethical', `o mount precisa funcionar com ${atributo}`);

    await page.click('#fav-btn');
    await page.waitForTimeout(1500);
  }

  await context.close();
});
