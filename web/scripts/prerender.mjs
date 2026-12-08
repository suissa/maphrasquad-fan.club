/**
 * Prerender do app React: o site publicado e o HTML que os proprios
 * componentes geram no Node.
 *
 * Fluxo:
 *   1. `npm run app`        -> bundle do navegador + shell em `dist/app`
 *   2. `vite build --ssr src/prerender.tsx --outDir dist/prerender`
 *   3. `node scripts/prerender.mjs` -> roda este script
 *
 * Cada rota vira `dist/<rota>/index.html` (conteudo no HTML, igual ao que o
 * navegador hidrata). Nada de template HTML escrito a mao: titulo, descricao,
 * canonical e o corpo saem dos componentes.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(SCRIPT_DIR, '..');
const REPO_ROOT = resolve(WEB_ROOT, '..');
const OUT = join(WEB_ROOT, 'dist');

const ORIGIN = 'https://maphrasquad-fan.club';

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    if (fallback === undefined) throw new Error(`[prerender] nao consegui ler ${path}`);
    return fallback;
  }
}

const site = readJson(join(REPO_ROOT, 'data', 'site.json'));
const analysisFlat = readJson(join(REPO_ROOT, 'data', 'analysis.json'));
const suggestions = readJson(join(REPO_ROOT, 'data', 'suggestions.json'));
const content = readJson(join(WEB_ROOT, 'data', 'content.json'));
const articles = readJson(join(WEB_ROOT, 'data', 'blog-articles.json'), []);

const byKey = new Map(site.songs.map((song) => [song.key, song]));

/** Mesmo slug de `src/lib/coverUrl.ts` (URL canonica `/cover/{banda}-{musica}/`). */
function slugPart(value) {
  return String(value)
    .trim()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9\s]+/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .toLowerCase();
}
function coverSlug(song) {
  return slugPart(song.artist) + "-" + slugPart(song.song);
}
const loaded = {
  catalog: {
    generatedAt: site.generatedAt ?? '',
    songs: site.songs,
    byKey,
    analysis: analysisFlat,
    suggestions,
  },
  content,
};

const bundlePath = join(OUT, 'prerender', 'prerender.js');
if (!existsSync(bundlePath)) {
  console.error('[prerender] bundle ausente — rode `npx vite build --ssr src/prerender.tsx --outDir dist/prerender`');
  process.exit(1);
}
const { render } = await import(pathToFileURL(bundlePath).href);

/** Rotas do app + metadados de <head>. */
const rotas = [];
function rota(path, titulo, descricao, extra = {}) {
  rotas.push({ path, titulo, descricao, ...extra });
}

const NOME = 'MAPHRA SQUAD';
rota('/', `${NOME} — a voz de MAPHRA em covers`, 'Arquivo de fãs sobre os covers vocais de MAPHRA: catálogo, reações, análises, biografia e galeria.');
rota('/biography/', `Biografia de MAPHRA — ${NOME}`, 'Trajetória de MAPHRA: do primeiro cover à Billboard, com a tabela completa de covers e visualizações.');
rota('/vision/', `Minha visão — ${NOME}`, 'O manifesto do MAPHRA SQUAD sobre a artista, os covers e o que vem depois do Capítulo 1.');
rota('/gallery/', `Galeria — ${NOME}`, 'Fotos de MAPHRA reunidas em álbuns pela comunidade.');
rota('/analysis/', `Análises vocais — ${NOME}`, 'Análises técnicas da voz de MAPHRA feitas por canais de YouTube.');
rota('/suggestions/', `Músicas para cover — ${NOME}`, 'Curadoria de músicas que combinam com a voz de MAPHRA, com o motivo de cada indicação.');
rota('/rankings/', `Rankings — ${NOME}`, 'Rankings comunitários de reações, remixes, mashups e análises.');
rota('/remixes/', `Remixes — ${NOME}`, 'Remixes feitos pela comunidade com os covers de MAPHRA.');
rota('/mashups/', `Mashups — ${NOME}`, 'Mashups feitos pela comunidade com os covers de MAPHRA.');
rota('/reactions/', `Reações — ${NOME}`, 'Todas as reações em vídeo aos covers de MAPHRA, por cover e por canal.');
rota('/compilations/', `Compilações — ${NOME}`, 'Compilações de reações organizadas por música, banda e canal.');
rota('/challenges/', `Desafios — ${NOME}`, 'Desafios criativos da comunidade MAPHRA SQUAD.');
rota('/invites/', `Convites — ${NOME}`, 'Convites para a comunidade MAPHRA SQUAD.');
rota('/official-likes/', `MAPHRA LIKE — ${NOME}`, 'Publicações oficiais curtidas pela comunidade.');
rota('/timeline/', `Novidades — ${NOME}`, 'A linha do tempo da comunidade: novos covers, reações e novidades.');
rota('/search/', `Busca universal — ${NOME}`, 'Busque covers, reações, análises, músicas e artigos por texto ou hashtag.');
rota('/novidades/', `Novidades oficiais — ${NOME}`, 'Publicações públicas dos canais oficiais de MAPHRA em um só feed.');
rota(
  '/MaphraGrowthz/',
  'MaphraGrowthz — Analyze · Create · Evolve',
  'MaphraGrowthz: reconhecimento explicável de contribuições verificáveis e rankings comunitários da MAPHRA.',
);
rota('/forum/', `Fórum — ${NOME}`, 'Discussões abertas da comunidade MAPHRA SQUAD.');
rota('/blog/', `Blog — ${NOME}`, 'Artigos, histórias e análises da comunidade MAPHRA SQUAD.');
rota('/account/', `Minha conta — ${NOME}`, 'Entre ou crie sua conta no MAPHRA SQUAD.', { robots: 'noindex, follow' });
rota('/mcp/', `MCP — ${NOME}`, 'Painel MCP do MAPHRA SQUAD.', { robots: 'noindex, follow' });

for (const song of site.songs) {
  rota(`/cover/${coverSlug(song)}/`, `${song.artist} - ${song.song} (cover de MAPHRA) | ${NOME}`,
    `O cover de ${song.song} (${song.artist}) feito por MAPHRA, com as ${song.totalReactions ?? 0} reações catalogadas.`);
  rota(`/reactions/${song.key}/`, `${song.song} — todas as reações | ${NOME}`,
    `${song.totalReactions ?? 0} reações ao cover de ${song.song} (${song.artist}) por MAPHRA.`);
  for (const reaction of song.reactions ?? []) {
    rota(`/reactions/${song.key}/${reaction.id}/`, `${reaction.title} — reação | ${NOME}`,
      `Reação de ${reaction.channel} ao cover de ${song.song} (${song.artist}) feito por MAPHRA.`);
  }
}
for (const entry of analysisFlat) {
  rota(`/analysis/${entry.id}/`, `${entry.title} — análise vocal | ${NOME}`,
    `Análise vocal de ${entry.channel} sobre o cover feito por MAPHRA.`);
}
for (const item of suggestions) {
  rota(`/suggestions/${item.id}/`, `${item.title} — música sugerida | ${NOME}`,
    `${item.artist} — ${item.song}: por que combina com a voz de MAPHRA.`);
}
for (const article of articles) {
  if (typeof article?.slug !== 'string') continue;
  const path = `/blog/${article.language === 'en' ? `${article.slug}-en` : article.slug}/`;
  rota(path, `${article.title} — ${NOME}`, article.excerpt ?? 'Artigo da comunidade MAPHRA SQUAD.');
}

/* ------------------------------- escrita -------------------------------- */

const shellPath = join(OUT, 'app', 'index.html');
if (!existsSync(shellPath)) {
  console.error('[prerender] shell ausente — rode `npm run app`');
  process.exit(1);
}
const shell = readFileSync(shellPath, 'utf8');

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Shell com head proprio por rota (o shell trazia noindex fixo e titulo do app). */
function montarShell({ path, titulo, descricao, robots }) {
  const url = `${ORIGIN}${path}`;
  return shell
    // o shell do app nasce em ingles; as paginas publicadas sao pt-BR
    .replace(/<html lang="[^"]*"/, '<html lang="pt-BR"')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(titulo)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/g, '')
    .replace(/\s*<meta name="robots"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<link rel="alternate" type="text\/html"[^>]*>/g, '')
    .replace(
      '</head>',
      `    <meta name="description" content="${esc(descricao)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta name="robots" content="${esc(robots ?? 'index, follow, max-image-preview:large, max-snippet:-1')}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MAPHRA SQUAD" />
    <meta property="og:title" content="${esc(titulo)}" />
    <meta property="og:description" content="${esc(descricao)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(titulo)}" />
    <meta name="twitter:description" content="${esc(descricao)}" />
  </head>`,
    );
}

function escrever(path, html) {
  const alvo = path === '/' ? join(OUT, 'index.html') : join(OUT, path, 'index.html');
  mkdirSync(dirname(alvo), { recursive: true });
  writeFileSync(alvo, html);

  // O gerador legado escrevia `<rota>.html` e o servidor prefere esse arquivo
  // ao `<rota>/index.html`. Com o React como dono da rota, o `.html` sobraria
  // como copia velha do HTML a mao: apagamos para a rota limpa servir o React.
  if (path !== '/') {
    const irmao = join(OUT, `${path.replace(/\/$/, '')}.html`);
    if (existsSync(irmao)) rmSync(irmao, { force: true });
  }
}

let ok = 0;
const falhas = [];
for (const item of rotas) {
  const shellRota = montarShell(item);
  try {
    const markup = render(item.path, loaded, articles);
    // O shell traz o spinner de boot dentro de #root; o markup React o substitui.
    const html = shellRota.replace(/(<div id="root">)[\s\S]*?(<\/div>\s*<script type="module")/, `$1${markup}$2`);
    escrever(item.path, html);
    ok += 1;
  } catch (erro) {
    falhas.push(`${item.path}: ${String(erro).split('\n')[0]}`);
    // sem SSR a rota continua funcionando no navegador (shell do app)
  }
}

console.log(`[prerender] ${ok}/${rotas.length} rotas com HTML do React`);
if (falhas.length > 0) {
  console.log(`[prerender] ${falhas.length} rota(s) caíram para o shell do app:`);
  for (const falha of falhas.slice(0, 12)) console.log('  -', falha);
}
