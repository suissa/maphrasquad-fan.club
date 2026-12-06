/**
 * maphrasquad — MAPHRA LIKE: reconhecimento de interacao oficial verificada (issue #35)
 *
 * Fluxo excepcional: alguem registra que uma conta OFICIAL da MAPHRA interagiu
 * positivamente com uma contribuicao da comunidade (like/coracao/comentario).
 *
 * Regras:
 *   - identidade oficial: a prova precisa vir da plataforma oficial declarada
 *     (instagram, x, youtube, tiktok) e num host permitido;
 *   - idempotencia: uma interacao oficial por (plataforma, tipo de alvo, alvo);
 *   - revisao humana obrigatoria: registro nasce "pending", so admin aprova/rejeita;
 *   - recompensa e CONFIGURAVEL e nasce em 0 (os +1.000 pontos sao proposta, nao regra ativa);
 *   - toda acao gera evento em official_like_events (auditoria).
 *
 * O store recebe o banco por injecao para ser testavel em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { nowISO } from './db.js';

export const OFFICIAL_ACCOUNTS = ['instagram', 'x', 'youtube', 'tiktok'] as const;
export type OfficialAccount = (typeof OFFICIAL_ACCOUNTS)[number];

export const OFFICIAL_TARGETS = ['post', 'comment', 'reaction', 'topic', 'ranking', 'gallery'] as const;
export type OfficialTarget = (typeof OFFICIAL_TARGETS)[number];

const ACCOUNT_HOSTS: Record<OfficialAccount, string[]> = {
  instagram: ['instagram.com', 'www.instagram.com'],
  x: ['x.com', 'twitter.com', 'www.x.com', 'www.twitter.com'],
  youtube: ['youtube.com', 'www.youtube.com', 'm.youtube.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com', 'vm.tiktok.com']
};

export const MAX_REWARD = 1000;
export const DEFAULT_REWARD = 0;

export interface OfficialLike {
  id: string;
  account: OfficialAccount;
  targetType: OfficialTarget;
  targetId: string;
  proofUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  rewardPoints: number;
  submittedBy: string;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  note: string;
}

export interface OfficialLikeStore {
  submit(input: { account: unknown; targetType: unknown; targetId: unknown; proofUrl: unknown; submittedBy: unknown }): OfficialLike;
  review(id: string, action: unknown, actorId: string, options?: { rewardPoints?: unknown; note?: unknown }): OfficialLike;
  get(id: string): OfficialLike | null;
  list(status?: string | null, limit?: number): OfficialLike[];
  listByUser(submittedBy: string, limit?: number): OfficialLike[];
  events(limit?: number): Array<Record<string, unknown>>;
}

export class OfficialLikeError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function isOfficialAccount(value: unknown): value is OfficialAccount {
  return typeof value === 'string' && (OFFICIAL_ACCOUNTS as readonly string[]).includes(value);
}

export function isOfficialTarget(value: unknown): value is OfficialTarget {
  return typeof value === 'string' && (OFFICIAL_TARGETS as readonly string[]).includes(value);
}

export function officialIdentity(value: unknown): string {
  const who = clean(value, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

/** A prova precisa ser https e estar no host da plataforma oficial declarada. */
export function cleanProofUrl(value: unknown, account: OfficialAccount): string {
  const raw = clean(value, 400);
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new OfficialLikeError(400, 'prova invalida: informe a URL do post oficial');
  }
  if (parsed.protocol !== 'https:') throw new OfficialLikeError(400, 'a prova precisa ser um link https');
  if (!ACCOUNT_HOSTS[account].includes(parsed.hostname)) {
    throw new OfficialLikeError(400, 'a prova deve ser da plataforma ' + account);
  }
  parsed.hash = '';
  return parsed.toString();
}

export function cleanReward(value: unknown): number {
  if (value === undefined || value === null || value === '') return DEFAULT_REWARD;
  const points = Number(value);
  if (!Number.isInteger(points) || points < 0 || points > MAX_REWARD) {
    throw new OfficialLikeError(400, 'recompensa deve ser um inteiro entre 0 e ' + MAX_REWARD);
  }
  return points;
}

export function createOfficialLikeStore(db: BetterSqlite3.Database): OfficialLikeStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS official_likes (
      id TEXT PRIMARY KEY,
      account TEXT NOT NULL CHECK(account IN ('instagram','x','youtube','tiktok')),
      target_type TEXT NOT NULL CHECK(target_type IN ('post','comment','reaction','topic','ranking','gallery')),
      target_id TEXT NOT NULL,
      proof_url TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
      reward_points INTEGER NOT NULL DEFAULT 0 CHECK(reward_points >= 0 AND reward_points <= ${MAX_REWARD}),
      submitted_by TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      reviewed_at TEXT,
      reviewed_by TEXT,
      UNIQUE(account, target_type, target_id)
    );
    CREATE INDEX IF NOT EXISTS idx_official_likes_status ON official_likes(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_official_likes_target ON official_likes(target_type, target_id);
    CREATE TABLE IF NOT EXISTS official_like_events (
      id TEXT PRIMARY KEY,
      actor_id TEXT NOT NULL,
      action TEXT NOT NULL,
      like_id TEXT,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_official_like_events_created ON official_like_events(created_at DESC);
  `);

  interface Row {
    id: string;
    account: OfficialAccount;
    target_type: OfficialTarget;
    target_id: string;
    proof_url: string;
    status: 'pending' | 'approved' | 'rejected';
    reward_points: number;
    submitted_by: string;
    note: string;
    created_at: string;
    reviewed_at: string | null;
    reviewed_by: string | null;
  }

  const stmtById = db.prepare('SELECT * FROM official_likes WHERE id = ?');

  function map(row: Row): OfficialLike {
    return {
      id: row.id,
      account: row.account,
      targetType: row.target_type,
      targetId: row.target_id,
      proofUrl: row.proof_url,
      status: row.status,
      rewardPoints: row.reward_points,
      submittedBy: row.submitted_by,
      createdAt: row.created_at,
      reviewedAt: row.reviewed_at,
      reviewedBy: row.reviewed_by,
      note: row.note
    };
  }

  function event(actorId: string, action: string, likeId: string | null, note = ''): void {
    db.prepare('INSERT INTO official_like_events (id, actor_id, action, like_id, note, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(randomUUID(), actorId, action, likeId, clean(note, 300), nowISO());
  }

  function submit(input: { account: unknown; targetType: unknown; targetId: unknown; proofUrl: unknown; submittedBy: unknown }): OfficialLike {
    if (!isOfficialAccount(input.account)) throw new OfficialLikeError(400, 'plataforma oficial invalida');
    if (!isOfficialTarget(input.targetType)) throw new OfficialLikeError(400, 'tipo de alvo invalido');
    const submittedBy = officialIdentity(input.submittedBy);
    if (!submittedBy) throw new OfficialLikeError(401, 'identidade obrigatoria');
    const targetId = clean(input.targetId, 120);
    if (targetId.length < 1) throw new OfficialLikeError(400, 'alvo obrigatorio');
    const proofUrl = cleanProofUrl(input.proofUrl, input.account);
    const id = randomUUID();
    try {
      db.prepare(
        `INSERT INTO official_likes (id, account, target_type, target_id, proof_url, status, reward_points, submitted_by, created_at)
         VALUES (?, ?, ?, ?, ?, 'pending', ${DEFAULT_REWARD}, ?, ?)`
      ).run(id, input.account, input.targetType, targetId, proofUrl, submittedBy, nowISO());
    } catch (error) {
      if (String((error as Error).message).includes('UNIQUE')) {
        throw new OfficialLikeError(409, 'esta interacao oficial ja foi registrada');
      }
      throw error;
    }
    event(submittedBy, 'like_submitted', id, input.account + ':' + input.targetType + ':' + targetId);
    return map(stmtById.get(id) as Row);
  }

  function review(id: string, action: unknown, actorId: string, options: { rewardPoints?: unknown; note?: unknown } = {}): OfficialLike {
    const actor = officialIdentity(actorId);
    if (!actor) throw new OfficialLikeError(401, 'identidade obrigatoria');
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    if (!row) throw new OfficialLikeError(404, 'registro nao encontrado');
    if (row.status !== 'pending') throw new OfficialLikeError(409, 'registro ja revisado');
    if (action !== 'approve' && action !== 'reject') throw new OfficialLikeError(400, 'acao invalida');
    const reward = action === 'approve' ? cleanReward(options.rewardPoints) : 0;
    const note = clean(options.note, 300);
    db.prepare('UPDATE official_likes SET status = ?, reward_points = ?, note = ?, reviewed_at = ?, reviewed_by = ? WHERE id = ?')
      .run(action === 'approve' ? 'approved' : 'rejected', reward, note, nowISO(), actor, row.id);
    event(actor, action === 'approve' ? 'like_approved' : 'like_rejected', row.id, note || 'recompensa:' + reward);
    return map(stmtById.get(row.id) as Row);
  }

  function get(id: string): OfficialLike | null {
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    return row ? map(row) : null;
  }

  function list(status?: string | null, limit = 50): OfficialLike[] {
    const valid = ['pending', 'approved', 'rejected'].includes(String(status)) ? String(status) : null;
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = (valid
      ? db.prepare('SELECT * FROM official_likes WHERE status = ? ORDER BY created_at ASC LIMIT ?').all(valid, size)
      : db.prepare('SELECT * FROM official_likes ORDER BY created_at DESC LIMIT ?').all(size)) as Row[];
    return rows.map(map);
  }

  /** Envios de uma identidade — a propria pessoa ve o status das suas provas. */
  function listByUser(submittedBy: string, limit = 50): OfficialLike[] {
    const who = officialIdentity(submittedBy);
    if (!who) return [];
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = db.prepare(
      'SELECT * FROM official_likes WHERE submitted_by = ? ORDER BY created_at DESC LIMIT ?'
    ).all(who, size) as Row[];
    return rows.map(map);
  }

  function events(limit = 50): Array<Record<string, unknown>> {
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    return db.prepare(
      'SELECT id, actor_id AS actorId, action, like_id AS likeId, note, created_at AS createdAt FROM official_like_events ORDER BY created_at DESC, id DESC LIMIT ?'
    ).all(size) as Array<Record<string, unknown>>;
  }

  return { submit, review, get, list, listByUser, events };
}
