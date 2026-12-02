/**
 * maphrasquad-br — API (TypeScript) + servidor estatico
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
import { randomUUID } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  PUBLIC, ROOT, countBy, countRows, dbI, getSiteSongs, listEvents, listUsers, nowISO, readPrefs,
  readState, savePrefs, RESERVED_NICKS, ensureNick, isValidNick, stmtArtDel, stmtArtGet, stmtArtGetAny,
  stmtArtInsert, stmtArtList, stmtEvent, stmtMomentDel,
  stmtMomentGet, stmtMomentInsert, stmtMomentList, stmtMomentUpdate, stmtNickOwner, stmtProfileByNick,
  stmtProfileGet, stmtProfileUpsert,
  stmtRankAll, stmtRankClear, stmtRankSet, stmtVisitor, vote
} from './db.js';
import {
  MAX_AUTHOR, MAX_BODY, addComment, adminListComments, adminModerate, authorOf, checkComment,
  cleanText, commentsFor, communitySummary, countsFor, identityOf, rateCheck, ratePurge,
  toggleHeart, validScope, validTarget
} from './community.js';
import {
  COOKIE, clearCookie, clearAttempts, createSession, createUser, destroySession, findUserByEmail,
  findUserById, getSession, parseCookies, publicUser, purgeExpiredSessions, registerAttempt,
  sessionCookie, setActive, setRole, tooManyAttempts, touchLogin, validEmail, validPassword,
  verifyPassword
} from './auth.js';
import type { EventInput, Prefs, Stats } from './types.js';

const PORT = Number(process.env.PORT || 8338);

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
  '.woff2': 'font/woff2'
};

function sendJSON(res: ServerResponse, code: number, payload: unknown, headers?: Record<string, string>): void {
  const body = JSON.stringify(payload);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    ...(headers || {})
  });
  res.end(body);
}

async function readBody(req: IncomingMessage, limit = 1e6): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    if (size > limit) throw new Error('payload too large');
    chunks.push(buf);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function isSecure(req: IncomingMessage): boolean {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  if (proto === 'https') return true;
  const sock = req.socket as { encrypted?: boolean };
  return Boolean(sock && sock.encrypted);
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

/* ==================== estatico ==================== */
async function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string): Promise<void> {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  // rota publica de perfil: /{nick} -> pagina publica (sem login)
  const nickPath = rel.replace(/\/+$/, '');
  if (!extname(nickPath) && /^\/[a-z0-9][a-z0-9_-]{1,31}$/.test(nickPath)) {
    const page = join(PUBLIC, 'perfil-public.html');
    if (existsSync(page)) {
      const html = await readFile(page);
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
      res.end(html);
      return;
    }
  }
  const filePath = normalize(join(PUBLIC, rel));
  if (!filePath.startsWith(PUBLIC)) { res.writeHead(403); res.end('Forbidden'); return; }
  if (!existsSync(filePath)) {
    const fallback = join(PUBLIC, 'index.html');
    if (existsSync(fallback)) {
      const html = await readFile(fallback);
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
      res.end(html);
      return;
    }
    res.writeHead(404); res.end('Not found'); return;
  }
  const info = await stat(filePath);
  if (info.isDirectory()) {
    res.writeHead(302, { Location: rel.replace(/\/$/, '') + '/index.html' });
    res.end();
    return;
  }
  const ext = extname(filePath).toLowerCase();
  const buf = await readFile(filePath);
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
      if (req.method === 'GET') return sendJSON(res, 200, readState());
      if (req.method === 'POST') {
        const body = await readBody(req);
        const id = String(body.videoId || '').trim();
        if (!id) return sendJSON(res, 400, { error: 'videoId obrigatorio' });
        return sendJSON(res, 200, vote(id));
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    }

    /* ---------- comunidade: comentarios + coracoes ---------- */
    if (url.pathname === '/api/community') {
      if (req.method === 'GET') {
        const scope = validScope(url.searchParams.get('scope'));
        if (!scope) return sendJSON(res, 400, { error: 'scope invalido' });
        const who = identityOf(url.searchParams.get('visitorId'), session ? session.user.id : null);
        const target = validTarget(url.searchParams.get('target'));
        if (target) {
          return sendJSON(res, 200, { scope, target, ...commentsFor(scope, target, who) });
        }
        const targets = String(url.searchParams.get('targets') || '')
          .split(',').map((t) => cleanText(t, 120)).filter(Boolean).slice(0, 400);
        if (targets.length) return sendJSON(res, 200, { scope, counts: countsFor(scope, targets) });
        return sendJSON(res, 400, { error: 'target obrigatorio' });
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
      return sendJSON(res, 200, { ok: true, hearts: toggleHeart(who, scope, target, on) });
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
      const email = String(body.email || '').trim().toLowerCase();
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
      const nick = ensureNick(user.id, user.email, user.name || '');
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
      const nick = u ? ensureNick(u.id, u.email, u.name || '') : '';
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
      const prof = stmtProfileByNick.get(nick) as { user_id: string; display_name: string | null; bio: string | null } | undefined;
      if (!prof) return sendJSON(res, 404, { error: 'perfil nao encontrado' });
      const ranking = (stmtRankAll.all(prof.user_id) as Array<{ cover_id: string }>).map((r) => r.cover_id);
      const arts = stmtArtList.all(prof.user_id) as Array<{ id: string; filename: string | null; mime: string | null; size: number; created_at: string }>;
      const moments = stmtMomentList.all(prof.user_id);
      return sendJSON(res, 200, {
        profile: { nick: nick, displayName: prof.display_name || '', bio: prof.bio || '' },
        ranking: ranking,
        arts: arts.map((a) => ({
          id: a.id, filename: a.filename, mime: a.mime, size: a.size, created_at: a.created_at,
          url: 'api/profiles/' + nick + '/arts/' + a.id + '/img'
        })),
        moments: moments,
        songs: getSiteSongs()
      });
    }

    /* ---------- perfil do visitante ---------- */
    if (url.pathname.startsWith('/api/profile')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado — faca login em /conta.html' });
      const userId = session.user.id;

      if (url.pathname === '/api/profile') {
        if (req.method === 'GET') {
          const p = stmtProfileGet.get(userId) as { display_name: string | null; bio: string | null; nick: string | null } | undefined;
          const nick = ensureNick(userId, session.user.email, session.user.name || '');
          const ranking = (stmtRankAll.all(userId) as Array<{ cover_id: string }>).map((r) => r.cover_id);
          const arts = stmtArtList.all(userId);
          const moments = stmtMomentList.all(userId);
          return sendJSON(res, 200, {
            profile: {
              displayName: p?.display_name || session.user.name || '',
              bio: p?.bio || '',
              nick: nick,
              email: session.user.email
            },
            ranking,
            arts,
            moments,
            songs: getSiteSongs()
          });
        }
        if (req.method === 'PUT') {
          const body = await readBody(req);
          const current = stmtProfileGet.get(userId) as { display_name: string | null; bio: string | null; nick: string | null } | undefined;
          const name = body.displayName === undefined
            ? (current?.display_name || session.user.name || '')
            : String(body.displayName || '').trim().slice(0, 80);
          const bio = body.bio === undefined
            ? (current?.bio || '')
            : String(body.bio || '').trim().slice(0, 600);
          let nick = current?.nick || ensureNick(userId, session.user.email, session.user.name || '');
          if (body.nick !== undefined && body.nick !== null) {
            const wanted = String(body.nick).trim().toLowerCase();
            if (!isValidNick(wanted)) {
              return sendJSON(res, 400, { error: 'nick invalido: 2 a 32 caracteres, letras, numeros, - ou _' });
            }
            if (RESERVED_NICKS.has(wanted)) {
              return sendJSON(res, 400, { error: 'esse nick e reservado pelo site' });
            }
            const owner = stmtNickOwner.get(wanted) as { user_id: string } | undefined;
            if (owner && owner.user_id !== userId) {
              return sendJSON(res, 409, { error: 'esse nick ja esta em uso' });
            }
            nick = wanted;
          }
          stmtProfileUpsert.run(userId, name || null, bio || null, nick, nowISO());
          return sendJSON(res, 200, { ok: true, profile: { displayName: name, bio: bio, nick: nick } });
        }
        return sendJSON(res, 405, { error: 'method not allowed' });
      }

      if (url.pathname === '/api/profile/ranking') {
        if (req.method !== 'PUT') return sendJSON(res, 405, { error: 'method not allowed' });
        const body = await readBody(req);
        const order = Array.isArray(body.order) ? (body.order as unknown[]).map((v) => String(v)) : [];
        const known = new Set(getSiteSongs().map((s) => s.id));
        const clean = order.filter((id) => known.has(id)).slice(0, 100);
        const tx = dbI.transaction(() => {
          stmtRankClear.run(userId);
          clean.forEach((id, i) => stmtRankSet.run(userId, id, i + 1));
        });
        tx();
        return sendJSON(res, 200, { ok: true, ranking: clean });
      }

      if (url.pathname === '/api/profile/arts') {
        if (req.method === 'GET') return sendJSON(res, 200, { arts: stmtArtList.all(userId) });
        if (req.method === 'POST') {
          const body = await readBody(req, 9e6);
          const mime = String(body.mime || 'image/jpeg');
          const dataUrl = String(body.data || '');
          if (!mime.startsWith('image/')) return sendJSON(res, 400, { error: 'apenas imagens' });
          const b64 = dataUrl.includes(',') ? dataUrl.slice(dataUrl.indexOf(',') + 1) : dataUrl;
          let buf: Buffer;
          try { buf = Buffer.from(b64, 'base64'); } catch { buf = Buffer.alloc(0); }
          if (!buf.length) return sendJSON(res, 400, { error: 'imagem invalida' });
          if (buf.length > 6 * 1024 * 1024) return sendJSON(res, 413, { error: 'imagem grande demais (max 6 MB)' });
          const id = randomUUID();
          const filename = String(body.filename || 'arte').slice(0, 120);
          stmtArtInsert.run(id, userId, filename, mime, buf.length, buf, nowISO());
          return sendJSON(res, 200, { ok: true, art: { id, filename, mime, size: buf.length, created_at: nowISO() } });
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

    /* ---------- admin ---------- */
    if (url.pathname.startsWith('/api/admin')) {
      if (!session) return sendJSON(res, 401, { error: 'nao autenticado' });
      if (session.user.role !== 'admin') return sendJSON(res, 403, { error: 'acesso restrito ao admin' });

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
        const body = await readBody(req);
        const action = body.action === 'restore' ? 'restore' : body.action === 'delete' ? 'delete' : null;
        if (!action) return sendJSON(res, 400, { error: 'action invalida' });
        const done = adminModerate(Number(mc[1]), action);
        if (!done) return sendJSON(res, 404, { error: 'comentario nao encontrado' });
        return sendJSON(res, 200, { ok: true });
      }
      const m = url.pathname.match(/^\/api\/admin\/users\/([a-f0-9-]+)$/);
      if (m && req.method === 'POST') {
        const body = await readBody(req);
        const target = findUserById(m[1]);
        if (!target) return sendJSON(res, 404, { error: 'usuario nao encontrado' });
        if (body.role) {
          if (body.role !== 'admin' && body.role !== 'visitor') return sendJSON(res, 400, { error: 'role invalido' });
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
    res.writeHead(500);
    res.end('Internal error: ' + ((err as Error)?.message || err));
  }
});

purgeExpiredSessions();
setInterval(purgeExpiredSessions, 60 * 60 * 1000).unref();
ratePurge();
setInterval(ratePurge, 60 * 60 * 1000).unref();

server.listen(PORT, '0.0.0.0', () => {
  console.log('maphrasquad-br -> http://localhost:' + PORT);
  console.log('API: /api/favorites, /api/track, /api/prefs, /api/auth/*, /api/admin/*');
  console.log('Conta: http://localhost:' + PORT + '/conta.html');
  console.log('SQLite: data/favorites.db, data/interactions.db');
});
