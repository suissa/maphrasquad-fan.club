/**
 * maphrasquad — convites e indicacoes (issue #34)
 *
 * Fluxo: alguem cria um convite (codigo) -> outra pessoa entra com o codigo ->
 * a indicacao fica "pending" -> um admin aprova ou rejeita.
 *
 * Regras:
 *   - codigo unico, com validade e limite de usos;
 *   - 1 indicacao por pessoa (atribuicao unica e imutavel);
 *   - ninguem indica a si mesmo;
 *   - so conta depois de aprovada: recompensa e arvore de referral saem da aprovacao;
 *   - listagem do convidante e agregada (privacidade: nao expoe quem entrou);
 *   - toda acao gera evento em invite_events (auditoria).
 *
 * O store recebe o banco por injecao para ser testavel em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { nowISO } from './db.js';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 8;
const DEFAULT_TTL_DAYS = 30;
const MAX_USES_LIMIT = 50;

export interface Invite {
  id: string;
  code: string;
  inviterId: string;
  status: 'active' | 'revoked';
  maxUses: number;
  uses: number;
  createdAt: string;
  expiresAt: string;
}

export interface InviteClaim {
  id: string;
  inviteId: string;
  inviterId: string;
  inviteeId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approvedAt: string | null;
  approvedBy: string | null;
}

export interface InviteSummary {
  inviterId: string;
  invites: number;
  users: number;
  claims: { pending: number; approved: number; rejected: number };
}

export interface InviteStore {
  create(inviterId: string, options?: { maxUses?: number; ttlDays?: number }): Invite;
  get(code: string): Invite | null;
  revoke(code: string, inviterId: string): Invite;
  claim(code: string, inviteeId: string, now?: Date): InviteClaim;
  approve(claimId: string, actorId: string): InviteClaim;
  reject(claimId: string, actorId: string, reason?: string): InviteClaim;
  listClaims(status?: string | null, limit?: number): InviteClaim[];
  summary(inviterId: string): InviteSummary;
  events(limit?: number): Array<Record<string, unknown>>;
}

export class InviteError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function inviteIdentity(value: unknown): string {
  const who = clean(value, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

export function cleanInviteCode(value: unknown): string {
  return clean(value, 16).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function newInviteCode(): string {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return code;
}

export function createInviteStore(db: BetterSqlite3.Database): InviteStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS invites (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      inviter_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','revoked')),
      max_uses INTEGER NOT NULL DEFAULT 1,
      uses INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_invites_inviter ON invites(inviter_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS invite_claims (
      id TEXT PRIMARY KEY,
      invite_id TEXT NOT NULL,
      inviter_id TEXT NOT NULL,
      invitee_id TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
      created_at TEXT NOT NULL,
      approved_at TEXT,
      approved_by TEXT,
      CHECK(inviter_id <> invitee_id)
    );
    CREATE INDEX IF NOT EXISTS idx_invite_claims_inviter ON invite_claims(inviter_id, status, created_at DESC);
    CREATE TABLE IF NOT EXISTS invite_events (
      id TEXT PRIMARY KEY,
      actor_id TEXT NOT NULL,
      action TEXT NOT NULL,
      invite_id TEXT,
      claim_id TEXT,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_invite_events_created ON invite_events(created_at DESC);
  `);

  interface InviteRow {
    id: string;
    code: string;
    inviter_id: string;
    status: 'active' | 'revoked';
    max_uses: number;
    uses: number;
    created_at: string;
    expires_at: string;
  }

  interface ClaimRow {
    id: string;
    invite_id: string;
    inviter_id: string;
    invitee_id: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    approved_at: string | null;
    approved_by: string | null;
  }

  const stmtInviteByCode = db.prepare('SELECT * FROM invites WHERE code = ?');
  const stmtClaimById = db.prepare('SELECT * FROM invite_claims WHERE id = ?');
  const stmtClaimByInvitee = db.prepare('SELECT 1 AS x FROM invite_claims WHERE invitee_id = ?');
  const stmtInsertInvite = db.prepare(
    'INSERT INTO invites (id, code, inviter_id, status, max_uses, uses, created_at, expires_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?)'
  );
  const stmtInsertClaim = db.prepare(
    'INSERT INTO invite_claims (id, invite_id, inviter_id, invitee_id, status, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const stmtRevoke = db.prepare("UPDATE invites SET status = 'revoked' WHERE code = ?");
  const stmtUse = db.prepare('UPDATE invites SET uses = uses + 1 WHERE id = ?');
  const stmtSetClaim = db.prepare('UPDATE invite_claims SET status = ?, approved_at = ?, approved_by = ? WHERE id = ?');

  function mapInvite(row: InviteRow): Invite {
    return {
      id: row.id,
      code: row.code,
      inviterId: row.inviter_id,
      status: row.status,
      maxUses: row.max_uses,
      uses: row.uses,
      createdAt: row.created_at,
      expiresAt: row.expires_at
    };
  }

  function mapClaim(row: ClaimRow): InviteClaim {
    return {
      id: row.id,
      inviteId: row.invite_id,
      inviterId: row.inviter_id,
      inviteeId: row.invitee_id,
      status: row.status,
      createdAt: row.created_at,
      approvedAt: row.approved_at,
      approvedBy: row.approved_by
    };
  }

  function event(actorId: string, action: string, inviteId: string | null, claimId: string | null, note = ''): void {
    db.prepare('INSERT INTO invite_events (id, actor_id, action, invite_id, claim_id, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(randomUUID(), actorId, action, inviteId, claimId, clean(note, 300), nowISO());
  }

  function create(inviterId: string, options: { maxUses?: number; ttlDays?: number } = {}): Invite {
    const inviter = inviteIdentity(inviterId);
    if (!inviter) throw new InviteError(401, 'identidade obrigatoria');
    const maxUses = Math.min(MAX_USES_LIMIT, Math.max(1, Math.floor(Number(options.maxUses) || 1)));
    const ttlDays = Math.min(365, Math.max(1, Math.floor(Number(options.ttlDays) || DEFAULT_TTL_DAYS)));
    const now = new Date();
    let code = newInviteCode();
    for (let attempt = 0; attempt < 5 && stmtInviteByCode.get(code); attempt += 1) code = newInviteCode();
    if (stmtInviteByCode.get(code)) throw new InviteError(409, 'nao foi possivel gerar um codigo unico');
    const id = randomUUID();
    stmtInsertInvite.run(id, code, inviter, 'active', maxUses, now.toISOString(), new Date(now.getTime() + ttlDays * 86400000).toISOString());
    event(inviter, 'invite_created', id, null, 'usos:' + maxUses);
    return mapInvite(stmtInviteByCode.get(code) as InviteRow);
  }

  function get(code: string): Invite | null {
    const row = stmtInviteByCode.get(cleanInviteCode(code)) as InviteRow | undefined;
    return row ? mapInvite(row) : null;
  }

  function revoke(code: string, inviterId: string): Invite {
    const inviter = inviteIdentity(inviterId);
    const row = stmtInviteByCode.get(cleanInviteCode(code)) as InviteRow | undefined;
    if (!row) throw new InviteError(404, 'convite nao encontrado');
    if (row.inviter_id !== inviter) throw new InviteError(403, 'somente quem criou pode revogar');
    if (row.status === 'revoked') throw new InviteError(409, 'convite ja revogado');
    stmtRevoke.run(row.code);
    event(inviter, 'invite_revoked', row.id, null);
    return mapInvite(stmtInviteByCode.get(row.code) as InviteRow);
  }

  function claim(code: string, inviteeId: string, now = new Date()): InviteClaim {
    const invitee = inviteIdentity(inviteeId);
    if (!invitee) throw new InviteError(401, 'identidade obrigatoria');
    const row = stmtInviteByCode.get(cleanInviteCode(code)) as InviteRow | undefined;
    if (!row) throw new InviteError(404, 'convite nao encontrado');
    if (row.status !== 'active') throw new InviteError(409, 'convite revogado');
    if (Date.parse(row.expires_at) < now.getTime()) throw new InviteError(409, 'convite expirado');
    if (row.uses >= row.max_uses) throw new InviteError(409, 'convite esgotado');
    if (row.inviter_id === invitee) throw new InviteError(400, 'nao e possivel usar o proprio convite');
    if (stmtClaimByInvitee.get(invitee)) throw new InviteError(409, 'esta pessoa ja tem uma indicacao registrada');
    const id = randomUUID();
    stmtInsertClaim.run(id, row.id, row.inviter_id, invitee, 'pending', nowISO());
    stmtUse.run(row.id);
    event(invitee, 'invite_claimed', row.id, id, 'aguardando aprovacao');
    return mapClaim(stmtClaimById.get(id) as ClaimRow);
  }

  function approve(claimId: string, actorId: string): InviteClaim {
    const actor = inviteIdentity(actorId);
    if (!actor) throw new InviteError(401, 'identidade obrigatoria');
    const row = stmtClaimById.get(clean(claimId, 60)) as ClaimRow | undefined;
    if (!row) throw new InviteError(404, 'indicacao nao encontrada');
    if (row.status !== 'pending') throw new InviteError(409, 'indicacao ja processada');
    stmtSetClaim.run('approved', nowISO(), actor, row.id);
    event(actor, 'invite_approved', row.invite_id, row.id, 'recompensa liberada na aprovacao');
    return mapClaim(stmtClaimById.get(row.id) as ClaimRow);
  }

  function reject(claimId: string, actorId: string, reason = ''): InviteClaim {
    const actor = inviteIdentity(actorId);
    if (!actor) throw new InviteError(401, 'identidade obrigatoria');
    const row = stmtClaimById.get(clean(claimId, 60)) as ClaimRow | undefined;
    if (!row) throw new InviteError(404, 'indicacao nao encontrada');
    if (row.status !== 'pending') throw new InviteError(409, 'indicacao ja processada');
    stmtSetClaim.run('rejected', nowISO(), actor, row.id);
    event(actor, 'invite_rejected', row.invite_id, row.id, clean(reason, 200));
    return mapClaim(stmtClaimById.get(row.id) as ClaimRow);
  }

  function listClaims(status?: string | null, limit = 50): InviteClaim[] {
    const valid = ['pending', 'approved', 'rejected'].includes(String(status)) ? String(status) : null;
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = (valid
      ? db.prepare('SELECT * FROM invite_claims WHERE status = ? ORDER BY created_at ASC LIMIT ?').all(valid, size)
      : db.prepare('SELECT * FROM invite_claims ORDER BY created_at DESC LIMIT ?').all(size)) as ClaimRow[];
    return rows.map(mapClaim);
  }

  function summary(inviterId: string): InviteSummary {
    const inviter = inviteIdentity(inviterId);
    const invites = db.prepare('SELECT COUNT(*) AS n FROM invites WHERE inviter_id = ?').get(inviter) as { n: number };
    const users = db.prepare("SELECT COUNT(*) AS n FROM invite_claims WHERE inviter_id = ? AND status = 'approved'").get(inviter) as { n: number };
    const claims = db.prepare('SELECT status, COUNT(*) AS n FROM invite_claims WHERE inviter_id = ? GROUP BY status').all(inviter) as Array<{ status: string; n: number }>;
    const counts = { pending: 0, approved: 0, rejected: 0 };
    for (const row of claims) {
      if (row.status === 'pending' || row.status === 'approved' || row.status === 'rejected') counts[row.status] = row.n;
    }
    return { inviterId: inviter, invites: invites.n, users: users.n, claims: counts };
  }

  function events(limit = 50): Array<Record<string, unknown>> {
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    return db.prepare(
      'SELECT id, actor_id AS actorId, action, invite_id AS inviteId, claim_id AS claimId, note, created_at AS createdAt FROM invite_events ORDER BY created_at DESC, id DESC LIMIT ?'
    ).all(size) as Array<Record<string, unknown>>;
  }

  return { create, get, revoke, claim, approve, reject, listClaims, summary, events };
}
