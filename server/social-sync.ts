/**
 * Coletor diario do canal oficial — roda 1x por dia pelo cron e grava o
 * snapshot estatico que a API serve (`GET /api/social/youtube`).
 *
 * Nao consulta nada ao vivo em requisicao: aqui e o unico lugar que fala com o
 * YouTube. Se o canal mudar de formato ou o YouTube recusar a requisicao, o
 * snapshot anterior continua sendo servido e o cron falha com exit 1.
 *
 * Uso (src, sem build):  bun server/social-sync.ts
 * Uso (dist):            npm run sync:social
 *
 * Opcoes:
 *   --output <arquivo>  destino do JSON (padrao data/social/youtube.json)
 *   --handle <@canal>   canal alvo (padrao MAPHRA_YOUTUBE ou @MaphraMusic)
 *   --limit <n>         quantos videos guardar (padrao 20; o feed traz no max. 10)
 *   --days <n>          janela do agregado, em dias (padrao 365)
 *   --help
 */
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SocialApiClient } from './social-api-client.js';
import type { SocialApi } from './social-contract.js';
import { defaultSnapshotPath, type SocialSnapshot, type SnapshotPath, type SnapshotVideo } from './social-snapshot.js';
import { DEFAULT_CHANNEL, YouTubePublicClient } from './social-youtube.js';

declare const brand: unique symbol;

/** Numero ja validado, com etiqueta nominal (quantidade e janela nao se misturam). */
type BrandedNumber<Tag extends string> = number & { readonly [brand]: Tag };
/** Marca nominal: quantidade de itens ja validada. */
type Count = BrandedNumber<'Count'>;
/** Marca nominal: janela em dias ja validada. */
type Days = BrandedNumber<'Days'>;

export interface SyncOptions {
  readonly handle: string;
  readonly limit: Count;
  readonly days: Days;
}

function positive<Tag extends string>(raw: string | undefined, fallback: number, max: number): BrandedNumber<Tag> {
  const parsed = Number(raw ?? fallback);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback as BrandedNumber<Tag>;
  return Math.min(Math.floor(parsed), max) as BrandedNumber<Tag>;
}

export function parseArgs(argv: readonly string[]): { readonly options: SyncOptions; readonly output: SnapshotPath; readonly help: boolean } {
  let output = defaultSnapshotPath();
  let handle = process.env['MAPHRA_YOUTUBE'] ?? DEFAULT_CHANNEL;
  let limit = 20 as Count;
  let days = 365 as Days;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = argv[index + 1];
    switch (arg) {
      case '--output':
        if (next !== undefined) output = resolve(next) as SnapshotPath;
        index += 1;
        break;
      case '--handle':
        if (next !== undefined) handle = next;
        index += 1;
        break;
      case '--limit':
        limit = positive<'Count'>(next, 20, 100);
        index += 1;
        break;
      case '--days':
        days = positive<'Days'>(next, 365, 3650);
        index += 1;
        break;
      case '--help':
        return { options: { handle, limit, days }, output, help: true };
      default:
        break;
    }
  }

  return { options: { handle, limit, days }, output, help: false };
}

/** Fonte dos dados: canal publico real (padrao) ou API normalizada. */
export function dataSource(handle: string): SocialApi {
  const base = process.env['SOCIAL_API_BASE_URL']?.trim();
  return base !== undefined && base.length > 0 ? new SocialApiClient(base) : new YouTubePublicClient(handle);
}

/**
 * Monta o snapshot a partir de qualquer `SocialApi`.
 *
 * Exportado para teste: a suite injeta um cliente falso e confere o formato,
 * sem depender de o YouTube responder.
 */
export async function buildSnapshot(client: SocialApi, options: SyncOptions, now: Date = new Date()): Promise<SocialSnapshot> {
  const until = now.toISOString();
  const since = new Date(now.getTime() - options.days * 86_400_000).toISOString();

  const [conteudo, analytics] = await Promise.all([
    client.listContent('youtube', options.limit),
    client.getAccountAnalytics('youtube', options.handle, since, until),
  ]);

  const perfil = analytics.data.publicProfile;
  const videos: SnapshotVideo[] = conteudo.data
    .filter((item) => item.platform === 'youtube' && item.contentType === 'video')
    .slice(0, options.limit)
    .map((item) => ({
      id: item.contentId,
      title: item.title,
      url: item.permalink,
      thumbnailUrl: item.thumbnailUrl,
      publishedAt: item.publishedAt,
      views: item.metrics.views,
      likes: item.metrics.likes,
    }));

  const somaViews = videos.reduce((total, video) => total + (video.views ?? 0), 0);
  const somaLikes = videos.reduce((total, video) => total + (video.likes ?? 0), 0);
  return {
    schemaVersion: '1.0.0',
    generatedAt: now.toISOString(),
    source: conteudo.source,
    channel: {
      handle: perfil !== undefined ? profileHandle(perfil.canonicalUrl) : options.handle,
      displayName: perfil?.displayName ?? options.handle,
      url: perfil?.canonicalUrl ?? `https://www.youtube.com/${options.handle}`,
      subscribers: analytics.data.followers.current,
      subscribersLabel: perfil?.subscribersLabel ?? null,
      videos: perfil?.videos ?? null,
      totalViews: perfil?.totalViews ?? null,
      joinedLabel: perfil?.joinedLabel ?? null,
    },
    // Agregado do PROPRIO arquivo: o front pode recalcular a partir de `videos`
    // e sempre bate. O recorte por periodo e o que vai na chamada de analytics.
    totals: {
      videos: videos.length,
      views: somaViews,
      likes: somaLikes,
    },
    period: { since, until },
    videos,
  };
}

function profileHandle(canonicalUrl: string): string {
  const last = canonicalUrl.replace(/\/+$/, '').split('/').pop() ?? '';
  return last.startsWith('@') ? last : canonicalUrl;
}

/** Grava de forma atomica: o front nunca le um arquivo pela metade. */
export async function writeSnapshot(snapshot: SocialSnapshot, output: SnapshotPath): Promise<number> {
  await mkdir(dirname(output), { recursive: true });
  const body = JSON.stringify(snapshot, null, 2) + '\n';
  const temp = `${output}.tmp-${process.pid}`;
  await writeFile(temp, body, 'utf8');
  await rename(temp, output);
  return Buffer.byteLength(body, 'utf8');
}

async function main(): Promise<void> {
  const { options, output, help } = parseArgs(process.argv.slice(2));
  if (help) {
    console.log('uso: node server/dist/social-sync.js [--output <arquivo>] [--handle <@canal>] [--limit <n>] [--days <n>]');
    return;
  }

  const snapshot = await buildSnapshot(dataSource(options.handle), options);
  const bytes = await writeSnapshot(snapshot, output);
  console.log(
    `[social-sync] ${snapshot.videos.length} videos, ${snapshot.channel.subscribersLabel ?? 'inscritos ?'}, ` +
      `${snapshot.channel.totalViews ?? '?'} views totais -> ${output} (${(bytes / 1024).toFixed(1)} kB)`,
  );
}

const executedDirectly =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (executedDirectly) {
  main().catch((error: unknown) => {
    console.error(`[social-sync] falhou: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
