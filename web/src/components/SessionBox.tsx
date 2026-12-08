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

/**
 * `name` é nulo em toda conta criada pelo fluxo novo (WhatsApp → código →
 * passkey): ali não existe e-mail nem nome, só telefone. O tipo reflete isso
 * para que a tela seja obrigada a escolher outro rótulo em vez de imprimir
 * "null".
 */
export interface SessionUser {
  readonly id: string;
  readonly name: string | null;
  readonly nick: string | null;
  readonly phone: string | null;
  readonly role: string;
}

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : '';
}

/** Apelido curto sem arroba: @nick, senão o nome, senão o telefone. */
export function sessionHandle(user: SessionUser): string {
  if (texto(user.nick).length > 0) return texto(user.nick);
  if (texto(user.name).length > 0) return texto(user.name);
  if (texto(user.phone).length > 0) return texto(user.phone);
  return user.id.slice(0, 8);
}

/** Rótulo da sessão: nome, senão @nick, senão telefone, senão um genérico. */
export function sessionLabel(user: SessionUser, en: boolean): string {
  if (texto(user.name).length > 0) return texto(user.name);
  if (texto(user.nick).length > 0) return `@${texto(user.nick)}`;
  if (texto(user.phone).length > 0) return texto(user.phone);
  return en ? 'your account' : 'sua conta';
}

export function useSession(): {
  readonly user: SessionUser | null;
  readonly loading: boolean;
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
        // a única chave que a sessão realmente precisa é o id: `name` chega null
        // nas contas criadas por WhatsApp e não pode derrubar o login
        if (typeof record['id'] === 'string') {
          setUser({
            id: record['id'],
            name: texto(record['name']).length > 0 ? texto(record['name']) : null,
            nick: texto(record['nick']).length > 0 ? texto(record['nick']) : null,
            phone: texto(record['phone']).length > 0 ? texto(record['phone']) : null,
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

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, []);

  return { user, loading, logout };
}

export interface SessionBoxProps {
  readonly onLogged?: () => void;
  readonly compact?: boolean;
}

/** Formulário de entrada/saída e de publicação de post. */
export function SessionBox({ onLogged, compact = false }: SessionBoxProps): React.ReactElement {
  const atual = useLang();
  const en = atual === 'en';
  const { user, loading, logout } = useSession();
  const [enviando, setEnviando] = useState(false);

  const [texto, setTexto] = useState('');
  const [visibilidade, setVisibilidade] = useState<'public' | 'friends' | 'private'>('public');
  const [aviso, setAviso] = useState<string | null>(null);

  if (loading) return <PageLoader />;

  // O site é passwordless (WhatsApp + código + passkey): não existe senha para
  // digitar aqui, então quem não tem sessão recebe o caminho de entrada, não um
  // formulário de e-mail/senha que nunca logaria ninguém.
  if (user === null) {
    return (
      <section className="session" data-session="anon">
        <p className="session__cta">
          {en
            ? 'Sign in without a password: we send a 6-digit code to your WhatsApp.'
            : 'Entre sem senha: mandamos um código de 6 dígitos no seu WhatsApp.'}
        </p>
        <a className="session__entrar" href="/account/" data-session-cta>
          {en ? 'Sign in with WhatsApp' : 'Entrar com WhatsApp'}
        </a>
      </section>
    );
  }

  return (
    <section className="session" data-session="logged">
      <p className="session__user">
        {en ? 'Session of' : 'Sessão de'} <strong>{sessionLabel(user, en)}</strong>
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
