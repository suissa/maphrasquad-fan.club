/**
 * Sessão no app: entrar, sair e publicar um post.
 *
 * Sem sessão o app consegue curtir, favoritar e navegar (identidade anônima por
 * `visitorId`). Mas **todos** os posts da timeline exigem sessão — `GET
 * /api/timeline/feed` responde 401 para anônimo (confirmado contra a :8118) —,
 * então esta é a porta de entrada para escrever e ver a timeline pessoal.
 *
 * A sessão é o cookie `maphra_session` (httpOnly) definido pela API no login:
 * o front nunca lê o cookie, só usa `credentials: 'same-origin'`.
 */
import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import { PageLoader } from './PageLoader.js';

export interface SessionUser {
  readonly id: string;
  readonly name: string;
  readonly nick: string | null;
  readonly role: string;
}

export function useSession(): {
  readonly user: SessionUser | null;
  readonly loading: boolean;
  readonly login: (email: string, password: string) => Promise<string | null>;
  readonly logout: () => Promise<void>;
} {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const result = await api.authMe();
    if (result.ok) {
      const payload: unknown = result.value;
      const candidato =
        typeof payload === 'object' && payload !== null
          ? (payload as { user?: unknown }).user
          : undefined;
      if (typeof candidato === 'object' && candidato !== null) {
        const record = candidato as Record<string, unknown>;
        if (typeof record['id'] === 'string' && typeof record['name'] === 'string') {
          setUser({
            id: record['id'],
            name: record['name'],
            nick: typeof record['nick'] === 'string' ? record['nick'] : null,
            role: typeof record['role'] === 'string' ? record['role'] : 'visitor',
          });
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(async (email: string, password: string): Promise<string | null> => {
    const result = await api.login({ email, password });
    if (!result.ok) {
      return result.error.status === 401 ? 'e-mail ou senha inválidos' : result.error.message;
    }
    await refresh();
    return null;
  }, [refresh]);

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, []);

  return { user, loading, login, logout };
}

export interface SessionBoxProps {
  readonly onLogged?: () => void;
  readonly compact?: boolean;
}

/** Formulário de entrada/saída e de publicação de post. */
export function SessionBox({ onLogged, compact = false }: SessionBoxProps): React.ReactElement {
  const atual = useLang();
  const en = atual === 'en';
  const { user, loading, login, logout } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const [texto, setTexto] = useState('');
  const [visibilidade, setVisibilidade] = useState<'public' | 'friends' | 'private'>('public');
  const [aviso, setAviso] = useState<string | null>(null);

  if (loading) return <PageLoader />;

  if (user === null) {
    return (
      <form
        className="session"
        data-session="login"
        onSubmit={(event) => {
          event.preventDefault();
          setErro(null);
          setEnviando(true);
          void login(email, password).then((falha) => {
            setEnviando(false);
            setErro(falha);
            if (falha === null) {
              setEmail('');
              setPassword('');
              onLogged?.();
            }
          });
        }}
      >
        <label>
          {en ? 'Email' : 'E-mail'}
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          {en ? 'Password' : 'Senha'}
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button type="submit" disabled={enviando}>
          {enviando ? (en ? 'Signing in…' : 'Entrando…') : en ? 'Sign in' : 'Entrar'}
        </button>
        {erro === null ? null : (
          <p className="session__erro" role="alert">
            {erro}
          </p>
        )}
      </form>
    );
  }

  return (
    <section className="session" data-session="logged">
      <p className="session__user">
        {en ? 'Session of' : 'Sessão de'} <strong>{user.name}</strong>
        {compact ? null : (
          <>
            {' '}
            <button type="button" onClick={() => void logout()}>
              {en ? 'Sign out' : 'Sair'}
            </button>
          </>
        )}
      </p>

      <form
        className="session__post"
        onSubmit={(event) => {
          event.preventDefault();
          const corpo = texto.trim();
          if (corpo.length === 0) return;
          setAviso(null);
          setEnviando(true);
          void api.postTimeline({ body: corpo, visibility: visibilidade }).then((result) => {
            setEnviando(false);
            if (result.ok) {
              setTexto('');
              setAviso(en ? 'post published' : 'post publicado');
              onLogged?.();
              return;
            }
            setAviso(result.error.message);
          });
        }}
      >
        <label>
          {en ? 'Post' : 'Publicar'}
          <textarea
            value={texto}
            onChange={(event) => setTexto(event.target.value)}
            rows={3}
            placeholder={en ? 'Write your post (#hashtags work)' : 'Escreva seu post (#hashtags funcionam)'}
            maxLength={2000}
          />
        </label>
        <label>
          {en ? 'Visibility' : 'Visibilidade'}
          <select value={visibilidade} onChange={(event) => setVisibilidade(event.target.value as 'public' | 'friends' | 'private')}>
            <option value="public">{en ? 'Public' : 'Público'}</option>
            <option value="friends">{en ? 'Friends only' : 'Somente amigos'}</option>
            <option value="private">{en ? 'Only me' : 'Só eu'}</option>
          </select>
        </label>
        <button type="submit" disabled={enviando || texto.trim().length === 0}>
          {enviando ? (en ? 'Posting…' : 'Publicando…') : en ? 'Post' : 'Publicar'}
        </button>
      </form>

      {aviso === null ? null : (
        <p className="session__aviso" role="status">
          {aviso}
        </p>
      )}
    </section>
  );
}
