/**
 * maphrasquad — autenticacao (senha + sessao)
 *
 * Senha: scrypt (node:crypto) com salt por usuario. Sem dependencia externa.
 * Sessao: token aleatorio guardado no SQLite e enviado em cookie HttpOnly.
 */
import { randomUUID, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import {
  nowISO, stmtSessionDel, stmtSessionDelUser, stmtSessionGet, stmtSessionPurge, stmtSessionPut,
  stmtUserActive, stmtUserByEmail, stmtUserById, stmtUserByPhone, stmtUserInsert, stmtUserInsert2FA,
  stmtUserLogin, stmtUserPass, stmtUserRole, stmtProfileGet
} from './db.js';
import type { PublicUser, Role, Session, SessionUser, UserRow } from './types.js';

export const COOKIE = 'maphra_session';
export const SESSION_DAYS = 30;

/* ==================== senha ==================== */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(String(password), salt, 64).toString('hex');
  return 'scrypt$' + salt + '$' + hash;
}

export function verifyPassword(password: string, stored: string): boolean {
  try {
    const parts = String(stored || '').split('$');
    if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
    const calc = scryptSync(String(password), parts[1], 64);
    const known = Buffer.from(parts[2], 'hex');
    if (calc.length !== known.length) return false;
    return timingSafeEqual(calc, known);
  } catch {
    return false;
  }
}

export function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

export function validPassword(password: string): boolean {
  const p = String(password || '');
  return p.length >= 6 && p.length <= 200;
}

/* ==================== usuarios ==================== */
export function findUserByEmail(email: string): UserRow | null {
  return (stmtUserByEmail.get(String(email || '').trim()) as UserRow | undefined) || null;
}
export function findUserById(id: string): UserRow | null {
  return (stmtUserById.get(id) as UserRow | undefined) || null;
}

export function createUser(email: string, password: string, name: string, role: Role, country?: string | null): UserRow {
  const mail = String(email || '').trim().toLowerCase();
  if (!validEmail(mail)) throw Object.assign(new Error('e-mail invalido'), { code: 400 });
  if (!validPassword(password)) throw Object.assign(new Error('senha precisa de 6+ caracteres'), { code: 400 });
  if (findUserByEmail(mail)) throw Object.assign(new Error('e-mail ja cadastrado'), { code: 409 });
  const id = randomUUID();
  stmtUserInsert.run(id, mail, String(name || '').trim() || null, String(country || '').trim() || null, role,
    hashPassword(password), nowISO(), null);
  return findUserById(id) as UserRow;
}

/** Telefone em E.164 (so digitos, 10 a 15). */
export function normalizePhone(raw: string): string | null {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  return digits;
}

/** Usuario do fluxo 2FA: identidade e o telefone (sem e-mail nem senha). */
export function createUser2FA(phone: string, name: string, country: string): UserRow {
  const p = normalizePhone(phone);
  if (!p) throw Object.assign(new Error('telefone invalido'), { code: 400 });
  const existing = findUserByPhone(p);
  if (existing) return existing;
  const id = randomUUID();
  stmtUserInsert2FA.run(id, null, p, String(name || '').trim() || null, String(country || '').trim() || null,
    'visitor', nowISO(), null);
  return findUserById(id) as UserRow;
}

export function findUserByPhone(phone: string): UserRow | null {
  const p = normalizePhone(phone);
  if (!p) return null;
  return (stmtUserByPhone.get(p) as UserRow | undefined) || null;
}

export function publicUser(u: UserRow | null): PublicUser | null {
  // country e nick (alias publico) entram no payload do usuario
  if (!u) return null;
  const prof = stmtProfileGet.get(u.id) as { nick: string | null } | undefined;
  return {
    id: u.id,
    email: u.email,
    phone: u.phone,
    name: u.name,
    country: u.country,
    nick: prof?.nick || null,
    role: u.role,
    createdAt: u.created_at,
    lastLogin: u.last_login
  };
}

/* ==================== sessao ==================== */
export function createSession(userId: string, userAgent?: string): { token: string; expires: Date } {
  const token = randomBytes(32).toString('hex');
  const created = new Date();
  const expires = new Date(created.getTime() + SESSION_DAYS * 86400000);
  stmtSessionPut.run(token, userId, created.toISOString(), expires.toISOString(), userAgent ? String(userAgent).slice(0, 300) : null);
  return { token, expires };
}

export function getSession(token: string | undefined): Session | null {
  if (!token) return null;
  const row = stmtSessionGet.get(token) as (SessionUser & { token: string; expires_at: string }) | undefined;
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    stmtSessionDel.run(token);
    return null;
  }
  if (!row.active) return null;
  return {
    token: row.token,
    user: { id: row.id, email: row.email, name: row.name, role: row.role, active: row.active }
  };
}

export function destroySession(token: string | undefined): void {
  if (token) stmtSessionDel.run(token);
}

export function destroyUserSessions(userId: string): void {
  stmtSessionDelUser.run(userId);
}

export function purgeExpiredSessions(): void {
  stmtSessionPurge.run(nowISO());
}

export function touchLogin(userId: string): void {
  stmtUserLogin.run(nowISO(), userId);
}

export function isPanelRole(role: Role): boolean {
  return role === 'admin' || role === 'reviewer';
}

export function setRole(userId: string, role: Role): UserRow | null {
  stmtUserRole.run(role, userId);
  return findUserById(userId);
}

export function setActive(userId: string, active: boolean): UserRow | null {
  stmtUserActive.run(active ? 1 : 0, userId);
  if (!active) destroyUserSessions(userId);
  return findUserById(userId);
}

export function setPassword(userId: string, password: string): void {
  if (!validPassword(password)) throw Object.assign(new Error('senha precisa de 6+ caracteres'), { code: 400 });
  stmtUserPass.run(hashPassword(password), userId);
  destroyUserSessions(userId);
}

/* ==================== cookies ==================== */
export function parseCookies(req: IncomingMessage): Record<string, string> {
  const out: Record<string, string> = {};
  const raw = req.headers.cookie;
  if (!raw) return out;
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k) {
      try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
    }
  }
  return out;
}

export function sessionCookie(token: string, maxAgeSec: number, secure: boolean): string {
  const bits = [
    COOKIE + '=' + encodeURIComponent(token),
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=' + Math.max(0, Math.floor(maxAgeSec || 0))
  ];
  if (secure) bits.push('Secure');
  return bits.join('; ');
}

export function clearCookie(secure: boolean): string {
  return sessionCookie('', 0, secure);
}

/* ==================== limite de tentativas (em memoria) ==================== */
const attempts = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 12;

export function tooManyAttempts(key: string): boolean {
  const now = Date.now();
  const list = (attempts.get(key) || []).filter((t) => now - t < WINDOW_MS);
  attempts.set(key, list);
  return list.length >= MAX_ATTEMPTS;
}

export function registerAttempt(key: string): void {
  const now = Date.now();
  const list = (attempts.get(key) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  attempts.set(key, list);
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
