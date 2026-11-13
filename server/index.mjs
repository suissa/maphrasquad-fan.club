/**
 * MAPHRA REACTIONS — servidor estático + API de favoritas (SQLite)
 *
 *   node server/index.mjs            # serve dist/ em http://localhost:8787
 *   PORT=9000 node server/index.mjs
 *
 * Banco: data/favorites.db (SQLite via better-sqlite3).
 * A API é a fonte da verdade; o front sempre mantém espelho em localStorage,
 * então o site continua funcionando (com persistência local) em hospedagem estática.
 */
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = normalize(join(__dirname, '..'));
const PUBLIC = join(ROOT, 'dist');
const DATA_DIR = join(ROOT, 'data');
const PORT = Number(process.env.PORT || 8787);

mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(join(DATA_DIR, 'favorites.db'));
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS votes (
    video_id TEXT PRIMARY KEY,
    clicks   INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS state (
    key   TEXT PRIMARY KEY,
    value TEXT
  );
`);

const stmtAll = db.prepare('SELECT video_id, clicks FROM votes');
const stmtGet = db.prepare('SELECT clicks FROM votes WHERE video_id = ?');
const stmtUp = db.prepare(`
  INSERT INTO votes (video_id, clicks) VALUES (?, 1)
  ON CONFLICT(video_id) DO UPDATE SET clicks = clicks + 1
`);
const stmtSet = db.prepare(`
  INSERT INTO votes (video_id, clicks) VALUES (?, ?)
  ON CONFLICT(video_id) DO UPDATE SET clicks = excluded.clicks
`);
const stmtDel = db.prepare('DELETE FROM votes WHERE video_id = ?');
const stmtStateGet = db.prepare('SELECT value FROM state WHERE key = ?');
const stmtStateSet = db.prepare(`
  INSERT INTO state (key, value) VALUES ('favorite_id', ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value
`);

function readState() {
  const favoriteId = stmtStateGet.get('favorite_id')?.value || null;
  const votes = {};
  for (const row of stmtAll.all()) votes[row.video_id] = row.clicks;
  return { favoriteId, votes };
}

/** Vota num video: soma 1 no novo e tira 1 do favorito anterior (sem ficar negativo). */
function vote(videoId) {
  const tx = db.transaction((id) => {
    const current = stmtStateGet.get('favorite_id')?.value || null;
    if (current && current !== id) {
      const prev = stmtGet.get(current)?.clicks || 0;
      const next = Math.max(0, prev - 1);
      if (next === 0) stmtDel.run(current);
      else stmtSet.run(current, next);
    }
    stmtUp.run(id);
    stmtStateSet.run(id);
  });
  tx(videoId);
  return readState();
}

const MIME = {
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

function sendJSON(res, code, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
  });
  res.end(body);
}

async function readBody(req, limit = 1e6) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error('payload too large');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return {}; }
}

async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  const filePath = normalize(join(PUBLIC, rel));
  if (!filePath.startsWith(PUBLIC)) { res.writeHead(403); return res.end('Forbidden'); }
  if (!existsSync(filePath)) {
    const fallback = join(PUBLIC, 'index.html');
    if (existsSync(fallback)) {
      const html = await readFile(fallback);
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      return res.end(html);
    }
    res.writeHead(404); return res.end('Not found');
  }
  const info = await stat(filePath);
  if (info.isDirectory()) {
    res.writeHead(302, { Location: rel.replace(/\/$/, '') + '/index.html' });
    return res.end();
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

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
    });
    return res.end();
  }

  if (url.pathname === '/api/favorites') {
    try {
      if (req.method === 'GET') return sendJSON(res, 200, readState());
      if (req.method === 'POST') {
        const body = await readBody(req);
        const id = String(body.videoId || '').trim();
        if (!id) return sendJSON(res, 400, { error: 'videoId obrigatorio' });
        return sendJSON(res, 200, vote(id));
      }
      return sendJSON(res, 405, { error: 'method not allowed' });
    } catch (err) {
      return sendJSON(res, 500, { error: String(err && err.message || err) });
    }
  }

  if (url.pathname === '/api/health') {
    return sendJSON(res, 200, { ok: true, votes: readState() });
  }

  try {
    await serveStatic(req, res, url.pathname);
  } catch (err) {
    res.writeHead(500);
    res.end('Internal error: ' + (err && err.message || err));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Maphra Reactions -> http://localhost:' + PORT);
  console.log('API de favoritas: /api/favorites (SQLite: data/favorites.db)');
});
