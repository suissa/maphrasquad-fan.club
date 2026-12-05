/**
 * maphrasquad — desafios da comunidade (issue #33)
 *
 * Dois tipos explicitos: "visual" (criacao visual) e "vocal" (interpretacao vocal).
 *
 * Ciclo de vida: draft -> open -> judging -> closed.
 *   - so aceita inscricao com status "open" e dentro da janela [opens_at, closes_at];
 *   - 1 inscricao por identidade e desafio;
 *   - inscricao exige confirmacao de direitos de uso (direitos=1);
 *   - voto de 1 a 5 por identidade e inscricao, editavel, sem votar o proprio envio;
 *   - so inscricoes aprovadas entram na apuracao;
 *   - encerrar congela o vencedor (media desc, votos desc, id) e grava auditoria;
 *   - toda acao relevante gera evento em challenge_events.
 *
 * O store recebe o banco por injecao para ser testavel em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { nowISO } from './db.js';

export const CHALLENGE_KINDS = ['visual', 'vocal'] as const;
export type ChallengeKind = (typeof CHALLENGE_KINDS)[number];
export const CHALLENGE_STATUS = ['draft', 'open', 'judging', 'closed'] as const;
export type ChallengeStatus = (typeof CHALLENGE_STATUS)[number];
export const ENTRY_STATUS = ['pending', 'approved', 'rejected', 'hidden'] as const;
export type EntryStatus = (typeof ENTRY_STATUS)[number];

export interface ChallengeInput {
  kind: ChallengeKind;
  title: string;
  brief: string;
  rules?: string;
  songKey?: string | null;
  opensAt?: string | null;
  closesAt?: string | null;
  createdBy: string;
}

export interface ChallengeEntry {
  id: string;
  challengeId: string;
  title: string;
  url: string;
  status: EntryStatus;
  votes: number;
  average: number;
  isMine: boolean;
  myStars: number;
  createdAt: string;
}

export interface ChallengeView {
  id: string;
  kind: ChallengeKind;
  title: string;
  brief: string;
  rules: string;
  songKey: string | null;
  status: ChallengeStatus;
  opensAt: string | null;
  closesAt: string | null;
  acceptsEntries: boolean;
  acceptsVotes: boolean;
  winnerEntryId: string | null;
  entries: ChallengeEntry[];
}

export interface ChallengeStore {
  create(input: ChallengeInput): ChallengeView;
  setStatus(id: string, status: unknown, actorId: string, note?: string): ChallengeView;
  list(status?: string | null): ChallengeView[];
  get(id: string, who?: string, now?: Date): ChallengeView | null;
  submitEntry(id: string, input: { who: string; title: string; url: string; rights: unknown }, now?: Date): ChallengeEntry;
  moderateEntry(id: string, action: unknown, actorId: string, note?: string): ChallengeEntry;
  vote(entryId: string, who: string, stars: unknown, now?: Date): ChallengeEntry;
  close(id: string, actorId: string, now?: Date): ChallengeView;
  events(id: string, limit?: number): Array<Record<string, unknown>>;
}

export class ChallengeError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function isChallengeKind(value: unknown): value is ChallengeKind {
  return typeof value === 'string' && (CHALLENGE_KINDS as readonly string[]).includes(value);
}

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function isoOrNull(value: unknown): string | null {
  const raw = clean(value, 40);
  if (!raw) return null;
  const time = Date.parse(raw);
  if (Number.isNaN(time)) throw new ChallengeError(400, 'data invalida');
  return new Date(time).toISOString();
}

export function challengeIdentity(value: unknown): string {
  const who = clean(value, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

export function cleanEntryUrl(value: unknown): string {
  const raw = clean(value, 300);
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new ChallengeError(400, 'url invalida');
  }
  if (parsed.protocol !== 'https:') throw new ChallengeError(400, 'apenas links https');
  parsed.hash = '';
  return parsed.toString();
}

export function createChallengeStore(db: BetterSqlite3.Database): ChallengeStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS challenges (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK(kind IN ('visual','vocal')),
      title TEXT NOT NULL,
      brief TEXT NOT NULL,
      rules TEXT NOT NULL DEFAULT '',
      song_key TEXT,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','open','judging','closed')),
      opens_at TEXT,
      closes_at TEXT,
      winner_entry_id TEXT,
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS challenge_entries (
      id TEXT PRIMARY KEY,
      challenge_id TEXT NOT NULL,
      who TEXT NOT NULL,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      rights INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','hidden')),
      created_at TEXT NOT NULL,
      UNIQUE(challenge_id, who)
    );
    CREATE INDEX IF NOT EXISTS idx_challenge_entries_challenge ON challenge_entries(challenge_id, status);
    CREATE TABLE IF NOT EXISTS challenge_votes (
      entry_id TEXT NOT NULL,
      who TEXT NOT NULL,
      stars INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (entry_id, who)
    );
    CREATE TABLE IF NOT EXISTS challenge_events (
      id TEXT PRIMARY KEY,
      challenge_id TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      action TEXT NOT NULL,
      target_id TEXT,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_challenge_events_challenge ON challenge_events(challenge_id, created_at DESC);
  `);

  interface Row {
    id: string;
    kind: ChallengeKind;
    title: string;
    brief: string;
    rules: string;
    song_key: string | null;
    status: ChallengeStatus;
    opens_at: string | null;
    closes_at: string | null;
    winner_entry_id: string | null;
    created_by: string;
    created_at: string;
  }

  interface EntryRow {
    id: string;
    challenge_id: string;
    who: string;
    title: string;
    url: string;
    rights: number;
    status: EntryStatus;
    created_at: string;
  }

  const stmtChallenge = db.prepare('SELECT * FROM challenges WHERE id = ?');
  const stmtInsertChallenge = db.prepare(
    `INSERT INTO challenges (id, kind, title, brief, rules, song_key, status, opens_at, closes_at, created_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?)`
  );
  const stmtSetStatus = db.prepare('UPDATE challenges SET status = ?, winner_entry_id = COALESCE(?, winner_entry_id) WHERE id = ?');
  const stmtEntry = db.prepare('SELECT * FROM challenge_entries WHERE id = ?');
  const stmtEntryByWho = db.prepare('SELECT 1 AS x FROM challenge_entries WHERE challenge_id = ? AND who = ?');
  const stmtInsertEntry = db.prepare(
    'INSERT INTO challenge_entries (id, challenge_id, who, title, url, rights, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  );
  const stmtEntries = db.prepare('SELECT * FROM challenge_entries WHERE challenge_id = ? ORDER BY created_at ASC, id ASC');
  const stmtSetEntryStatus = db.prepare('UPDATE challenge_entries SET status = ? WHERE id = ?');
  const stmtVoteUpsert = db.prepare(
    `INSERT INTO challenge_votes (entry_id, who, stars, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(entry_id, who) DO UPDATE SET stars = excluded.stars, updated_at = excluded.updated_at`
  );
  const stmtVoteAgg = db.prepare('SELECT COUNT(*) AS n, COALESCE(AVG(stars), 0) AS avg FROM challenge_votes WHERE entry_id = ?');
  const stmtVoteMine = db.prepare('SELECT stars FROM challenge_votes WHERE entry_id = ? AND who = ?');
  const stmtEvent = db.prepare(
    'INSERT INTO challenge_events (id, challenge_id, actor_id, action, target_id, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );

  function log(challengeId: string, actorId: string, action: string, targetId: string | null, note = ''): void {
    stmtEvent.run(randomUUID(), challengeId, actorId, action, targetId, clean(note, 300), nowISO());
  }

  function hydrateEntry(row: EntryRow, who: string): ChallengeEntry {
    const agg = stmtVoteAgg.get(row.id) as { n: number; avg: number };
    const mine = who ? (stmtVoteMine.get(row.id, who) as { stars: number } | undefined) : undefined;
    return {
      id: row.id,
      challengeId: row.challenge_id,
      title: row.title,
      url: row.url,
      status: row.status,
      votes: agg.n,
      average: Math.round(Number(agg.avg || 0) * 100) / 100,
      isMine: Boolean(who) && row.who === who,
      myStars: mine ? mine.stars : 0,
      createdAt: row.created_at
    };
  }

  function inWindow(row: Row, now: Date): boolean {
    const time = now.getTime();
    if (row.opens_at && Date.parse(row.opens_at) > time) return false;
    if (row.closes_at && Date.parse(row.closes_at) < time) return false;
    return true;
  }

  function hydrateChallenge(row: Row | undefined, who: string, now: Date): ChallengeView | null {
    if (!row) return null;
    const entries = (stmtEntries.all(row.id) as EntryRow[])
      .filter((entry) => entry.status === 'approved' || (who && entry.who === who) || entry.status === 'pending')
      .map((entry) => hydrateEntry(entry, who));
    return {
      id: row.id,
      kind: row.kind,
      title: row.title,
      brief: row.brief,
      rules: row.rules,
      songKey: row.song_key,
      status: row.status,
      opensAt: row.opens_at,
      closesAt: row.closes_at,
      acceptsEntries: row.status === 'open' && inWindow(row, now),
      acceptsVotes: (row.status === 'open' || row.status === 'judging') && inWindow(row, now),
      winnerEntryId: row.winner_entry_id,
      entries
    };
  }

  function requireChallenge(id: string): Row {
    const row = stmtChallenge.get(clean(id, 60)) as Row | undefined;
    if (!row) throw new ChallengeError(404, 'desafio nao encontrado');
    return row;
  }

  function create(input: ChallengeInput): ChallengeView {
    if (!isChallengeKind(input.kind)) throw new ChallengeError(400, 'tipo de desafio invalido');
    const title = clean(input.title, 120);
    const brief = clean(input.brief, 2000);
    const createdBy = challengeIdentity(input.createdBy);
    if (!createdBy) throw new ChallengeError(401, 'identidade obrigatoria');
    if (title.length < 5) throw new ChallengeError(400, 'titulo deve ter ao menos 5 caracteres');
    if (brief.length < 20) throw new ChallengeError(400, 'descricao deve ter ao menos 20 caracteres');
    const opensAt = isoOrNull(input.opensAt);
    const closesAt = isoOrNull(input.closesAt);
    if (opensAt && closesAt && Date.parse(closesAt) <= Date.parse(opensAt)) {
      throw new ChallengeError(400, 'encerramento deve ser depois da abertura');
    }
    const id = randomUUID();
    stmtInsertChallenge.run(id, input.kind, title, brief, clean(input.rules, 4000), input.songKey ? clean(input.songKey, 60) : null, opensAt, closesAt, createdBy, nowISO());
    log(id, createdBy, 'created', id, input.kind);
    return hydrateChallenge(stmtChallenge.get(id) as Row, createdBy, new Date()) as ChallengeView;
  }

  function setStatus(id: string, status: unknown, actorId: string, note = ''): ChallengeView {
    const row = requireChallenge(id);
    if (!CHALLENGE_STATUS.includes(status as ChallengeStatus)) throw new ChallengeError(400, 'status invalido');
    const actor = challengeIdentity(actorId);
    if (!actor) throw new ChallengeError(401, 'identidade obrigatoria');
    if (status === 'closed') return close(id, actor, new Date());
    stmtSetStatus.run(status as ChallengeStatus, null, row.id);
    log(row.id, actor, 'status', row.id, String(status) + (note ? ': ' + note : ''));
    return hydrateChallenge(stmtChallenge.get(row.id) as Row, actor, new Date()) as ChallengeView;
  }

  function list(status?: string | null): ChallengeView[] {
    const filter = CHALLENGE_STATUS.includes(status as ChallengeStatus) ? String(status) : null;
    const rows = (filter
      ? db.prepare('SELECT * FROM challenges WHERE status = ? ORDER BY created_at DESC').all(filter)
      : db.prepare('SELECT * FROM challenges ORDER BY created_at DESC').all()) as Row[];
    const now = new Date();
    return rows.map((row) => hydrateChallenge(row, '', now) as ChallengeView);
  }

  function get(id: string, who = '', now = new Date()): ChallengeView | null {
    return hydrateChallenge(stmtChallenge.get(clean(id, 60)) as Row | undefined, challengeIdentity(who), now);
  }

  function submitEntry(id: string, input: { who: string; title: string; url: string; rights: unknown }, now = new Date()): ChallengeEntry {
    const row = requireChallenge(id);
    const who = challengeIdentity(input.who);
    if (!who) throw new ChallengeError(401, 'identidade obrigatoria');
    if (row.status !== 'open') throw new ChallengeError(409, 'desafio nao esta aceitando inscricoes');
    if (!inWindow(row, now)) throw new ChallengeError(409, 'fora da janela do desafio');
    const title = clean(input.title, 140);
    if (title.length < 3) throw new ChallengeError(400, 'titulo deve ter ao menos 3 caracteres');
    const url = cleanEntryUrl(input.url);
    if (input.rights !== true) throw new ChallengeError(400, 'confirme os direitos de uso antes de enviar');
    if (stmtEntryByWho.get(row.id, who)) throw new ChallengeError(409, 'voce ja enviou uma inscricao neste desafio');
    const entryId = randomUUID();
    stmtInsertEntry.run(entryId, row.id, who, title, url, 1, 'pending', nowISO());
    log(row.id, who, 'entry_submitted', entryId, title);
    return hydrateEntry(stmtEntry.get(entryId) as EntryRow, who);
  }

  function moderateEntry(id: string, action: unknown, actorId: string, note = ''): ChallengeEntry {
    const entry = stmtEntry.get(clean(id, 60)) as EntryRow | undefined;
    if (!entry) throw new ChallengeError(404, 'inscricao nao encontrada');
    const actor = challengeIdentity(actorId);
    if (!actor) throw new ChallengeError(401, 'identidade obrigatoria');
    const map: Record<string, EntryStatus> = { approve: 'approved', reject: 'rejected', hide: 'hidden', restore: 'pending' };
    const next = map[String(action)];
    if (!next) throw new ChallengeError(400, 'acao invalida');
    stmtSetEntryStatus.run(next, entry.id);
    log(entry.challenge_id, actor, 'entry_' + String(action), entry.id, note);
    return hydrateEntry(stmtEntry.get(entry.id) as EntryRow, actor);
  }

  function vote(entryId: string, who: string, stars: unknown, now = new Date()): ChallengeEntry {
    const entry = stmtEntry.get(clean(entryId, 60)) as EntryRow | undefined;
    if (!entry || entry.status === 'hidden' || entry.status === 'rejected') throw new ChallengeError(404, 'inscricao nao encontrada');
    const voter = challengeIdentity(who);
    if (!voter) throw new ChallengeError(401, 'identidade obrigatoria');
    const row = requireChallenge(entry.challenge_id);
    if (row.status !== 'open' && row.status !== 'judging') throw new ChallengeError(409, 'votacao encerrada');
    if (!inWindow(row, now)) throw new ChallengeError(409, 'fora da janela do desafio');
    if (entry.who === voter) throw new ChallengeError(403, 'nao e permitido votar na propria inscricao');
    const value = Number(stars);
    if (!Number.isInteger(value) || value < 1 || value > 5) throw new ChallengeError(400, 'voto deve ser de 1 a 5');
    const at = nowISO();
    stmtVoteUpsert.run(entry.id, voter, value, at, at);
    return hydrateEntry(stmtEntry.get(entry.id) as EntryRow, voter);
  }

  function close(id: string, actorId: string, now = new Date()): ChallengeView {
    const row = requireChallenge(id);
    const actor = challengeIdentity(actorId);
    if (!actor) throw new ChallengeError(401, 'identidade obrigatoria');
    if (row.status === 'closed') throw new ChallengeError(409, 'desafio ja encerrado');
    const approved = (stmtEntries.all(row.id) as EntryRow[]).filter((entry) => entry.status === 'approved');
    let winner: EntryRow | null = null;
    let best = { average: -1, votes: -1 };
    for (const entry of approved) {
      const agg = stmtVoteAgg.get(entry.id) as { n: number; avg: number };
      const average = Number(agg.avg || 0);
      if (average > best.average || (average === best.average && agg.n > best.votes)) {
        best = { average, votes: agg.n };
        winner = entry;
      }
    }
    stmtSetStatus.run('closed', winner ? winner.id : null, row.id);
    log(row.id, actor, 'closed', winner ? winner.id : null, winner ? 'vencedor apurado' : 'sem inscricoes aprovadas');
    return hydrateChallenge(stmtChallenge.get(row.id) as Row, actor, now) as ChallengeView;
  }

  function events(id: string, limit = 50): Array<Record<string, unknown>> {
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    return db.prepare(
      'SELECT id, actor_id AS actorId, action, target_id AS targetId, note, created_at AS createdAt FROM challenge_events WHERE challenge_id = ? ORDER BY created_at DESC, id DESC LIMIT ?'
    ).all(clean(id, 60), size) as Array<Record<string, unknown>>;
  }

  return { create, setStatus, list, get, submitEntry, moderateEntry, vote, close, events };
}
