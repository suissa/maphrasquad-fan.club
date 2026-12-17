/**
 * Atualiza de forma segura os dados da pagina inicial e dos covers:
 *   1. data/videos.json (views/metadados reais dos covers do @MaphraMusic)
 *   2. data/reactions-by-song.json (reacoes novas mescladas sem perder as existentes)
 *   3. data/site.json (totais de covers, views e reacoes exibidos na home)
 *
 * Se o YouTube limitar alguma requisicao, preserva os valores anteriores
 * para nunca zerar ou reduzir artificialmente os numeros do site.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VIDEOS_PATH = join(ROOT, 'data', 'videos.json');
const REACTIONS_PATH = join(ROOT, 'data', 'reactions-by-song.json');
const SITE_PATH = join(ROOT, 'data', 'site.json');

function readJsonSafe(filePath, fallback) {
  if (!existsSync(filePath)) return fallback;
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function runNodeScript(relPath) {
  console.log(`[daily-refresh] rodando ${relPath}...`);
  execFileSync(process.execPath, [join(ROOT, relPath)], {
    cwd: ROOT,
    stdio: 'inherit',
    timeout: 15 * 60 * 1000,
  });
}

const prevVideos = readJsonSafe(VIDEOS_PATH, {});
const prevReactions = readJsonSafe(REACTIONS_PATH, {});
const prevSite = readJsonSafe(SITE_PATH, null);

// 1. Atualiza views e lista de covers do @MaphraMusic
try {
  runNodeScript('scripts/fetch-youtube.mjs');
  const fetchedVideos = readJsonSafe(VIDEOS_PATH, {});
  const mergedVideos = { ...prevVideos };
  for (const [id, nextVideo] of Object.entries(fetchedVideos)) {
    const prev = prevVideos[id] ?? {};
    const nextViews = typeof nextVideo.views === 'number' && nextVideo.views > 0 ? nextVideo.views : prev.views ?? null;
    mergedVideos[id] = {
      ...prev,
      ...nextVideo,
      views: nextViews,
      title: nextVideo.title || prev.title,
      lengthSeconds: nextVideo.lengthSeconds ?? prev.lengthSeconds ?? null,
      publish: nextVideo.publish || prev.publish || null,
      thumb: nextVideo.thumb || prev.thumb || null,
    };
  }
  writeFileSync(VIDEOS_PATH, JSON.stringify(mergedVideos, null, 2));
  console.log(`[daily-refresh] videos.json atualizado (${Object.keys(mergedVideos).length} videos)`);
} catch (err) {
  console.error('[daily-refresh] fetch-youtube falhou, mantendo videos.json anterior:', err.message);
  writeFileSync(VIDEOS_PATH, JSON.stringify(prevVideos, null, 2));
}

// 2. Atualiza reacoes e mescla por videoId para nunca perder reacoes ja coletadas
try {
  runNodeScript('scripts/fetch-reactions.mjs');
  const fetchedReactions = readJsonSafe(REACTIONS_PATH, {});
  const mergedReactions = { ...prevReactions };

  for (const [key, entry] of Object.entries(fetchedReactions)) {
    const prevEntry = prevReactions[key];
    const byId = new Map();
    for (const r of prevEntry?.reactions ?? []) {
      if (r?.id) byId.set(r.id, r);
    }
    for (const r of entry?.reactions ?? []) {
      if (!r?.id) continue;
      const old = byId.get(r.id);
      byId.set(r.id, {
        ...(old ?? {}),
        ...r,
        views: typeof r.views === 'number' && r.views > 0 ? r.views : (old?.views ?? r.views ?? 0),
        published: r.published || old?.published || null,
      });
    }
    mergedReactions[key] = {
      song: entry.song ?? prevEntry?.song,
      reactions: [...byId.values()],
    };
  }
  writeFileSync(REACTIONS_PATH, JSON.stringify(mergedReactions, null, 2));
  console.log(`[daily-refresh] reactions-by-song.json mesclado (${Object.keys(mergedReactions).length} musicas)`);
} catch (err) {
  console.error('[daily-refresh] fetch-reactions falhou, mantendo reactions-by-song.json anterior:', err.message);
  writeFileSync(REACTIONS_PATH, JSON.stringify(prevReactions, null, 2));
}

// 3. Reconstroi data/site.json com validacao de sanidade
try {
  runNodeScript('scripts/prepare-data.mjs');
  const nextSite = readJsonSafe(SITE_PATH, null);
  const prevSongs = prevSite?.totals?.songs ?? 0;
  const prevViews = prevSite?.totals?.views ?? 0;
  const prevRx = prevSite?.totals?.reactions ?? 0;

  if (
    !nextSite ||
    !nextSite.totals ||
    nextSite.totals.songs < prevSongs ||
    nextSite.totals.views < prevViews * 0.95 ||
    nextSite.totals.reactions < prevRx * 0.95
  ) {
    throw new Error(
      `Sanidade falhou (songs=${nextSite?.totals?.songs}, views=${nextSite?.totals?.views}, rx=${nextSite?.totals?.reactions})`,
    );
  }
  console.log(
    `[daily-refresh] site.json pronto: ${nextSite.totals.songs} covers, ${nextSite.totals.views} views, ${nextSite.totals.reactions} reacoes`,
  );
} catch (err) {
  console.error('[daily-refresh] prepare-data falhou, restaurando site.json anterior:', err.message);
  if (prevSite) {
    writeFileSync(SITE_PATH, JSON.stringify(prevSite, null, 2));
  }
  process.exit(1);
}
