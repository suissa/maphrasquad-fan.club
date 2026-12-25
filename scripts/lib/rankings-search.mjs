/**
 * #71 — conteudos publicos dos rankings no indice de busca universal.
 *
 * O site gerado e estatico, mas os rankings vivem no SQLite da API
 * (`data/interactions.db`, tabela `ranking_content`). No build lemos esse banco
 * somente quando ele existe; num clone limpo ou no CI, sem bancos, devolvemos
 * lista vazia — o build nunca quebra e nunca publica conteudo oculto.
 *
 * Regra dura: so entram linhas `status = 'published'` e sem exclusao logica.
 * Oculto pela moderacao e excluido pelo autor ficam fora do indice publico.
 */
import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../..', import.meta.url).pathname.replace(/^\/(\w):/, '$1:');
const DB_FILE = process.env.MAPHRA_RANKINGS_DB || join(ROOT, 'data', 'interactions.db');

/** Rotulo publico de cada categoria — o tipo do item no indice. */
const TYPE_LABEL = {
  technical_analysis: 'Technical analysis',
  remix: 'Remix',
  mashup: 'Mashup',
  reaction: 'Reaction',
  music_video: 'Best Music Videos'
};

/** Consulta tolerante a bancos antigos, sem as colunas novas (#66). */
function publicRows(db) {
  const columns = new Set(db.prepare('PRAGMA table_info(ranking_content)').all().map((column) => column.name));
  if (columns.size === 0) return [];
  const hasDeleted = columns.has('deleted_at');
  const hasDescription = columns.has('description');
  const hasPlatform = columns.has('platform');
  const hasSongs = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ranking_content_songs'")
    .get();
  const songsSql = hasSongs
    ? `(SELECT GROUP_CONCAT(song_key, ' ') FROM ranking_content_songs s WHERE s.content_id = c.id)`
    : 'c.song_key';
  const primarySql = hasSongs
    ? `(SELECT s.song_key FROM ranking_content_songs s WHERE s.content_id = c.id ORDER BY s.position ASC LIMIT 1)`
    : 'c.song_key';
  const sql = `
    SELECT c.id, c.kind, c.title, c.author, c.url,
           ${hasDescription ? 'c.description' : "''"} AS description,
           ${hasPlatform ? 'c.platform' : "'other'"} AS platform,
           ${primarySql} AS primary_song,
           ${songsSql} AS songs
      FROM ranking_content c
     WHERE c.status = 'published'
       ${hasDeleted ? 'AND c.deleted_at IS NULL' : ''}
     ORDER BY c.created_at DESC`;
  return db.prepare(sql).all();
}

/**
 * Itens de indice dos rankings publicos.
 * O `url` abre a aba certa do rankings.html ja filtrada pela musica principal,
 * e `id` destaca o conteudo — a pagina aceita `?kind=&id=&song=`.
 */
export function rankingSearchEntries() {
  if (!existsSync(DB_FILE)) return [];
  let db;
  try {
    db = new Database(DB_FILE, { readonly: true, fileMustExist: true });
  } catch {
    return [];
  }
  try {
    return publicRows(db).map((row) => {
      const label = TYPE_LABEL[row.kind] || 'Ranking';
      const songs = String(row.songs || '')
        .split(/\s+/)
        .filter(Boolean);
      const primary = row.primary_song || songs[0] || '';
      const params = new URLSearchParams({ kind: row.kind, id: row.id });
      if (primary) params.set('song', primary);
      return {
        type: label,
        title: row.title,
        description: row.description || row.author,
        content: [row.title, row.author, row.description, row.platform, songs.join(' ')].join(' '),
        tags: ['MAPHRA', 'Ranking', label, ...songs].filter(Boolean),
        url: 'rankings.html?' + params.toString()
      };
    });
  } catch {
    return [];
  } finally {
    db.close();
  }
}
