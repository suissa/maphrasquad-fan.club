/**
 * Acoes do cabecalho: seletor de idioma (com as bandeiras oficiais do site,
 * `brazil-flag.png` e `eua-flag.png`) e (no mobile) o menu hamburger.
 *
 * O idioma usa `lib/i18n.ts` (`useLang` + `setLang`), que atualiza todos os
 * componentes React e dispara `langchange` para o carrossel 3D.
 * O menu hamburger reaproveita as classes `.nav`/`.nav a` do `styles/site.css`.
 */
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactElement } from 'react';
import { setLang, t, useLang, type Lang } from '../lib/i18n.js';
import { toLangPath } from '../lib/i18n-routes.js';
import { useRouter } from '../lib/router.js';
import { useSession } from './SessionBox.js';

export function LangSwitch(): ReactElement {
  const atual = useLang();
  const { path, navigate } = useRouter();
  const ptHref = toLangPath(path, 'pt') ?? '/pt/';
  const enHref = toLangPath(path, 'en') ?? '/';

  const selecionar = (event: ReactMouseEvent<HTMLAnchorElement>, destino: Lang): void => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    setLang(destino);
    const mapped = toLangPath(path, destino);
    if (mapped !== null && mapped !== path) {
      navigate(mapped);
    }
  };

  return (
    <div className="lang-toggle" role="group" aria-label={t('lang.label', atual)}>
      <a
        href={ptHref}
        hrefLang="pt-BR"
        data-lang="pt"
        className={atual === 'pt' ? 'is-active' : undefined}
        aria-current={atual === 'pt' ? 'true' : undefined}
        aria-label="Português"
        title="Português"
        onClick={(event) => selecionar(event, 'pt')}
      >
        <img src="/assets/brazil-flag.png" alt="PT" width={24} height={24} />
      </a>
      <a
        href={enHref}
        hrefLang="en"
        data-lang="en"
        className={atual === 'en' ? 'is-active' : undefined}
        aria-current={atual === 'en' ? 'true' : undefined}
        aria-label="English"
        title="English"
        onClick={(event) => selecionar(event, 'en')}
      >
        <img src="/assets/eua-flag.png" alt="EN" width={24} height={24} />
      </a>
    </div>
  );
}

export interface Links {
  readonly href: string;
  readonly label: string;
}

export interface NavGroup {
  readonly key: string;
  readonly label: string;
  readonly href?: string;
  readonly items?: readonly Links[];
}

export function AccountMenu({ path }: { readonly path: string }): ReactElement {
  const atual = useLang();
  const { user, loading, logout } = useSession();
  const menuRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    menuRef.current?.removeAttribute('open');
  }, [path]);

  useEffect(() => {
    const closeOutside = (event: MouseEvent): void => {
      const target = event.target;
      if (target instanceof Node && menuRef.current?.contains(target) !== true) {
        menuRef.current?.removeAttribute('open');
      }
    };
    const closeEsc = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') menuRef.current?.removeAttribute('open');
    };
    document.addEventListener('click', closeOutside);
    document.addEventListener('keydown', closeEsc);
    return () => {
      document.removeEventListener('click', closeOutside);
      document.removeEventListener('keydown', closeEsc);
    };
  }, []);

  if (loading || user === null) {
    return (
      <a
        href="/account/"
        className={path === '/account/' ? 'nav-account-link is-active' : 'nav-account-link'}
        aria-current={path === '/account/' ? 'page' : undefined}
        aria-label={t('nav.account', atual)}
        title={t('nav.account', atual)}
      >
        {/* Ícone de perfil no lugar do texto "Conta": o rótulo continua no
            aria-label/title, então leitor de tela e hover não perdem nada. */}
        <img className="nav-account-link__icon" src="/assets/profile-icon.png" alt="" width={300} height={300} />
      </a>
    );
  }

  // `/profile/<nick>/` e a rota que o app renderiza (o `RouteView` conhece esse
  // padrao). O menu chegou a apontar para `/u/<nick>/`, que nao existe, e o dono
  // do site caia no "Page not found" ao clicar no proprio perfil.
  const profileHref = user.nick ? `/profile/${encodeURIComponent(user.nick)}/` : '/timeline/';
  const dreamHref = user.nick ? `/profile/${encodeURIComponent(user.nick)}/my-dream/` : '/my-dream/';
  const accountLinks: readonly Links[] = [
    { href: profileHref, label: t('nav.profile', atual) },
    { href: dreamHref, label: t('nav.myDream', atual) },
    { href: '/account/', label: t('nav.myAccount', atual) },
    { href: '/invites/', label: t('nav.invites', atual) },
    { href: '/rankings/', label: t('nav.mySubmissions', atual) },
  ];
  const accountActive = accountLinks.some((item) => path === item.href);

  return (
    <details ref={menuRef} className={accountActive ? 'nav-community nav-account is-active' : 'nav-community nav-account'}>
      <summary>{user.nick ? `@${user.nick}` : t('nav.account', atual)}</summary>
      <div className="nav-community__panel nav-account__panel">
        {accountLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={path === link.href ? 'is-active' : undefined}
            aria-current={path === link.href ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="nav-account__logout"
          onClick={() => {
            menuRef.current?.removeAttribute('open');
            void logout();
          }}
        >
          {t('nav.logout', atual)}
        </button>
      </div>
    </details>
  );
}

export interface MobileMenuProps {
  readonly groups: readonly NavGroup[];
  readonly path: string;
}

/** Hamburguer no mobile: abre uma gaveta com os grupos de navegação. */
export function MobileMenu({ groups, path }: MobileMenuProps): ReactElement {
  const atual = useLang();
  const [aberto, setAberto] = useState(false);
  const painel = useRef<HTMLDivElement | null>(null);

  // fecha ao trocar de rota (o link ja navega pelo href normal)
  useEffect(() => {
    setAberto(false);
  }, [path]);

  // Esc fecha
  useEffect(() => {
    if (!aberto) return undefined;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setAberto(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [aberto]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? t('menu.close', atual) : t('menu.open', atual)}
        onClick={() => setAberto((valor) => !valor)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <div
        id="menu-mobile"
        ref={painel}
        className={aberto ? 'menu-drawer is-open' : 'menu-drawer'}
        hidden={!aberto}
      >
        {/* Só monta o menu mobile quando aberto: evita duplicar toda a arvore de links no HTML/DOM inicial. */}
        {aberto ? (
          <nav className="nav" aria-label="Principal (mobile)">
            {groups.map((group) =>
              group.items && group.items.length > 0 ? (
                <div key={group.key} className="mobile-nav-group">
                  <span className="mobile-nav-group__title">{group.label}</span>
                  {group.items.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={path === link.href ? 'is-active' : undefined}
                      aria-current={path === link.href ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : group.href ? (
                <a
                  key={group.key}
                  href={group.href}
                  className={path === group.href ? 'is-active' : undefined}
                  aria-current={path === group.href ? 'page' : undefined}
                >
                  {group.label}
                </a>
              ) : null,
            )}
          </nav>
        ) : null}
      </div>
    </>
  );
}
