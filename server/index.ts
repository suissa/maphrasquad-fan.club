/**
 * maphrasquad — API (TypeScript) + servidor estatico
 *
 *   npm run build:api && npm start       # http://localhost:8338
 *   PORT=9000 node server/dist/index.js
 *
 * Rotas:
 *   GET|POST  /api/favorites     votos de "Minha favorita"
 *   POST      /api/track         registra uma interacao
 *   GET|POST  /api/prefs         preferencias (tema/idioma) do visitante
 *   POST      /api/auth/register cria conta de visitante
 *   POST      /api/auth/login    entra e devolve cookie de sessao
 *   POST      /api/auth/logout   sai
 *   GET       /api/auth/me       quem sou eu + minhas preferencias
 *   GET       /api/admin/stats   resumo (admin)
 *   GET       /api/admin/users   contas (admin)
 *   GET       /api/admin/events  eventos (admin)
 *   GET       /api/admin/export.csv
 *
 * Bancos: data/favorites.db e data/interactions.db (SQLite).
 */
import http from 'node:http';
import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import {
  generateAuthenticationOptions, generateRegistrationOptions, verifyAuthenticationResponse,
  verifyRegistrationResponse
} from '@simplewebauthn/server';
import type {
  AuthenticationResponseJSON, AuthenticatorTransport, RegistrationResponseJSON
} from '@simplewebauthn/server';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  PUBLIC, ROOT, countBy, countRows, dbI, getSiteSongs, listEvents, listUsers, nowISO, readPrefs,
  readState, savePrefs, RESERVED_NICKS, countryExists, ensureNick, getCountries, isValidNick,
  stmtArtDel, stmtArtGet, stmtArtGetAny, stmtArtMeta,
  stmtArtInsert, stmtArtList, stmtEvent, stmtMomentDel,
  stmtChallengeByValue, stmtChallengeInsert, stmtChallengePurge,
  stmtCodeAttempt, stmtCodeInsert, stmtCodeLatest, stmtCodePurge, stmtCodeUse,
  stmtMomentGet, stmtMomentInsert, stmtMomentList, stmtMomentUpdate, stmtNickOwner,
  stmtPasskeyById, stmtPasskeyByUser, stmtPasskeyInsert, stmtPasskeyTouch,
  stmtProfileByNick, stmtProfileGet, stmtProfileNickByUser, stmtProfileSetLikedGalleryPublic, stmtProfileUpsert, stmtUserById, stmtUserByPhone, stmtUserSetCountry,
  stmtRankAll, stmtRankClear, stmtRankSet, stmtVisitor,
  asFavoriteIdentity, favoriteIdentityOfUser, readFavoritePick, setFavorite
} from './db.js';
import { channelSnapshotPath, readSocialSnapshot } from './social-snapshot.js';
import { readAnalyticsSnapshot } from './analytics.js';
import {
  MAX_AUTHOR, MAX_BODY, addComment, adminListComments, adminModerate, authorOf, checkComment,
  cleanText, commentsFor, communitySummary, countsFor, galleryStateFor, identityOf, likedGalleryEntriesOf, rateCheck, ratePurge,
  ratingSummary, setRating, toggleHeart, validScope, validTarget, reactionCreatorRankings, dbC
} from './community.js';
import { cleanFavoriteIdentity, cleanFavoriteTarget, createFavoriteStore, isFavoriteScope } from './favorites.js';
import {
  CODE_TTL_MS, MAX_CODE_ATTEMPTS, cleanCodeInput, codeMessage, generateCode, hashCode, isValidCodeShape,
  phoneKey,
} from './twofa-code.js';
import { challengeFromClientData } from './webauthn.js';
import {
  RankingError,
  createRankingStore,
  isRankingKind,
  isRankingSort,
  rankingIdentity,
  toSongKey
} from './rankings.js';
import { ChallengeError, challengeIdentity, createChallengeStore, isChallengeKind } from './challenges.js';
import { VideoRejection, readYouTubeVideo, videoDescription } from './youtube.js';
import { InviteError, cleanInviteCode, createInviteStore, inviteIdentity } from './invites.js';
import { OfficialLikeError, createOfficialLikeStore, officialIdentity } from './official-likes.js';
import {
  blockUser, blockedBetween, canSeePost, createPost, deletePost, friendsVisibilityOf, getPost,
  listBlocked, listFeed, listFriends, listOwnPosts, listRequests, listSentRequests,
  listTimelineOf, removeFriend, respondFriendRequest, searchPublicPosts, searchUsers, sendFriendRequest,
  setFriendsVisibility, unblockUser, updatePost, validFriendsVisibility, validPostVisibility
} from './social.js';
import { forum, ForumError } from './forum.js';
import { createKarmaStore } from './karma.js';
import { createOfficialIntegrations } from './integrations.js';
import { getReachMetrics } from './reach.js';
import { ensureCmsSchema, cmsOverview, cmsListPosts, cmsSavePost, cmsListGalleries, cmsCreateGallery, cmsAddPhoto, cmsPhoto, cmsPublicPosts, cmsPublicGalleries } from './cms-postgres.js';
import { countMatchingTopThree, normalizeCompleteRanking } from './profile-ranking.js';
import { asDreamUserId, createDreamStore, DreamValidationError, parseDreamInput } from './dream.js';
import { asOriginalTempPath, asRawImageBuffer, ImageOptimizationError, optimizeGalleryImage, type ImageWidthPx } from './image-optimizer.js';
import { asLikedGalleryUserId, createLikedGalleryResolver } from './liked-gallery.js';
import {
  asOfficialGalleryActorId,
  asOfficialGalleryByteSize,
  asOfficialGalleryDimension,
  asOfficialGalleryFilename,
  asOfficialGalleryId,
  asOfficialGalleryMime,
  asOfficialGalleryPhotoId,
  createOfficialGalleryStore,
  OFFICIAL_GALLERY_PHOTO_MAX_WIDTH_PX,
  OfficialGalleryError,
} from './official-gallery.js';
import {
  asNotificationActorId, asNotificationBody, asNotificationHref, asNotificationId,
  asNotificationRecipientId, asNotificationTitle, createNotificationStore, type NotificationStreamEvent
} from './notifications.js';
import { asDuelUserId, createVocalDuelStore, findDuel, isDuelChoice } from './vocal-duels.js';
import { createReactionMetrics } from './reaction-metrics.js';
import { asHistoryIdentity, createInteractionHistory } from './interaction-history.js';
import { asCoverId, coverView, findCover } from './covers.js';
import {
  COOKIE, clearCookie, clearAttempts, createSession, createUser, createUser2FA, destroySession,
  findUserByEmail, findUserById, findUserByPhone, getSession, isPanelRole, normalizePhone, parseCookies, publicUser,
  purgeExpiredSessions, registerAttempt, sessionCookie, setActive, setRole, tooManyAttempts,
  touchLogin, validEmail, validPassword, verifyPassword
} from './auth.js';
import type { EventInput, FavoriteCover, Prefs, Stats, UserRow } from './types.js';

/* ---------- .env local (sem dependencia externa) ---------- */

/**
 * Carrega o .env da raiz do projeto sem sobrescrever variaveis ja definidas
 * no ambiente (systemd, docker compose, shell).
 */
function loadEnvFile(): void {
  let text: string;
  try {
    text = readFileSync(join(ROOT, '.env'), 'utf8');
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    const raw = line.trim();
    if (!raw || raw.startsWith('#')) continue;
    const eq = raw.indexOf('=');
    if (eq < 1) continue;
    const key = raw.slice(0, eq).trim();
    let value = raw.slice(eq + 1).trim();
    const quoted = (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"));
    if (quoted) value = value.slice(1, -1);
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile();

const PORT = Number(process.env.PORT || 8338);
const karma = createKarmaStore(dbI);
const officialIntegrations = createOfficialIntegrations(dbI);
const favorites = createFavoriteStore(dbC);
const rankings = createRankingStore(dbI);
const challenges = createChallengeStore(dbI);
const invites = createInviteStore(dbI);
const officialLikes = createOfficialLikeStore(dbI);
const vocalDuels = createVocalDuelStore(dbI);
const dreamStore = createDreamStore(dbI);
const notifications = createNotificationStore(dbI);
const officialGallery = createOfficialGalleryStore(dbI);
const likedGallery = createLikedGalleryResolver({
  repoRoot: ROOT,
  listHeartEntries: (uid) => likedGalleryEntriesOf(identityOf(null, uid)),
  findArtMeta: (artId) => stmtArtMeta.get(artId) as { id: string; user_id: string; filename: string | null } | undefined,
  findOfficialPhotoMeta: (photoId) => officialGallery.getPhotoMeta(photoId),
  findNickByUserId: (uid) => (stmtProfileNickByUser.get(uid) as { nick: string | null } | undefined)?.nick ?? null,
});
officialIntegrations.scheduleDaily();
const reactionMetrics = createReactionMetrics(dbI, getSiteSongs());
reactionMetrics.scheduleDaily();
const interactionHistory = createInteractionHistory(dbI);

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function sendJSON(res: ServerResponse, code: number, payload: unknown, headers?: Record<string, string>): void {
  const body = JSON.stringify(payload);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    ...(headers || {})
  });
  res.end(body);
}

/** Cover favorito de uma conta, resolvido para o front (null quando nao escolheu). */
function favoriteCoverOf(userId: string): FavoriteCover | null {
  const who = favoriteIdentityOfUser(userId);
  const coverId = asCoverId(readFavoritePick(who));
  if (!coverId) return null;
  const cover = findCover(coverId);
  if (!cover) return null;
  const votes = readState(who).votes;
  return { ...coverView(cover), votes: votes[coverId] || 0 };
}

const requestBodies = new WeakMap<IncomingMessage, unknown>();

async function readBody(req: IncomingMessage, limit = 1e6): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    if (size > limit) throw new Error('payload too large');
    chunks.push(buf);
  }
  if (!chunks.length) {
    requestBodies.set(req, {});
    return {};
  }
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
    requestBodies.set(req, parsed);
    return parsed;
  } catch {
    requestBodies.set(req, {});
    return {};
  }
}

function isSecure(req: IncomingMessage): boolean {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  if (proto === 'https') return true;
  const sock = req.socket as { encrypted?: boolean };
  return Boolean(sock && sock.encrypted);
}

/** Erro de dominio (code) com mensagem amigavel. */
function errCode(err: unknown): number {
  const c = (err as { code?: number } | null)?.code;
  return typeof c === 'number' ? c : 400;
}
function errMsg(err: unknown): string {
  return (err as Error | null)?.message || 'erro inesperado';
}

/**
 * Resposta padronizada dos rankings (#68): sempre { error, code }.
 * O cliente antigo le `error`; o novo usa `code` para decidir o que mostrar.
 */
function sendRankingError(res: ServerResponse, err: unknown): void {
  if (err instanceof RankingError) {
    sendJSON(res, err.status, { error: err.message, code: err.code });
    return;
  }
  if (errMsg(err) === 'payload too large') {
    sendJSON(res, 413, { error: 'payload too large', code: 'payload_too_large' });
    return;
  }
  sendJSON(res, errCode(err), { error: errMsg(err) });
}

/** Resolve um usuario por id ou por alias publico. */
function resolveUserId(raw: unknown): string | null {
  const v = String(raw || '').trim();
  if (!v) return null;
  if (stmtUserById.get(v)) return v;
  const prof = stmtProfileByNick.get(v.toLowerCase()) as { user_id: string } | undefined;
  return prof ? prof.user_id : null;
}

/* ==================== interacoes ==================== */
function trackEvent(body: EventInput, ua: string | undefined, userId: string | null): { ok: boolean; ts?: string; error?: string } {
  const type = String(body.type || '').trim().slice(0, 40);
  if (!type) return { ok: false, error: 'type obrigatorio' };
  const visitorId = String(body.visitorId || '').trim().slice(0, 64);
  const page = body.page ? String(body.page).slice(0, 200) : null;
  const target = body.target ? String(body.target).slice(0, 200) : null;
  let meta: string | null = null;
  if (body.meta != null) {
    try { meta = JSON.stringify(body.meta).slice(0, 2000); }
    catch { meta = String(body.meta).slice(0, 2000); }
  }
  const ts = nowISO();
  if (visitorId) stmtVisitor.run(visitorId, ts, ts, ua ? String(ua).slice(0, 300) : null);
  stmtEvent.run(ts, visitorId || null, userId, type, page, target, meta);
  return { ok: true, ts };
}

/* ==================== admin ==================== */
function stats(days: number | null): Stats {
  const where = days ? " WHERE ts >= datetime('now','-" + Number(days) + " day')" : '';
  void where;
  return {
    total: countRows('SELECT COUNT(*) AS n FROM events'),
    visitors: countRows('SELECT COUNT(*) AS n FROM visitors'),
    users: countRows('SELECT COUNT(*) AS n FROM users'),
    sessions: countRows('SELECT COUNT(*) AS n FROM sessions'),
    last24h: countRows("SELECT COUNT(*) AS n FROM events WHERE ts >= datetime('now','-1 day')"),
    last7d: countRows("SELECT COUNT(*) AS n FROM events WHERE ts >= datetime('now','-7 day')"),
    byType: countBy('SELECT type, COUNT(*) AS n FROM events GROUP BY type ORDER BY n DESC'),
    byDay: countBy("SELECT substr(ts,1,10) AS day, COUNT(*) AS n FROM events WHERE ts >= datetime('now','-14 day') GROUP BY day ORDER BY day"),
    topPages: countBy("SELECT page, COUNT(*) AS n FROM events WHERE type='pageview' GROUP BY page ORDER BY n DESC LIMIT 25"),
    topSearch: countBy("SELECT target, COUNT(*) AS n FROM events WHERE type='search' GROUP BY target ORDER BY n DESC LIMIT 25"),
    topPlays: countBy("SELECT target, COUNT(*) AS n FROM events WHERE type='play' GROUP BY target ORDER BY n DESC LIMIT 25"),
    topFavorites: countBy("SELECT target, COUNT(*) AS n FROM events WHERE type='favorite' GROUP BY target ORDER BY n DESC LIMIT 25"),
    themes: countBy("SELECT value AS theme, COUNT(*) AS n FROM preferences WHERE key='theme' GROUP BY value"),
    langs: countBy("SELECT value AS lang, COUNT(*) AS n FROM preferences WHERE key='lang' GROUP BY value"),
    recent: listEvents({ limit: 80 }),
    topVisitors: countBy('SELECT visitor_id, COUNT(*) AS n FROM events GROUP BY visitor_id ORDER BY n DESC LIMIT 25')
  };
}

function csvRows(rows: ReturnType<typeof listEvents>): string {
  const head = 'ts,type,page,target,visitor_id,user_id';
  const body = rows.map((r) => [r.ts, r.type, r.page, r.target, r.visitor_id, r.user_id]
    .map((v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\n');
  return head + '\n' + body + '\n';
}

/* ==================== 2FA: helpers ==================== */
function sha256Hex(value: string): string {
  return createHash('sha256').update(String(value)).digest('hex');
}

function requestOrigin(req: IncomingMessage): string {
  const host = String(req.headers.host || 'localhost');
  return (isSecure(req) ? 'https' : 'http') + '://' + host;
}

function requestRpId(req: IncomingMessage): string {
  if (process.env.RP_ID) return process.env.RP_ID;
  const host = String(req.headers.host || 'localhost');
  return host.split(':')[0];
}

/** Chave do desafio WebAuthn na tabela `auth_challenges`. */
function passkeyKey(momento: 'register' | 'login', userId?: string): string {
  return sha256Hex('passkey:' + momento + (userId === undefined ? '' : ':' + userId));
}

/** WebAuthn devolve `user.id` como Uint8Array; o navegador espera base64url. */
function clientOptions(options: unknown): Record<string, unknown> {
  const copia = JSON.parse(JSON.stringify(options)) as Record<string, unknown>;
  const alvo = copia.user as { id?: unknown } | undefined;
  const cru = (options as { user?: { id?: unknown } }).user?.id;
  if (alvo && alvo.id && cru instanceof Uint8Array) alvo.id = Buffer.from(cru).toString('base64url');
  return copia;
}

/**
 * Envio de mensagem pelo WhatsApp (evolution-go).
 *
 * O limite de tempo e generoso de proposito: no primeiro envio para um numero
 * novo a evolution-go valida o contato e troca o JID pelo LID antes de mandar,
 * e isso ja levou 7,6s em producao. Com 5s a requisicao era abortada com a
 * mensagem ja entregue no celular, e a tela dizia que o envio falhou.
 */
async function sendWhatsApp(phone: string, text: string): Promise<void> {
  const base = process.env.EVOLUTION_GO_URL || 'http://localhost:24000';
  const apiKey = process.env.EVOLUTION_GO_API_KEY || '';
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) headers.apikey = apiKey;
  let res: Awaited<ReturnType<typeof fetch>>;
  try {
    res = await fetch(base.replace(/\/$/, '') + '/send/text', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({ number: phone, text: text }),
      signal: AbortSignal.timeout(Number(process.env.EVOLUTION_GO_TIMEOUT_MS || 25000))
    });
  } catch (e) {
    const nome = (e as Error).name;
    if (nome === 'TimeoutError' || nome === 'AbortError') throw new Error('whatsapp sem resposta');
    throw e;
  }
  if (!res.ok) {
    // a evolution-go responde 500 com o motivo no corpo; "not registered" e o
    // caso comum de numero digitado errado, e merece mensagem propria na tela
    const detalhe = await res.text().catch(() => '');
    // mensagens conhecidas da evolution-go: a versao antiga diz `not registered`,
    // a atual responde `recipient is not on WhatsApp: no LID found for ...`
    if (/not registered|not on whatsapp|no lid found/i.test(detalhe)) throw new Error('numero sem whatsapp');
    throw new Error('evolution-go HTTP ' + res.status);
  }
}
/* ==================== 2FA em modo gateway (packages/2FA/gateway) ==================== */

/**
 * O gateway do projeto packages/2FA roda a parte (packages/2FA/gateway/maphra-server.js).
 * Com TWOFA_MODE=gateway a API delega o magic-link e a passkey para ele, mas mantem
 * a sessao do site (cookie HttpOnly) e a base local (usuario, pais, alias).
 */
const TWOFA_MODE = String(process.env.TWOFA_MODE || 'native').toLowerCase();
const GATEWAY_URL = String(process.env.GATEWAY_URL || 'http://127.0.0.1:3001').replace(/\/$/, '');

interface GatewayState { phone: string; country: string; mode?: string; }

const gatewayStates = new Map<string, GatewayState>();

async function gatewayFetch(path: string, body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(GATEWAY_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(Number(process.env.GATEWAY_TIMEOUT_MS || 30000))
  });
  const txt = await res.text();
  let data: Record<string, unknown> = {};
  try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { error: 'resposta invalida' }; }
  if (!res.ok) throw new Error(String(data.error || ('HTTP ' + res.status)));
  return data;
}

function gatewayToken(link: string): string {
  const hash = link.split('#link=')[1];
  if (hash) return decodeURIComponent(hash);
  const query = link.split('?token=')[1];
  return query ? decodeURIComponent(query) : '';
}

/* ==================== estatico ==================== */
/**
 * Rotas antigas em portugues -> nome canonico em ingles.
 *
 * A troca preserva link antigo, bookmark, link do WhatsApp ja enviado e o que
 * estiver indexado: tudo responde 301 para a rota nova em vez de 404.
 */
const LEGACY_ROUTES: Record<string, string> = {
  biografia: 'biography',
  visao: 'vision',
  galeria: 'gallery',
  analises: 'analysis',
  sugestoes: 'suggestions',
  reacoes: 'reactions',
  conta: 'account',
  perfil: 'profile',
  buscar: 'search',
};

/** Build do app (`web/dist`): fonte dos estáticos que o deploy não copia. */
const WEB_DIST = normalize(join(ROOT, 'web', 'dist'));

/**
 * Rotas do app React servidas na raiz (`/gallery/`, `/rankings/`, ...).
 *
 * Fica numa constante só porque duas decisões dependem dela: servir o shell do
 * SPA e decidir se um `.html` legado deve virar 301.
 */
const ROTAS_DO_APP = [
  'covers',
  'desktop',
  'biography',
  'vision',
  'gallery',
  'analysis',
  'suggestions',
  'rankings',
  'remixes',
  'mashups',
  'music-videos',
  'reactions',
  'account',
  'timeline',
  'compilations',
  'challenges',
  'invites',
  'official-likes',
  'duels',
  'my-dream',
  'mcp',
  'forum',
  'admin',
] as const;

/**
 * Paginas do site antigo que mudaram de nome, mas nao para ingles.
 *
 * Chave = arquivo sem `.html` (minusculo); valor = rota limpa sem barras.
 */
const PAGINAS_RENOMEADAS: Record<string, string> = {
  'analise-vocal': 'analysis',
  'analises-tecnicas': 'analysis',
  convites: 'invites',
  desafios: 'challenges',
  duelos: 'duels',
  melhor: 'duels',
  'best-music-videos': 'music-videos',
  clipes: 'music-videos',
  'maphra-like': 'official-likes',
  'musicas-para-cover': 'suggestions',
  'reaction-compilations': 'compilations',
};

/**
 * Rota limpa de uma pagina antiga, ou `null` quando nao ha destino melhor.
 *
 * Usada nos dois casos: pedido com `.html` e pedido ja sem extensao (o proxy
 * tira a extensao antes de chamar o Node). Sem isto sobravam URLs `.html`
 * respondendo 200 com o mesmo conteudo da rota nova.
 */
function destinoDePaginaAntiga(caminho: string): string | null {
  const slug = caminho.replace(/^\/+/, '').replace(/\/+$/, '');
  if (slug === '') return null;
  const chave = slug.toLowerCase();
  // Home antiga do site gerado.
  if (chave === 'index') return '/';
  const novo = LEGACY_ROUTES[chave] ?? PAGINAS_RENOMEADAS[chave];
  if (novo !== undefined) return '/' + novo + '/';
  if ((ROTAS_DO_APP as readonly string[]).includes(slug)) return '/' + slug + '/';
  // O manual e a unica pagina com `Index.html` maiusculo no meio do caminho.
  if (chave === 'maphragrowthz/index') return '/MaphraGrowthz/';
  // Cover gerado: o arquivo e solto, a rota boa e a pasta.
  if (resolveArquivo('/covers/' + slug + '/index.html') !== null) return '/covers/' + slug + '/';
  // Pagina antiga de musica (`/doomed/`, `/silence/`): o site antigo tinha uma
  // pagina por musica e o app agrupa em `/cover/<artista>-<musica>/`. Sem isto
  // esses links (indexados e espalhados em posts) respondiam 404.
  const cover = coverDAMusica(chave);
  if (cover !== null) return '/cover/' + cover + '/';
  return null;
}

/** Chaves de capa que o build gerou (`cover/<artista>-<musica>.html`). */
let cacheDeCovers: readonly string[] | null = null;
function chavesDeCover(): readonly string[] {
  if (cacheDeCovers !== null) return cacheDeCovers;
  const pasta = resolveArquivo('/cover') ?? join(WEB_DIST, 'cover');
  const chaves: string[] = [];
  try {
    for (const entrada of readdirSync(pasta)) {
      // o build gera a pasta com index.html e, em alguns casos, o arquivo
      // solto .html: os dois viram chave
      if (entrada.endsWith('.html')) chaves.push(entrada.slice(0, -'.html'.length));
      else if (existsSync(join(pasta, entrada, 'index.html'))) chaves.push(entrada);
    }
  } catch {
    // build sem as paginas de cover: o mapa fica vazio e nada e redirecionado
  }
  cacheDeCovers = chaves;
  return chaves;
}

/**
 * Cover cujo nome de musica bate com o slug antigo.
 *
 * A chave e `<artista>-<musica>`, entao a comparacao e por sufixo: `doomed`
 * casa com `bring_me_the_horizon-doomed` e `kill-or-be-killed` com
 * `jutes-kill_or_be_killed` (hifen e sublinhado contam igual).
 */
function coverDAMusica(chave: string): string | null {
  const alvo = chave.replace(/_/g, '-');
  for (const cover of chavesDeCover()) {
    const normal = cover.toLowerCase().replace(/_/g, '-');
    if (normal === alvo || normal.endsWith('-' + alvo)) return cover;
  }
  return null;
}

/** Caminho de um estático que existe em `dist/` ou, na falta, em `web/dist/`. */
/** Rota com barra final serve HTML de outra pasta: sem `<base href="/">`
 *  os links relativos (`assets/app.js`) viram `/rota/assets/app.js` e a
 *  pagina fica sem CSS e sem JS. */
function comBase(html: string): string {
  if (/<base\s/i.test(html)) return html;
  return html.replace(/<head[^>]*>/i, (tag) => tag + '\n<base href="/" />');
}

function resolveArquivo(alvo: string): string | null {
  const noDist = normalize(join(PUBLIC, alvo));
  if (!noDist.startsWith(PUBLIC)) return null;
  if (existsSync(noDist)) return noDist;
  const noWebDist = normalize(join(WEB_DIST, alvo));
  if (noWebDist.startsWith(WEB_DIST) && existsSync(noWebDist)) return noWebDist;
  return null;
}

async function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string): Promise<void> {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';

  // `/index.html` era a home antiga do site gerado: manda para o app em `/`.
  if (pathname === '/index.html') {
    const busca = new URL(req.url ?? '/', 'http://localhost').search;
    res.writeHead(301, { Location: '/' + busca });
    res.end();
    return;
  }

  // URL com `.html` cai na rota limpa: o canonical e o sitemap usam `/rota/`,
  // entao `/rota.html` vira 301 e nao uma segunda copia indexavel do conteudo.
  if (rel !== '/index.html' && !rel.startsWith('/app/') && extname(rel) === '.html') {
    const semExtensao = rel.slice(0, -'.html'.length);
    const busca = new URL(req.url ?? '/', 'http://localhost').search;
    const redirecionar = (destino: string): void => {
      res.writeHead(301, { Location: destino + busca });
      res.end();
    };
    // Destino conhecido (ingles, rota do app, cover, manual): vai direto.
    const alvo = destinoDePaginaAntiga(semExtensao);
    if (alvo !== null) {
      redirecionar(alvo);
      return;
    }
    // Pagina gerada com pasta (`/analysis/<id>.html`): a rota limpa e a pasta.
    if (resolveArquivo(semExtensao + '/index.html') !== null) {
      redirecionar(`${semExtensao}/`);
      return;
    }
    // Qualquer outra pagina do site antigo: a URL limpa e o caminho sem a
    // extensao. O servidor serve `/x/` a partir de `x.html` com `<base href="/">`.
    if (resolveArquivo(rel) !== null) {
      redirecionar(`${semExtensao}/`);
      return;
    }
  }

  // Pedido ja sem extensao vindo do proxy (`.html` removido antes do Node):
  // `/convites` -> `/invites/`, `/MaphraGrowthz/Index` -> `/MaphraGrowthz/`.
  if (extname(rel) === '') {
    const alvo = destinoDePaginaAntiga(rel);
    if (alvo !== null && alvo !== rel.replace(/\/+$/, '') + '/') {
      const busca = new URL(req.url ?? '/', 'http://localhost').search;
      res.writeHead(301, { Location: alvo + busca });
      res.end();
      return;
    }
  }

  // rota antiga (com ou sem barra final, e com subcaminho, ex.: /perfil/nick/)
  const legado = /^\/([a-z-]+)(\/.*)?$/.exec(rel);
  const nomeNovo = legado === null ? undefined : LEGACY_ROUTES[legado[1] ?? ''];
  if (nomeNovo !== undefined) {
    const sufixo = legado?.[2] ?? '';
    const busca = new URL(req.url ?? '/', 'http://localhost').search;
    res.writeHead(301, { Location: `/${nomeNovo}${sufixo === '' ? '/' : sufixo}${busca}` });
    res.end();
    return;
  }
  const legalFile =
    rel === '/privacy-policy.html' || rel === '/privacy-policy' || rel === '/privacy-policy/'
      ? join(ROOT, 'web', 'privacy-policy.html')
      : rel === '/terms-of-service.html' || rel === '/terms-of-service' || rel === '/terms-of-service/'
        ? join(ROOT, 'web', 'terms-of-service.html')
        : null;
  if (legalFile && existsSync(legalFile)) {
    const html = await readFile(legalFile);
    res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
    res.end(html);
    return;
  }

  // Favicons: sempre responde a imagem, mesmo quando o build nao copiou o
  // arquivo para `dist/` (o deploy so leva `dist/app` e `dist/data` de
  // `web/dist`). Sem isto o pedido caia no fallback HTML — text/html no lugar
  // do PNG — e a aba ficava sem icone (ex.: /account/).
  const favicon = /^\/(favicon(?:-32|-192|-bg)?\.png|favicon\.ico|apple-touch-icon\.png)$/.exec(pathname);
  if (favicon !== null) {
    const nome = favicon[1];
    const noDist = join(PUBLIC, nome);
    const naOrigem = join(ROOT, 'web', 'public', nome);
    const arquivo = existsSync(noDist) ? noDist : existsSync(naOrigem) ? naOrigem : null;
    if (arquivo !== null) {
      const buf = await readFile(arquivo);
      res.writeHead(200, {
        'Content-Type': extname(arquivo).toLowerCase() === '.ico' ? MIME['.ico'] : MIME['.png'],
        'Content-Length': buf.length,
        'Cache-Control': 'public, max-age=604800'
      });
      res.end(buf);
      return;
    }
  }

  // app React na raiz (`/` e rotas sem prefixo /app, mantendo /app/* por compatibilidade)
  const cleanRoute = rel.endsWith('/') ? rel : rel + '/';
  const isReactRoute =
    pathname === '/' ||
    pathname === '' ||
    rel === '/app' ||
    rel.startsWith('/app/') ||
    new RegExp('^/(' + ROTAS_DO_APP.join('|') + ')/$').test(cleanRoute) ||
    /^\/(covers?|profile|gallery)\/[^/]+\/$/.test(cleanRoute) ||
    /^\/profile\/[a-z0-9_-]{2,32}\/(my-dream|dream)\/$/.test(cleanRoute);
  if (isReactRoute) {
    // O HTML prerenderizado da rota vem antes da casca do app: desde o site em
    // React (`npm run build:site`) cada rota tem seu arquivo com o conteudo
    // dentro, e servir a casca devolvia pagina vazia para o buscador. A ordem
    // segue o `web/scripts/serve.mjs`: `<rota>.html` primeiro, depois
    // `<rota>/index.html`, e a casca so quando a rota ainda nao tem HTML.
    const ehRaiz = rel === '/index.html';
    const alvos = ehRaiz ? [rel] : [cleanRoute.slice(0, -1) + '.html', cleanRoute + 'index.html'];
    for (const alvo of alvos) {
      const achado = resolveArquivo(alvo);
      if (achado === null || !(await stat(achado)).isFile()) continue;
      const html = comBase(await readFile(achado, 'utf8'));
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
      res.end(html);
      return;
    }
    const shell = join(PUBLIC, 'app', 'index.html');
    const candidate = normalize(join(PUBLIC, rel));
    const isFile = rel !== '/index.html' && existsSync(candidate) && (await stat(candidate)).isFile();
    if (!isFile && (pathname === '/' || pathname === '' || extname(rel) === '') && existsSync(shell)) {
      const html = await readFile(shell);
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
      res.end(html);
      return;
    }
  }
  // rota publica de perfil: /{nick} -> pagina publica (sem login)
  const nickPath = rel.replace(/\/+$/, '');
  // `/blog/`, `/search/`, `/forum/` sao paginas do site, nao perfis: o perfil
  // so responde quando nao existe `dist/<rota>.html` nem `dist/<rota>/index.html`.
  const nickEhPagina =
    resolveArquivo(nickPath + '.html') !== null || resolveArquivo(nickPath + '/index.html') !== null;
  // `/profile/<nick>/dream/` redireciona para a rota canonica `/profile/<nick>/my-dream/`.
  const dreamAlias = nickPath.match(/^\/profile\/([a-z0-9_-]{2,32})\/dream$/);
  if (dreamAlias) {
    const busca = new URL(req.url ?? '/', 'http://localhost').search;
    res.writeHead(301, { Location: '/profile/' + dreamAlias[1] + '/my-dream/' + busca });
    res.end();
    return;
  }
  // `/u/<nick>/` foi o endereco que o menu do app usou por um tempo.
  if (/^\/u\/[a-z0-9][a-z0-9_-]{1,31}$/.test(nickPath)) {
    const busca = new URL(req.url ?? '/', 'http://localhost').search;
    res.writeHead(301, { Location: '/profile' + nickPath.slice(2) + '/' + busca });
    res.end();
    return;
  }
  if (!extname(nickPath) && !nickEhPagina && /^\/[a-z0-9][a-z0-9_-]{1,31}$/.test(nickPath)) {
    // O site em React nao gera mais `perfil-public.html`: o perfil e uma rota do
    // app (`/profile/<nick>/`). Link antigo `/<nick>/` (o que o dono divulgou)
    // vira 301 para a rota nova quando o nick existe, e 404 quando nao existe —
    // antes o servidor devolvia a home com 200 e o Google indexava como perfil.
    const nick = nickPath.slice(1);
    const dono = stmtNickOwner.get(nick) as { user_id: string } | undefined;
    if (dono !== undefined) {
      const busca = new URL(req.url ?? '/', 'http://localhost').search;
      res.writeHead(301, { Location: '/profile/' + nick + '/' + busca });
      res.end();
      return;
    }
  }
  const filePath = normalize(join(PUBLIC, rel));
  if (!filePath.startsWith(PUBLIC)) { res.writeHead(403); res.end('Forbidden'); return; }
  // SEO gerado pelo build do app (sitemap, robots, llms, feed) mora em `web/dist`:
  // o deploy copia so `dist/app` e `dist/data`, entao sem este fallback o
  // /sitemap.xml caia no index.html com text/html.
  const irmaoHtml = rel.endsWith('/') && rel !== '/' ? resolveArquivo(rel.slice(0, -1) + '.html') : null;
  const arquivo = resolveArquivo(rel) ?? irmaoHtml;
  if (arquivo === null) {
    // Pagina antiga ainda sem HTML no build (`/doomed/`): se o mapa conhece um
    // destino novo, manda para ele em vez de responder 404.
    const antiga = destinoDePaginaAntiga(rel);
    if (antiga !== null && antiga !== rel) {
      const busca = new URL(req.url ?? '/', 'http://localhost').search;
      res.writeHead(301, { Location: antiga + busca });
      res.end();
      return;
    }
    // Rota que nao existe responde 404 de verdade: antes devolvia a home com
    // status 200, e o Google indexava qualquer URL inventada como se fosse o
    // site. O corpo e o `404.html` que o build do React gera.
    const naoEncontrada = resolveArquivo('/404.html');
    if (naoEncontrada !== null) {
      const html = comBase(await readFile(naoEncontrada, 'utf8'));
      res.writeHead(404, {
        'Content-Type': MIME['.html'],
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, follow'
      });
      res.end(html);
      return;
    }
    res.writeHead(404, { 'Content-Type': MIME['.txt'], 'X-Robots-Tag': 'noindex' });
    res.end('Not found');
    return;
  }
  const info = await stat(arquivo);
  if (info.isDirectory()) {
    // `/rota/` serve o proprio conteudo (`rota.html`), que e o que o canonical
    // declara; `rota/index.html` e so o stub de compatibilidade.
    // O manual do MaphraGrowthz e copiado como `Index.html` (I maiusculo) e o
    // Linux separa maiuscula de minuscula: sem esta terceira tentativa a pasta
    // existia mas respondia 404.
    const semBarra = rel.replace(/\/$/, '');
    const conteudo = semBarra === '' ? null : resolveArquivo(semBarra + '.html');
    const alvo =
      conteudo ?? resolveArquivo(semBarra + '/index.html') ?? resolveArquivo(semBarra + '/Index.html');
    if (alvo !== null) {
      const html = comBase(await readFile(alvo, 'utf8'));
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
      res.end(html);
      return;
    }
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = extname(arquivo).toLowerCase();
  // `/blog/` servido por `blog.html`: mesma correcao de caminho relativo.
  if (ext === '.html' && rel.endsWith('/') && arquivo === irmaoHtml) {
    const html = comBase(await readFile(arquivo, 'utf8'));
    res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
    res.end(html);
    return;
  }
  const buf = await readFile(arquivo);
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': buf.length,
    'Cache-Control': ['.html', '.css', '.js', '.mjs'].includes(ext) ? 'no-cache' : 'public, max-age=86400'
  });
  res.end(buf);
}

/* ==================== servidor ==================== */
const server = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {
  const url = new URL(req.url || '/', 'http://' + (req.headers.host || 'localhost'));
  const secure = isSecure(req);
  const ua = req.headers['user-agent'];
  const cookies = parseCookies(req);
  const session = getSession(cookies[COOKIE]);

  // historico imutavel: toda interacao que muda estado entra no log encadeado
  res.on('finish', () => {
    const method = String(req.method || '').toUpperCase();
    if (method !== 'POST' && method !== 'PUT' && method !== 'PATCH' && method !== 'DELETE') return;
    if (!url.pathname.startsWith('/api/')) return;
    const who = asHistoryIdentity(identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null));
    if (!who) return;
    try {
      interactionHistory.append({
        who,
        method,
        path: url.pathname,
        status: res.statusCode,
        body: requestBodies.get(req)
      });
    } catch (err) {
      // o log nunca pode derrubar a requisicao do usuario
      console.error('[interaction-history] falhou:', err instanceof Error ? err.message : err);
    }
  });

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
    });
    res.end();
    return;
  }

  try {
    /* ---------- favoritos ---------- */
    if (url.pathname === '/api/favorites') {
      // favorita e uma por identidade: conta (u:) ou visitante (v:)
      const favoriteIdentity = (visitorId: string | null) =>
        asFavoriteIdentity(identityOf(visitorId, session ? session.user.id : null));

      if (req.method === 'GET') {
        return sendJSON(res, 200, readState(favoriteIdentity(cleanText(url.searchParams.get('visitorId'), 64) || null)));
      }
      if (req.method === 'POST') {
        const body = await readBody(req);
        const who = favoriteIdentity(cleanText(body.visitorId, 64) || null);
        if (!who) return sendJSON(res, 400, { error: 'identidade obrigatoria: envie visitorId ou entre na sua conta' });
        if (!body.coverId) return sendJSON(res, 400, { error: 'coverId obrigatorio' });
        // identificador do cover e o id do catalogo; id de YouTube nao e aceito
        const coverId = asCoverId(body.coverId);
        if (!coverId) return sendJSON(res, 400, { error: 'cover desconhecido: use o id do cover (ex. take-me-back-to-eden)' });
        const on = body.on === true ? true : body.on === false ? false : undefined;
        return sendJSON(res, 200, setFavorite(who, coverId, on));
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    if (url.pathname === '/api/reaction-views') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const rawIds = url.searchParams.get('ids');
      const ids = rawIds ? rawIds.split(',').slice(0, 2000).map((id) => id.trim()) : undefined;
      return sendJSON(res, 200, { metrics: reactionMetrics.list(ids), status: reactionMetrics.status() });
    }

    if (url.pathname === '/api/official-updates') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      return sendJSON(res, 200, { items: officialIntegrations.feed(Number(url.searchParams.get('limit') || 30)) });
    }

    /* ---------- snapshot social (coletado 1x por dia, estatico) ---------- */
    if (url.pathname === '/api/social/youtube' || url.pathname === '/api/social') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const snapshot = readSocialSnapshot();
      if (snapshot === null) {
        return sendJSON(res, 503, {
          error: 'snapshot social ausente',
          hint: 'rode npm run sync:social (o cron roda 1x por dia)'
        });
      }
      // estatico e datado: cache curto no browser, revalidacao barata no proxy
      return sendJSON(res, 200, snapshot, {
        'Cache-Control': 'public, max-age=1800, stale-while-revalidate=86400'
      });
    }

    /* ---------- canal @maphrasquad (pagina /channel/, atualizado pelo cron) ---------- */
    if (url.pathname === '/api/channel') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const snapshot = readSocialSnapshot(channelSnapshotPath());
      if (snapshot === null) {
        return sendJSON(res, 503, {
          error: 'snapshot do canal ausente',
          hint: 'rode npm run sync:channel (o cron roda 1x por dia)'
        });
      }
      return sendJSON(res, 200, snapshot, {
        'Cache-Control': 'public, max-age=600, stale-while-revalidate=86400'
      });
    }

    /* ---------- analytics @MaphraMusic (pagina /analytics/, historico mensal + cron) ---------- */
    if (url.pathname === '/api/analytics/maphra') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const snapshot = readAnalyticsSnapshot();
      if (snapshot === null) {
        return sendJSON(res, 503, {
          error: 'snapshot de analytics ausente',
          hint: 'rode node server/dist/analytics-sync.js (o cron roda 1x por dia)'
        });
      }
      return sendJSON(res, 200, snapshot, {
        'Cache-Control': 'public, max-age=600, stale-while-revalidate=86400'
      });
    }

    /* ---------- forum publico ---------- */
    if (url.pathname === '/api/forum/categories') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      return sendJSON(res, 200, { categories: forum.listCategories() });
    }

    if (url.pathname === '/api/forum/topics') {
      if (req.method === 'GET') {
        const isAdmin = !!session && session.user.role === 'admin';
        const result = forum.listTopics({
          category: url.searchParams.get('category'),
          q: url.searchParams.get('q'),
          sort: url.searchParams.get('sort'),
          page: Number(url.searchParams.get('page') || 1),
          limit: Number(url.searchParams.get('limit') || 20),
          includeHidden: isAdmin && url.searchParams.get('includeHidden') === '1',
          viewerId: session?.user.id || null
        });
        return sendJSON(res, 200, result);
      }
      if (req.method === 'POST') {
        if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
        const rate = forum.consumeRateLimit(session.user.id, req.socket.remoteAddress || 'unknown', 'topic');
        if (!rate.ok) { res.setHeader('Retry-After', String(rate.retryAfter)); return sendJSON(res, 429, { error: 'limite de criação de discussões atingido', retryAfter: rate.retryAfter }); }
        try {
          const body = await readBody(req, 16 * 1024);
          const profile = stmtProfileGet.get(session.user.id) as { display_name: string | null; nick: string | null } | undefined;
          const topic = forum.createTopic({
            categoryId: body.categoryId,
            title: body.title,
            body: body.body
          }, {
            id: session.user.id,
            name: profile?.display_name || session.user.name || 'Fã',
            nick: profile?.nick || null
          });
          return sendJSON(res, 201, { ok: true, topic });
        } catch (err) {
          const status = err instanceof ForumError ? err.status
            : (errMsg(err) === 'payload too large' ? 413 : errCode(err));
          return sendJSON(res, status, { error: errMsg(err) });
        }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    const forumRepliesMatch = url.pathname.match(/^\/api\/forum\/topics\/([a-f0-9-]{36})\/replies$/);
    if (forumRepliesMatch) {
      const topicId = forumRepliesMatch[1];
      const isAdmin = !!session && session.user.role === 'admin';
      if (req.method === 'GET') {
        try { return sendJSON(res, 200, { replies: forum.getReplies(topicId, { includeHidden: isAdmin && url.searchParams.get('includeHidden') === '1', viewerId: session?.user.id || null }) }); }
        catch (err) { return sendJSON(res, err instanceof ForumError ? err.status : errCode(err), { error: errMsg(err) }); }
      }
      if (req.method === 'POST') {
        if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
        const rate = forum.consumeRateLimit(session.user.id, req.socket.remoteAddress || 'unknown', 'reply');
        if (!rate.ok) { res.setHeader('Retry-After', String(rate.retryAfter)); return sendJSON(res, 429, { error: 'limite de respostas atingido', retryAfter: rate.retryAfter }); }
        try {
          const body = await readBody(req, 16 * 1024);
          const profile = stmtProfileGet.get(session.user.id) as { display_name: string | null; nick: string | null } | undefined;
          const topicBefore = forum.getTopic(topicId, false, session.user.id);
          const actorName = profile?.display_name || session.user.name || 'Fã';
          const reply = forum.createReply(topicId, body.parentId, body.body, { id: session.user.id, name: actorName, nick: profile?.nick || null });
          const topicAuthorId = topicBefore && typeof topicBefore.author === 'object' && topicBefore.author !== null
            ? String((topicBefore.author as { id?: unknown }).id || '')
            : '';
          const topicTitle = topicBefore ? String(topicBefore.title || 'Discussão') : 'Discussão';
          if (topicAuthorId && topicAuthorId !== session.user.id) {
            notifications.notify({
              recipientId: asNotificationRecipientId(topicAuthorId),
              actorId: asNotificationActorId(session.user.id),
              kind: 'forum_reply',
              title: asNotificationTitle(`${actorName} respondeu sua discussão`),
              body: asNotificationBody(topicTitle),
              href: asNotificationHref(`/forum/?topic=${encodeURIComponent(topicId)}`),
            });
          }
          return sendJSON(res, 201, { ok: true, reply });
        } catch (err) { const status = err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)); return sendJSON(res, status, { error: errMsg(err) }); }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    if (url.pathname === '/api/forum/reports') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const rate = forum.consumeRateLimit(session.user.id, req.socket.remoteAddress || 'unknown', 'report');
      if (!rate.ok) { res.setHeader('Retry-After', String(rate.retryAfter)); return sendJSON(res, 429, { error: 'limite de denúncias atingido', retryAfter: rate.retryAfter }); }
      try {
        const body = await readBody(req, 8 * 1024);
        const report = forum.createReport(body.targetType, body.targetId, session.user.id, body.reason, body.details);
        return sendJSON(res, 201, { ok: true, report });
      } catch (err) {
        const status = err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err));
        return sendJSON(res, status, { error: errMsg(err) });
      }
    }

    const forumReplyMatch = url.pathname.match(/^\/api\/forum\/replies\/([a-f0-9-]{36})$/);
    if (forumReplyMatch) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const replyId = forumReplyMatch[1]; const isAdmin = session.user.role === 'admin';
      if (req.method === 'PUT') {
        try { const body = await readBody(req, 16 * 1024); const result = forum.updateReply(replyId, session.user.id, isAdmin, body.body); return sendJSON(res, 200, { ok: true, topicId: result.topic_id }); }
        catch (err) { const status = err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)); return sendJSON(res, status, { error: errMsg(err) }); }
      }
      if (req.method === 'DELETE') {
        try { if (!forum.deleteReply(replyId, session.user.id, isAdmin)) return sendJSON(res, 404, { error: 'resposta nao encontrada' }); return sendJSON(res, 200, { ok: true }); }
        catch (err) { return sendJSON(res, err instanceof ForumError ? err.status : errCode(err), { error: errMsg(err) }); }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    if (url.pathname === '/api/forum/votes') {
      if (req.method !== 'PUT') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      try { const body = await readBody(req, 16 * 1024); return sendJSON(res, 200, { ok: true, vote: forum.setVote(body.targetType, body.targetId, session.user.id, body.value) }); }
      catch (err) { const status = err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)); return sendJSON(res, status, { error: errMsg(err) }); }
    }
    const forumTopicMatch = url.pathname.match(/^\/api\/forum\/topics\/([a-f0-9-]{36})$/);
    if (forumTopicMatch) {
      const topicId = forumTopicMatch[1];
      const isAdmin = !!session && session.user.role === 'admin';
      if (req.method === 'GET') {
        const topic = forum.getTopic(topicId, isAdmin && url.searchParams.get('includeHidden') === '1', session?.user.id || null);
        if (!topic) return sendJSON(res, 404, { error: 'discussao nao encontrada' });
        return sendJSON(res, 200, { topic });
      }
      if (req.method === 'PUT') {
        if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
        try {
          const body = await readBody(req, 16 * 1024);
          const topic = forum.updateTopic(topicId, session.user.id, isAdmin, {
            categoryId: body.categoryId,
            title: body.title,
            body: body.body
          });
          return sendJSON(res, 200, { ok: true, topic });
        } catch (err) {
          const status = err instanceof ForumError ? err.status
            : (errMsg(err) === 'payload too large' ? 413 : errCode(err));
          return sendJSON(res, status, { error: errMsg(err) });
        }
      }
      if (req.method === 'DELETE') {
        if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
        try {
          if (!forum.deleteTopic(topicId, session.user.id, isAdmin)) {
            return sendJSON(res, 404, { error: 'discussao nao encontrada' });
          }
          return sendJSON(res, 200, { ok: true });
        } catch (err) {
          const status = err instanceof ForumError ? err.status : errCode(err);
          return sendJSON(res, status, { error: errMsg(err) });
        }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    if (url.pathname === '/api/reaction-rankings') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const key = String(url.searchParams.get('song') || '').trim();
      const song = getSiteSongs().find((item) => item.key === key);
      if (!song) return sendJSON(res, 404, { error: 'musica nao encontrada' });
      return sendJSON(res, 200, { song: { key: song.key, title: song.title, artist: song.artist }, rankings: reactionCreatorRankings(song.reactions || []) });
    }

    /* ---------- rankings da comunidade: analise tecnica, remix, mashup, reaction ---------- */
    const rankingTopMatch = url.pathname.match(/^\/api\/rankings\/(technical_analysis|remix|mashup|reaction|music_video)$/);
    if (rankingTopMatch) {
      const kind = rankingTopMatch[1];
      if (!isRankingKind(kind)) return sendJSON(res, 400, { error: 'categoria invalida' });
      if (req.method === 'GET') {
        const songParam = String(url.searchParams.get('song') || '').trim();
        if (songParam && !getSiteSongs().some((item) => item.key === songParam)) {
          return sendJSON(res, 404, { error: 'musica nao encontrada', code: 'not_found' });
        }
        const who = rankingIdentity(identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null));
        const sortParam = String(url.searchParams.get('sort') || '').trim();
        if (sortParam !== '' && !isRankingSort(sortParam)) {
          return sendJSON(res, 400, { error: 'ordem invalida', code: 'validation' });
        }
        try {
          const page = rankings.list(kind, {
            songKey: songParam ? toSongKey(songParam) : null,
            limit: Number(url.searchParams.get('limit') || 10),
            offset: Number(url.searchParams.get('offset') || 0),
            query: cleanText(url.searchParams.get('q'), 60) || null,
            sort: sortParam === 'views' ? 'views' : 'rating',
            who
          });
          return sendJSON(res, 200, {
            kind,
            signal: 'internal',
            top: page.items,
            total: page.total,
            limit: page.limit,
            offset: page.offset,
            hasMore: page.hasMore
          });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      if (req.method === 'POST') {
        if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para cadastrar conteudo', code: 'login_required' });
        try {
          const body = await readBody(req, 16 * 1024);
          const who = rankingIdentity('u:' + session.user.id);
          const requested = Array.isArray(body.songKeys) ? body.songKeys : body.songKey ? [body.songKey] : [];
          for (const key of requested) {
            if (!getSiteSongs().some((item) => item.key === String(key))) {
              return sendJSON(res, 400, { error: 'musica invalida', code: 'validation' });
            }
          }
          const entry = rankings.submit({
            kind,
            title: String(body.title ?? ''),
            author: String(body.author ?? ''),
            url: String(body.url ?? ''),
            description: String(body.description ?? ''),
            credits: body.credits === undefined || body.credits === null ? null : String(body.credits),
            thumbnail: body.thumbnail === undefined || body.thumbnail === null ? null : String(body.thumbnail),
            songKey: body.songKey ? String(body.songKey) : null,
            songKeys: Array.isArray(body.songKeys) ? body.songKeys.map((item: unknown) => String(item)) : null,
            actorId: who
          });
          return sendJSON(res, 202, { ok: true, entry });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- cadastro por link do YouTube: so a URL, validacao pelo titulo ----------
     *
     * O formulario nao pergunta mais titulo, autor, musica nem descricao: esses
     * dados vem do proprio YouTube. O titulo decide se o video e da MAPHRA e se
     * pertence a categoria. Sem sessao nada e cadastrado.
     */
    const rankingYoutubeMatch = url.pathname.match(/^\/api\/rankings\/(technical_analysis|remix|mashup|reaction|music_video)\/youtube$/);
    if (rankingYoutubeMatch) {
      const kind = rankingYoutubeMatch[1];
      if (!isRankingKind(kind)) return sendJSON(res, 400, { error: 'categoria invalida', code: 'validation' });
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) {
        return sendJSON(res, 401, { error: 'entre na sua conta para cadastrar um video', code: 'login_required' });
      }
      try {
        const body = await readBody(req, 4 * 1024);
        const facts = await readYouTubeVideo(String(body.url ?? ''), kind, getSiteSongs());
        const actor = rankingIdentity('u:' + session.user.id);
        const created = rankings.submit({
          kind,
          title: facts.title,
          author: facts.channel || 'YouTube',
          url: facts.canonicalUrl,
          description: videoDescription(facts),
          thumbnail: facts.thumbnailUrl,
          songKey: facts.songKey,
          views: facts.views,
          metadata: { source: 'youtube', videoId: facts.id },
          actorId: actor
        });
        // O titulo ja foi validado no YouTube: o video entra publicado, sem
        // passar pela fila de moderacao (que continua para edicoes e denuncias).
        const entry = created.reviewStatus === 'approved'
          ? created
          : rankings.moderate(created.id, 'approve', actor, 'cadastro por link: titulo validado no YouTube');
        return sendJSON(res, 201, {
          ok: true,
          entry,
          video: { id: facts.id, title: facts.title, channel: facts.channel, views: facts.views }
        });
      } catch (err) {
        if (err instanceof VideoRejection) {
          return sendJSON(res, 400, { error: err.message, code: 'invalid_video', reason: err.reason });
        }
        if (err instanceof RankingError && err.status === 409) {
          return sendJSON(res, 409, { error: 'esse video ja esta cadastrado nesta categoria', code: 'duplicate' });
        }
        return sendRankingError(res, err);
      }
    }

    /* ---------- rankings: detalhe, edicao, exclusao logica e restauracao (#67) ---------- */
    const rankingContentMatch = url.pathname.match(/^\/api\/rankings\/content\/([a-f0-9-]{36})$/);
    if (rankingContentMatch) {
      const contentId = rankingContentMatch[1];
      const queryVisitor = url.searchParams.get('visitorId');
      let body: Record<string, unknown> = {};
      if (req.method === 'PATCH' || req.method === 'PUT' || req.method === 'DELETE') {
        try {
          body = await readBody(req, 16 * 1024);
        } catch (err) {
          if (errMsg(err) !== 'payload too large') body = {};
          else return sendRankingError(res, err);
        }
      }
      const actor = rankingIdentity(
        identityOf(cleanText(queryVisitor ?? body.visitorId, 64) || null, session ? session.user.id : null)
      );
      if (req.method === 'GET') {
        try {
          const entry = rankings.get(contentId, rankingIdentity(identityOf(queryVisitor, session ? session.user.id : null)));
          if (entry === null) return sendJSON(res, 404, { error: 'conteudo nao encontrado', code: 'not_found' });
          return sendJSON(res, 200, { signal: 'internal', entry });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      if (req.method === 'PATCH' || req.method === 'PUT') {
        if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para alterar este conteudo', code: 'login_required' });
        try {
          if (actor === '') return sendJSON(res, 401, { error: 'identidade obrigatoria', code: 'identity_required' });
          const requested = Array.isArray(body.songKeys) ? body.songKeys : null;
          for (const key of requested ?? []) {
            if (!getSiteSongs().some((item) => item.key === String(key))) {
              return sendJSON(res, 400, { error: 'musica invalida', code: 'validation' });
            }
          }
          const entry = rankings.update(contentId, actor, {
            ...(body.title === undefined ? {} : { title: String(body.title) }),
            ...(body.author === undefined ? {} : { author: String(body.author) }),
            ...(body.url === undefined ? {} : { url: String(body.url) }),
            ...(body.description === undefined ? {} : { description: String(body.description) }),
            ...(body.credits === undefined ? {} : { credits: body.credits === null ? null : String(body.credits) }),
            ...(body.thumbnail === undefined ? {} : { thumbnail: body.thumbnail === null ? null : String(body.thumbnail) }),
            ...(body.songKeys === undefined ? {} : { songKeys: requested === null ? null : requested.map((item: unknown) => String(item)) }),
            ...(body.songKey === undefined ? {} : { songKey: body.songKey === null ? null : String(body.songKey) })
          });
          return sendJSON(res, 200, { ok: true, entry });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      if (req.method === 'DELETE') {
        if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para excluir este conteudo', code: 'login_required' });
        try {
          if (actor === '') return sendJSON(res, 401, { error: 'identidade obrigatoria', code: 'identity_required' });
          const entry = rankings.remove(contentId, actor);
          return sendJSON(res, 200, { ok: true, entry });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    const rankingRestoreMatch = url.pathname.match(/^\/api\/rankings\/content\/([a-f0-9-]{36})\/restore$/);
    if (rankingRestoreMatch) {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para restaurar este conteudo', code: 'login_required' });
      try {
        const actor = rankingIdentity('u:' + session.user.id);
        const entry = rankings.undelete(rankingRestoreMatch[1], actor);
        return sendJSON(res, 200, { ok: true, entry });
      } catch (err) {
        return sendRankingError(res, err);
      }
    }

    if (url.pathname === '/api/rankings/mine') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const who = rankingIdentity(
        identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null)
      );
      if (who === '') return sendJSON(res, 401, { error: 'identidade obrigatoria', code: 'identity_required' });
      try {
        const page = rankings.listBySubmitter(who, {
          limit: Number(url.searchParams.get('limit') || 50),
          offset: Number(url.searchParams.get('offset') || 0)
        });
        return sendJSON(res, 200, {
          signal: 'internal',
          entries: page.items,
          total: page.total,
          limit: page.limit,
          offset: page.offset,
          hasMore: page.hasMore
        });
      } catch (err) {
        return sendRankingError(res, err);
      }
    }

    const rankingRateMatch = url.pathname.match(/^\/api\/rankings\/content\/([a-f0-9-]{36})\/rating$/);
    if (rankingRateMatch) {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para avaliar este conteúdo' });
      try {
        const body = await readBody(req, 4 * 1024);
        const who = 'u:' + session.user.id;
        const entry = rankings.rate(rankingRateMatch[1], who, body.stars);
        if (entry.submittedByUserId) {
          try {
            if (Number(body.stars) >= 4) {
              karma.award({
                userId: entry.submittedByUserId,
                eventType: 'received_rating',
                sourceId: entry.id,
                eventKey: `ranking:${entry.id}:rating:${session.user.id}`,
                metadata: { kind: entry.kind, stars: Number(body.stars), raterId: session.user.id }
              });
            }
            if (entry.reviews >= 5 && entry.average >= 4) {
              karma.award({
                userId: entry.submittedByUserId,
                eventType: 'reaction_positive_5',
                sourceId: entry.id,
                eventKey: `ranking:${entry.id}:positive_5`,
                metadata: { kind: entry.kind, average: entry.average, reviews: entry.reviews }
              });
            }
            if (entry.reviews >= 10 && entry.average >= 4) {
              karma.award({
                userId: entry.submittedByUserId,
                eventType: 'reaction_positive_10',
                sourceId: entry.id,
                eventKey: `ranking:${entry.id}:positive_10`,
                metadata: { kind: entry.kind, average: entry.average, reviews: entry.reviews }
              });
            }
          } catch {
            // Pontuacao e idempotente; nao bloqueia a avaliacao se a regra estiver desativada.
          }
        }
        return sendJSON(res, 200, { ok: true, entry });
      } catch (err) {
        return sendRankingError(res, err);
      }
    }

    const rankingSongMatch = url.pathname.match(/^\/api\/songs\/([a-z0-9-]{1,60})\/rankings$/);
    if (rankingSongMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const key = rankingSongMatch[1];
      if (!getSiteSongs().some((item) => item.key === key)) return sendJSON(res, 404, { error: 'musica nao encontrada' });
      const who = rankingIdentity(identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null));
      return sendJSON(res, 200, { song: key, signal: 'internal', rankings: rankings.listBySong(key, who) });
    }

    /* ---------- desafios da comunidade: visual e vocal ---------- */
    if (url.pathname === '/api/challenges') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      return sendJSON(res, 200, { signal: 'internal', challenges: challenges.list(url.searchParams.get('status')) });
    }

    const challengeVoteMatch = url.pathname.match(/^\/api\/challenges\/entries\/([a-f0-9-]{36})\/vote$/);
    if (challengeVoteMatch) {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      try {
        const body = await readBody(req, 4 * 1024);
        const who = identityOf(cleanText(body.visitorId, 64) || null, session ? session.user.id : null);
        const entry = challenges.vote(challengeVoteMatch[1], who, body.stars);
        return sendJSON(res, 200, { ok: true, entry });
      } catch (err) {
        return sendJSON(res, err instanceof ChallengeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
      }
    }

    const challengeEntrySubmitMatch = url.pathname.match(/^\/api\/challenges\/([a-f0-9-]{36})\/entries$/);
    if (challengeEntrySubmitMatch) {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      try {
        const body = await readBody(req, 8 * 1024);
        const who = identityOf(cleanText(body.visitorId, 64) || null, session ? session.user.id : null);
        const entry = challenges.submitEntry(challengeEntrySubmitMatch[1], {
          who,
          title: String(body.title ?? ''),
          url: String(body.url ?? ''),
          rights: body.rights
        });
        return sendJSON(res, 201, { ok: true, entry });
      } catch (err) {
        return sendJSON(res, err instanceof ChallengeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
      }
    }

    const challengeEventsMatch = url.pathname.match(/^\/api\/challenges\/([a-f0-9-]{36})\/events$/);
    if (challengeEventsMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session || !isPanelRole(session.user.role)) return sendJSON(res, 403, { error: 'acesso restrito ao admin' });
      return sendJSON(res, 200, { events: challenges.events(challengeEventsMatch[1], Number(url.searchParams.get('limit') || 50)) });
    }

    const challengeDetailMatch = url.pathname.match(/^\/api\/challenges\/([a-f0-9-]{36})$/);
    if (challengeDetailMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const who = identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null);
      const challenge = challenges.get(challengeDetailMatch[1], who);
      if (!challenge) return sendJSON(res, 404, { error: 'desafio nao encontrado' });
      return sendJSON(res, 200, { signal: 'internal', challenge });
    }

    /* ---------- convites e indicacoes ---------- */
    if (url.pathname === '/api/invites' && req.method === 'POST') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      try {
        const body = await readBody(req, 4 * 1024);
        const invite = invites.create('u:' + session.user.id, { maxUses: Number(body.maxUses || 1), ttlDays: Number(body.ttlDays || 30) });
        return sendJSON(res, 201, { ok: true, invite });
      } catch (err) {
        return sendJSON(res, err instanceof InviteError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
      }
    }

    if (url.pathname === '/api/invites/summary' && req.method === 'GET') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      return sendJSON(res, 200, { summary: invites.summary('u:' + session.user.id) });
    }

    if (url.pathname === '/api/invites/claim' && req.method === 'POST') {
      try {
        const body = await readBody(req, 4 * 1024);
        const who = identityOf(cleanText(body.visitorId, 64) || null, session ? session.user.id : null);
        const claim = invites.claim(String(body.code ?? ''), who);
        return sendJSON(res, 201, { ok: true, claim });
      } catch (err) {
        return sendJSON(res, err instanceof InviteError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
      }
    }

    const inviteCodeMatch = url.pathname.match(/^\/api\/invites\/([A-Za-z0-9]{4,16})$/);
    if (inviteCodeMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const invite = invites.get(cleanInviteCode(inviteCodeMatch[1]));
      if (!invite) return sendJSON(res, 404, { error: 'convite nao encontrado' });
      const expired = Date.parse(invite.expiresAt) < Date.now();
      return sendJSON(res, 200, {
        invite: { code: invite.code, status: invite.status, maxUses: invite.maxUses, uses: invite.uses, expiresAt: invite.expiresAt },
        open: invite.status === 'active' && !expired && invite.uses < invite.maxUses
      });
    }

    /* ---------- MAPHRA LIKE: interacao oficial verificada ---------- */
    /* ---------- duelos vocais: Qual e a melhor para voce? ---------- */
    if (url.pathname === '/api/duels' && req.method === 'GET') {
      const duelUser = session ? asDuelUserId(session.user.id) : null;
      return sendJSON(res, 200, vocalDuels.list(duelUser));
    }
    if (url.pathname === '/api/duels/vote' && req.method === 'POST') {
      if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para salvar sua escolha no perfil' });
      let body: Record<string, unknown>; try { body = await readBody(req, 4 * 1024); } catch (err) { return sendJSON(res, errMsg(err) === 'payload too large' ? 413 : 400, { error: errMsg(err) }); }
      const duelId = findDuel(body.duelId);
      if (!duelId) return sendJSON(res, 400, { error: 'duelo invalido' });
      if (!isDuelChoice(body.choice)) return sendJSON(res, 400, { error: 'escolha invalida' });
      return sendJSON(res, 200, vocalDuels.vote(asDuelUserId(session.user.id), duelId, body.choice));
    }
    const duelClearMatch = url.pathname.match(/^\/api\/duels\/vote\/([a-z0-9-]+)$/);
    if (duelClearMatch && req.method === 'DELETE') {
      if (!session) return sendJSON(res, 401, { error: 'entre na sua conta para alterar sua escolha' });
      const duelId = findDuel(duelClearMatch[1]);
      if (!duelId) return sendJSON(res, 404, { error: 'duelo nao encontrado' });
      return sendJSON(res, 200, vocalDuels.clearVote(asDuelUserId(session.user.id), duelId));
    }

    if (url.pathname === '/api/official-likes' && req.method === 'GET') {
      const who = identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null);
      if (!who) return sendJSON(res, 200, { likes: [] });
      return sendJSON(res, 200, { signal: 'internal', likes: officialLikes.listByUser(who) });
    }

    if (url.pathname === '/api/official-likes' && req.method === 'POST') {
      try {
        const body = await readBody(req, 8 * 1024);
        const who = identityOf(cleanText(body.visitorId, 64) || null, session ? session.user.id : null);
        const like = officialLikes.submit({
          account: body.account,
          targetType: body.targetType,
          targetId: body.targetId,
          proofUrl: body.proofUrl,
          submittedBy: who
        });
        return sendJSON(res, 201, { ok: true, like });
      } catch (err) {
        return sendJSON(res, err instanceof OfficialLikeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
      }
    }

    /* ---------- comunidade: comentarios + coracoes ---------- */
    if (url.pathname === '/api/community') {
      if (req.method === 'GET') {
        const scope = validScope(url.searchParams.get('scope'));
        if (!scope) return sendJSON(res, 400, { error: 'scope invalido' });
        const who = identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null);
        const target = validTarget(url.searchParams.get('target'));
        if (target) {
          const payload: Record<string, unknown> = { scope, target, ...commentsFor(scope, target, who) };
          if (isFavoriteScope(scope)) payload.favorites = favorites.state(who, scope, target);
          return sendJSON(res, 200, payload);
        }
        const targets = String(url.searchParams.get('targets') || '')
          .split(',').map((t) => cleanText(t, 120)).filter(Boolean).slice(0, 400);
        if (targets.length) {
          const payload: Record<string, unknown> = { scope, counts: countsFor(scope, targets, who) };
          if (isFavoriteScope(scope)) payload.favorites = favorites.countsFor(scope, targets);
          return sendJSON(res, 200, payload);
        }
        return sendJSON(res, 400, { error: 'target obrigatorio' });
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- favoritos por identidade (musica/reaction) ---------- */
    if (url.pathname === '/api/community/favorites') {
      const visitorId = req.method === 'GET'
        ? url.searchParams.get('visitorId')
        : null;
      const whoParam = req.method === 'GET'
        ? identityOf(visitorId, session ? session.user.id : null)
        : '';
      if (req.method === 'GET') {
        if (!whoParam) return sendJSON(res, 401, { error: 'identidade obrigatoria' });
        return sendJSON(res, 200, { signal: 'internal', items: favorites.listFor(whoParam, Number(url.searchParams.get('limit') || 100)) });
      }
      if (req.method === 'POST') {
        const body = await readBody(req, 4 * 1024);
        const scope = body.scope;
        if (!isFavoriteScope(scope)) return sendJSON(res, 400, { error: 'scope invalido' });
        const target = cleanFavoriteTarget(body.target);
        if (!target) return sendJSON(res, 400, { error: 'target obrigatorio' });
        const who = cleanFavoriteIdentity(identityOf(cleanText(body.visitorId, 64) || null, session ? session.user.id : null));
        if (!who) return sendJSON(res, 401, { error: 'identidade obrigatoria' });
        const on = typeof body.on === 'boolean' ? body.on : undefined;
        return sendJSON(res, 200, { ok: true, favorites: favorites.toggle(who, scope, target, on) });
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    if (url.pathname === '/api/comments') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      const scope = validScope(body.scope);
      if (!scope) return sendJSON(res, 400, { error: 'scope invalido' });
      const target = validTarget(body.target);
      if (!target) return sendJSON(res, 400, { error: 'target obrigatorio' });
      const userId = session ? session.user.id : null;
      const visitorId = cleanText(body.visitorId, 64) || null;
      const who = identityOf(visitorId, userId);
      if (!who) return sendJSON(res, 400, { error: 'visitorId obrigatorio' });
      const author = authorOf(body, session ? session.user.name : null);
      const text = cleanText(body.body, MAX_BODY);
      const check = checkComment(text, author);
      if (!check.ok) return sendJSON(res, 400, { error: check.error, code: check.errorCode });
      const ip = String((req.socket as { remoteAddress?: string }).remoteAddress || '');
      const rate = rateCheck(who, ip);
      if (!rate.ok) {
        return sendJSON(res, 429, { error: rate.error, code: rate.errorCode, retryMin: rate.retryMin });
      }
      const comment = addComment(scope, target, author, text, visitorId, userId);
      if (scope === 'blog' && userId) karma.award({
        userId, eventType: 'blog_comment', sourceId: target, eventKey: 'blog-comment:' + comment.id,
        metadata: { evidenceRef: 'blog-comment:' + comment.id, verificationMethod: 'trusted_server_event',
          verifiedBy: 'community-service', evidence: { scope, target, commentId: comment.id, userId } }
      });
      return sendJSON(res, 201, { ok: true, comment });
    }

    if (url.pathname === '/api/hearts') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      const scope = validScope(body.scope);
      if (!scope) return sendJSON(res, 400, { error: 'scope invalido' });
      const target = validTarget(body.target);
      if (!target) return sendJSON(res, 400, { error: 'target obrigatorio' });
      const userId = session ? session.user.id : null;
      const visitorId = cleanText(body.visitorId, 64) || null;
      const who = identityOf(visitorId, userId);
      if (!who) return sendJSON(res, 400, { error: 'visitorId obrigatorio' });
      const on = typeof body.on === 'boolean' ? body.on : undefined;
      const hearts = toggleHeart(who, scope, target, on);
      if (scope === 'gallery' && hearts.mine) {
        const likedArt = stmtArtMeta.get(target) as { id: string; user_id: string; filename: string | null } | undefined;
        if (likedArt && likedArt.user_id !== userId) {
          const likerProf = userId ? (stmtProfileGet.get(userId) as { display_name: string | null; nick: string | null } | undefined) : undefined;
          const likerLabel = likerProf?.nick ? `@${likerProf.nick}` : (likerProf?.display_name || session?.user.name || 'Um fã');
          const ownerNick = (stmtProfileNickByUser.get(likedArt.user_id) as { nick: string | null } | undefined)?.nick;
          notifications.notify({
            recipientId: asNotificationRecipientId(likedArt.user_id),
            actorId: userId ? asNotificationActorId(userId) : null,
            kind: 'gallery_like',
            title: asNotificationTitle(`${likerLabel} curtiu uma imagem sua`),
            body: asNotificationBody(likedArt.filename || 'Sua arte na galeria recebeu uma curtida'),
            href: asNotificationHref(ownerNick ? `/profile/${encodeURIComponent(ownerNick)}/` : '/account/'),
          });
        }
      }
      if (scope === 'blog' && userId && hearts.mine) karma.award({
        userId, eventType: 'blog_like', sourceId: target, eventKey: 'blog-like:' + userId + ':' + target,
        metadata: { evidenceRef: 'blog-like:' + userId + ':' + target, verificationMethod: 'trusted_server_event',
          verifiedBy: 'community-service', evidence: { scope, target, userId, active: true } }
      });
      return sendJSON(res, 200, { ok: true, hearts });
    }

    if (url.pathname === '/api/gallery') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const who = identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null);
      const targets = String(url.searchParams.get('targets') || '')
        .split(',').map((t) => cleanText(t, 120)).filter(Boolean).slice(0, 400);
      return sendJSON(res, 200, galleryStateFor(targets, who));
    }

    if (url.pathname === '/api/ratings') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      const scope = validScope(body.scope);
      if (!scope) return sendJSON(res, 400, { error: 'scope invalido' });
      const target = validTarget(body.target);
      if (!target) return sendJSON(res, 400, { error: 'target obrigatorio' });
      const rating = Number(body.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return sendJSON(res, 400, { error: 'rating invalido (1..5)' });
      }
      const userId = session ? session.user.id : null;
      const visitorId = cleanText(body.visitorId, 64) || null;
      const who = identityOf(visitorId, userId);
      if (!who) return sendJSON(res, 400, { error: 'visitorId obrigatorio' });
      const previous = scope === 'blog' ? ratingSummary(scope, target, who) : null;
      const result = setRating(who, scope, target, rating);
      if (scope === 'blog' && userId && previous && previous.mine === 0) karma.award({
        userId, eventType: 'blog_rating', sourceId: target, eventKey: 'blog-rating:' + userId + ':' + target,
        metadata: { evidenceRef: 'blog-rating:' + userId + ':' + target, verificationMethod: 'trusted_server_event',
          verifiedBy: 'community-service', evidence: { scope, target, userId, rating } }
      });
      return sendJSON(res, 200, { ok: true, rating: result });
    }

    /* ---------- first administrator bootstrap ---------- */
    if (url.pathname === '/api/auth/admin-setup/status') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const row = dbI.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").get() as { n: number };
      return sendJSON(res, 200, { setupRequired: Number(row.n) === 0 });
    }

    if (url.pathname === '/api/auth/admin-setup') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req, 8 * 1024);
      const username = String(body.username || '').trim().toLowerCase();
      const password = String(body.password || '');
      const confirmPassword = String(body.confirmPassword || '');
      if (!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)) {
        return sendJSON(res, 400, { error: 'username must contain 3–32 lowercase letters, numbers, dots, underscores or hyphens' });
      }
      if (password.length < 12 || password.length > 200) {
        return sendJSON(res, 400, { error: 'admin password must contain at least 12 characters' });
      }
      if (password !== confirmPassword) return sendJSON(res, 400, { error: 'password confirmation does not match' });
      const remote = String(req.socket.remoteAddress || '');
      const key = 'admin-setup:' + remote;
      if (tooManyAttempts(key)) return sendJSON(res, 429, { error: 'too many setup attempts; try again later' });
      try {
        // SQLite transaction serializes competing first-run requests: only one can claim admin.
        const user = dbI.transaction(() => {
          const row = dbI.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").get() as { n: number };
          if (Number(row.n) > 0) throw Object.assign(new Error('administrator setup has already been completed'), { code: 409 });
          return createUser(username + '@admin.local', password, username, 'admin');
        })();
        clearAttempts(key);
        const createdSession = createSession(user.id, ua);
        touchLogin(user.id);
        return sendJSON(res, 201, { ok: true, user: publicUser(user) },
          { 'Set-Cookie': sessionCookie(createdSession.token, 30 * 86400, secure) });
      } catch (err) {
        registerAttempt(key);
        const e = err as Error & { code?: number };
        return sendJSON(res, e.code || 400, { error: e.message });
      }
    }

    /* ---------- login ---------- */
    if (url.pathname === '/api/auth/register') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const name = String(body.name || '').trim();
      if (!validEmail(email)) return sendJSON(res, 400, { error: 'e-mail invalido' });
      if (!validPassword(password)) return sendJSON(res, 400, { error: 'senha precisa de 6+ caracteres' });
      const key = 'reg:' + email;
      if (tooManyAttempts(key)) return sendJSON(res, 429, { error: 'muitas tentativas, tente mais tarde' });
      let user;
      try {
        user = createUser(email, password, name, 'visitor');
      } catch (err) {
        const e = err as Error & { code?: number };
        return sendJSON(res, e.code || 400, { error: e.message });
      }
      registerAttempt(key);
      const s = createSession(user.id, ua);
      touchLogin(user.id);
      return sendJSON(res, 200, { ok: true, user: publicUser(user), prefs: {} },
        { 'Set-Cookie': sessionCookie(s.token, 30 * 86400, secure) });
    }

    if (url.pathname === '/api/auth/login') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      const identifier = String(body.username || body.email || '').trim().toLowerCase();
      const email = identifier.includes('@') ? identifier : identifier + '@admin.local';
      const password = String(body.password || '');
      const remote = String((req.socket as { remoteAddress?: string }).remoteAddress || '');
      const key = 'login:' + email + ':' + remote;
      if (tooManyAttempts(key)) return sendJSON(res, 429, { error: 'muitas tentativas, tente mais tarde' });
      const user = findUserByEmail(email);
      if (!user || !user.active || !verifyPassword(password, user.pass_hash)) {
        registerAttempt(key);
        return sendJSON(res, 401, { error: 'e-mail ou senha invalidos' });
      }
      clearAttempts(key);
      const s = createSession(user.id, ua);
      touchLogin(user.id);
      const nick = ensureNick(user.id, user.email || '', user.name || '');
      const pub = publicUser(user);
      return sendJSON(res, 200, { ok: true, user: pub ? Object.assign(pub, { nick }) : null, prefs: readPrefs('', user.id) },
        { 'Set-Cookie': sessionCookie(s.token, 30 * 86400, secure) });
    }

    if (url.pathname === '/api/auth/logout') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (session) destroySession(session.token);
      return sendJSON(res, 200, { ok: true }, { 'Set-Cookie': clearCookie(secure) });
    }

    if (url.pathname === '/api/auth/me') {
      if (!session) return sendJSON(res, 200, { user: null, prefs: {} });
      const u = findUserById(session.user.id);
      const nick = u ? ensureNick(u.id, u.email || '', u.name || '') : '';
      const pub = publicUser(u);
      return sendJSON(res, 200, { user: pub ? Object.assign(pub, { nick }) : null, prefs: readPrefs('', u ? u.id : null) });
    }

    /* ---------- interacoes ---------- */
    if (url.pathname === '/api/track') {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      const body = await readBody(req);
      return sendJSON(res, 200, trackEvent(body as unknown as EventInput, ua, session ? session.user.id : null));
    }

    if (url.pathname === '/api/prefs') {
      if (req.method === 'GET') {
        const visitorId = String(url.searchParams.get('visitorId') || '').trim();
        const user = session ? session.user : null;
        return sendJSON(res, 200, { visitorId, prefs: readPrefs(visitorId, user ? user.id : null) });
      }
      if (req.method === 'POST') {
        const body = await readBody(req);
        const visitorId = String(body.visitorId || '').trim();
        const user = session ? session.user : null;
        if (!visitorId && !user) return sendJSON(res, 400, { error: 'visitorId obrigatorio' });
        const prefs = (body.prefs && typeof body.prefs === 'object') ? (body.prefs as Prefs) : {};
        savePrefs(visitorId, user ? user.id : null, prefs);
        return sendJSON(res, 200, { ok: true, prefs: readPrefs(visitorId, user ? user.id : null) });
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- dados publicos: paises e alias ---------- */
    if (url.pathname === '/api/countries') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      return sendJSON(res, 200, { countries: getCountries() });
    }

    if (url.pathname === '/api/alias/check') {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const raw = String(url.searchParams.get('alias') || '').trim().toLowerCase();
      if (!raw) return sendJSON(res, 200, { alias: '', available: false, reason: 'digite um alias' });
      if (!isValidNick(raw)) {
        return sendJSON(res, 200, { alias: raw, available: false, reason: 'mínimo de 3 letras, sem números' });
      }
      if (RESERVED_NICKS.has(raw)) {
        return sendJSON(res, 200, { alias: raw, available: false, reason: 'alias reservado pelo site' });
      }
      const owner = stmtNickOwner.get(raw) as { user_id: string } | undefined;
      if (owner && (!session || owner.user_id !== session.user.id)) {
        return sendJSON(res, 200, { alias: raw, available: false, reason: 'já existe' });
      }
      return sendJSON(res, 200, { alias: raw, available: true, reason: 'disponível' });
    }

    /* ---------- 2FA passwordless: codigo de 6 digitos no WhatsApp + passkey ----------
     *
     * O WhatsApp manda SOMENTE o codigo: nenhuma mensagem leva link, token ou
     * dominio. Link em conversa vaza o token no historico e ja saiu quebrado
     * (`http://127.0.0.1:8338/...`) quando a chamada vinha de dentro do servidor,
     * porque o host da requisicao era localhost.
     *
     * A passkey nao depende mais de link: ela e cadastrada e usada com a sessao
     * que o codigo ja criou (`/api/2fa/passkey/register/*`) ou por descoberta de
     * credencial (`/api/2fa/passkey/login/*`, sem allowCredentials).
     */

    /* ---------- login so com codigo: sem link, so o codigo no WhatsApp ---------- */
    if (url.pathname === '/api/2fa/code/send' && req.method === 'POST') {
      const body = await readBody(req);
      const phone = normalizePhone(String(body.phone || ''));
      if (!phone) return sendJSON(res, 400, { error: 'informe seu WhatsApp com DDI (ex.: 5511999999999)' });
      const country = String(body.country || '').trim().toUpperCase();
      if (!countryExists(country)) return sendJSON(res, 400, { error: 'escolha seu país de origem' });
      const remote = String(req.socket.remoteAddress || '');
      const limite = 'codesend:' + phone + ':' + remote;
      if (tooManyAttempts(limite)) return sendJSON(res, 429, { error: 'muitos codigos pedidos, aguarde alguns minutos' });
      registerAttempt(limite);
      const chave = sha256Hex(phoneKey(phone));
      const codigo = generateCode();
      const expira = new Date(Date.now() + CODE_TTL_MS);
      stmtCodePurge.run(chave, nowISO());
      stmtCodeInsert.run(randomUUID(), chave, hashCode(codigo, chave), expira.toISOString(), nowISO());
      try {
        await sendWhatsApp(phone, codeMessage(codigo));
      } catch (e) {
        console.warn('[2fa] codigo nao enviado:', (e as Error).message);
        if ((e as Error).message === 'numero sem whatsapp') {
          return sendJSON(res, 400, { error: 'esse numero nao esta no WhatsApp — confira o DDI e o numero' });
        }
        if ((e as Error).message === 'whatsapp sem resposta') {
          // o codigo foi gravado antes do envio: se a mensagem chegou, ainda vale
          return sendJSON(res, 504, { error: 'o WhatsApp demorou para confirmar o envio; se o codigo chegou, use-o' });
        }
        return sendJSON(res, 502, { error: 'o WhatsApp nao confirmou o envio do codigo; tente de novo em instantes' });
      }
      return sendJSON(res, 200, { ok: true, sent: true, expiresAt: expira.toISOString() });
    }

    if (url.pathname === '/api/2fa/code/enter' && req.method === 'POST') {
      const body = await readBody(req);
      const phone = normalizePhone(String(body.phone || ''));
      if (!phone) return sendJSON(res, 400, { error: 'informe seu WhatsApp com DDI (ex.: 5511999999999)' });
      const country = String(body.country || '').trim().toUpperCase();
      const digits = cleanCodeInput(String(body.code || ''));
      if (!isValidCodeShape(digits)) return sendJSON(res, 400, { error: 'informe os 6 digitos do codigo' });
      const remote = String(req.socket.remoteAddress || '');
      const limite = 'codeenter:' + phone + ':' + remote;
      if (tooManyAttempts(limite)) return sendJSON(res, 429, { error: 'muitas tentativas, peca um codigo novo' });
      const chave = sha256Hex(phoneKey(phone));
      const row = stmtCodeLatest.get(chave) as
        { id: string; code_hash: string; attempts: number; expires_at: string; used_at: string | null } | undefined;
      if (!row) return sendJSON(res, 400, { error: 'codigo nao pedido — peca um codigo no WhatsApp' });
      if (row.used_at) return sendJSON(res, 410, { error: 'codigo ja usado — peca um codigo novo' });
      if (new Date(row.expires_at).getTime() < Date.now()) return sendJSON(res, 400, { error: 'codigo expirado — peca um codigo novo' });
      if (row.attempts >= MAX_CODE_ATTEMPTS) return sendJSON(res, 429, { error: 'muitas tentativas — peca um codigo novo' });
      const esperado = Buffer.from(row.code_hash, 'utf8');
      const enviado = Buffer.from(hashCode(digits, chave), 'utf8');
      if (esperado.length !== enviado.length || !timingSafeEqual(esperado, enviado)) {
        stmtCodeAttempt.run(row.id);
        registerAttempt(limite);
        return sendJSON(res, 400, { error: 'codigo incorreto' });
      }
      let usuario = findUserByPhone(phone);
      let criado = false;
      if (!usuario) {
        usuario = createUser2FA(phone, '', countryExists(country) ? country : '');
        criado = true;
      }
      stmtCodeUse.run(nowISO(), row.id);
      const sessao = createSession(usuario.id, ua);
      const apelido = ensureNick(usuario.id, usuario.email || '', usuario.name || '');
      const pub = publicUser(usuario);
      return sendJSON(res, 200, {
        ok: true,
        created: criado,
        needsAlias: criado || !apelido,
        country: countryExists(country) ? country : undefined,
        user: pub ? Object.assign(pub, { nick: apelido }) : null
      }, { 'Set-Cookie': sessionCookie(sessao.token, 30 * 86400, secure) });
    }

    /* ---------- passkey: cadastro e login pela sessao do codigo ---------- */
    if (url.pathname === '/api/2fa/passkey/register/options' && req.method === 'POST') {
      if (!session) return sendJSON(res, 401, { error: 'entre na conta para cadastrar uma passkey' });
      const dono = findUserById(session.user.id);
      if (!dono) return sendJSON(res, 404, { error: 'conta nao encontrada' });
      const existentes = stmtPasskeyByUser.all(dono.id) as Array<{ credential_id: string; transports: string | null }>;
      const options = await generateRegistrationOptions({
        rpName: 'maphrasquad',
        rpID: requestRpId(req),
        userName: dono.phone || dono.email || dono.id,
        userDisplayName: dono.name || dono.phone || dono.email || dono.id,
        userID: new TextEncoder().encode(dono.id),
        attestationType: 'none',
        excludeCredentials: existentes.map((k) => ({
          id: k.credential_id,
          transports: k.transports ? (JSON.parse(k.transports) as AuthenticatorTransport[]) : undefined
        })),
        // `required` porque o login sem allowCredentials so acha passkey residente
        authenticatorSelection: { residentKey: 'required', userVerification: 'preferred' }
      });
      const chave = passkeyKey('register', dono.id);
      const expira = new Date(Date.now() + 5 * 60 * 1000).toISOString();
      stmtChallengePurge.run(chave, nowISO());
      stmtChallengeInsert.run(randomUUID(), chave, 'registration', dono.id, options.challenge,
        JSON.stringify(options), expira, nowISO());
      return sendJSON(res, 200, { mode: 'registration', options: clientOptions(options) });
    }

    if (url.pathname === '/api/2fa/passkey/register/verify' && req.method === 'POST') {
      if (!session) return sendJSON(res, 401, { error: 'entre na conta para cadastrar uma passkey' });
      const body = await readBody(req);
      const credential = body.credential as Record<string, unknown> | undefined;
      if (!credential || !credential.id) return sendJSON(res, 400, { error: 'credencial invalida' });
      const dono = findUserById(session.user.id);
      if (!dono) return sendJSON(res, 404, { error: 'conta nao encontrada' });
      const chave = passkeyKey('register', dono.id);
      const assinado = challengeFromClientData(credential);
      const desafio = (assinado === null ? undefined : stmtChallengeByValue.get(chave, assinado)) as
        { challenge: string; expires_at: string } | undefined;
      if (!desafio) return sendJSON(res, 400, { error: 'desafio expirado — peca um novo' });
      if (new Date(desafio.expires_at).getTime() < Date.now()) {
        return sendJSON(res, 400, { error: 'desafio expirado — peca um novo' });
      }
      let check: Awaited<ReturnType<typeof verifyRegistrationResponse>>;
      try {
        check = await verifyRegistrationResponse({
          response: credential as unknown as RegistrationResponseJSON,
          expectedChallenge: desafio.challenge,
          expectedOrigin: requestOrigin(req),
          expectedRPID: requestRpId(req)
        });
      } catch (e) {
        console.warn('[2fa] registro recusado:', (e as Error).message);
        return sendJSON(res, 400, { error: 'passkey recusada: ' + (e as Error).message });
      }
      if (!check.verified || !check.registrationInfo) {
        console.warn('[2fa] registro nao verificado');
        return sendJSON(res, 400, { error: 'passkey invalida' });
      }
      const info = check.registrationInfo.credential;
      stmtPasskeyInsert.run(info.id, dono.id, dono.phone || '',
        Buffer.from(info.publicKey).toString('base64url'), info.counter || 0,
        JSON.stringify(info.transports || []), nowISO());
      const apelido = ensureNick(dono.id, dono.email || '', dono.name || '');
      const pub = publicUser(dono);
      return sendJSON(res, 200, {
        ok: true,
        mode: 'registration',
        created: false,
        needsAlias: !apelido,
        user: pub ? Object.assign(pub, { nick: apelido }) : null
      });
    }

    if (url.pathname === '/api/2fa/passkey/login/options' && req.method === 'POST') {
      // sem allowCredentials: o navegador oferece as passkeys residentes e o
      // `credential.id` que volta identifica a conta, sem token de link
      const options = await generateAuthenticationOptions({
        rpID: requestRpId(req),
        userVerification: 'preferred'
      });
      const chave = passkeyKey('login');
      const expira = new Date(Date.now() + 5 * 60 * 1000).toISOString();
      stmtChallengePurge.run(chave, nowISO());
      stmtChallengeInsert.run(randomUUID(), chave, 'authentication', null, options.challenge,
        JSON.stringify(options), expira, nowISO());
      return sendJSON(res, 200, { mode: 'authentication', options: clientOptions(options) });
    }

    if (url.pathname === '/api/2fa/passkey/login/verify' && req.method === 'POST') {
      const body = await readBody(req);
      const credential = body.credential as Record<string, unknown> | undefined;
      if (!credential || !credential.id) return sendJSON(res, 400, { error: 'credencial invalida' });
      const stored = stmtPasskeyById.get(String(credential.id)) as
        { credential_id: string; user_id: string; public_key: string; counter: number; transports: string | null } | undefined;
      if (!stored) return sendJSON(res, 404, { error: 'passkey nao encontrada' });
      const chave = passkeyKey('login');
      const assinado = challengeFromClientData(credential);
      const desafio = (assinado === null ? undefined : stmtChallengeByValue.get(chave, assinado)) as
        { challenge: string; expires_at: string } | undefined;
      if (!desafio) return sendJSON(res, 400, { error: 'desafio expirado — tente de novo' });
      if (new Date(desafio.expires_at).getTime() < Date.now()) {
        return sendJSON(res, 400, { error: 'desafio expirado — tente de novo' });
      }
      let check: Awaited<ReturnType<typeof verifyAuthenticationResponse>>;
      try {
        check = await verifyAuthenticationResponse({
          response: credential as unknown as AuthenticationResponseJSON,
          expectedChallenge: desafio.challenge,
          expectedOrigin: requestOrigin(req),
          expectedRPID: requestRpId(req),
          credential: {
            id: stored.credential_id,
            publicKey: new Uint8Array(Buffer.from(stored.public_key, 'base64url')),
            counter: stored.counter,
            transports: stored.transports ? (JSON.parse(stored.transports) as AuthenticatorTransport[]) : undefined
          }
        });
      } catch (e) {
        console.warn('[2fa] login recusado:', (e as Error).message);
        return sendJSON(res, 400, { error: 'passkey recusada: ' + (e as Error).message });
      }
      if (!check.verified) {
        console.warn('[2fa] login nao verificado');
        return sendJSON(res, 400, { error: 'passkey invalida' });
      }
      stmtPasskeyTouch.run(check.authenticationInfo.newCounter, nowISO(), stored.credential_id);
      const usuario = findUserById(stored.user_id);
      if (!usuario) return sendJSON(res, 500, { error: 'nao foi possivel criar a sessao' });
      const sessao = createSession(usuario.id, ua);
      const apelido = ensureNick(usuario.id, usuario.email || '', usuario.name || '');
      const pub = publicUser(usuario);
      return sendJSON(res, 200, {
        ok: true,
        mode: 'authentication',
        created: false,
        needsAlias: !apelido,
        user: pub ? Object.assign(pub, { nick: apelido }) : null
      }, { 'Set-Cookie': sessionCookie(sessao.token, 30 * 86400, secure) });
    }

    /* ---------- perfil publico por nick (sem login) ---------- */
    const publicArtMatch = url.pathname.match(/^\/api\/profiles\/([a-z0-9_-]{2,32})\/arts\/([a-z0-9-]+)\/img$/);
    if (publicArtMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const prof = stmtProfileByNick.get(publicArtMatch[1]) as { user_id: string } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const art = stmtArtGetAny.get(publicArtMatch[2]) as { user_id: string; data: Buffer; mime: string | null } | undefined;
      if (!art || art.user_id !== prof.user_id) return sendJSON(res, 404, { error: 'arte nao encontrada' });
      res.writeHead(200, {
        'Content-Type': art.mime || 'image/jpeg',
        'Content-Length': art.data.length,
        'Cache-Control': 'public, max-age=3600'
      });
      res.end(art.data);
      return;
    }

    const publicProfileMatch = url.pathname.match(/^\/api\/profiles\/([a-z0-9_-]{2,32})$/);
    if (publicProfileMatch) {
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const nick = publicProfileMatch[1];
      const prof = stmtProfileByNick.get(nick) as { user_id: string; display_name: string | null; bio: string | null; is_private: number; ranking_public?: number; liked_gallery_public?: number } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const isOwner = !!session && session.user.id === prof.user_id;
      if (prof.is_private && !isOwner) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const ownerUser = findUserById(prof.user_id);
      const ranking = (isOwner || prof.ranking_public)
        ? (stmtRankAll.all(prof.user_id) as Array<{ cover_id: string }>).map((r) => r.cover_id)
        : [];
      const rankingPublic = !!prof.ranking_public;
      const likedGalleryPublic = prof.liked_gallery_public === undefined ? true : Boolean(prof.liked_gallery_public);
      const canSeeLikedGallery = isOwner || (!prof.is_private && likedGalleryPublic);
      const topThree = ranking.slice(0, 3);
      const rankingRows = dbI.prepare('SELECT user_id, cover_id, position FROM profile_covers WHERE position <= 3 ORDER BY user_id, position').all() as Array<{ user_id: string; cover_id: string; position: number }>;
      const signatures = new Map<string, string[]>();
      rankingRows.forEach((row) => { const list = signatures.get(row.user_id) || []; list.push(row.cover_id); signatures.set(row.user_id, list); });
      const targetSignature = topThree.length === 3 ? topThree.join('|') : '';
      const matchingFans = targetSignature ? countMatchingTopThree(topThree, rankingRows, prof.user_id) : 0;
      const arts = stmtArtList.all(prof.user_id) as Array<{ id: string; filename: string | null; mime: string | null; size: number; created_at: string }>;
      const moments = stmtMomentList.all(prof.user_id);
      return sendJSON(res, 200, {
        profile: {
          nick: nick,
          displayName: prof.display_name || '',
          bio: prof.bio || '',
          country: ownerUser?.country || null,
          isPrivate: !!prof.is_private,
          owner: isOwner,
          rankingPublic: rankingPublic,
          likedGalleryPublic: likedGalleryPublic
        },
        ranking: ranking,
        matchingFans: isOwner || rankingPublic ? matchingFans : null,
        favorite: isOwner || !prof.is_private ? favoriteCoverOf(prof.user_id) : null,
        duelPicks: isOwner || !prof.is_private ? vocalDuels.profilePicks(asDuelUserId(prof.user_id)) : null,
        dream: isOwner || !prof.is_private ? dreamStore.getSummary(asDreamUserId(prof.user_id)) : null,
        likedGallery: canSeeLikedGallery ? likedGallery.resolveForUser(asLikedGalleryUserId(prof.user_id)) : [],
        arts: arts.map((a) => ({
          id: a.id, filename: a.filename, mime: a.mime, size: a.size, created_at: a.created_at,
          url: 'api/profiles/' + nick + '/arts/' + a.id + '/img'
        })),
        moments: moments,
        songs: getSiteSongs()
      });
    }

    /* ---------- pagina MY DREAM no perfil publico ---------- */
    const publicDreamMatch = url.pathname.match(/^\/api\/profiles\/([a-z0-9_-]{2,32})\/dream$/);
    if (publicDreamMatch && req.method === 'GET') {
      const nick = publicDreamMatch[1];
      const prof = stmtProfileByNick.get(nick) as { user_id: string; display_name: string | null; is_private: number } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const viewer = session ? session.user.id : null;
      const isOwner = viewer === prof.user_id;
      if (prof.is_private && !isOwner) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      if (viewer && blockedBetween(prof.user_id, viewer)) {
        return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      }
      return sendJSON(res, 200, {
        profile: {
          nick,
          displayName: prof.display_name || '',
          isPrivate: !!prof.is_private,
          owner: isOwner,
        },
        dream: dreamStore.get(asDreamUserId(prof.user_id)),
      });
    }

    /* ---------- timeline e amigos no perfil publico ---------- */
    const publicTimelineMatch = url.pathname.match(/^\/api\/profiles\/([a-z0-9_-]{2,32})\/timeline$/);
    if (publicTimelineMatch && req.method === 'GET') {
      const prof = stmtProfileByNick.get(publicTimelineMatch[1]) as { user_id: string; is_private: number } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const viewer = session ? session.user.id : null;
      const isOwner = viewer === prof.user_id;
      if (prof.is_private && !isOwner) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      if (viewer && blockedBetween(prof.user_id, viewer)) {
        return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      }
      return sendJSON(res, 200, { posts: listTimelineOf(prof.user_id, viewer), owner: isOwner });
    }

    const publicFriendsMatch = url.pathname.match(/^\/api\/profiles\/([a-z0-9_-]{2,32})\/friends$/);
    if (publicFriendsMatch && req.method === 'GET') {
      const prof = stmtProfileByNick.get(publicFriendsMatch[1]) as { user_id: string; is_private: number } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const viewer = session ? session.user.id : null;
      const isOwner = viewer === prof.user_id;
      if (viewer && blockedBetween(prof.user_id, viewer)) {
        return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      }
      const visibility = friendsVisibilityOf(prof.user_id);
      if (visibility === 'private' && !isOwner) {
        return sendJSON(res, 200, { friends: [], private: true });
      }
      return sendJSON(res, 200, { friends: listFriends(prof.user_id), private: visibility === 'private' });
    }

    /* ---------- perfil do visitante ---------- */
    if (url.pathname.startsWith('/api/profile')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const userId = session.user.id;

      if (url.pathname === '/api/profile') {
        if (req.method === 'GET') {
          const p = stmtProfileGet.get(userId) as { display_name: string | null; bio: string | null; nick: string | null; is_private: number; liked_gallery_public?: number } | undefined;
          const nick = ensureNick(userId, session.user.email, session.user.name || '');
          const me = findUserById(userId);
          const ranking = (stmtRankAll.all(userId) as Array<{ cover_id: string }>).map((r) => r.cover_id);
          const arts = stmtArtList.all(userId);
          const moments = stmtMomentList.all(userId);
          return sendJSON(res, 200, {
            profile: {
              displayName: p?.display_name || session.user.name || '',
              bio: p?.bio || '',
              nick: nick,
              country: me?.country || null,
              isPrivate: !!p?.is_private,
              rankingPublic: !!(p as { ranking_public?: number } | undefined)?.ranking_public,
              likedGalleryPublic: p?.liked_gallery_public === undefined ? true : Boolean(p.liked_gallery_public),
              email: session.user.email
            },
            ranking,
            arts,
            moments,
            favorite: favoriteCoverOf(userId),
            songs: getSiteSongs()
          });
        }
        if (req.method === 'PUT') {
          const body = await readBody(req);
          const current = stmtProfileGet.get(userId) as { display_name: string | null; bio: string | null; nick: string | null; is_private: number; liked_gallery_public?: number } | undefined;
          const name = body.displayName === undefined
            ? (current?.display_name || session.user.name || '')
            : String(body.displayName || '').trim().slice(0, 80);
          const bio = body.bio === undefined
            ? (current?.bio || '')
            : String(body.bio || '').trim().slice(0, 600);
          let nick = current?.nick || '';
          const wantedRaw = body.alias !== undefined ? body.alias : body.nick;
          if (wantedRaw !== undefined && wantedRaw !== null) {
            const wanted = String(wantedRaw).trim().toLowerCase();
            if (!isValidNick(wanted)) {
              return sendJSON(res, 400, { error: 'alias invalido: mínimo de 3 letras, sem números' });
            }
            if (RESERVED_NICKS.has(wanted)) {
              return sendJSON(res, 400, { error: 'esse alias é reservado pelo site' });
            }
            const owner = stmtNickOwner.get(wanted) as { user_id: string } | undefined;
            if (owner && owner.user_id !== userId) {
              return sendJSON(res, 409, { error: 'esse alias já está em uso' });
            }
            nick = wanted;
          }
          if (body.country !== undefined && body.country !== null) {
            const country = String(body.country).trim().toUpperCase();
            if (!countryExists(country)) {
              return sendJSON(res, 400, { error: 'país inválido' });
            }
            stmtUserSetCountry.run(country, userId);
          }
          const isPrivate = body.isPrivate === undefined
            ? (current?.is_private || 0)
            : (body.isPrivate ? 1 : 0);
          const likedGalleryPublic = body.likedGalleryPublic === undefined
            ? (current?.liked_gallery_public === undefined ? 1 : current.liked_gallery_public)
            : (body.likedGalleryPublic ? 1 : 0);
          stmtProfileUpsert.run(userId, name || null, bio || null, nick || null, isPrivate, nowISO());
          stmtProfileSetLikedGalleryPublic.run(likedGalleryPublic, nowISO(), userId);
          return sendJSON(res, 200, {
            ok: true,
            profile: { displayName: name, bio: bio, nick: nick, isPrivate: !!isPrivate, likedGalleryPublic: !!likedGalleryPublic }
          });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      if (url.pathname === '/api/profile/dream') {
        const dreamUid = asDreamUserId(userId);
        if (req.method === 'GET') {
          const nick = ensureNick(userId, session.user.email, session.user.name || '');
          return sendJSON(res, 200, { nick, dream: dreamStore.get(dreamUid) });
        }
        if (req.method === 'PUT') {
          try {
            const body = await readBody(req, 32 * 1024);
            const parsed = parseDreamInput(body);
            const dream = dreamStore.save(dreamUid, parsed);
            return sendJSON(res, 200, { ok: true, dream });
          } catch (error) {
            if (error instanceof DreamValidationError) {
              return sendJSON(res, error.status, { error: error.message });
            }
            throw error;
          }
        }
        if (req.method === 'DELETE') {
          dreamStore.remove(dreamUid);
          return sendJSON(res, 200, { ok: true });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      if (url.pathname === '/api/profile/onboarding') {
        if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
        const body = await readBody(req);
        const alias = String(body.alias || '').trim().toLowerCase();
        const country = String(body.country || '').trim().toUpperCase();
        if (!isValidNick(alias)) {
          return sendJSON(res, 400, { error: 'alias invalido: mínimo de 3 letras, sem números' });
        }
        if (RESERVED_NICKS.has(alias)) {
          return sendJSON(res, 400, { error: 'esse alias é reservado pelo site' });
        }
        const owner = stmtNickOwner.get(alias) as { user_id: string } | undefined;
        if (owner && owner.user_id !== userId) {
          return sendJSON(res, 409, { error: 'esse alias já está em uso' });
        }
        if (!countryExists(country)) {
          return sendJSON(res, 400, { error: 'escolha seu país de origem' });
        }
        const current = stmtProfileGet.get(userId) as { display_name: string | null; bio: string | null; is_private: number } | undefined;
        const displayName = String(body.displayName || current?.display_name || session.user.name || '').trim().slice(0, 80);
        const bio = String(body.bio || current?.bio || '').trim().slice(0, 600);
        const isPrivate = body.isPrivate === undefined ? (current?.is_private || 0) : (body.isPrivate ? 1 : 0);
        stmtUserSetCountry.run(country, userId);
        stmtProfileUpsert.run(userId, displayName || null, bio || null, alias, isPrivate, nowISO());
        return sendJSON(res, 200, {
          ok: true,
          profile: { nick: alias, displayName: displayName, country: country, isPrivate: !!isPrivate },
          route: '/' + alias
        });
      }

      if (url.pathname === '/api/profile/ranking') {
        if (req.method !== 'PUT') return sendJSON(res, 405, { error: 'method not allowed' });
        const body = await readBody(req);
        const knownIds = getSiteSongs().map((s) => s.id);
        const clean = normalizeCompleteRanking(body.order, knownIds);
        if (!clean) return sendJSON(res, 400, { error: 'ordene todos os covers antes de concluir o perfil' });
        const rankingPublic = body.rankingPublic === true ? 1 : 0;
        const tx = dbI.transaction(() => {
          stmtRankClear.run(userId);
          clean.forEach((id, i) => stmtRankSet.run(userId, id, i + 1));
          dbI.prepare("UPDATE profiles SET ranking_public = ?, updated_at = ? WHERE user_id = ?").run(rankingPublic, nowISO(), userId);
        });
        tx();
        return sendJSON(res, 200, { ok: true, ranking: clean, rankingPublic: !!rankingPublic, rankingComplete: true });
      }

      if (url.pathname === '/api/profile/arts') {
        if (req.method === 'GET') return sendJSON(res, 200, { arts: stmtArtList.all(userId) });
        if (req.method === 'POST') {
          const body = await readBody(req, 18e6);
          const declaredMime = String(body.mime || 'image/jpeg');
          const dataUrl = String(body.data || '');
          if (!declaredMime.startsWith('image/')) return sendJSON(res, 400, { error: 'apenas imagens' });
          const b64 = dataUrl.includes(',') ? dataUrl.slice(dataUrl.indexOf(',') + 1) : dataUrl;
          let rawBuf: Buffer;
          try { rawBuf = Buffer.from(b64, 'base64'); } catch { rawBuf = Buffer.alloc(0); }
          if (!rawBuf.length) return sendJSON(res, 400, { error: 'imagem invalida' });
          const id = randomUUID();
          const rawFilename = String(body.filename || 'arte').slice(0, 120);
          const tmpOriginalPath = join(tmpdir(), `maphra-art-orig-${id}`);
          await writeFile(tmpOriginalPath, rawBuf);
          let optimized;
          try {
            optimized = await optimizeGalleryImage(asRawImageBuffer(rawBuf), rawFilename, {
              originalTempPath: asOriginalTempPath(tmpOriginalPath),
            });
          } catch (err) {
            const status = err instanceof ImageOptimizationError ? err.status : 400;
            return sendJSON(res, status, { error: err instanceof Error ? err.message : 'imagem invalida' });
          }
          const createdAt = nowISO();
          stmtArtInsert.run(id, userId, optimized.filename, optimized.mime, optimized.size, optimized.data, createdAt);
          const ownerNick = (stmtProfileNickByUser.get(userId) as { nick: string | null } | undefined)?.nick;
          return sendJSON(res, 200, {
            ok: true,
            art: {
              id,
              filename: optimized.filename,
              mime: optimized.mime,
              size: optimized.size,
              originalSize: optimized.originalSize,
              savedBytes: optimized.savedBytes,
              width: optimized.width,
              height: optimized.height,
              format: optimized.format,
              originalDeleted: optimized.originalDeleted,
              created_at: createdAt,
              url: ownerNick ? `/api/profiles/${encodeURIComponent(ownerNick)}/arts/${encodeURIComponent(id)}/img` : `/api/profile/arts/${encodeURIComponent(id)}/img`,
            }
          });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      const artMatch = url.pathname.match(/^\/api\/profile\/arts\/([a-z0-9-]+)(\/img)?$/);
      if (artMatch) {
        const art = stmtArtGet.get(artMatch[1], userId) as { data: Buffer; mime: string | null } | undefined;
        if (!art) return sendJSON(res, 404, { error: 'arte nao encontrada' });
        if (req.method === 'GET') {
          res.writeHead(200, {
            'Content-Type': art.mime || 'image/jpeg',
            'Content-Length': art.data.length,
            'Cache-Control': 'private, max-age=86400'
          });
          res.end(art.data);
          return;
        }
        if (req.method === 'DELETE') {
          stmtArtDel.run(artMatch[1], userId);
          return sendJSON(res, 200, { ok: true });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      if (url.pathname === '/api/profile/moments') {
        if (req.method === 'GET') return sendJSON(res, 200, { moments: stmtMomentList.all(userId) });
        if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
        const body = await readBody(req);
        const label = String(body.label || '').trim().slice(0, 80);
        if (!label) return sendJSON(res, 400, { error: 'diga o tipo do momento' });
        const songs = getSiteSongs();
        const cover = songs.find((s) => s.id === String(body.coverId || ''));
        const id = randomUUID();
        stmtMomentInsert.run(id, userId, label, cover ? cover.id : null, cover ? cover.title : null, nowISO());
        return sendJSON(res, 200, { ok: true, moment: { id, label, cover_id: cover ? cover.id : null, song: cover ? cover.title : null, created_at: nowISO() } });
      }

      const momentMatch = url.pathname.match(/^\/api\/profile\/moments\/([a-z0-9-]+)$/);
      if (momentMatch) {
        const moment = stmtMomentGet.get(momentMatch[1], userId) as { id: string } | undefined;
        if (!moment) return sendJSON(res, 404, { error: 'momento nao encontrado' });
        if (req.method === 'PATCH') {
          const body = await readBody(req);
          const songs = getSiteSongs();
          const cover = songs.find((s) => s.id === String(body.coverId || ''));
          const label = body.label !== undefined ? String(body.label).trim().slice(0, 80) : undefined;
          const newLabel = label !== undefined && label ? label : undefined;
          if (newLabel === undefined) return sendJSON(res, 400, { error: 'rotulo invalido' });
          stmtMomentUpdate.run(newLabel, cover ? cover.id : null, cover ? cover.title : null, momentMatch[1], userId);
          return sendJSON(res, 200, { ok: true });
        }
        if (req.method === 'DELETE') {
          stmtMomentDel.run(momentMatch[1], userId);
          return sendJSON(res, 200, { ok: true });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      return sendJSON(res, 404, { error: 'not found' });
    }

    /* ---------- descoberta de reações ---------- */
    if (url.pathname === '/api/karma/reactions') {
      if (req.method === 'GET') {
        if (url.searchParams.get('mine') === '1') {
          if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
          return sendJSON(res, 200, { reactions: karma.listReactions({ userId: session.user.id }) });
        }
        return sendJSON(res, 200, { reactions: karma.listReactions({ limit: Number(url.searchParams.get('limit') || 30) }) });
      }
      if (req.method === 'POST') {
        if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
        try {
          const body = await readBody(req, 8 * 1024);
          const reaction = karma.submitReaction(session.user.id, {
            url: String(body.url || ''), title: String(body.title || ''), note: String(body.note || '')
          });
          return sendJSON(res, 201, { ok: true, reaction });
        } catch (err) { return sendJSON(res, errCode(err), { error: errMsg(err) }); }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }
    const reactionRatingMatch = url.pathname.match(/^\/api\/karma\/reactions\/([a-f0-9-]{36})\/rating$/);
    if (reactionRatingMatch) {
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      try {
        const body = await readBody(req, 2 * 1024);
        return sendJSON(res, 200, { ok: true, result: karma.rateReaction(reactionRatingMatch[1], session.user.id, Number(body.rating)) });
      } catch (err) { return sendJSON(res, errCode(err), { error: errMsg(err) }); }
    }
    if (url.pathname.startsWith('/api/admin/karma/reactions')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      if (!isPanelRole(session.user.role)) return sendJSON(res, 403, { error: 'acesso restrito ao admin' });
      if (url.pathname === '/api/admin/karma/reactions' && req.method === 'GET') {
        const status = url.searchParams.get('status') || 'pending';
        return sendJSON(res, 200, { reactions: karma.listReactions({ status, limit: Number(url.searchParams.get('limit') || 50) }) });
      }
      const reactionAdminMatch = url.pathname.match(/^\/api\/admin\/karma\/reactions\/([a-f0-9-]{36})$/);
      if (reactionAdminMatch && req.method === 'POST') {
        try {
          const body = await readBody(req, 4 * 1024);
          if (body.featured === true && session.user.role !== 'admin') {
            return sendJSON(res, 403, { error: 'acao nao permitida neste painel: apenas visualizacao e aprovacao/rejeicao' });
          }
          const result = body.featured === true
            ? karma.featureReaction(reactionAdminMatch[1], session.user.id)
            : karma.reviewReaction(reactionAdminMatch[1], session.user.id, body.approve === true, String(body.note || ''));
          return sendJSON(res, 200, { ok: true, result });
        } catch (err) { return sendJSON(res, errCode(err), { error: errMsg(err) }); }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- blog: external share proof ---------- */
    if (url.pathname === '/api/blog/share') {
      if (!session) return sendJSON(res, 401, { error: 'sign in to register a blog share' });
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      try {
        const body = await readBody(req, 8 * 1024);
        const slug = cleanText(body.slug, 100);
        const publicUrl = cleanText(body.publicUrl, 2048);
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return sendJSON(res, 400, { error: 'invalid article' });
        if (!existsSync(join(ROOT, 'blog', slug + '.pt-BR.md')) && !existsSync(join(ROOT, 'blog', slug + '.en.md'))) return sendJSON(res, 404, { error: 'article not found' });
        let parsed: URL;
        try { parsed = new URL(publicUrl); } catch { return sendJSON(res, 400, { error: 'provide the public post URL' }); }
        if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.username || parsed.password || parsed.hostname === String(req.headers.host || '').split(':')[0]) {
          return sendJSON(res, 400, { error: 'proof must be a public HTTPS URL on an external profile or network' });
        }
        const claim = karma.submitClaim(session.user.id, { eventType: 'blog_share', sourceId: slug,
          idempotencyKey: 'blog-share:' + slug + ':' + sha256Hex(parsed.toString()), details: { publicUrl: parsed.toString() } });
        return sendJSON(res, 202, { ok: true, status: 'pending', claim, message: 'Share submitted for review. MaphraGrowth points are credited after approval.' });
      } catch (err) { return sendJSON(res, errCode(err), { error: errMsg(err) }); }
    }

    /* ---------- Karma: saldo, solicitacoes e moderacao ---------- */
    if (url.pathname === '/api/karma/rules' && req.method === 'GET') {
      return sendJSON(res, 200, { rules: karma.rules() });
    }

    if (url.pathname === '/api/karma/history') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      const limit = Number(url.searchParams.get('limit') || 25);
      const offset = Number(url.searchParams.get('offset') || 0);
      return sendJSON(res, 200, {
        entries: karma.listHistory(session.user.id, limit, offset),
        limit: Math.max(1, Math.min(100, Math.floor(limit) || 25)),
        offset: Math.max(0, Math.floor(offset) || 0)
      });
    }

    if (url.pathname === '/api/karma/me') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      if (req.method !== 'GET') return sendJSON(res, 405, { error: 'method not allowed' });
      return sendJSON(res, 200, karma.userSummary(session.user.id));
    }

    if (url.pathname === '/api/karma/claims') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      if (req.method !== 'POST') return sendJSON(res, 405, { error: 'method not allowed' });
      try {
        const body = await readBody(req, 8 * 1024);
        const claim = karma.submitClaim(session.user.id, {
          eventType: String(body.eventType || ''),
          sourceId: body.sourceId == null ? null : String(body.sourceId),
          idempotencyKey: String(body.idempotencyKey || ''),
          details: body.details && typeof body.details === 'object'
            ? body.details as Record<string, unknown> : undefined
        });
        return sendJSON(res, 202, { ok: true, claim });
      } catch (err) {
        return sendJSON(res, errCode(err), { error: errMsg(err) });
      }
    }

    if (url.pathname.startsWith('/api/admin/karma/claims')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      if (!isPanelRole(session.user.role)) return sendJSON(res, 403, { error: 'acesso restrito ao admin' });
      if (url.pathname === '/api/admin/karma/claims' && req.method === 'GET') {
        return sendJSON(res, 200, {
          claims: karma.listClaims(url.searchParams.get('status') || 'pending',
            Number(url.searchParams.get('limit') || 50))
        });
      }
      const claimMatch = url.pathname.match(/^\/api\/admin\/karma\/claims\/([a-f0-9-]{36})$/);
      if (claimMatch && req.method === 'POST') {
        try {
          const body = await readBody(req, 8 * 1024);
          const claim = karma.reviewClaim(claimMatch[1], session.user.id, body.approve === true,
            String(body.note || ''));
          return sendJSON(res, 200, { ok: true, claim });
        } catch (err) {
          return sendJSON(res, errCode(err), { error: errMsg(err) });
        }
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- notificacoes em tempo real (SSE + REST) ---------- */
    if (url.pathname.startsWith('/api/notifications')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      const recipientId = asNotificationRecipientId(session.user.id);

      if (url.pathname === '/api/notifications' && req.method === 'GET') {
        const limit = Number(url.searchParams.get('limit') || 30);
        return sendJSON(res, 200, notifications.list(recipientId, Number.isFinite(limit) ? limit : 30));
      }

      if (url.pathname === '/api/notifications/stream' && req.method === 'GET') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          'Connection': 'keep-alive',
          'X-Accel-Buffering': 'no',
        });
        res.flushHeaders?.();
        const writeEvent = (event: NotificationStreamEvent): void => {
          res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
        };
        const unsubscribe = notifications.subscribe(recipientId, writeEvent);
        const keepAlive = setInterval(() => {
          res.write(': ping\n\n');
        }, 25_000);
        const cleanup = (): void => {
          clearInterval(keepAlive);
          unsubscribe();
        };
        req.on('close', cleanup);
        req.on('error', cleanup);
        return;
      }

      if (url.pathname === '/api/notifications/read' && req.method === 'POST') {
        const body = await readBody(req);
        const id = String(body.id || '').trim();
        if (!id) return sendJSON(res, 400, { error: 'id obrigatorio' });
        const marked = notifications.markRead(recipientId, asNotificationId(id));
        return sendJSON(res, 200, { ok: true, marked, unreadCount: notifications.unreadCount(recipientId) });
      }

      if (url.pathname === '/api/notifications/read-all' && req.method === 'POST') {
        const marked = notifications.markAllRead(recipientId);
        return sendJSON(res, 200, { ok: true, marked, unreadCount: 0 });
      }

      return sendJSON(res, 404, { error: 'rota de notificacoes nao encontrada' });
    }

    /* ---------- rede social: amigos, bloqueios e timeline ---------- */
    if (url.pathname.startsWith('/api/social')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const me = session.user.id;

      if (url.pathname === '/api/social/summary' && req.method === 'GET') {
        return sendJSON(res, 200, {
          friendsVisibility: friendsVisibilityOf(me),
          friends: listFriends(me).length,
          requests: listRequests(me).length,
          sent: listSentRequests(me).length,
          blocked: listBlocked(me).length
        });
      }

      if (url.pathname === '/api/social/settings') {
        if (req.method !== 'PUT') return sendJSON(res, 405, { error: 'method not allowed' });
        const body = await readBody(req);
        const value = validFriendsVisibility(body.friendsVisibility);
        if (!value) return sendJSON(res, 400, { error: 'visibilidade inválida: public ou private' });
        setFriendsVisibility(me, value);
        return sendJSON(res, 200, { ok: true, friendsVisibility: value });
      }

      if (url.pathname === '/api/social/friends' && req.method === 'GET') {
        return sendJSON(res, 200, {
          friends: listFriends(me),
          requests: listRequests(me),
          sent: listSentRequests(me),
          blocked: listBlocked(me),
          friendsVisibility: friendsVisibilityOf(me)
        });
      }

      if (url.pathname === '/api/social/friends/request' && req.method === 'POST') {
        const body = await readBody(req);
        const target = resolveUserId(body.userId || body.alias);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        try {
          sendFriendRequest(me, target);
        } catch (err) {
          return sendJSON(res, errCode(err), { error: errMsg(err) });
        }
        if (target !== me) {
          const senderProf = stmtProfileGet.get(me) as { display_name: string | null; nick: string | null } | undefined;
          const senderLabel = senderProf?.nick ? `@${senderProf.nick}` : (senderProf?.display_name || session.user.name || 'Um fã');
          notifications.notify({
            recipientId: asNotificationRecipientId(target),
            actorId: asNotificationActorId(me),
            kind: 'friend_request',
            title: asNotificationTitle(`${senderLabel} enviou um pedido de amizade`),
            body: asNotificationBody('Confira seus pedidos de amizade na timeline.'),
            href: asNotificationHref('/timeline/'),
          });
        }
        return sendJSON(res, 200, { ok: true });
      }

      if (url.pathname === '/api/social/friends/respond' && req.method === 'POST') {
        const body = await readBody(req);
        const target = resolveUserId(body.userId);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        const accepted = body.accept !== false;
        try {
          respondFriendRequest(me, target, accepted);
        } catch (err) {
          return sendJSON(res, errCode(err), { error: errMsg(err) });
        }
        if (accepted && target !== me) {
          const accepterProf = stmtProfileGet.get(me) as { display_name: string | null; nick: string | null } | undefined;
          const accepterLabel = accepterProf?.nick ? `@${accepterProf.nick}` : (accepterProf?.display_name || session.user.name || 'Um fã');
          notifications.notify({
            recipientId: asNotificationRecipientId(target),
            actorId: asNotificationActorId(me),
            kind: 'friend_accepted',
            title: asNotificationTitle(`${accepterLabel} aceitou seu pedido de amizade`),
            body: asNotificationBody('Vocês agora estão conectados na Maphra Squad.'),
            href: asNotificationHref(accepterProf?.nick ? `/profile/${encodeURIComponent(accepterProf.nick)}/` : '/timeline/'),
          });
        }
        return sendJSON(res, 200, { ok: true });
      }

      const friendMatch = url.pathname.match(/^\/api\/social\/friends\/([a-z0-9-]{8,64})$/);
      if (friendMatch && req.method === 'DELETE') {
        const target = resolveUserId(friendMatch[1]);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        removeFriend(me, target);
        return sendJSON(res, 200, { ok: true });
      }

      if (url.pathname === '/api/social/blocks' && req.method === 'POST') {
        const body = await readBody(req);
        const target = resolveUserId(body.userId || body.alias);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        blockUser(me, target);
        return sendJSON(res, 200, { ok: true });
      }

      const blockMatch = url.pathname.match(/^\/api\/social\/blocks\/([a-z0-9-]{8,64})$/);
      if (blockMatch && req.method === 'DELETE') {
        const target = resolveUserId(blockMatch[1]);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        unblockUser(me, target);
        return sendJSON(res, 200, { ok: true });
      }

      if (url.pathname === '/api/social/search' && req.method === 'GET') {
        const q = url.searchParams.get('q') || '';
        return sendJSON(res, 200, { users: searchUsers(me, q) });
      }

      return sendJSON(res, 404, { error: 'rota não encontrada' });
    }

    /* ---------- universal search: public community posts ---------- */
    if (url.pathname === '/api/search/posts' && req.method === 'GET') {
      const q = url.searchParams.get('q') || '';
      return sendJSON(res, 200, { posts: searchPublicPosts(q) });
    }

    if (url.pathname === '/api/search/rankings' && req.method === 'GET') {
      const q = url.searchParams.get('q') || '';
      return sendJSON(res, 200, { entries: rankings.searchPublic(q) });
    }

    /* ---------- timeline ---------- */
    if (url.pathname.startsWith('/api/timeline')) {
      // o compartilhamento funciona sem sessao: quem ve o post publico tambem pode compartilhar
      const shareAnon = url.pathname.match(/^\/api\/timeline\/([a-z0-9-]{8,64})\/share$/);
      if (shareAnon && req.method === 'GET') {
        const post = getPost(shareAnon[1]);
        if (!post) return sendJSON(res, 404, { error: 'post não encontrado' });
        const viewer = session ? session.user.id : null;
        if (!canSeePost(post, post.userId, viewer)) {
          return sendJSON(res, 403, { error: 'sem permissão para este post' });
        }
        const prof = stmtProfileGet.get(post.userId) as { nick: string | null; display_name: string | null } | undefined;
        const nick = prof?.nick || '';
        const origin = requestOrigin(req);
        const link = nick ? origin + '/' + nick + '?post=' + post.id : origin;
        const caption = [post.body, nick ? '— @' + nick : '', link].filter(Boolean).join('\n');
        const image = post.artId
          ? origin + '/api/profiles/' + nick + '/arts/' + post.artId + '/img'
          : (post.songId ? origin + '/assets/covers/' + post.songId + '.jpg' : null);
        return sendJSON(res, 200, {
          url: link,
          caption: caption,
          image: image,
          networks: {
            x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(caption),
            facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(link),
            instagram: 'https://www.instagram.com/',
            tiktok: 'https://www.tiktok.com/upload'
          },
          note: 'Instagram e TikTok nao aceitam compartilhamento direto pelo navegador: a legenda e copiada para voce colar no app.'
        });
      }
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const me = session.user.id;

      if (url.pathname === '/api/timeline' && req.method === 'GET') {
        return sendJSON(res, 200, { posts: listOwnPosts(me), songs: getSiteSongs() });
      }

      if (url.pathname === '/api/timeline' && req.method === 'POST') {
        const body = await readBody(req);
        try {
          const post = createPost(me, {
            body: body.body === undefined ? '' : String(body.body),
            songId: body.songId === undefined ? null : String(body.songId),
            artId: body.artId === undefined ? null : String(body.artId),
            momentId: body.momentId === undefined ? null : String(body.momentId),
            visibility: validPostVisibility(body.visibility) || undefined
          });
          return sendJSON(res, 200, { ok: true, post });
        } catch (err) {
          return sendJSON(res, errCode(err), { error: errMsg(err) });
        }
      }

      if (url.pathname === '/api/timeline/feed' && req.method === 'GET') {
        return sendJSON(res, 200, { posts: listFeed(me) });
      }

      const postMatch = url.pathname.match(/^\/api\/timeline\/([a-z0-9-]{8,64})$/);
      if (postMatch) {
        const id = postMatch[1];
        if (req.method === 'GET') {
          const post = getPost(id);
          if (!post) return sendJSON(res, 404, { error: 'post não encontrado' });
          if (!canSeePost(post, post.userId, me)) {
            return sendJSON(res, 403, { error: 'sem permissão para este post' });
          }
          return sendJSON(res, 200, { post });
        }
        if (req.method === 'PUT') {
          const body = await readBody(req);
          try {
            const post = updatePost(me, id, {
              body: body.body === undefined ? undefined : String(body.body),
              visibility: validPostVisibility(body.visibility) || undefined
            });
            return sendJSON(res, 200, { ok: true, post });
          } catch (err) {
            return sendJSON(res, errCode(err), { error: errMsg(err) });
          }
        }
        if (req.method === 'DELETE') {
          if (!deletePost(me, id)) return sendJSON(res, 404, { error: 'post não encontrado' });
          return sendJSON(res, 200, { ok: true });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      return sendJSON(res, 404, { error: 'rota não encontrada' });
    }



    if (url.pathname === '/api/blog/articles' && req.method === 'GET') {
      try {
        await ensureCmsSchema();
        return sendJSON(res, 200, { articles: await cmsPublicPosts() });
      } catch (err) { return sendJSON(res, (err as {status?:number}).status || 503, { error: errMsg(err) }); }
    }
    if (url.pathname === '/api/gallery/cms' && req.method === 'GET') {
      const sqliteAlbums = [...officialGallery.listPublicAlbums()];
      if (!process.env.DATABASE_URL) {
        return sendJSON(res, 200, { albums: sqliteAlbums });
      }
      try {
        await ensureCmsSchema();
        const pgAlbums = await cmsPublicGalleries();
        const bySlug = new Map<string, Record<string, unknown>>();
        for (const album of sqliteAlbums) {
          bySlug.set(album.id.toLowerCase(), { ...album, photos: [...album.photos] });
        }
        for (const album of pgAlbums) {
          const key = String(album.id).toLowerCase();
          const existing = bySlug.get(key);
          if (existing) {
            const existingPhotos = Array.isArray(existing.photos) ? existing.photos : [];
            existing.photos = [...existingPhotos, ...album.photos];
          } else {
            bySlug.set(key, album);
          }
        }
        return sendJSON(res, 200, { albums: [...bySlug.values()] });
      } catch {
        return sendJSON(res, 200, { albums: sqliteAlbums });
      }
    }

    const officialPhotoMatch = url.pathname.match(/^\/api\/official-gallery\/photos\/([a-f0-9-]{8,64})$/i);
    if (officialPhotoMatch && req.method === 'GET') {
      const photoId = asOfficialGalleryPhotoId(officialPhotoMatch[1]);
      if (!photoId) return sendJSON(res, 400, { error: 'photo id invalido' });
      const photo = officialGallery.getPhoto(photoId);
      if (!photo) return sendJSON(res, 404, { error: 'photo not found' });
      res.writeHead(200, {
        'Content-Type': photo.mime,
        'Content-Length': photo.sizeBytes,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      });
      res.end(photo.data);
      return;
    }

    const cmsPhotoMatch = url.pathname.startsWith('/api/cms/gallery-photos/') ? [url.pathname, url.pathname.slice('/api/cms/gallery-photos/'.length)] : null;
    if (cmsPhotoMatch && req.method === 'GET') {
      try {
        await ensureCmsSchema();
        const photo = await cmsPhoto(cmsPhotoMatch[1]);
        if (!photo) return sendJSON(res, 404, { error: 'photo not found' });
        res.writeHead(200, { 'Content-Type': photo.mime, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=31536000, immutable' });
        res.end(photo.data);
        return;
      } catch (err) { return sendJSON(res, (err as {status?:number}).status || 503, { error: errMsg(err) }); }
    }

    /* ---------- admin ---------- */
    if (url.pathname.startsWith('/api/admin')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      if (!isPanelRole(session.user.role)) return sendJSON(res, 403, { error: 'acesso restrito ao admin' });
      const isFullAdmin = session.user.role === 'admin';
      const denyReviewer = () => sendJSON(res, 403, { error: 'acao nao permitida neste painel: apenas visualizacao e aprovacao/rejeicao' });


      const saveOfficialGalleryPhoto = async (rawGalleryId: string, body: Record<string, unknown>, actorId: string) => {
        const galleryId = asOfficialGalleryId(rawGalleryId);
        if (!galleryId) throw new OfficialGalleryError('galeria oficial invalida', 400);
        if (!officialGallery.getGalleryById(galleryId)) {
          throw new OfficialGalleryError('galeria oficial nao encontrada', 404);
        }
        const declaredMime = String(body.mimeType || body.mime || 'image/jpeg');
        if (!declaredMime.startsWith('image/')) {
          throw new OfficialGalleryError('apenas imagens sao permitidas', 400);
        }
        const rawData = String(body.dataBase64 ?? body.data ?? '');
        const b64 = rawData.includes(',') ? rawData.slice(rawData.indexOf(',') + 1) : rawData;
        if (!b64 || !/^[A-Za-z0-9+/\s]*={0,2}$/.test(b64)) {
          throw new OfficialGalleryError('imagem invalida', 400);
        }
        const rawBuf = Buffer.from(b64, 'base64');
        if (!rawBuf.length) {
          throw new OfficialGalleryError('imagem invalida', 400);
        }
        const rawFilename = String(body.filename || 'foto').slice(0, 140);
        const tmpOriginalPath = join(tmpdir(), `maphra-official-orig-${randomUUID()}`);
        await writeFile(tmpOriginalPath, rawBuf);
        let optimized;
        try {
          optimized = await optimizeGalleryImage(asRawImageBuffer(rawBuf), rawFilename, {
            maxWidth: OFFICIAL_GALLERY_PHOTO_MAX_WIDTH_PX as unknown as ImageWidthPx,
            originalTempPath: asOriginalTempPath(tmpOriginalPath),
          });
        } catch (err) {
          const status = err instanceof ImageOptimizationError ? err.status : 400;
          throw new OfficialGalleryError(err instanceof Error ? err.message : 'imagem invalida', status);
        }
        const saved = officialGallery.addPhoto(
          galleryId,
          {
            filename: asOfficialGalleryFilename(optimized.filename),
            mime: asOfficialGalleryMime(optimized.mime),
            width: asOfficialGalleryDimension(optimized.width),
            height: asOfficialGalleryDimension(optimized.height),
            sizeBytes: asOfficialGalleryByteSize(optimized.size),
            data: optimized.data,
            altPt: body.altPt,
            altEn: body.altEn,
          },
          asOfficialGalleryActorId(actorId),
        );
        return {
          photo: saved,
          originalSize: optimized.originalSize,
          savedBytes: optimized.savedBytes,
          format: optimized.format,
          originalDeleted: optimized.originalDeleted,
        };
      };

      if (url.pathname === '/api/admin/official-galleries') {
        if (req.method === 'GET') {
          return sendJSON(res, 200, { galleries: officialGallery.listGalleries() });
        }
        if (req.method === 'POST') {
          if (!isFullAdmin) return denyReviewer();
          try {
            const body = await readBody(req, 16 * 1024);
            const gallery = officialGallery.createGallery(
              body,
              asOfficialGalleryActorId(session.user.id),
            );
            return sendJSON(res, 201, { gallery });
          } catch (err) {
            return sendJSON(
              res,
              err instanceof OfficialGalleryError ? err.status : errCode(err),
              { error: errMsg(err) },
            );
          }
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      const officialGalleryPhotosMatch = url.pathname.match(/^\/api\/admin\/official-galleries\/([a-f0-9-]{8,64})\/photos$/i);
      if (officialGalleryPhotosMatch) {
        const galleryId = asOfficialGalleryId(officialGalleryPhotosMatch[1]);
        if (!galleryId) return sendJSON(res, 400, { error: 'galeria oficial invalida' });
        if (req.method === 'GET') {
          try {
            return sendJSON(res, 200, { photos: officialGallery.listPhotos(galleryId) });
          } catch (err) {
            return sendJSON(
              res,
              err instanceof OfficialGalleryError ? err.status : errCode(err),
              { error: errMsg(err) },
            );
          }
        }
        if (req.method === 'POST') {
          if (!isFullAdmin) return denyReviewer();
          try {
            const body = await readBody(req, 18 * 1024 * 1024);
            const result = await saveOfficialGalleryPhoto(galleryId, body, session.user.id);
            return sendJSON(res, 201, result);
          } catch (err) {
            return sendJSON(
              res,
              err instanceof OfficialGalleryError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)),
              { error: errMsg(err) },
            );
          }
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      if (url.pathname.startsWith('/api/admin/cms/')) {
        if (!process.env.DATABASE_URL && url.pathname.startsWith('/api/admin/cms/galleries')) {
          try {
            if (url.pathname === '/api/admin/cms/galleries' && req.method === 'GET') {
              return sendJSON(res, 200, { galleries: officialGallery.listGalleries() });
            }
            if (url.pathname === '/api/admin/cms/galleries' && req.method === 'POST') {
              if (!isFullAdmin) return denyReviewer();
              const body = await readBody(req, 16 * 1024);
              const gallery = officialGallery.createGallery(
                body,
                asOfficialGalleryActorId(session.user.id),
              );
              return sendJSON(res, 201, { gallery });
            }
            const fallbackPhotoMatch = url.pathname.match(/^\/api\/admin\/cms\/galleries\/([a-f0-9-]{8,64})\/photos$/i);
            if (fallbackPhotoMatch && req.method === 'POST') {
              if (!isFullAdmin) return denyReviewer();
              const body = await readBody(req, 18 * 1024 * 1024);
              const result = await saveOfficialGalleryPhoto(fallbackPhotoMatch[1], body, session.user.id);
              return sendJSON(res, 201, { photo: result.photo });
            }
          } catch (err) {
            return sendJSON(
              res,
              err instanceof OfficialGalleryError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)),
              { error: errMsg(err) },
            );
          }
        }
        try {
          await ensureCmsSchema();
          if (url.pathname === '/api/admin/cms/overview' && req.method === 'GET') {
            return sendJSON(res, 200, await cmsOverview());
          }
          if (url.pathname === '/api/admin/cms/posts' && req.method === 'GET') {
            return sendJSON(res, 200, { posts: await cmsListPosts() });
          }
          if (url.pathname === '/api/admin/cms/posts' && req.method === 'POST') {
            if (!isFullAdmin) return denyReviewer();
            const body = await readBody(req, 256 * 1024);
            return sendJSON(res, 201, { post: await cmsSavePost(body) });
          }
          if (url.pathname === '/api/admin/cms/galleries' && req.method === 'GET') {
            return sendJSON(res, 200, { galleries: await cmsListGalleries() });
          }
          if (url.pathname === '/api/admin/cms/galleries' && req.method === 'POST') {
            if (!isFullAdmin) return denyReviewer();
            const body = await readBody(req, 16 * 1024);
            return sendJSON(res, 201, { gallery: await cmsCreateGallery(body) });
          }
          const photoUploadMatch = url.pathname.startsWith('/api/admin/cms/galleries/') && url.pathname.endsWith('/photos') ? [url.pathname, url.pathname.slice('/api/admin/cms/galleries/'.length, -'/photos'.length)] : null;
          if (photoUploadMatch && req.method === 'POST') {
            if (!isFullAdmin) return denyReviewer();
            const body = await readBody(req, 12 * 1024 * 1024);
            return sendJSON(res, 201, { photo: await cmsAddPhoto(photoUploadMatch[1], body) });
          }
        } catch (err) {
          return sendJSON(res, (err as {status?:number}).status || errCode(err), { error: errMsg(err) });
        }
      }

      if (url.pathname === '/api/admin/forum/reports' && req.method === 'GET') {
        return sendJSON(res, 200, { reports: forum.listReports({ status: url.searchParams.get('status'), limit: Number(url.searchParams.get('limit') || 50) }) });
      }
      if (url.pathname === '/api/admin/forum/reports/resolve' && req.method === 'POST') {
        try {
          const body = await readBody(req, 8 * 1024);
          if (!isFullAdmin && body.action !== 'review' && body.action !== 'dismiss') return denyReviewer();
          return sendJSON(res, 200, forum.resolveReport(body.reportId, body.action, session.user.id));
        } catch (err) {
          return sendJSON(res, err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      if (url.pathname === '/api/admin/forum/moderate' && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        try {
          const body = await readBody(req, 8 * 1024);
          const result = forum.moderateContent(body.targetType, body.targetId, body.action, session.user.id, body.note);
          return sendJSON(res, 200, result);
        } catch (err) {
          return sendJSON(res, err instanceof ForumError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      if (url.pathname === '/api/admin/forum/events' && req.method === 'GET') {
        return sendJSON(res, 200, { events: forum.listModerationEvents(url.searchParams.get('limit') || 50) });
      }
      if (url.pathname === '/api/admin/rankings' && req.method === 'GET') {
        try {
          const page = rankings.listForModeration({
            status: (url.searchParams.get('status') as 'published' | 'hidden' | 'deleted' | null) ?? null,
            limit: Number(url.searchParams.get('limit') || 50),
            offset: Number(url.searchParams.get('offset') || 0)
          });
          return sendJSON(res, 200, {
            entries: page.items,
            total: page.total,
            limit: page.limit,
            offset: page.offset,
            hasMore: page.hasMore
          });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      if (url.pathname === '/api/admin/rankings/events' && req.method === 'GET') {
        return sendJSON(res, 200, { events: rankings.events(Number(url.searchParams.get('limit') || 50)) });
      }
      if (url.pathname === '/api/admin/rankings/moderate' && req.method === 'POST') {
        try {
          const body = await readBody(req, 4 * 1024);
          if (!isFullAdmin && body.action !== 'approve' && body.action !== 'reject') return denyReviewer();
          const entry = rankings.moderate(String(body.id || ''), body.action, 'u:' + session.user.id, body.reason);
          if (body.action === 'approve' && entry.submittedByUserId) {
            try {
              karma.award({
                userId: entry.submittedByUserId,
                eventType: entry.kind === 'reaction' ? 'reaction_discovery_approved' : 'external_content_share',
                sourceId: entry.id,
                eventKey: `ranking:${entry.id}:approved`,
                metadata: {
                  kind: entry.kind,
                  title: entry.title,
                  url: entry.url,
                  evidenceRef: `ranking:${entry.id}`,
                  verificationMethod: 'admin_review',
                  verifiedBy: session.user.id
                }
              });
            } catch {
              // Pontuacao idempotente; nao bloqueia a moderacao.
            }
          }
          return sendJSON(res, 200, { ok: true, entry });
        } catch (err) {
          return sendRankingError(res, err);
        }
      }
      if (url.pathname === '/api/admin/official-likes' && req.method === 'GET') {
        return sendJSON(res, 200, { likes: officialLikes.list(url.searchParams.get('status'), Number(url.searchParams.get('limit') || 50)) });
      }
      if (url.pathname === '/api/admin/official-likes/events' && req.method === 'GET') {
        return sendJSON(res, 200, { events: officialLikes.events(Number(url.searchParams.get('limit') || 50)) });
      }
      const adminOfficialLikeMatch = url.pathname.match(/^\/api\/admin\/official-likes\/([a-f0-9-]{36})$/);
      if (adminOfficialLikeMatch && req.method === 'POST') {
        try {
          const body = await readBody(req, 4 * 1024);
          if (!isFullAdmin && body.action !== 'approve' && body.action !== 'reject') return denyReviewer();
          const like = officialLikes.review(adminOfficialLikeMatch[1], body.action, 'u:' + session.user.id, {
            rewardPoints: body.rewardPoints,
            note: body.note
          });
          if (like.status === 'approved' && like.rewardPoints > 0 && like.submittedBy.startsWith('u:')) {
            try {
              karma.award({
                userId: like.submittedBy.slice(2),
                eventType: 'official_like',
                sourceId: like.id,
                eventKey: 'official-like:' + like.id,
                metadata: {
                  evidenceRef: 'official-like:' + like.id,
                  verificationMethod: 'verified_official_interaction',
                  verifiedBy: 'u:' + session.user.id,
                  evidence: { likeId: like.id, account: like.account, targetType: like.targetType, targetId: like.targetId, proofUrl: like.proofUrl }
                }
              });
            } catch {
              // regra desativada: o reconhecimento continua valido sem pontos
            }
          }
          return sendJSON(res, 200, { ok: true, like });
        } catch (err) {
          return sendJSON(res, err instanceof OfficialLikeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      if (url.pathname === '/api/admin/invites/claims' && req.method === 'GET') {
        return sendJSON(res, 200, { claims: invites.listClaims(url.searchParams.get('status'), Number(url.searchParams.get('limit') || 50)) });
      }
      if (url.pathname === '/api/admin/invites/events' && req.method === 'GET') {
        return sendJSON(res, 200, { events: invites.events(Number(url.searchParams.get('limit') || 50)) });
      }
      const adminInviteClaimMatch = url.pathname.match(/^\/api\/admin\/invites\/claims\/([a-f0-9-]{36})$/);
      if (adminInviteClaimMatch && req.method === 'POST') {
        try {
          const body = await readBody(req, 4 * 1024);
          if (!isFullAdmin && body.action !== 'approve' && body.action !== 'reject') return denyReviewer();
          const actor = 'u:' + session.user.id;
          const claim = body.action === 'reject'
            ? invites.reject(adminInviteClaimMatch[1], actor, String(body.reason ?? ''))
            : invites.approve(adminInviteClaimMatch[1], actor);
          if (claim.status === 'approved') {
            const inviterUserId = claim.inviterId.startsWith('u:') ? claim.inviterId.slice(2) : null;
            const inviteeUserId = claim.inviteeId.startsWith('u:') ? claim.inviteeId.slice(2) : null;
            if (inviterUserId && inviteeUserId) {
              karma.attributeReferral(inviterUserId, inviteeUserId);
              try {
                karma.award({
                  userId: inviterUserId,
                  eventType: 'referral_signup',
                  sourceId: claim.id,
                  eventKey: 'referral:' + claim.id,
                  metadata: {
                    evidenceRef: 'referral:' + claim.id,
                    verificationMethod: 'trusted_server_event',
                    verifiedBy: 'invite-service',
                    evidence: { claimId: claim.id, inviterId: claim.inviterId, inviteeId: claim.inviteeId }
                  }
                });
              } catch {
                // regra desativada ou ja creditada: a indicacao continua aprovada
              }
            }
          }
          return sendJSON(res, 200, { ok: true, claim });
        } catch (err) {
          return sendJSON(res, err instanceof InviteError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      if (url.pathname === '/api/admin/challenges' && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        try {
          const body = await readBody(req, 16 * 1024);
          if (!isChallengeKind(body.kind)) return sendJSON(res, 400, { error: 'tipo de desafio invalido' });
          const challenge = challenges.create({
            kind: body.kind,
            title: String(body.title ?? ''),
            brief: String(body.brief ?? ''),
            rules: String(body.rules ?? ''),
            songKey: body.songKey ? String(body.songKey) : null,
            opensAt: body.opensAt ? String(body.opensAt) : null,
            closesAt: body.closesAt ? String(body.closesAt) : null,
            createdBy: 'u:' + session.user.id
          });
          return sendJSON(res, 201, { ok: true, challenge });
        } catch (err) {
          return sendJSON(res, err instanceof ChallengeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      const adminChallengeStatusMatch = url.pathname.match(/^\/api\/admin\/challenges\/([a-f0-9-]{36})\/status$/);
      if (adminChallengeStatusMatch && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        try {
          const body = await readBody(req, 4 * 1024);
          const challenge = challenges.setStatus(adminChallengeStatusMatch[1], body.status, 'u:' + session.user.id, String(body.note ?? ''));
          return sendJSON(res, 200, { ok: true, challenge });
        } catch (err) {
          return sendJSON(res, err instanceof ChallengeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      const adminChallengeEntryMatch = url.pathname.match(/^\/api\/admin\/challenges\/entries\/([a-f0-9-]{36})\/moderate$/);
      if (adminChallengeEntryMatch && req.method === 'POST') {
        try {
          const body = await readBody(req, 4 * 1024);
          if (!isFullAdmin && body.action !== 'approve' && body.action !== 'reject') return denyReviewer();
          const entry = challenges.moderateEntry(adminChallengeEntryMatch[1], body.action, 'u:' + session.user.id, String(body.note ?? ''));
          return sendJSON(res, 200, { ok: true, entry });
        } catch (err) {
          return sendJSON(res, err instanceof ChallengeError ? err.status : (errMsg(err) === 'payload too large' ? 413 : errCode(err)), { error: errMsg(err) });
        }
      }
      if (url.pathname === '/api/admin/reaction-views' && req.method === 'GET') {
        return sendJSON(res, 200, reactionMetrics.status());
      }
      if (url.pathname === '/api/admin/reaction-views/sync' && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        return sendJSON(res, 200, await reactionMetrics.sync());
      }
      if (url.pathname === '/api/admin/reach' && req.method === 'GET') {
        const days = Number(url.searchParams.get('days') || 30);
        return sendJSON(res, 200, getReachMetrics(dbI, days));
      }
      if (url.pathname === '/api/admin/integrations' && req.method === 'GET') {
        return sendJSON(res, 200, { integrations: officialIntegrations.status() });
      }
      if (url.pathname === '/api/admin/integrations/sync' && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        return sendJSON(res, 200, await officialIntegrations.syncAll());
      }
      if (url.pathname === '/api/admin/stats') {
        const days = url.searchParams.get('days');
        return sendJSON(res, 200, stats(days && Number(days) > 0 ? Number(days) : null));
      }
      if (url.pathname === '/api/admin/users') {
        return sendJSON(res, 200, { users: listUsers() });
      }
      if (url.pathname === '/api/admin/events') {
        const days = url.searchParams.get('days');
        return sendJSON(res, 200, {
          events: listEvents({
            type: url.searchParams.get('type'),
            days: days && Number(days) > 0 ? Number(days) : null,
            limit: Number(url.searchParams.get('limit') || 100)
          })
        });
      }
      if (url.pathname === '/api/admin/export.csv') {
        const days = url.searchParams.get('days');
        const rows = listEvents({
          type: url.searchParams.get('type'),
          days: days && Number(days) > 0 ? Number(days) : null,
          limit: 500
        });
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="maphra-eventos.csv"',
          'Cache-Control': 'no-store'
        });
        res.end(csvRows(rows));
        return;
      }
      if (url.pathname === '/api/admin/comments') {
        const scopeRaw = url.searchParams.get('scope');
        const scope = scopeRaw ? validScope(scopeRaw) : null;
        return sendJSON(res, 200, {
          comments: adminListComments({
            scope,
            target: url.searchParams.get('target'),
            limit: Number(url.searchParams.get('limit') || 50)
          })
        });
      }
      if (url.pathname === '/api/admin/community') {
        return sendJSON(res, 200, communitySummary());
      }
      const mc = url.pathname.match(/^\/api\/admin\/comments\/(\d+)$/);
      if (mc && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        const body = await readBody(req);
        const action = body.action === 'restore' ? 'restore' : body.action === 'delete' ? 'delete' : null;
        if (!action) return sendJSON(res, 400, { error: 'action invalida' });
        const done = adminModerate(Number(mc[1]), action);
        if (!done) return sendJSON(res, 404, { error: 'comentario nao encontrado' });
        return sendJSON(res, 200, { ok: true });
      }
      const m = url.pathname.match(/^\/api\/admin\/users\/([a-f0-9-]+)$/);
      if (m && req.method === 'POST') {
        if (!isFullAdmin) return denyReviewer();
        const body = await readBody(req);
        const target = findUserById(m[1]);
        if (!target) return sendJSON(res, 404, { error: 'usuário não encontrado' });
        if (body.role) {
          if (body.role !== 'admin' && body.role !== 'reviewer' && body.role !== 'visitor') return sendJSON(res, 400, { error: 'role invalido' });
          return sendJSON(res, 200, { ok: true, user: publicUser(setRole(target.id, body.role)) });
        }
        if (body.active !== undefined) {
          return sendJSON(res, 200, { ok: true, user: publicUser(setActive(target.id, Boolean(body.active))) });
        }
        return sendJSON(res, 400, { error: 'nada para alterar' });
      }
      return sendJSON(res, 404, { error: 'not found' });
    }

    /* ---------- painel admin (nao vai para o dist publico) ---------- */
    if (url.pathname === '/admin' || url.pathname === '/admin/') {
      try {
        const html = await readFile(join(ROOT, 'server', 'admin.html'));
        res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
        res.end(html);
        return;
      } catch {
        res.writeHead(500);
        res.end('Painel admin indisponivel');
        return;
      }
    }

    /* ---------- historico imutavel de interacoes ---------- */
    if (url.pathname === '/api/history' || url.pathname === '/api/history/verify') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const who = asHistoryIdentity('u:' + session.user.id);
      if (!who) return sendJSON(res, 400, { error: 'identidade invalida' });
      if (url.pathname === '/api/history/verify') {
        return sendJSON(res, 200, { who, total: interactionHistory.count(who), chain: interactionHistory.verify() });
      }
      const limit = Number(url.searchParams.get('limit') || 50);
      const offset = Number(url.searchParams.get('offset') || 0);
      return sendJSON(res, 200, {
        who,
        total: interactionHistory.count(who),
        limit,
        offset,
        entries: interactionHistory.list(who, limit, offset)
      });
    }

    if (url.pathname === '/api/admin/history') {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      if (!isPanelRole(session.user.role)) return sendJSON(res, 403, { error: 'acesso restrito ao admin' });
      const who = asHistoryIdentity(url.searchParams.get('who'));
      if (!who) return sendJSON(res, 400, { error: 'informe who=u:<userId> ou v:<visitorId>' });
      return sendJSON(res, 200, {
        who,
        total: interactionHistory.count(who),
        entries: interactionHistory.list(who, Number(url.searchParams.get('limit') || 50), Number(url.searchParams.get('offset') || 0)),
        chain: interactionHistory.verify()
      });
    }

    /* ---------- health ---------- */
    if (url.pathname === '/api/health') {
      return sendJSON(res, 200, {
        ok: true,
        votes: readState(),
        auth: Boolean(session),
        user: session ? session.user : null,
        db: { interactions: dbI.prepare('SELECT COUNT(*) AS n FROM events').get() }
      });
    }

    await serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error('erro interno:', err);
    res.writeHead(500);
    res.end('Internal error: ' + ((err as Error)?.message || err));
  }
});

purgeExpiredSessions();
setInterval(purgeExpiredSessions, 60 * 60 * 1000).unref();
ratePurge();
setInterval(ratePurge, 60 * 60 * 1000).unref();

server.listen(PORT, '0.0.0.0', () => {
  console.log('maphrasquad -> http://localhost:' + PORT);
  console.log('API: /api/favorites, /api/track, /api/prefs, /api/auth/*, /api/admin/*');
  console.log('Conta: http://localhost:' + PORT + '/conta.html');
  console.log('SQLite: data/favorites.db, data/interactions.db');
});
