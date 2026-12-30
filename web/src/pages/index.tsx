/**
 * Paginas do front em React que o gerador estatico tambem escreve.
 *
 * Cada componente monta a mesma informacao que a versao estatica, para o site
 * funcionar nos dois mundos: HTML gerado (SEO) e app interativa (votos,
 * galeria, navegacao).
 *
 * Conteudo editorial (biografia, manifesto, galeria, textos PT/EN) vem da
 * ponte `content.json`, extraido do HTML antigo — nao e reescrito a mao.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { GalleryAlbum, GalleryPhoto, SiteContent } from '../types/content.js';
import type { SiteCatalog } from '../types/domain.js';
import { compact } from '../lib/format.js';
import { esc } from '../lib/escape.js';
import { coverPath } from '../lib/coverUrl.js';
import { formatNumber, t, useLang } from '../lib/i18n.js';
import { localizeHref } from '../lib/i18n-routes.js';
import { HeartLike } from '../components/HeartLike.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { CoversCarousel } from '../components/CoversCarousel.js';
import { CoverFlow, MAPHRA_VIDEOS, type CoverFlowVideoInput } from '../components/CoverFlow.js';
import { translate } from '../features/content.js';
import { useContentReady } from '../features/contentStatus.js';

/* ------------------------------- comuns ---------------------------------- */

function RichText({ html }: { html: string }): React.ReactElement {
  // conteudo ja veio sanitizado do build antigo (texto + tags simples)
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function Empty({ message }: { message: string }): React.ReactElement {
  return <p className="empty">{message}</p>;
}

/**
 * Esqueleto enquanto `data/content.json` (~109 KB) nao chega.
 *
 * Antes disto a tela abria com o texto de erro "rode `npm run content`", que e
 * falso: o conteudo existe, so ainda esta no caminho. O esqueleto tambem evita
 * que o layout pule quando o texto real entra no lugar.
 */
function ContentLoading(): React.ReactElement {
  const atual = useLang();
  return (
    <div className="content-loading" role="status" aria-busy="true" aria-live="polite" data-content-loading="true">
      <span className="content-loading__label">
        {atual === 'en' ? 'Loading content…' : 'Carregando conteúdo…'}
      </span>
      <span className="content-loading__bar" aria-hidden="true" />
      <span className="content-loading__bar content-loading__bar--media" aria-hidden="true" />
      <span className="content-loading__bar content-loading__bar--curta" aria-hidden="true" />
    </div>
  );
}

/** Vazio de verdade so depois do carregamento; antes disso, esqueleto. */
function MissingContent({ ready, message }: { ready: boolean; message: string }): React.ReactElement {
  return ready ? <Empty message={message} /> : <ContentLoading />;
}

/* ------------------------------ BIOGRAFIA -------------------------------- */

export function BiographyPage({ content }: { content: SiteContent }): React.ReactElement {
  const atual = useLang();
  const ready = useContentReady();
  const bio = content.biography;
  if (bio === null) {
    return (
      <MissingContent
        ready={ready}
        message={atual === 'en' ? 'Biography unavailable — run `npm run content`.' : 'Biografia indisponível — rode `npm run content`.'}
      />
    );
  }

  /**
   * Texto da biografia no idioma ativo.
   *
   * O conteudo extraido do HTML antigo e so portugues; o dicionario `i18n` do
   * `content.json` ja traz as mesmas 57 chaves `bio.*` em pt e en. Sem isto a
   * tela ficava em PT mesmo com o site em ingles (padrao).
   * `{n}`, `{views}` e `{rx}` sao substituidos pelos numeros do momento.
   */
  const tr = (key: string, fallback: string, vars?: Readonly<Record<string, string>>): string => {
    const bruto = translate(content, key, atual, fallback);
    if (vars === undefined) return bruto;
    return bruto.replace(/\{(\w+)\}/g, (trecho, nome: string) => vars[nome] ?? trecho);
  };
  const semDigitos = (valor: string): number => Number(valor.replace(/[^0-9]/g, ''));
  const numeros = {
    n: formatNumber(semDigitos(bio.stats[0]?.value ?? '0'), atual),
    views: formatNumber(semDigitos(bio.stats[1]?.value ?? '0'), atual),
    rx: formatNumber(semDigitos(bio.stats[2]?.value ?? '0'), atual),
  };
  /** Chaves de cada marco da linha do tempo, na ordem do HTML antigo. */
  const CHAVES_DO_MARCO: Readonly<Record<string, readonly string[]>> = {
    patamar: ['bio.milestone.title', 'bio.milestone.p1', 'bio.milestone.p2'],
    'kill-or-be-killed': ['bio.jutes.title', 'bio.jutes.p1', 'bio.jutes.p2'],
    'chapter-1': ['bio.last.title', 'bio.last.p1', 'bio.last.p2'],
  };
  const CHAVES_DA_WIKI = [
    'bio.wiki.intro',
    'bio.wiki.hist1',
    'bio.wiki.hist2',
    'bio.wiki.hist3',
    'bio.wiki.hist4',
    'bio.wiki.hist5',
  ];
  const CHAVES_DOS_NUMEROS = ['hero.stat.covers', 'hero.stat.views', 'hero.stat.reactions'];

  return (
    <article className="bio">
      {/*
       * Hero da biografia com os MESMOS componentes da home (`hero__stats-wrap`
       * + `hero__stats hero__stats--glued` + `.stat`), para as duas telas terem
       * a mesma linha de números. O nome usa a fonte da marca (MaphraSquad) e
       * entra maior que o resto da tipografia.
       */}
      <header className="bio__hero">
        <p className="bio__eyebrow fade-up">{tr('bio.eyebrow', bio.eyebrow)}</p>
        <h1 className="bio__title fade-up">{bio.title}</h1>
        <p className="hero__rule fade-up" />
        <p className="bio__lead fade-up">
          <RichText html={tr('bio.lead', bio.lead)} />
        </p>
        <div className="hero__stats-wrap">
          <div className="hero__stats bio__stats hero__stats--glued fade-up">
            {bio.stats.map((stat, posicao) => {
              const digits = stat.value.replace(/[^0-9]/g, '');
              const isPureInt = /^[0-9.,\s]+$/.test(stat.value.trim()) && digits.length > 0;
              const parsed = isPureInt ? Number(digits) : Number.NaN;
              return (
                <div className="stat" key={stat.value}>
                  {Number.isFinite(parsed) ? <CountUpNumber as="b" value={parsed} /> : <b>{stat.value}</b>}
                  <span>{tr(CHAVES_DOS_NUMEROS[posicao] ?? '', stat.label)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </header>
      <div className="bio__body">

      {bio.timeline.map((entry) => {
        const chaves = CHAVES_DO_MARCO[entry.id];
        return (
        <section key={entry.id} id={entry.id} className="bio__card bio__card--milestone reveal">
          <h2>{tr(chaves?.[0] ?? '', entry.title)}</h2>
          {entry.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <RichText html={tr(chaves?.[index + 1] ?? '', paragraph, numeros)} />
            </p>
          ))}
          {entry.href !== null && entry.href !== undefined ? (
            <a href={entry.href} rel="noopener">
              {atual === 'en' ? 'View source' : 'Ver fonte'}
            </a>
          ) : null}
        </section>
        );
      })}

      <section className="bio__card bio__wiki reveal">
        <div className="bio__wiki-head">
          <h2 className="bio__h2">{tr('bio.wiki.title', bio.wiki.title)}</h2>
          <span className="bio__tag">{atual === 'en' ? 'Wikipedia' : 'Wikipédia'}</span>
        </div>
        {bio.wiki.paragraphs.map((paragraph, index) => (
          <p key={index}>
            <RichText html={tr(CHAVES_DA_WIKI[index] ?? '', paragraph)} />
          </p>
        ))}
        {bio.wiki.discography.length > 0 ? (
          <>
            <h3>{tr('bio.wiki.discTitle', 'Discografia')}</h3>
            <ul>
              {bio.wiki.discography.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
        {bio.wiki.externalLinks.length > 0 ? (
          <>
            <h3>{tr('bio.wiki.extTitle', 'Links externos')}</h3>
            <ul>
              {bio.wiki.externalLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href ?? '#'} rel="noopener">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      {bio.references.length > 0 ? (
        <section className="bio__card reveal" id="referencias">
          <h2 className="bio__h2">{tr('bio.refs.title', 'Referências')}</h2>
          <ol>
            {bio.references.map((reference, index) => (
              <li key={index}>
                {reference.href !== null ? (
                  <a href={reference.href} rel="noopener">
                    {reference.text}
                  </a>
                ) : (
                  reference.text
                )}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      </div>
    </article>
  );
}

/* -------------------------------- VISÃO ---------------------------------- */

export function VisionPage({ content }: { content: SiteContent }): React.ReactElement {
  const atual = useLang();
  const ready = useContentReady();
  const vision = content.vision;
  if (vision === null) {
    return (
      <MissingContent
        ready={ready}
        message={atual === 'en' ? 'Manifesto unavailable — run `npm run content`.' : 'Manifesto indisponível — rode `npm run content`.'}
      />
    );
  }

  return (
    <article className="vision">
      <h1 className="vision__title fade-up">{atual === 'en' ? 'My vision' : vision.title}</h1>
      {vision.blocks.map((block, index) => (
        <section key={index} className="vision__block reveal">
          {block.title.length > 0 ? <h2 className="vision__h2">{block.title}</h2> : null}
          {block.paragraphs.map((paragraph, position) => (
            <p key={position}>
              <RichText html={paragraph} />
            </p>
          ))}
        </section>
      ))}
      {vision.quotes.map((quote, index) => (
        <blockquote key={index}>
          <RichText html={quote} />
        </blockquote>
      ))}
    </article>
  );
}

/* ------------------------------- CALALOGO -------------------------------- */

export function CoversPage({ catalog }: { catalog: SiteCatalog }): React.ReactElement {
  const atual = useLang();
  // Markup copiado do `dist/index.html` gerado: o CSS posiciona `hero` e
  // `carousel` como filhos DIRETOS de `main.index` (flex column). Um wrapper
  // extrar zerava a altura do carrossel e o hero perdia o logo.
  const covers = useMemo(
    () =>
      catalog.songs.map((song) => ({
        id: song.id,
        key: song.key,
        href: coverPath(song),
        title: song.title,
        artist: song.artist,
        song: song.song,
        views: song.views,
        reactions: song.totalReactions,
        texture: `/assets/covers/${song.id}.jpg`,
      })),
    [catalog.songs],
  );
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 768px)').matches
      : false,
  );
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = (): void => setIsMobileLayout(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const coverFlowItems = useMemo<readonly CoverFlowVideoInput[]>(
    () =>
      catalog.songs.length > 0
        ? catalog.songs.map((song) => ({
            url: song.url,
            banda: song.artist,
            musica: song.song,
          }))
        : MAPHRA_VIDEOS,
    [catalog.songs],
  );
  const activeMobileCover = covers[mobileIndex] ?? covers[0];
  const views = catalog.songs.reduce((total, song) => total + song.views, 0);
  const reactions = catalog.songs.reduce((total, song) => total + song.totalReactions, 0);

  return (
    <>
      <div className="home-stage">
      {/*
       * Home sem logo no hero: a marca fica so no cabecalho (o logo do topo).
       * O <h1> semântico descreve o arquivo para leitores de tela e buscadores;
       * as estatisticas sobem e colam no carrossel.
       */}
      <section className="hero hero--compact hero--bare">
        <h1 className="hero__title hero__title--sr">maphrasquad — {t('home.h1Sub', atual)}</h1>
        <div className="hero__stats-wrap">
          <div className="hero__stats hero__stats--glued fade-up">
          <div className="stat">
            <CountUpNumber as="b" value={catalog.songs.length} />
            <span>{t('stats.covers', atual)}</span>
          </div>
          <div className="stat">
            <CountUpNumber as="b" value={views} duration={10} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="stat">
            <CountUpNumber as="b" value={reactions} duration={10} />
            <span>{t('stats.reactions', atual)}</span>
          </div>
          </div>
        </div>
      </section>
      <CoversCarousel covers={covers} />
      {isMobileLayout ? (
      <section className="mobile-home" aria-label={t('nav.home', atual)}>
        <div className="mobile-home__stats">
          <div className="stat mobile-home__stat mobile-home__stat--views">
            <CountUpNumber as="b" value={views} duration={10} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="mobile-home__stats-row">
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={reactions} duration={10} />
              <span>{t('stats.reactions', atual)}</span>
            </div>
          </div>
        </div>
        <div className="mobile-home__carousel">
          <CoverFlow
            items={coverFlowItems}
            cardWidth={340}
            showControls={false}
            onChange={(idx) => setMobileIndex(idx)}
          />
          <p className="mobile-home__swipe-hint">{t('home.mobileSwipeHint', atual)}</p>
        </div>
        <a className="mobile-home__cta" href={activeMobileCover?.href ?? localizeHref('/covers/', atual)}>
          {t('home.mobileCta', atual).replace(
            '{n}',
            formatNumber(activeMobileCover?.reactions ?? reactions, atual),
          )}
        </a>
      </section>
      ) : null}
      </div>
      <HomeEditorial />
    </>
  );
}

function HomeEditorial(): React.ReactElement {
  const atual = useLang();
  const quickLinks = [
    { href: '/biography/', label: t('nav.bio', atual) },
    { href: '/covers/', label: t('nav.covers', atual) },
    { href: '/reactions/', label: t('nav.reactions', atual) },
    { href: '/analysis/', label: t('nav.analysis', atual) },
    { href: '/compilations/', label: t('nav.compilations', atual) },
    { href: '/remixes/', label: t('nav.remixes', atual) },
    { href: '/mashups/', label: t('nav.mashups', atual) },
    { href: '/gallery/', label: t('nav.gallery', atual) },
    { href: '/blog/', label: t('nav.articles', atual) },
    { href: '/forum/', label: t('nav.forum', atual) },
  ];
  return (
    <section className="home-editorial" aria-labelledby="home-editorial-title">
      <div className="home-editorial__inner">
        <h2 id="home-editorial-title" className="home-editorial__title">
          {t('home.editorialTitle', atual)}
        </h2>
        <p className="home-editorial__text">{t('home.editorialP1', atual)}</p>
        <p className="home-editorial__text">{t('home.editorialP2', atual)}</p>
        <nav className="home-editorial__links" aria-label={t('home.editorialLinksTitle', atual)}>
          {quickLinks.map((link) => (
            <a key={link.href} href={localizeHref(link.href, atual)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function DesktopCoverFlowPage({ catalog }: { catalog: SiteCatalog }): React.ReactElement {
  const atual = useLang();
  const [activeIndex, setActiveIndex] = useState(0);
  const covers = useMemo(
    () =>
      catalog.songs.map((song) => ({
        id: song.id,
        key: song.key,
        href: coverPath(song),
        title: song.title,
        artist: song.artist,
        song: song.song,
        views: song.views,
        reactions: song.totalReactions,
        texture: `/assets/covers/${song.id}.jpg`,
      })),
    [catalog.songs],
  );
  const coverFlowItems = useMemo<readonly CoverFlowVideoInput[]>(
    () =>
      catalog.songs.length > 0
        ? catalog.songs.map((song) => ({
            url: song.url,
            banda: song.artist,
            musica: song.song,
          }))
        : MAPHRA_VIDEOS,
    [catalog.songs],
  );
  const activeCover = covers[activeIndex] ?? covers[0];
  const views = catalog.songs.reduce((total, song) => total + song.views, 0);
  const reactions = catalog.songs.reduce((total, song) => total + song.totalReactions, 0);

  return (
    <>
      <section className="hero hero--compact hero--bare">
        <h1 className="hero__title hero__title--sr">maphrasquad</h1>
        <div className="hero__stats-wrap">
          <div className="hero__stats hero__stats--glued fade-up">
            <div className="stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat">
              <CountUpNumber as="b" value={views} duration={10} />
              <span>{t('stats.views', atual)}</span>
            </div>
            <div className="stat">
              <CountUpNumber as="b" value={reactions} duration={10} />
              <span>{t('stats.reactions', atual)}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="desktop-coverflow">
        <CoverFlow
          items={coverFlowItems}
          cardWidth={440}
          onChange={(idx) => setActiveIndex(idx)}
        />
        <a className="carousel__cta" href={activeCover?.href ?? '/covers/'}>
          {t('home.mobileCta', atual).replace(
            '{n}',
            formatNumber(activeCover?.reactions ?? reactions, atual),
          )}{' '}
          →
        </a>
      </div>
      <section className="mobile-home" aria-label={t('nav.home', atual)}>
        <div className="mobile-home__stats">
          <div className="stat mobile-home__stat mobile-home__stat--views">
            <CountUpNumber as="b" value={views} duration={10} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="mobile-home__stats-row">
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={reactions} duration={10} />
              <span>{t('stats.reactions', atual)}</span>
            </div>
          </div>
        </div>
        <div className="mobile-home__carousel">
          <CoverFlow
            items={coverFlowItems}
            cardWidth={340}
            onChange={(idx) => setActiveIndex(idx)}
          />
        </div>
        <a className="mobile-home__cta" href={activeCover?.href ?? '/covers/'}>
          {t('home.mobileCta', atual).replace(
            '{n}',
            formatNumber(activeCover?.reactions ?? reactions, atual),
          )}
        </a>
      </section>
      <HomeEditorial />
    </>
  );
}

/* -------------------------------- GALERIA -------------------------------- */

function FolderIcon({ className }: { className?: string }): React.ReactElement {
  return (
    <svg
      className={className}
      viewBox="0 0 96 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 15C8 10.5817 11.5817 7 16 7H35C38.1 7 40.9 8.75 42.3 11.5L44.6 16H80C84.4183 16 88 19.5817 88 24V63C88 67.4183 84.4183 71 80 71H16C11.5817 71 8 67.4183 8 63V15Z"
        fill="#E5E5E5"
        stroke="#0A0A0A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M14 27C14 24.7909 15.7909 23 18 23H84.5C87.4 23 89.5 25.8 88.7 28.6L80.5 64.6C79.8 67.2 77.5 69 74.8 69H14C10.6863 69 8 66.3137 8 63V33C8 29.6863 10.6863 27 14 27Z"
        fill="#FFFFFF"
        stroke="#0A0A0A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M78 69H14C10.6863 69 8 66.3137 8 63V59C8 62.3137 10.6863 65 14 65H74.5C77.2 65 79.5 63.2 80.2 60.6L87.8 27.5C88.3 28.1 88.6 28.9 88.4 29.8L80.5 64.6C79.8 67.2 77.5 69 74.8 69Z"
        fill="#B5B5B5"
      />
    </svg>
  );
}

export function GalleryPage({
  content,
  albumId = null,
}: {
  content: SiteContent;
  albumId?: string | null;
}): React.ReactElement {
  const atual = useLang();
  const ready = useContentReady();
  const [cmsAlbums, setCmsAlbums] = useState<readonly GalleryAlbum[]>([]);
  const [cmsLoading, setCmsLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    // Bound the request so a slow/unavailable API cannot keep navigation busy.
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    setCmsLoading(true);
    void fetch('/api/gallery/cms', { credentials: 'same-origin', signal: controller.signal })
      .then(async response => response.ok ? await response.json() as { albums?: Array<{id:string;titleEn:string;titlePt:string;description:string|null;descriptionPt:string|null;photos:Array<{id:string;src:string;altEn:string;altPt:string}>}> } : null)
      .then(payload => {
        if (controller.signal.aborted || !payload?.albums) return;
        setCmsAlbums(payload.albums.map(item => ({
          id: item.id, titleEn: item.titleEn, titlePt: item.titlePt, author: null, license: '',
          description: atual === 'en' ? item.description : item.descriptionPt,
          photos: item.photos.map(photo => ({ id: photo.id, src: photo.src, alt: atual === 'en' ? photo.altEn : photo.altPt })),
        })));
      })
      .catch(() => undefined)
      .finally(() => {
        window.clearTimeout(timeout);
        if (!controller.signal.aborted) setCmsLoading(false);
      });
    return () => { window.clearTimeout(timeout); controller.abort(); };
  }, [atual]);
  const baseGallery = content.gallery;
  const gallery = useMemo(() => {
    if (baseGallery === null) {
      if (cmsAlbums.length === 0) return null;
      return {
        title: atual === 'en' ? 'Gallery' : 'Galeria',
        albums: [...cmsAlbums],
        photos: cmsAlbums.flatMap(item => item.photos),
      };
    }
    const cmsByKey = new Map(cmsAlbums.map(item => [item.id.toLowerCase(), item]));
    const existingKeys = new Set(baseGallery.albums.map(item => item.id.toLowerCase()));
    const albums = baseGallery.albums.map(item => {
      const managed = cmsByKey.get(item.id.toLowerCase());
      return managed ? { ...item, photos: [...item.photos, ...managed.photos] } : item;
    });
    return {
      ...baseGallery,
      albums: [...albums, ...cmsAlbums.filter(item => !existingKeys.has(item.id.toLowerCase()))],
      photos: [...baseGallery.photos, ...cmsAlbums.flatMap(item => item.photos)],
    };
  }, [baseGallery, cmsAlbums, atual]);
  const [aberta, setAberta] = useState<string | null>(null);

  const selectedAlbum = useMemo<GalleryAlbum | undefined>(() => {
    if (gallery === null || albumId === null) return undefined;
    const needle = albumId.toLowerCase();
    return gallery.albums.find((item) => item.id === albumId || item.id.toLowerCase() === needle);
  }, [gallery, albumId]);

  useEffect(() => {
    setAberta(null);
  }, [albumId]);

  // Navegação do lightbox segue apenas as fotos da pasta aberta.
  const visiveis = useMemo<readonly GalleryPhoto[]>(
    () => (selectedAlbum === undefined ? [] : selectedAlbum.photos),
    [selectedAlbum],
  );
  const indice = aberta === null ? -1 : visiveis.findIndex((foto) => foto.id === aberta);
  const foto = indice >= 0 ? visiveis[indice] : undefined;

  const andar = useCallback(
    (passo: number) => {
      if (indice < 0 || visiveis.length === 0) return;
      const proximo = (indice + passo + visiveis.length) % visiveis.length;
      const alvo = visiveis[proximo];
      if (alvo !== undefined) setAberta(alvo.id);
    },
    [indice, visiveis],
  );

  useEffect(() => {
    if (foto === undefined) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setAberta(null);
      if (event.key === 'ArrowLeft') andar(-1);
      if (event.key === 'ArrowRight') andar(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [foto, andar]);

  if (gallery === null) {
    return (
      <MissingContent
        ready={ready}
        message={atual === 'en' ? 'Gallery unavailable — run `npm run content`.' : 'Galeria indisponível — rode `npm run content`.'}
      />
    );
  }

  if (albumId === null) {
    const totalPhotos = gallery.albums.reduce((sum, item) => sum + item.photos.length, 0);
    return (
      <article>
        <h1 className="analysis__title fade-up">
          {atual === 'en' ? 'Gallery' : gallery.title} ({totalPhotos})
        </h1>
        <div className="gal-folders">
          {gallery.albums.map((item) => {
            const folderName = atual === 'en' ? item.titleEn ?? item.id : item.titlePt ?? item.id;
            return (
              <a
                key={item.id}
                href={`/gallery/${encodeURIComponent(item.id.toLowerCase())}/`}
                className="gal-folder"
              >
                <FolderIcon className="gal-folder__icon" />
                <span className="gal-folder__name">
                  {folderName} ({item.photos.length})
                </span>
              </a>
            );
          })}
        </div>
      </article>
    );
  }

  if (selectedAlbum === undefined) {
    if (cmsLoading) {
      return <ContentLoading />;
    }
    return (
      <article>
        <a className="gal-back-link" href="/gallery/">
          ← {atual === 'en' ? 'Folders' : 'Pastas'}
        </a>
        <h1 className="analysis__title fade-up">{albumId}</h1>
        <p className="analysis__lead fade-up">
          {atual === 'en' ? 'Folder not found.' : 'Pasta não encontrada.'}
        </p>
      </article>
    );
  }

  const folderTitle = atual === 'en' ? selectedAlbum.titleEn ?? selectedAlbum.id : selectedAlbum.titlePt ?? selectedAlbum.id;

  return (
    <article>
      <a className="gal-back-link" href="/gallery/">
        ← {atual === 'en' ? 'Folders' : 'Pastas'}
      </a>
      <h1 className="analysis__title fade-up">{folderTitle}</h1>

      <section key={selectedAlbum.id}>
        <div className="gal-grid">
          {selectedAlbum.photos.map((picture) => (
            <figure key={picture.id} className="card photo-card" data-photo={picture.id}>
              <button
                type="button"
                className="photo"
                onClick={() => setAberta(picture.id)}
                aria-label={`Ampliar ${picture.alt}`}
              >
                <img src={picture.src} alt={picture.alt} loading="lazy" />
              </button>
              <div className="photo-card__bar">
                <HeartLike scope="gallery" target={picture.id} label={picture.alt} size={34} />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {foto !== undefined ? (
        <div className="gal-lightbox lightbox" role="dialog" aria-modal="true" onClick={() => setAberta(null)}>
          <button type="button" className="gal-lb__close lightbox__close" onClick={() => setAberta(null)} aria-label="Fechar">
            ×
          </button>
          <button
            type="button"
            className="gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev"
            aria-label="Foto anterior"
            data-prev
            onClick={(event) => {
              event.stopPropagation();
              andar(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next"
            aria-label={atual === 'en' ? 'Next photo' : 'Próxima foto'}
            data-next
            onClick={(event) => {
              event.stopPropagation();
              andar(1);
            }}
          >
            ›
          </button>
          <img src={foto.src} alt={foto.alt} onClick={(event) => event.stopPropagation()} />
          <p className="lightbox__count" aria-live="polite">
            {indice + 1} de {visiveis.length}
          </p>
          <div className="lightbox__bar" onClick={(event) => event.stopPropagation()}>
            <HeartLike scope="gallery" target={foto.id} label={foto.alt} size={38} />
          </div>
        </div>
      ) : null}
    </article>
  );
}

/* ------------------------- ANALISES E SUGESTOES -------------------------- */

export function AnalysesPage({ content }: { content: SiteContent }): React.ReactElement {
  const atual = useLang();
  const ready = useContentReady();
  const groups = content.analysis;
  if (groups.length === 0) {
    return <MissingContent ready={ready} message={atual === 'en' ? 'No analyses found.' : 'Nenhuma análise encontrada.'} />;
  }

  return (
    <article className="analysis">
      <h1 className="analysis__title fade-up">{atual === 'en' ? 'Vocal analyses' : 'Análises vocais'}</h1>
      <p className="analysis__lead fade-up">
        <CountUpNumber value={groups.reduce((total, group) => total + group.entries.length, 0)} />{' '}
        {atual === 'en' ? "videos analysing MAPHRA's voice." : 'vídeos de análise da voz da MAPHRA.'}
      </p>
      {groups.map((group) => (
        <section key={group.songKey} className="analysis-group reveal">
          <h2 className="analysis-group__title">{group.entries[0]?.songKey ?? group.songKey}</h2>
          <ul>
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <a href={`/analysis/${entry.id}/`}>{entry.title}</a> <span className="meta">— {entry.channel}, <CountUpNumber value={entry.views} formattingFn={compact} /> views</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}

export function SuggestionsPage({ content }: { content: SiteContent }): React.ReactElement {
  const atual = useLang();
  const ready = useContentReady();
  const items = content.suggestions;
  if (items.length === 0) {
    return <MissingContent ready={ready} message={atual === 'en' ? 'No suggestions found.' : 'Nenhuma sugestão encontrada.'} />;
  }

  return (
    <article className="suggestions">
      <h1 className="analysis__title fade-up">{atual === 'en' ? 'Songs for MAPHRA to cover' : 'Músicas para a MAPHRA cover'}</h1>
      <p className="analysis__lead fade-up">
        <CountUpNumber value={items.length} /> {atual === 'en' ? "songs that match MAPHRA's voice." : 'músicas que combinam com a voz da MAPHRA.'}
      </p>
      <div className="grid">
        {items.map((item) => (
          <article className="sug reveal" key={item.id}>
            <h3>
              <a href={`/suggestions/${item.id}/`}>{item.title}</a>
            </h3>
            <p className="meta">
              {item.artist} · {item.year}
            </p>
            <p>{esc(item.why)}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
