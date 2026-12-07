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
import type { GalleryPhoto, SiteContent } from '../types/content.js';
import type { SiteCatalog } from '../types/domain.js';
import { compact } from '../lib/format.js';
import { esc } from '../lib/escape.js';
import { coverPath } from '../lib/coverUrl.js';
import { formatNumber, t, useLang } from '../lib/i18n.js';
import { HeartLike } from '../components/HeartLike.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { CoversCarousel } from '../components/CoversCarousel.js';
import { CoverFlow, MAPHRA_VIDEOS, type CoverFlowVideoInput } from '../components/CoverFlow.js';
import { useInteractions } from '../features/interactions.js';

/* ------------------------------- comuns ---------------------------------- */

function RichText({ html }: { html: string }): React.ReactElement {
  // conteudo ja veio sanitizado do build antigo (texto + tags simples)
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function Empty({ message }: { message: string }): React.ReactElement {
  return <p className="empty">{message}</p>;
}

/* ------------------------------ BIOGRAFIA -------------------------------- */

export function BiographyPage({ content }: { content: SiteContent }): React.ReactElement {
  const bio = content.biography;
  if (bio === null) return <Empty message="Biografia indisponível — rode `npm run content`." />;

  return (
    <article className="bio">
      <header className="bio__hero">
        <p className="bio__eyebrow fade-up">{bio.eyebrow}</p>
        <h1 className="bio__title fade-up">{bio.title}</h1>
        <p className="hero__rule fade-up" />
        <p className="bio__lead fade-up">
          <RichText html={bio.lead} />
        </p>
        <ul className="bio__stats fade-up">
          {bio.stats.map((stat) => {
            const digits = stat.value.replace(/[^0-9]/g, '');
            const isPureInt = /^[0-9.,\s]+$/.test(stat.value.trim()) && digits.length > 0;
            const parsed = isPureInt ? Number(digits) : Number.NaN;
            return (
              <li className="stat" key={stat.value}>
                {Number.isFinite(parsed) ? <CountUpNumber as="b" value={parsed} /> : <b>{stat.value}</b>}{' '}
                <span>{stat.label}</span>
              </li>
            );
          })}
        </ul>
      </header>
      <div className="bio__body">

      {bio.timeline.map((entry) => (
        <section key={entry.id} id={entry.id} className="bio__card bio__card--milestone reveal">
          <h2>{entry.title}</h2>
          {entry.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <RichText html={paragraph} />
            </p>
          ))}
          {entry.href !== null && entry.href !== undefined ? (
            <a href={entry.href} rel="noopener">
              Ver fonte
            </a>
          ) : null}
        </section>
      ))}

      <section className="bio__card bio__wiki reveal">
        <div className="bio__wiki-head">
          <h2 className="bio__h2">{bio.wiki.title}</h2>
          <span className="bio__tag">Wikipédia</span>
        </div>
        {bio.wiki.paragraphs.map((paragraph, index) => (
          <p key={index}>
            <RichText html={paragraph} />
          </p>
        ))}
        {bio.wiki.discography.length > 0 ? (
          <>
            <h3>Discografia</h3>
            <ul>
              {bio.wiki.discography.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
        {bio.wiki.externalLinks.length > 0 ? (
          <>
            <h3>Links externos</h3>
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
          <h2 className="bio__h2">Referências</h2>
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
  const vision = content.vision;
  if (vision === null) return <Empty message="Manifesto indisponível — rode `npm run content`." />;

  return (
    <article className="vision">
      <h1 className="vision__title fade-up">{vision.title}</h1>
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
      {/*
       * Home: o logo grande do hero aparece a partir de 721px (desktop e tablet)
       * e some no celular, onde o logo da marca ja esta no cabecalho e a tela
       * precisa caber inteira. A barra horizontal (`.hero__rule`) fica fora nos
       * dois casos e o carrossel cola nas estatisticas.
       */}
      <section className="hero hero--compact hero--bare">
        <h1 className="hero__title fade-up">
          <span className="hero__title--sr">maphrasquad</span>
          <picture className="hero__logo">
            <source media="(max-width: 1200px)" srcSet="/assets/logo-mark-thrash-flat.png" />
            <img src="/assets/logo-desktop-thrash-flat.png" alt="maphrasquad" width={1952} height={806} />
          </picture>
        </h1>
        <div className="hero__stats-wrap">
          <div className="hero__stats hero__stats--glued fade-up">
          <div className="stat">
            <CountUpNumber as="b" value={catalog.songs.length} />
            <span>{t('stats.covers', atual)}</span>
          </div>
          <div className="stat">
            <CountUpNumber as="b" value={views} duration={30} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="stat">
            <CountUpNumber as="b" value={reactions} />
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
            <CountUpNumber as="b" value={views} duration={30} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="mobile-home__stats-row">
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={reactions} />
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
        <a className="mobile-home__cta" href={activeMobileCover?.href ?? '/covers/'}>
          {t('home.mobileCta', atual).replace(
            '{n}',
            formatNumber(activeMobileCover?.reactions ?? reactions, atual),
          )}
        </a>
      </section>
      ) : null}
    </>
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
        <h1 className="hero__title fade-up">
          <span className="hero__title--sr">maphrasquad</span>
          <picture className="hero__logo">
            <source media="(max-width: 1200px)" srcSet="/assets/logo-mark-thrash-flat.png" />
            <img src="/assets/logo-desktop-thrash-flat.png" alt="maphrasquad" width={1952} height={806} />
          </picture>
        </h1>
        <div className="hero__stats-wrap">
          <div className="hero__stats hero__stats--glued fade-up">
            <div className="stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat">
              <CountUpNumber as="b" value={views} duration={30} />
              <span>{t('stats.views', atual)}</span>
            </div>
            <div className="stat">
              <CountUpNumber as="b" value={reactions} />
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
            <CountUpNumber as="b" value={views} duration={30} />
            <span>{t('stats.views', atual)}</span>
          </div>
          <div className="mobile-home__stats-row">
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={catalog.songs.length} />
              <span>{t('stats.covers', atual)}</span>
            </div>
            <div className="stat mobile-home__stat">
              <CountUpNumber as="b" value={reactions} />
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
    </>
  );
}

/* -------------------------------- GALERIA -------------------------------- */

/** Nota 1–5 de uma foto: reaproveita `useInteractions` (features/interactions.ts). */
function PhotoRating({
  value,
  media,
  count,
  onRate,
}: {
  value: number;
  media: number;
  count: number;
  onRate: (nota: number) => void;
}): React.ReactElement {
  return (
    <div className="photo__rating" data-rating>
      {[1, 2, 3, 4, 5].map((nota) => (
        <button
          key={nota}
          type="button"
          className="photo__star"
          aria-pressed={value === nota}
          aria-label={`Dar nota ${nota} de 5`}
          data-rate={nota}
          onClick={() => onRate(nota)}
        >
          {value >= nota ? '★' : '☆'}
        </button>
      ))}
      <span className="photo__avg" aria-hidden="true">
        {count > 0 ? `${media.toFixed(1)} (${count})` : ''}
      </span>
    </div>
  );
}

export function GalleryPage({ content }: { content: SiteContent }): React.ReactElement {
  const gallery = content.gallery;
  const [album, setAlbum] = useState<string | null>(null);
  const [aberta, setAberta] = useState<string | null>(null);

  const todasAsFotos = useMemo<readonly GalleryPhoto[]>(
    () => (gallery === null ? [] : gallery.photos),
    [gallery],
  );
  const ids = useMemo(() => todasAsFotos.map((foto) => foto.id), [todasAsFotos]);
  // O coração é o componente `HeartLike` (que cuida do seu próprio estado via API);
  // aqui só precisamos das notas, que compartilham o mesmo store.
  const { ratings, rate } = useInteractions('gallery', ids);

  // Navegação do lightbox segue a lista visível (álbum filtrado), como no antigo.
  // `GalleryPhoto` não carrega o álbum: o vínculo é o array dentro de cada álbum.
  const visiveis = useMemo<readonly GalleryPhoto[]>(
    () =>
      gallery === null
        ? []
        : album === null
          ? gallery.photos
          : (gallery.albums.find((item) => item.id === album)?.photos ?? []),
    [gallery, album],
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

  if (gallery === null) return <Empty message="Galeria indisponível — rode `npm run content`." />;

  const albums = album === null ? gallery.albums : gallery.albums.filter((item) => item.id === album);

  return (
    <article>
      <h1 className="analysis__title fade-up">{gallery.title}</h1>
      <p className="analysis__lead fade-up">
        <CountUpNumber value={gallery.photos.length} /> fotos em <CountUpNumber value={gallery.albums.length} /> álbuns.
      </p>

      <nav className="gal-albums album-tabs" aria-label="Álbuns">
        <button type="button" onClick={() => setAlbum(null)} aria-pressed={album === null}>
          Todos
        </button>
        {gallery.albums.map((item) => (
          <button key={item.id} type="button" onClick={() => setAlbum(item.id)} aria-pressed={album === item.id}>
            {item.id}
          </button>
        ))}
      </nav>

      {albums.map((item) => (
        <section key={item.id}>
          <h2>{item.id}</h2>
          {item.description !== null ? <p className="meta">{item.description}</p> : null}
          <div className="gal-grid">
            {item.photos.map((picture) => (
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
                  <PhotoRating
                    value={ratings(picture.id).mine}
                    media={ratings(picture.id).avg}
                    count={ratings(picture.id).count}
                    onRate={(nota) => rate(picture.id, nota)}
                  />
                </div>
              </figure>
            ))}
          </div>
        </section>
      ))}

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
            aria-label="Próxima foto"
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
            <PhotoRating
              value={ratings(foto.id).mine}
              media={ratings(foto.id).avg}
              count={ratings(foto.id).count}
              onRate={(nota) => rate(foto.id, nota)}
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}

/* ------------------------- ANALISES E SUGESTOES -------------------------- */

export function AnalysesPage({ content }: { content: SiteContent }): React.ReactElement {
  const groups = content.analysis;
  if (groups.length === 0) return <Empty message="Nenhuma análise encontrada." />;

  return (
    <article className="analysis">
      <h1 className="analysis__title fade-up">Análises vocais</h1>
      <p className="analysis__lead fade-up">
        <CountUpNumber value={groups.reduce((total, group) => total + group.entries.length, 0)} /> vídeos de análise da voz da MAPHRA.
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
  const items = content.suggestions;
  if (items.length === 0) return <Empty message="Nenhuma sugestão encontrada." />;

  return (
    <article className="suggestions">
      <h1 className="analysis__title fade-up">Músicas para a MAPHRA cover</h1>
      <p className="analysis__lead fade-up"><CountUpNumber value={items.length} /> músicas que combinam com a voz da MAPHRA.</p>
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
