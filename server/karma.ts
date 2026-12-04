/**
 * Karma ledger and moderation workflow for MAPHRA Fan Club.
 * All public submissions are claims; only trusted server events or an admin review
 * can create ledger entries.
 */
import { randomUUID } from 'node:crypto';
import type Database from 'better-sqlite3';

export type KarmaClaimStatus = 'pending' | 'approved' | 'rejected';

export interface KarmaRule {
  event_type: string;
  points: number | null;
  enabled: number;
  validation_mode: string;
  description: string;
}

export interface KarmaClaimInput {
  eventType: string;
  sourceId?: string | null;
  idempotencyKey: string;
  details?: Record<string, unknown>;
}

const DEFAULT_RULES: KarmaRule[] = [
  { event_type: 'blog_comment', points: 1, enabled: 1, validation_mode: 'server', description: 'Comentar um artigo do blog' },
  { event_type: 'blog_like', points: 1, enabled: 1, validation_mode: 'server', description: 'Curtir um artigo do blog' },
  { event_type: 'blog_rating', points: 1, enabled: 1, validation_mode: 'server', description: 'Avaliar um artigo do blog' },
  { event_type: 'blog_share', points: 5, enabled: 1, validation_mode: 'review', description: 'Compartilhar um artigo e comprovar a publicacao em perfil publico' },
  { event_type: 'valid_play', points: 10, enabled: 1, validation_mode: 'server', description: 'Reprodução válida de música (áudio ou vídeo)' },
  { event_type: 'song_like', points: 2, enabled: 1, validation_mode: 'server', description: 'Curtir uma música' },
  { event_type: 'song_favorite', points: 3, enabled: 1, validation_mode: 'server', description: 'Adicionar música aos favoritos' },
  { event_type: 'playlist_create', points: 5, enabled: 1, validation_mode: 'review', description: 'Criar playlist pública válida' },
  { event_type: 'playlist_save_received', points: null, enabled: 0, validation_mode: 'server', description: 'Receber salvamento válido de playlist' },
  { event_type: 'playlist_share', points: null, enabled: 0, validation_mode: 'server', description: 'Compartilhar playlist publicamente' },
  { event_type: 'post_create', points: 10, enabled: 1, validation_mode: 'review', description: 'Publicação original aprovada' },
  { event_type: 'music_review', points: 10, enabled: 1, validation_mode: 'review', description: 'Review ou análise musical aprovada' },
  { event_type: 'external_content_share', points: 8, enabled: 1, validation_mode: 'review', description: 'Cadastrar conteúdo externo válido' },
  { event_type: 'external_comment_verified', points: null, enabled: 0, validation_mode: 'external', description: 'Comentário externo com #MaphraSquad validado' },
  { event_type: 'received_like', points: 1, enabled: 1, validation_mode: 'server', description: 'Receber curtida válida' },
  { event_type: 'received_rating', points: 1, enabled: 1, validation_mode: 'server', description: 'Receber avaliação válida' },
  { event_type: 'vocal_submission', points: null, enabled: 0, validation_mode: 'review', description: 'Participação válida no Vocal Challenge' },
  { event_type: 'visual_submission', points: 10, enabled: 1, validation_mode: 'review', description: 'Imagem válida no Visual Challenge' },
  { event_type: 'visual_guess_correct', points: null, enabled: 0, validation_mode: 'server', description: 'Adivinhar corretamente a música do Visual Challenge' },
  { event_type: 'challenge_featured', points: null, enabled: 0, validation_mode: 'admin', description: 'Destaque oficial em desafio' },
  { event_type: 'discussion_participation', points: null, enabled: 0, validation_mode: 'review', description: 'Participação relevante em discussão' },
  { event_type: 'referral_signup', points: 100, enabled: 1, validation_mode: 'server', description: 'Cadastro válido por indicação' },
  { event_type: 'referral_share', points: null, enabled: 0, validation_mode: 'server', description: 'Percentual sobre Karma elegível de convidado direto' }
];

export function createKarmaStore(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS karma_rules (
      event_type TEXT PRIMARY KEY,
      points INTEGER,
      enabled INTEGER NOT NULL DEFAULT 1,
      validation_mode TEXT NOT NULL,
      description TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS karma_claims (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      source_id TEXT,
      idempotency_key TEXT NOT NULL,
      details_json TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      submitted_at TEXT NOT NULL,
      reviewed_at TEXT,
      reviewed_by TEXT,
      review_note TEXT,
      UNIQUE(user_id, idempotency_key)
    );
    CREATE INDEX IF NOT EXISTS idx_karma_claims_status ON karma_claims(status, submitted_at);
    CREATE INDEX IF NOT EXISTS idx_karma_claims_user ON karma_claims(user_id, submitted_at DESC);
    CREATE TABLE IF NOT EXISTS karma_ledger (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      source_id TEXT,
      points INTEGER NOT NULL,
      claim_id TEXT UNIQUE,
      event_key TEXT UNIQUE,
      metadata_json TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_karma_ledger_user ON karma_ledger(user_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS karma_referrals (
      referred_user_id TEXT PRIMARY KEY,
      referrer_user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      CHECK (referred_user_id <> referrer_user_id)
    );
  `);

  const now = () => new Date().toISOString();
  const seed = db.prepare(`
    INSERT OR IGNORE INTO karma_rules (event_type, points, enabled, validation_mode, description)
    VALUES (@event_type, @points, @enabled, @validation_mode, @description)
  `);
  const seedTx = db.transaction(() => DEFAULT_RULES.forEach((rule) => seed.run(rule)));
  seedTx();

  const rules = () => db.prepare('SELECT * FROM karma_rules ORDER BY event_type').all() as KarmaRule[];

  function submitClaim(userId: string, input: KarmaClaimInput) {
    const eventType = String(input.eventType || '').trim();
    const idempotencyKey = String(input.idempotencyKey || '').trim().slice(0, 120);
    const rule = db.prepare('SELECT * FROM karma_rules WHERE event_type = ?').get(eventType) as KarmaRule | undefined;
    if (!userId) throw Object.assign(new Error('autenticação necessária'), { code: 401 });
    if (!rule || !rule.enabled) throw Object.assign(new Error('esta ação ainda não gera Karma'), { code: 400 });
    if (rule.validation_mode === 'server') throw Object.assign(new Error('esta ação é registrada apenas por evento confiável do servidor'), { code: 403 });
    if (!idempotencyKey) throw Object.assign(new Error('idempotencyKey obrigatório'), { code: 400 });
    const details = input.details && typeof input.details === 'object'
      ? JSON.stringify(input.details).slice(0, 4000) : null;
    const id = randomUUID();
    try {
      db.prepare(`
        INSERT INTO karma_claims (id, user_id, event_type, source_id, idempotency_key, details_json, status, submitted_at)
        VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)
      `).run(id, userId, eventType, input.sourceId ? String(input.sourceId).slice(0, 200) : null,
        idempotencyKey, details, now());
    } catch (error) {
      const existing = db.prepare('SELECT * FROM karma_claims WHERE user_id = ? AND idempotency_key = ?')
        .get(userId, idempotencyKey);
      if (existing) return existing;
      throw error;
    }
    return db.prepare('SELECT * FROM karma_claims WHERE id = ?').get(id);
  }

  function award(input: {
    userId: string; eventType: string; sourceId?: string | null;
    eventKey: string; metadata?: Record<string, unknown>;
  }): { awarded: boolean; points: number } {
    const rule = db.prepare('SELECT * FROM karma_rules WHERE event_type = ?').get(input.eventType) as KarmaRule | undefined;
    if (!rule || !rule.enabled || rule.points === null) {
      throw Object.assign(new Error('regra sem pontuação ativa'), { code: 409 });
    }
    const result = db.prepare(`
      INSERT OR IGNORE INTO karma_ledger
        (id, user_id, event_type, source_id, points, event_key, metadata_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(randomUUID(), input.userId, input.eventType, input.sourceId || null, rule.points,
      input.eventKey, input.metadata ? JSON.stringify(input.metadata).slice(0, 4000) : null, now());
    return { awarded: result.changes === 1, points: result.changes === 1 ? rule.points : 0 };
  }

  function reviewClaim(claimId: string, reviewerId: string, approve: boolean, note = '') {
    const tx = db.transaction(() => {
      const claim = db.prepare('SELECT * FROM karma_claims WHERE id = ?').get(claimId) as
        { id: string; user_id: string; event_type: string; source_id: string | null; status: string; details_json: string | null } | undefined;
      if (!claim) throw Object.assign(new Error('solicitação não encontrada'), { code: 404 });
      if (claim.status !== 'pending') throw Object.assign(new Error('solicitação já foi analisada'), { code: 409 });
      const rule = db.prepare('SELECT * FROM karma_rules WHERE event_type = ?').get(claim.event_type) as KarmaRule | undefined;
      if (approve && (!rule || !rule.enabled || rule.points === null)) {
        throw Object.assign(new Error('a regra ainda não possui pontuação aprovada'), { code: 409 });
      }
      db.prepare(`
        UPDATE karma_claims SET status = ?, reviewed_at = ?, reviewed_by = ?, review_note = ? WHERE id = ?
      `).run(approve ? 'approved' : 'rejected', now(), reviewerId, String(note).slice(0, 500), claimId);
      if (approve && rule && rule.points !== null) {
        db.prepare(`
          INSERT OR IGNORE INTO karma_ledger
            (id, user_id, event_type, source_id, points, claim_id, metadata_json, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(randomUUID(), claim.user_id, claim.event_type, claim.source_id, rule.points,
          claim.id, claim.details_json, now());
      }
      return db.prepare('SELECT * FROM karma_claims WHERE id = ?').get(claimId);
    });
    return tx();
  }

  function userSummary(userId: string) {
    const total = db.prepare('SELECT COALESCE(SUM(points), 0) AS total FROM karma_ledger WHERE user_id = ?')
      .get(userId) as { total: number };
    const byCategory = db.prepare(`
      SELECT event_type, SUM(points) AS points, COUNT(*) AS events
      FROM karma_ledger WHERE user_id = ? GROUP BY event_type ORDER BY points DESC
    `).all(userId);
    const recent = db.prepare(`
      SELECT id, event_type, source_id, points, created_at
      FROM karma_ledger WHERE user_id = ? ORDER BY created_at DESC LIMIT 50
    `).all(userId);
    const pending = db.prepare("SELECT COUNT(*) AS count FROM karma_claims WHERE user_id = ? AND status = 'pending'")
      .get(userId) as { count: number };
    return { total: total.total, byCategory, recent, pendingClaims: pending.count };
  }

  function listClaims(status = 'pending', limit = 50) {
    const safeStatus = ['pending', 'approved', 'rejected'].includes(status) ? status : 'pending';
    return db.prepare(`
      SELECT c.*, r.points, r.validation_mode, r.description
      FROM karma_claims c JOIN karma_rules r ON r.event_type = c.event_type
      WHERE c.status = ? ORDER BY c.submitted_at ASC LIMIT ?
    `).all(safeStatus, Math.max(1, Math.min(200, limit)));
  }

  function attributeReferral(referrerId: string, referredId: string) {
    if (!referrerId || !referredId || referrerId === referredId) {
      throw Object.assign(new Error('indicação inválida'), { code: 400 });
    }
    try {
      db.prepare('INSERT INTO karma_referrals (referred_user_id, referrer_user_id, created_at) VALUES (?, ?, ?)')
        .run(referredId, referrerId, now());
      return true;
    } catch {
      return false;
    }
  }

  return { rules, submitClaim, award, reviewClaim, userSummary, listClaims, attributeReferral };
}
