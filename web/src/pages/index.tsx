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
import { compact, datePt, duration } from '../lib/format.js';
import { esc } from '../lib/escape.js';
import { HeartLike } from '../components/HeartLike.js';
import { useFavorite } from '../features/favorite.js';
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
      <header>
        <p className="eyebrow">{bio.eyebrow}</p>
        <h1>{bio.title}</h1>
        <p className="lead">
          <RichText html={bio.lead} />
        </p>
        <ul className="stats">
          {bio.stats.map((stat) => (
            <li key={stat.value}>
              <b>{stat.value}</b> {stat.label}
            </li>
          ))}
        </ul>
      </header>

      {bio.timeline.map((entry) => (
        <section key={entry.id} id={entry.id} className="card">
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

      <section className="card">
        <h2>{bio.wiki.title}</h2>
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
        <section className="card" id="referencias">
          <h2>Referências</h2>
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
    </article>
  );
}

/* -------------------------------- VISÃO ---------------------------------- */

export function VisionPage({ content }: { content: SiteContent }): React.ReactElement {
  const vision = content.vision;
  if (vision === null) return <Empty message="Manifesto indisponível — rode `npm run content`." />;

  return (
    <article>
      <h1>{vision.title}</h1>
      {vision.blocks.map((block, index) => (
        <section key={index} className="card">
          {block.title.length > 0 ? <h2>{block.title}</h2> : null}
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
  const { isFavorite, votesFor, toggle } = useFavorite();
  const favorita = catalog.songs.find((song) => isFavorite(song.key));

  return (
    <article>
      <h1>Covers vocais da MAPHRA</h1>
      <p className="lead">
        {catalog.songs.length} covers catalogados, do mais recente ao mais antigo.
        {favorita === undefined ? ' Escolha a sua favorita (só uma).' : ` Sua favorita: ${favorita.title}.`}
      </p>
      <div className="grid">
        {catalog.songs.map((song) => {
          const active = isFavorite(song.key);
          return (
            <article className={`card${active ? ' is-favorite' : ''}`} key={song.key} data-cover-card={song.key}>
              <a href={`/covers/${song.key}/`}>
                <img src={song.thumb} alt={song.title} loading="lazy" width={480} height={270} />
              </a>
              <h3>
                <a href={`/covers/${song.key}/`}>{song.title}</a>
              </h3>
              <p>
                {song.artist} · {compact(song.views)} views · {song.totalReactions} reações · {duration(song.lengthSeconds)}
              </p>
              <p className="meta">Publicado em {datePt(song.publish)}</p>
              <div className="card__actions">
                <button
                  type="button"
                  className={`fav-react__btn fav-react__btn--small${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  data-fav-key={song.key}
                  onClick={() => toggle(song.key)}
                >
                  <span aria-hidden="true">{active ? '★' : '☆'}</span>
                  <span className="fav-react__label">Favorita</span>
                  <span className="fav-react__count" aria-hidden="true">
                    {votesFor(song.key)}
                  </span>
                </button>
                <HeartLike scope="song" target={song.key} label={song.title} size={36} />
              </div>
            </article>
          );
        })}
      </div>
    </article>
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
      <h1>{gallery.title}</h1>
      <p className="lead">{gallery.photos.length} fotos em {gallery.albums.length} álbuns.</p>

      <nav className="album-tabs" aria-label="Álbuns">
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
          <div className="grid">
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
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setAberta(null)}>
          <button type="button" className="lightbox__close" onClick={() => setAberta(null)} aria-label="Fechar">
            ×
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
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
            className="lightbox__nav lightbox__nav--next"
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
    <article>
      <h1>Análises vocais</h1>
      <p className="lead">
        {groups.reduce((total, group) => total + group.entries.length, 0)} vídeos de análise da voz da MAPHRA.
      </p>
      {groups.map((group) => (
        <section key={group.songKey} className="card">
          <h2>{group.entries[0]?.songKey ?? group.songKey}</h2>
          <ul>
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <a href={`/analises/${entry.id}/`}>{entry.title}</a> <span className="meta">— {entry.channel}, {compact(entry.views)} views</span>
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
    <article>
      <h1>Músicas para a MAPHRA cover</h1>
      <p className="lead">{items.length} músicas que combinam com a voz da MAPHRA.</p>
      <div className="grid">
        {items.map((item) => (
          <article className="card" key={item.id}>
            <h3>
              <a href={`/sugestoes/${item.id}/`}>{item.title}</a>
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
