/**
 * Tour gravado do app: entra na home e percorre todas as telas fazendo as
 * interações reais (favoritar, curtir, filtrar, ampliar, buscar, publicar,
 * trocar reação no player, executar uma tool MCP, abrir perfil).
 *
 * Gera `docs/tour/tour.webm` (Playwright grava .webm) e, se houver ffmpeg,
 * converte para MP4. Rodar com o app no ar:
 *
 *   cd web && node scripts/record-tour.mjs
 *
 * Env: TOUR_BASE (padrão http://127.0.0.1:5199),
 *      TOUR_LOGIN_EMAIL / TOUR_LOGIN_SENHA (opcional, publica um post).
 */
import { chromium } from 'playwright';
import { execFile } from 'node:child_process';
import { mkdirSync, existsSync, readdirSync, renameSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '..', 'docs', 'tour');
const BASE = process.env['TOUR_BASE'] ?? 'http://127.0.0.1:5199';
const EMAIL = process.env['TOUR_LOGIN_EMAIL'] ?? '';
const SENHA = process.env['TOUR_LOGIN_SENHA'] ?? '';

mkdirSync(OUT, { recursive: true });

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

/** Legenda desenhada na tela para o vídeo explicar cada passo. */
async function legenda(page, texto) {
  await page.evaluate((t) => {
    let box = document.getElementById('__tour_label');
    if (box === null) {
      box = document.createElement('div');
      box.id = '__tour_label';
      Object.assign(box.style, {
        position: 'fixed',
        left: '16px',
        bottom: '16px',
        zIndex: '2147483647',
        padding: '10px 16px',
        borderRadius: '10px',
        background: 'rgba(10,10,14,0.88)',
        color: '#f5f5f5',
        font: '600 15px/1.35 system-ui, sans-serif',
        border: '1px solid rgba(225,29,72,0.65)',
        boxShadow: '0 6px 24px rgba(0,0,0,0.5)',
        pointerEvents: 'none',
        maxWidth: '72vw',
      });
      document.body.appendChild(box);
    }
    box.textContent = t;
  }, texto);
}

async function ir(page, caminho, texto) {
  await page.goto(`${BASE}${caminho}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(700);
  if (texto !== undefined) await legenda(page, texto);
  await pausa(900);
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: join(OUT, 'raw'), size: { width: 1440, height: 900 } },
    reducedMotion: 'reduce', // evita depender de WebGL no vídeo
    locale: 'pt-BR',
  });

  const page = await context.newPage();
  await page.addInitScript(() => {
    if (localStorage.getItem('maphra-visitor') === null) {
      localStorage.setItem('maphra-visitor', `tour-${Date.now()}`);
    }
  });

  /* 1. Home */
  await ir(page, '/app/', 'app: página inicial (covers, biografia, galeria)');
  await pausa(1200);

  /* 2. Covers: favoritar e curtir */
  await ir(page, '/app/covers/', 'Covers: 10 no catálogo');
  const favorita = page.locator('[data-fav-key]').first();
  const chave = await favorita.getAttribute('data-fav-key');
  await legenda(page, `Favoritar "${chave}" (só uma por pessoa)`);
  await favorita.click();
  await pausa(1400);

  const outra = page.locator('[data-fav-key]').nth(2);
  const chave2 = await outra.getAttribute('data-fav-key');
  await legenda(page, `Favoritar "${chave2}" troca a favorita — nunca duas`);
  await outra.click();
  await pausa(1600);

  const coracao = page.locator('.heart-like .elemental-heart-button').first();
  await legenda(page, 'Curtir com o coração (componente ElementalHeartLike)');
  await coracao.click();
  await pausa(1500);

  /* 3. Página de cover: player, reações, curtidas */
  await ir(page, '/app/covers/doomed/', 'Página de cover: favorita, coração e reações');
  await pausa(1000);

  const plays = page.locator('[data-play]');
  const totalPlays = await plays.count();
  await legenda(page, `Trocar a reação no player (${totalPlays} reações)`);
  await plays.nth(4).click();
  await pausa(1600);

  await legenda(page, 'Curtir uma reação');
  await page.locator('.reaction-list__item .heart-like .elemental-heart-button').nth(1).click();
  await pausa(1400);

  await legenda(page, 'Curtir o cover (coração grande)');
  await page.locator('.heart-like--cover .elemental-heart-button').first().click();
  await pausa(1500);

  /* 4. Biografia */
  await ir(page, '/app/biography/', 'Biografia: marcos, discografia e 14 referências');
  await page.mouse.wheel(0, 900);
  await pausa(1200);

  /* 5. Minha visão */
  await ir(page, '/app/vision/', 'Minha visão: manifesto completo');
  await page.mouse.wheel(0, 700);
  await pausa(1000);

  /* 6. Galeria: filtro por álbum + lightbox */
  await ir(page, '/app/gallery/', 'Galeria: 23 fotos em 2 álbuns');
  const albuns = page.locator('.album-tabs button');
  const nAlbuns = await albuns.count();
  if (nAlbuns > 1) {
    await legenda(page, 'Filtrar por álbum');
    await albuns.nth(1).click();
    await pausa(1300);
    await albuns.first().click();
    await pausa(900);
  }
  const foto = page.locator('.photo').first();
  if ((await foto.count()) > 0) {
    await legenda(page, 'Ampliar a foto (lightbox) — fecha com Esc');
    await foto.click();
    await pausa(1500);
    await page.keyboard.press('Escape');
    await pausa(900);
  }

  /* 7. Análises e Sugestões */
  await ir(page, '/app/analysis/', 'Análises vocais: 45 vídeos em 9 grupos');
  await page.mouse.wheel(0, 700);
  await pausa(1000);

  await ir(page, '/app/suggestions/', 'Sugestões de cover: 13 músicas');
  await pausa(1000);

  /* 8. Posts: timeline, tipos de post, curtir, compartilhar */
  await ir(page, '/app/timeline/', 'Posts da comunidade: texto, capa de música e arte');
  await pausa(1600);

  const postComCapa = page.locator('[data-post-kind="song"]').first();
  if ((await postComCapa.count()) > 0) {
    await legenda(page, 'Curtir um post com capa de música');
    await postComCapa.locator('.heart-like .elemental-heart-button').first().click();
    await pausa(1400);
  }

  const postArte = page.locator('[data-post-kind="art"]').first();
  if ((await postArte.count()) > 0) {
    await legenda(page, 'Curtir um post com arte');
    await postArte.locator('.heart-like .elemental-heart-button').first().click();
    await pausa(1400);
  }

  const postTexto = page.locator('[data-post-kind="text"]').first();
  if ((await postTexto.count()) > 0) {
    await legenda(page, 'Curtir um post de texto');
    await postTexto.locator('.heart-like .elemental-heart-button').first().click();
    await pausa(1400);
  }

  const compartilhar = page.locator('.post__share').first();
  if ((await compartilhar.count()) > 0) {
    await legenda(page, 'Compartilhar: copia a legenda pronta da API');
    await compartilhar.click();
    await pausa(1600);
  }

  /* 9. Sessão: entrar e publicar */
  const login = page.locator('[data-session="login"]');
  if (EMAIL.length > 0 && (await login.count()) > 0) {
    await legenda(page, 'Entrar na conta');
    await page.fill('input[type=email]', EMAIL);
    await page.fill('input[type=password]', SENHA);
    await login.locator('button[type=submit]').click();
    await page.waitForTimeout(2500);
    await legenda(page, 'Publicar um post com visibilidade');
    const texto = page.locator('.session__post textarea');
    if ((await texto.count()) > 0) {
      await texto.fill(`Tour automático do app — ${new Date().toLocaleString('pt-BR')} #tour`);
      await page.locator('.session__post select').selectOption('public');
      await pausa(700);
      await page.locator('.session__post button[type=submit]').click();
      await page.waitForTimeout(2500);
    }
  }

  /* 10. Perfil público com a favorita */
  await ir(page, '/app/profile/kaitomori/', 'Perfil público: favorita, músicas e artes');
  await pausa(1400);

  /* 11. MCP: executar uma tool */
  await ir(page, '/app/mcp/', 'Painel MCP: tools por HTTP');
  await pausa(1200);
  const rodar = page.locator('.mcp__run');
  if ((await rodar.count()) > 0) {
    await legenda(page, 'Executar a tool direto da interface');
    await rodar.click();
    await pausa(2200);
  }

  /* 12. Volta para a home fechando o tour */
  await ir(page, '/app/', 'Fim do tour — todas as telas percorridas');
  await pausa(1600);

  const video = page.video();
  await context.close();
  await browser.close();

  const bruto = await video.path();
  const webm = join(OUT, 'tour.webm');
  renameSync(bruto, webm);
  console.log('webm:', webm);

  // MP4 quando houver ffmpeg (o Playwright também instala um)
  const ffmpeg = process.env['FFMPEG'] ?? 'ffmpeg';
  try {
    await run(ffmpeg, ['-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', join(OUT, 'tour.mp4')]);
    console.log('mp4:', join(OUT, 'tour.mp4'));
  } catch (erro) {
    console.log('sem ffmpeg, ficou só o webm:', erro instanceof Error ? erro.message.slice(0, 120) : String(erro));
  }

  if (existsSync(join(OUT, 'raw'))) {
    console.log('frames crus em', join(OUT, 'raw'), readdirSync(join(OUT, 'raw')).length);
  }
}

await main();
