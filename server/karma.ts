/**
 * MaphraGrowthz contribution ledger and moderation workflow for MAPHRA Fan Club.
 * Legacy table/type/API identifiers keep the `karma_*` naming until a separate migration.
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
  { event_type: 'blog_comment', points: 1, enabled: 1, validation_mode: 'server', description: 'Comment on a blog article' },
  { event_type: 'blog_like', points: 1, enabled: 1, validation_mode: 'server', description: 'Like a blog article' },
  { event_type: 'blog_rating', points: 1, enabled: 1, validation_mode: 'server', description: 'Rate a blog article' },
  { event_type: 'blog_share', points: 5, enabled: 1, validation_mode: 'review', description: 'Share an article with a public post proof' },
  { event_type: 'valid_play', points: 10, enabled: 1, validation_mode: 'server', description: 'Reprodução válida de música (áudio ou vídeo)' },
  { event_type: 'song_like', points: 2, enabled: 1, validation_mode: 'server', description: 'Curtir uma música' },
  { event_type: 'song_favorite', points: 3, enabled: 1, validation_mode: 'server', description: 'Adicionar música aos favoritos' },
  { event_type: 'playlist_create', points: 5, enabled: 1, validation_mode: 'review', description: 'Criar playlist pública válida' },
  { event_type: 'playlist_save_received', points: null, enabled: 0, validation_mode: 'server', description: 'Receber salvamento válido de playlist' },
  { event_type: 'playlist_share', points: null, enabled: 0, validation_mode: 'server', description: 'Compartilhar playlist publicamente' },
  { event_type: 'post_create', points: 10, enabled: 1, validation_mode: 'review', description: 'Publicação original aprovada' },
  { event_type: 'music_review', points: 10, enabled: 1, validation_mode: 'review', description: 'Review ou análise musical aprovada' },
  { event_type: 'external_content_share', points: 8, enabled: 1, validation_mode: 'review', description: 'Cadastrar conteúdo externo válido' },
  { event_type: 'reaction_discovery_approved', points: 10, enabled: 1, validation_mode: 'admin', description: 'Descobrir e cadastrar vídeo de reação inédito aprovado' },
  { event_type: 'reaction_positive_5', points: 5, enabled: 1, validation_mode: 'server', description: 'Reação inédita alcançar cinco avaliações positivas' },
  { event_type: 'reaction_positive_10', points: 10, enabled: 1, validation_mode: 'server', description: 'Reação inédita alcançar dez avaliações positivas' },
  { event_type: 'reaction_featured', points: 20, enabled: 1, validation_mode: 'admin', description: 'Reação selecionada como destaque da comunidade' },
  { event_type: 'external_comment_verified', points: null, enabled: 0, validation_mode: 'external', description: 'Comentário externo com #MaphraSquad validado' },
  { event_type: 'received_like', points: 1, enabled: 1, validation_mode: 'server', description: 'Receber curtida válida' },
  { event_type: 'received_rating', points: 1, enabled: 1, validation_mode: 'server', description: 'Receber avaliação válida' },
  { event_type: 'vocal_submission', points: null, enabled: 0, validation_mode: 'review', description: 'Participação válida no Vocal Challenge' },
  { event_type: 'visual_submission', points: 10, enabled: 1, validation_mode: 'review', description: 'Imagem válida no Visual Challenge' },
  { event_type: 'visual_guess_correct', points: null, enabled: 0, validation_mode: 'server', description: 'Adivinhar corretamente a música do Visual Challenge' },
  { event_type: 'challenge_featured', points: null, enabled: 0, validation_mode: 'admin', description: 'Destaque oficial em desafio' },
  { event_type: 'discussion_participation', points: null, enabled: 0, validation_mode: 'review', description: 'Participação relevante em discussão' },
  { event_type: 'referral_signup', points: 100, enabled: 1, validation_mode: 'server', description: 'Cadastro válido por indicação' },
  { event_type: 'referral_share', points: null, enabled: 0, validation_mode: 'server', description: 'Percentual sobre pontos MaphraGrowthz elegíveis de convidado direto' }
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
      created_at TEXT NOT NULL,
      rule_points INTEGER,
      verification_status TEXT NOT NULL DEFAULT 'verified',
      verification_method TEXT NOT NULL DEFAULT 'server_event',
      verified_by TEXT,
      verified_at TEXT,
      evidence_ref TEXT,
      proof_json TEXT,
      reversal_of TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_karma_ledger_user ON karma_ledger(user_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS karma_referrals (
      referred_user_id TEXT PRIMARY KEY,
      referrer_user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      CHECK (referred_user_id <> referrer_user_id)
    );
    CREATE TABLE IF NOT EXISTS karma_reactions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      url TEXT NOT NULL,
      canonical_url TEXT NOT NULL UNIQUE,
      platform TEXT NOT NULL,
      title TEXT NOT NULL,
      note TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      reviewed_at TEXT,
      reviewed_by TEXT,
      review_note TEXT,
      featured_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_karma_reactions_status ON karma_reactions(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_karma_reactions_user ON karma_reactions(user_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS karma_reaction_ratings (
      reaction_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      created_at TEXT NOT NULL,
      PRIMARY KEY (reaction_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_karma_reaction_ratings_positive ON karma_reaction_ratings(reaction_id, rating);
  `);

  // Migração aditiva: mantém os lançamentos existentes e enriquece a proveniência.
  const ledgerColumns = new Set((db.pragma('table_info(karma_ledger)') as Array<{ name: string }>).map((column) => column.name));
  const ledgerMigrations: Array<[string, string]> = [
    ['rule_points', 'INTEGER'],
    ['verification_status', "TEXT NOT NULL DEFAULT 'legacy_unverified'"],
    ['verification_method', "TEXT NOT NULL DEFAULT 'legacy_import'"],
    ['verified_by', 'TEXT'],
    ['verified_at', 'TEXT'],
    ['evidence_ref', 'TEXT'],
    ['proof_json', 'TEXT'],
    ['reversal_of', 'TEXT']
  ];
  for (const [column, definition] of ledgerMigrations) {
    if (!ledgerColumns.has(column)) db.exec('ALTER TABLE karma_ledger ADD COLUMN ' + column + ' ' + definition);
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS karma_audit_events (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      ledger_id TEXT,
      claim_id TEXT,
      action TEXT NOT NULL,
      event_type TEXT NOT NULL,
      points INTEGER NOT NULL DEFAULT 0,
      actor_id TEXT,
      source_id TEXT,
      evidence_ref TEXT,
      verification_status TEXT NOT NULL,
      verification_method TEXT NOT NULL,
      details_json TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_karma_audit_user ON karma_audit_events(user_id, created_at DESC);
    CREATE TRIGGER IF NOT EXISTS karma_audit_no_update
      BEFORE UPDATE ON karma_audit_events BEGIN SELECT RAISE(ABORT, 'karma audit is append-only'); END;
    CREATE TRIGGER IF NOT EXISTS karma_audit_no_delete
      BEFORE DELETE ON karma_audit_events BEGIN SELECT RAISE(ABORT, 'karma audit is append-only'); END;
  `);

  const now = () => new Date().toISOString();
  function appendAudit(input: {
    userId: string; ledgerId?: string | null; claimId?: string | null; action: string;
    eventType: string; points?: number; actorId?: string | null; sourceId?: string | null;
    evidenceRef?: string | null; verificationStatus: string; verificationMethod: string;
    details?: Record<string, unknown> | null;
  }) {
    db.prepare(`INSERT INTO karma_audit_events
      (id,user_id,ledger_id,claim_id,action,event_type,points,actor_id,source_id,evidence_ref,
       verification_status,verification_method,details_json,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
      randomUUID(), input.userId, input.ledgerId || null, input.claimId || null, input.action,
      input.eventType, input.points || 0, input.actorId || null, input.sourceId || null,
      input.evidenceRef || null, input.verificationStatus, input.verificationMethod,
      input.details ? JSON.stringify(input.details).slice(0, 4000) : null, now()
    );
  }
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
    if (!rule || !rule.enabled) throw Object.assign(new Error('esta ação ainda não gera pontos MaphraGrowthz'), { code: 400 });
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
    const tx = db.transaction(() => {
      if (!input.userId || !input.eventKey) throw Object.assign(new Error('usuário e chave do evento são obrigatórios'), { code: 400 });
      const rule = db.prepare('SELECT * FROM karma_rules WHERE event_type = ?').get(input.eventType) as KarmaRule | undefined;
      if (!rule || !rule.enabled || rule.points === null) {
        throw Object.assign(new Error('regra sem pontuação ativa'), { code: 409 });
      }
      const proof = input.metadata || {};
      const evidence = proof.evidence;
      const evidenceRef = typeof proof.evidenceRef === 'string' ? proof.evidenceRef : input.sourceId;
      if (!evidenceRef || !evidence || typeof evidence !== 'object' || Array.isArray(evidence)) {
        throw Object.assign(new Error('crédito exige referência e prova estruturada da ação'), { code: 422 });
      }
      const verificationMethod = typeof proof.verificationMethod === 'string'
        ? proof.verificationMethod : (rule.validation_mode === 'admin' || rule.validation_mode === 'review' ? 'admin_review' : 'trusted_server_event');
      const verifiedBy = typeof proof.verifiedBy === 'string' ? proof.verifiedBy : 'system';
      const verifiedAt = now();
      const ledgerId = randomUUID();
      const proofJson = JSON.stringify(proof).slice(0, 4000);
      const result = db.prepare(`
        INSERT OR IGNORE INTO karma_ledger
          (id,user_id,event_type,source_id,points,event_key,metadata_json,created_at,
           rule_points,verification_status,verification_method,verified_by,verified_at,evidence_ref,proof_json)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      `).run(ledgerId,input.userId,input.eventType,input.sourceId || null,rule.points,input.eventKey,
        proofJson,verifiedAt,rule.points,'verified',verificationMethod,verifiedBy,verifiedAt,evidenceRef,proofJson);
      if (result.changes === 1) {
        appendAudit({
          userId: input.userId, ledgerId, action: 'points_awarded', eventType: input.eventType,
          points: rule.points, actorId: verifiedBy, sourceId: input.sourceId || null,
          evidenceRef, verificationStatus: 'verified', verificationMethod,
          details: { eventKey: input.eventKey, rulePoints: rule.points, description: rule.description, proof }
        });
        return { awarded: true, points: rule.points };
      }
      return { awarded: false, points: 0 };
    });
    return tx();
  }

  function listHistory(userId: string, limit = 25, offset = 0) {
    const safeLimit = Math.max(1, Math.min(100, Math.floor(Number(limit) || 25)));
    const safeOffset = Math.max(0, Math.floor(Number(offset) || 0));
    return db.prepare(`
      SELECT l.id,l.event_type,l.source_id,l.points,l.created_at,l.rule_points,
        l.verification_status,l.verification_method,l.verified_by,l.verified_at,
        l.evidence_ref,l.proof_json,l.reversal_of,l.claim_id,l.event_key,r.description
      FROM karma_ledger l LEFT JOIN karma_rules r ON r.event_type=l.event_type
      WHERE l.user_id=? ORDER BY l.created_at DESC,l.id DESC LIMIT ? OFFSET ?
    `).all(userId,safeLimit,safeOffset);
  }

  function reverseAward(ledgerId: string, reviewerId: string, reason: string) {
    const tx = db.transaction(() => {
      const original = db.prepare('SELECT * FROM karma_ledger WHERE id=?').get(ledgerId) as
        { id: string; user_id: string; event_type: string; source_id: string | null; points: number; event_key: string | null } | undefined;
      if (!original) throw Object.assign(new Error('lançamento não encontrado'), { code: 404 });
      if (original.points <= 0 || original.event_type === 'karma_reversal') {
        throw Object.assign(new Error('somente créditos positivos originais podem ser revertidos'), { code: 409 });
      }
      const reversalKey = 'reversal:' + ledgerId;
      const existing = db.prepare('SELECT id FROM karma_ledger WHERE reversal_of = ? OR event_key = ?').get(ledgerId, reversalKey) as { id: string } | undefined;
      if (existing) return { reversed: false, ledgerId: existing.id };
      const id = randomUUID(), timestamp = now(), note = String(reason || '').trim().slice(0, 500);
      if (!note) throw Object.assign(new Error('informe o motivo da reversão'), { code: 400 });
      db.prepare(`INSERT INTO karma_ledger
        (id,user_id,event_type,source_id,points,event_key,metadata_json,created_at,rule_points,
         verification_status,verification_method,verified_by,verified_at,evidence_ref,proof_json,reversal_of)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
        id,original.user_id,'karma_reversal',original.source_id,-original.points,reversalKey,
        JSON.stringify({ reason: note, originalLedgerId: ledgerId }),timestamp,0,'verified',
        'admin_compensating_entry',reviewerId,timestamp,ledgerId,
        JSON.stringify({ reason: note, originalLedgerId: ledgerId }),ledgerId
      );
      appendAudit({
        userId: original.user_id, ledgerId: id, action: 'points_reversed', eventType: 'karma_reversal',
        points: -original.points, actorId: reviewerId, sourceId: original.source_id,
        evidenceRef: ledgerId, verificationStatus: 'verified', verificationMethod: 'admin_compensating_entry',
        details: { originalLedgerId: ledgerId, reason: note }
      });
      return { reversed: true, ledgerId: id };
    });
    return tx();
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
        const details = claim.details_json ? JSON.parse(claim.details_json) as Record<string, unknown> : {};
        const proof = { ...details, claimId: claim.id, reviewedBy: reviewerId, reviewNote: String(note).slice(0,500) };
        const ledgerId = randomUUID(), timestamp = now();
        const inserted = db.prepare(`
          INSERT OR IGNORE INTO karma_ledger
            (id,user_id,event_type,source_id,points,claim_id,metadata_json,created_at,rule_points,
             verification_status,verification_method,verified_by,verified_at,evidence_ref,proof_json)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        `).run(ledgerId,claim.user_id,claim.event_type,claim.source_id,rule.points,claim.id,
          JSON.stringify(proof).slice(0,4000),timestamp,rule.points,'verified','admin_review',
          reviewerId,timestamp,claim.source_id || claim.id,JSON.stringify(proof).slice(0,4000));
        if (inserted.changes === 1) appendAudit({
          userId: claim.user_id, ledgerId, claimId: claim.id, action: 'claim_approved',
          eventType: claim.event_type, points: rule.points, actorId: reviewerId,
          sourceId: claim.source_id, evidenceRef: claim.source_id || claim.id,
          verificationStatus: 'verified', verificationMethod: 'admin_review',
          details: { claimId: claim.id, note: String(note).slice(0,500), proof: details, rulePoints: rule.points }
        });
      }
      return db.prepare('SELECT * FROM karma_claims WHERE id = ?').get(claimId);
    });
    return tx();
  }

  function normalizeReactionUrl(raw: string) {
    let parsed: URL;
    try { parsed = new URL(String(raw || '').trim()); }
    catch { throw Object.assign(new Error('URL inválida'), { code: 400 }); }
    if (parsed.protocol !== 'https:') throw Object.assign(new Error('use uma URL HTTPS'), { code: 400 });
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    let canonical = '';
    let platform = '';
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const video = parsed.searchParams.get('v');
      const shorts = parsed.pathname.match(/^\/shorts\/([A-Za-z0-9_-]{6,})/);
      const embed = parsed.pathname.match(/^\/embed\/([A-Za-z0-9_-]{6,})/);
      const id = video || shorts?.[1] || embed?.[1];
      if (!id) throw Object.assign(new Error('URL do YouTube sem identificador de vídeo'), { code: 400 });
      canonical = 'https://www.youtube.com/watch?v=' + id;
      platform = 'youtube';
    } else if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) throw Object.assign(new Error('URL do YouTube inválida'), { code: 400 });
      canonical = 'https://www.youtube.com/watch?v=' + id;
      platform = 'youtube';
    } else if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
      const video = parsed.pathname.match(/\/@[^/]+\/video\/(\d+)/);
      if (!video) throw Object.assign(new Error('URL do TikTok precisa apontar para um vídeo'), { code: 400 });
      canonical = 'https://www.tiktok.com' + parsed.pathname;
      platform = 'tiktok';
    } else if (host === 'instagram.com' || host.endsWith('.instagram.com')) {
      const post = parsed.pathname.match(/^\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/);
      if (!post) throw Object.assign(new Error('URL do Instagram precisa apontar para um Reel ou publicação'), { code: 400 });
      canonical = 'https://www.instagram.com' + parsed.pathname.replace(/\/$/, '');
      platform = 'instagram';
    } else {
      throw Object.assign(new Error('plataforma não suportada: use YouTube, TikTok ou Instagram'), { code: 400 });
    }
    return { canonical, platform };
  }

  function submitReaction(userId: string, input: { url: string; title: string; note?: string }) {
    if (!userId) throw Object.assign(new Error('autenticação necessária'), { code: 401 });
    const url = String(input.url || '').trim().slice(0, 1000);
    const title = String(input.title || '').trim().replace(/\s+/g, ' ').slice(0, 140);
    const note = String(input.note || '').trim().replace(/\s+/g, ' ').slice(0, 500);
    if (!title) throw Object.assign(new Error('informe um título para a reação'), { code: 400 });
    if (!/^https:\/\//i.test(url)) throw Object.assign(new Error('informe uma URL HTTPS'), { code: 400 });
    const normalized = normalizeReactionUrl(url);
    const id = randomUUID();
    try {
      db.prepare(`INSERT INTO karma_reactions
        (id, user_id, url, canonical_url, platform, title, note, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`)
        .run(id, userId, url, normalized.canonical, normalized.platform, title, note || null, now());
    } catch (error) {
      const duplicate = db.prepare('SELECT id, status FROM karma_reactions WHERE canonical_url = ?')
        .get(normalized.canonical) as { id: string; status: string } | undefined;
      if (duplicate) throw Object.assign(new Error('este vídeo já foi enviado à comunidade'), { code: 409 });
      throw error;
    }
    return db.prepare('SELECT id, url, platform, title, note, status, created_at FROM karma_reactions WHERE id = ?').get(id);
  }

  function listReactions(options: { userId?: string; status?: string; limit?: number } = {}) {
    const limit = Math.max(1, Math.min(100, Number(options.limit || 30)));
    if (options.userId) {
      return db.prepare(`SELECT r.*,
        (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_count,
        (SELECT COALESCE(AVG(rating),0) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_avg,
        (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id AND x.rating >= 4) AS positive_count
        FROM karma_reactions r WHERE r.user_id = ? ORDER BY r.created_at DESC LIMIT ?`)
        .all(options.userId, limit);
    }
    if (options.status) {
      return db.prepare(`SELECT r.*,
        (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_count,
        (SELECT COALESCE(AVG(rating),0) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_avg,
        (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id AND x.rating >= 4) AS positive_count
        FROM karma_reactions r WHERE r.status = ? ORDER BY r.created_at DESC LIMIT ?`)
        .all(options.status, limit);
    }
    return db.prepare(`SELECT r.id, r.url, r.platform, r.title, r.note, r.created_at, r.featured_at,
      (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_count,
      (SELECT COALESCE(AVG(rating),0) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id) AS rating_avg,
      (SELECT COUNT(*) FROM karma_reaction_ratings x WHERE x.reaction_id=r.id AND x.rating >= 4) AS positive_count
      FROM karma_reactions r WHERE r.status = 'approved' ORDER BY positive_count DESC, r.created_at DESC LIMIT ?`)
      .all(limit);
  }

  function rateReaction(reactionId: string, userId: string, rating: number) {
    if (!userId) throw Object.assign(new Error('autenticação necessária'), { code: 401 });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw Object.assign(new Error('avaliação deve ser de 1 a 5'), { code: 400 });
    const tx = db.transaction(() => {
      const reaction = db.prepare('SELECT user_id, status FROM karma_reactions WHERE id = ?').get(reactionId) as
        { user_id: string; status: string } | undefined;
      if (!reaction || reaction.status !== 'approved') throw Object.assign(new Error('reação não encontrada'), { code: 404 });
      if (reaction.user_id === userId) throw Object.assign(new Error('você não pode avaliar sua própria reação'), { code: 403 });
      db.prepare(`INSERT INTO karma_reaction_ratings (reaction_id, user_id, rating, created_at)
        VALUES (?, ?, ?, ?) ON CONFLICT(reaction_id, user_id)
        DO UPDATE SET rating=excluded.rating, created_at=excluded.created_at`)
        .run(reactionId, userId, rating, now());
      const positive = (db.prepare('SELECT COUNT(*) AS n FROM karma_reaction_ratings WHERE reaction_id = ? AND rating >= 4')
        .get(reactionId) as { n: number }).n;
      if (positive >= 5) award({ userId: reaction.user_id, eventType: 'reaction_positive_5', sourceId: reactionId, eventKey: 'reaction:' + reactionId + ':positive-5', metadata: { evidenceRef: 'reaction:' + reactionId, verificationMethod: 'community_rating_threshold', evidence: { positiveRatings: positive, threshold: 5 } } });
      if (positive >= 10) award({ userId: reaction.user_id, eventType: 'reaction_positive_10', sourceId: reactionId, eventKey: 'reaction:' + reactionId + ':positive-10', metadata: { evidenceRef: 'reaction:' + reactionId, verificationMethod: 'community_rating_threshold', evidence: { positiveRatings: positive, threshold: 10 } } });
      return {
        rating,
        ratingCount: (db.prepare('SELECT COUNT(*) AS n FROM karma_reaction_ratings WHERE reaction_id = ?').get(reactionId) as { n: number }).n,
        positiveCount: positive
      };
    });
    return tx();
  }

  function reviewReaction(reactionId: string, reviewerId: string, approve: boolean, note = '', featured = false) {
    const tx = db.transaction(() => {
      const reaction = db.prepare('SELECT * FROM karma_reactions WHERE id = ?').get(reactionId) as
        { id: string; user_id: string; status: string; url: string } | undefined;
      if (!reaction) throw Object.assign(new Error('reação não encontrada'), { code: 404 });
      if (reaction.status !== 'pending') throw Object.assign(new Error('reação já foi analisada'), { code: 409 });
      db.prepare(`UPDATE karma_reactions SET status=?, reviewed_at=?, reviewed_by=?, review_note=? WHERE id=?`)
        .run(approve ? 'approved' : 'rejected', now(), reviewerId, String(note).slice(0, 500), reactionId);
      if (approve) award({ userId: reaction.user_id, eventType: 'reaction_discovery_approved', sourceId: reactionId, eventKey: 'reaction:' + reactionId + ':approved', metadata: { evidenceRef: 'reaction:' + reactionId, verificationMethod: 'admin_review', verifiedBy: reviewerId, evidence: { reactionId, url: reaction.url, reviewNote: String(note).slice(0,500) } } });
      if (approve && featured) {
        db.prepare('UPDATE karma_reactions SET featured_at=? WHERE id=?').run(now(), reactionId);
        award({ userId: reaction.user_id, eventType: 'reaction_featured', sourceId: reactionId, eventKey: 'reaction:' + reactionId + ':featured', metadata: { evidenceRef: 'reaction:' + reactionId, verificationMethod: 'admin_featured', verifiedBy: reviewerId, evidence: { reactionId, reviewNote: String(note).slice(0,500) } } });
      }
      return db.prepare('SELECT id, status, reviewed_at, review_note, featured_at FROM karma_reactions WHERE id=?').get(reactionId);
    });
    return tx();
  }

  function featureReaction(reactionId: string, reviewerId = 'system') {
    const tx = db.transaction(() => {
      const reaction = db.prepare("SELECT id, user_id, status, featured_at FROM karma_reactions WHERE id=?").get(reactionId) as
        { id: string; user_id: string; status: string; featured_at: string | null } | undefined;
      if (!reaction || reaction.status !== 'approved') throw Object.assign(new Error('reação aprovada não encontrada'), { code: 404 });
      if (reaction.featured_at) return { featured: false };
      db.prepare('UPDATE karma_reactions SET featured_at=? WHERE id=?').run(now(), reactionId);
      award({ userId: reaction.user_id, eventType: 'reaction_featured', sourceId: reactionId, eventKey: 'reaction:' + reactionId + ':featured', metadata: { evidenceRef: 'reaction:' + reactionId, verificationMethod: 'admin_featured', verifiedBy: reviewerId, evidence: { reactionId } } });
      return { featured: true };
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
    const recent = listHistory(userId, 50, 0);
    const pending = db.prepare(`SELECT
      (SELECT COUNT(*) FROM karma_claims WHERE user_id = ? AND status = 'pending') +
      (SELECT COUNT(*) FROM karma_reactions WHERE user_id = ? AND status = 'pending') AS count`)
      .get(userId, userId) as { count: number };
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

  return { rules, submitClaim, award, reviewClaim, userSummary, listClaims, listHistory, reverseAward, attributeReferral, submitReaction, listReactions, rateReaction, reviewReaction, featureReaction };
}
