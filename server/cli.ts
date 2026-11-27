/**
 * maphrasquad-br — CLI da API (TypeScript)
 *
 *   npm run cli -- <comando> [opcoes]
 *
 * Comandos (leem o SQLite direto):
 *   stats [--days N]              resumo dos dados
 *   users                         lista de contas
 *   events [--type t] [--days n]  eventos recentes
 *   export [--days n]             CSV dos eventos
 *   create-admin --email X --senha Y [--nome Z]
 *   reset-password --email X --senha Y
 *   promote --email X             vira admin
 *   demote --email X              volta a visitante
 *
 * Comandos (falam com a API HTTP):
 *   api stats --email X --senha Y [--url http://localhost:8338]
 *   api users|events --email X --senha Y [--url ...]
 */
import { countBy, countRows, dbI, listEvents, listUsers } from './db.js';
import { createUser, findUserByEmail, findUserById, setPassword, setRole } from './auth.js';
import type { NamedCountRow } from './types.js';

const args = process.argv.slice(2);
const cmd = args[0] || 'stats';

function opt(name: string, fallback?: string): string | undefined {
  const i = args.indexOf('--' + name);
  if (i >= 0 && args[i + 1] && !args[i + 1].startsWith('--')) return args[i + 1];
  return fallback;
}
function numOpt(name: string): number | null {
  const v = opt(name);
  const n = v ? Number(v) : NaN;
  return isNaN(n) ? null : n;
}

function table(rows: Array<Record<string, unknown>>, cols: string[]): void {
  if (!rows.length) { console.log('(vazio)'); return; }
  const widths = cols.map((c) => Math.max(c.length, ...rows.map((r) => String(r[c] ?? '').length)));
  const line = (cells: string[]) => cells.map((c, i) => c.padEnd(widths[i])).join('  ');
  console.log(line(cols));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  rows.forEach((r) => console.log(line(cols.map((c) => String(r[c] ?? '')))));
}

function cmdStats(): void {
  const days = numOpt('days');
  console.log('=== INTERACOES (data/interactions.db) ===');
  console.log('eventos: ' + countRows('SELECT COUNT(*) AS n FROM events') +
    ' | visitantes: ' + countRows('SELECT COUNT(*) AS n FROM visitors') +
    ' | contas: ' + countRows('SELECT COUNT(*) AS n FROM users') +
    ' | sessoes: ' + countRows('SELECT COUNT(*) AS n FROM sessions') +
    ' | 24h: ' + countRows("SELECT COUNT(*) AS n FROM events WHERE ts >= datetime('now','-1 day')"));
  console.log('');
  const byType = countBy('SELECT type, COUNT(*) AS n FROM events GROUP BY type ORDER BY n DESC');
  table(byType as unknown as Array<Record<string, unknown>>, ['type', 'n']);
  const pages = countBy("SELECT page, COUNT(*) AS n FROM events WHERE type='pageview' GROUP BY page ORDER BY n DESC LIMIT 15");
  console.log('');
  console.log('paginas:');
  table(pages as unknown as Array<Record<string, unknown>>, ['page', 'n']);
  const searches = countBy("SELECT target, COUNT(*) AS n FROM events WHERE type='search' GROUP BY target ORDER BY n DESC LIMIT 15");
  console.log('');
  console.log('buscas:');
  table(searches as unknown as Array<Record<string, unknown>>, ['target', 'n']);
  const plays = countBy("SELECT target, COUNT(*) AS n FROM events WHERE type='play' GROUP BY target ORDER BY n DESC LIMIT 15");
  console.log('');
  console.log('plays:');
  table(plays as unknown as Array<Record<string, unknown>>, ['target', 'n']);
  if (days) {
    console.log('');
    console.log('ultimos ' + days + ' dia(s):');
    const ev = listEvents({ days, limit: 30 });
    table(ev.map((e) => ({ ts: e.ts, type: e.type, page: e.page ?? '', target: e.target ?? '' })), ['ts', 'type', 'page', 'target']);
  }
}

function cmdUsers(): void {
  const users = listUsers();
  table(users.map((u) => ({
    email: u.email,
    nome: u.name ?? '',
    papel: u.role,
    ativo: u.active ? 'sim' : 'nao',
    eventos: u.events,
    criado: u.created_at
  })), ['email', 'nome', 'papel', 'ativo', 'eventos', 'criado']);
}

function cmdEvents(): void {
  const rows = listEvents({
    type: opt('type') || null,
    days: numOpt('days'),
    limit: numOpt('limit') || 50
  });
  table(rows.map((e) => ({
    ts: e.ts, type: e.type, page: e.page ?? '', target: e.target ?? '',
    user: e.user_id ? e.user_id.slice(0, 8) : (e.visitor_id || '').slice(0, 8)
  })), ['ts', 'type', 'page', 'target', 'user']);
}

function cmdExport(): void {
  const rows = listEvents({ type: opt('type') || null, days: numOpt('days'), limit: 500 });
  console.log('ts,type,page,target,visitor_id,user_id');
  rows.forEach((r) => {
    console.log([r.ts, r.type, r.page, r.target, r.visitor_id, r.user_id]
      .map((v) => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(','));
  });
}

function cmdCreateAdmin(): void {
  const email = opt('email');
  const senha = opt('senha');
  if (!email || !senha) {
    console.error('uso: create-admin --email X --senha Y [--nome Z]');
    process.exit(1);
  }
  const user = createUser(email, senha, opt('nome', '') || '', 'admin');
  console.log('admin criado: ' + user.email + ' (' + user.id + ')');
}

function cmdResetPassword(): void {
  const email = opt('email');
  const senha = opt('senha');
  if (!email || !senha) { console.error('uso: reset-password --email X --senha Y'); process.exit(1); }
  const user = findUserByEmail(email);
  if (!user) { console.error('usuario nao encontrado: ' + email); process.exit(1); }
  setPassword(user.id, senha);
  console.log('senha trocada para ' + email + ' (sessoes encerradas)');
}

function cmdRole(role: 'admin' | 'visitor'): void {
  const email = opt('email');
  if (!email) { console.error('uso: promote|demote --email X'); process.exit(1); }
  const user = findUserByEmail(email);
  if (!user) { console.error('usuario nao encontrado: ' + email); process.exit(1); }
  setRole(user.id, role);
  console.log(email + ' agora e ' + role);
}

async function cmdApi(): Promise<void> {
  const what = args[1] || 'stats';
  const url = (opt('url') || 'http://localhost:8338').replace(/\/$/, '');
  const email = opt('email');
  const senha = opt('senha');
  if (!email || !senha) { console.error('uso: api ' + what + ' --email X --senha Y [--url ...]'); process.exit(1); }

  const login = await fetch(url + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: senha })
  });
  if (!login.ok) {
    console.error('login falhou: ' + login.status + ' ' + (await login.text()));
    process.exit(1);
  }
  const cookie = (login.headers.get('set-cookie') || '').split(';')[0];
  const me = await (await fetch(url + '/api/auth/me', { headers: { cookie } })).json() as { user?: { role: string } };
  if (!me.user || me.user.role !== 'admin') { console.error('conta sem acesso admin'); process.exit(1); }

  let path = url + '/api/admin/' + what;
  if (what === 'events') {
    const q = new URLSearchParams();
    const days = numOpt('days');
    if (days) q.set('days', String(days));
    const type = opt('type');
    if (type) q.set('type', type);
    q.set('limit', String(numOpt('limit') || 50));
    path += '?' + q.toString();
  }
  const res = await fetch(path, { headers: { cookie } });
  const text = await res.text();
  try {
    console.log(JSON.stringify(JSON.parse(text), null, 2));
  } catch {
    console.log(text);
  }
}

async function main(): Promise<void> {
  switch (cmd) {
    case 'stats': cmdStats(); break;
    case 'users': cmdUsers(); break;
    case 'events': cmdEvents(); break;
    case 'export': cmdExport(); break;
    case 'create-admin': cmdCreateAdmin(); break;
    case 'reset-password': cmdResetPassword(); break;
    case 'promote': cmdRole('admin'); break;
    case 'demote': cmdRole('visitor'); break;
    case 'api': await cmdApi(); break;
    default:
      console.error('comando desconhecido: ' + cmd);
      console.error('use: stats | users | events | export | create-admin | reset-password | promote | demote | api');
      process.exit(1);
  }
  void dbI;
}

main().catch((err) => {
  console.error('erro: ' + ((err as Error)?.message || err));
  process.exit(1);
});
