/**
 * Página de cover no app: o mesmo conteúdo do HTML gerado (playlist de reações,
 * player, análises) mais as ações que dependem da API — "Minha favorita" e a
 * curtida do cover.
 *
 * "Minha favorita" é exclusiva: só uma por visitante (`/api/favorites`). A
 * curtida (coração) é independente dela e pode ser dada em quantos covers
 * quiser — são sinais diferentes de propósito.
 */
import { useEffect, useState } from 'react';
import { HeartLike } from '../components/HeartLike.js';
import { useFavorite } from '../features/favorite.js';
import { compact, datePt, duration } from '../lib/format.js';
import type { Reaction, SiteCatalog, Song } from '../types/domain.js';

function FavoriteButton({ songKey }: { songKey: string }): React.ReactElement {
  const { isFavorite, votesFor, toggle, error } = useFavorite();
  const active = isFavorite(songKey);

  return (
    <div className="fav-react">
      <button
        type="button"
        className={`fav-react__btn${active ? ' is-active' : ''}`}
        aria-pressed={active}
        data-fav-key={songKey}
        onClick={() => toggle(songKey)}
      >
        <span aria-hidden="true">{active ? '★' : '☆'}</span>
        <span className="fav-react__label">Minha favorita</span>
        <span className="fav-react__count" aria-hidden="true">
          {votesFor(songKey)}
        </span>
      </button>
      <p className="fav-react__hint" data-fav-hint>
        {active ? 'Esta é a sua favorita. Salvar outra troca o voto.' : 'Só dá para ter uma favorita por vez.'}
      </p>
      {error === null ? null : (
        <p className="fav-react__error" role="status">
          não foi possível salvar a favorita agora
        </p>
      )}
    </div>
  );
}

function ReactionList({
  reactions,
  songKey,
  onSelect,
  selectedId,
}: {
  reactions: readonly Reaction[];
  songKey: string;
  onSelect: (id: string) => void;
  selectedId: string | null;
}): React.ReactElement {
  if (reactions.length === 0) return <p className="empty">Sem reações registradas para este cover.</p>;
  return (
    <ul className="reaction-list" data-reactions>
      {reactions.map((reaction) => (
        <li key={reaction.id} className={`reaction-list__item${selectedId === reaction.id ? ' is-active' : ''}`}>
          <button
            type="button"
            className="reaction-list__play"
            aria-pressed={selectedId === reaction.id}
            data-play={reaction.id}
            onClick={() => onSelect(reaction.id)}
          >
            ▶
          </button>
          <a href={`/reacoes/${songKey}/${reaction.id}/`}>{reaction.title}</a>
          <span className="meta">
            {' '}
            — {reaction.channel} · {compact(reaction.views)} views · {duration(reaction.lengthSeconds)}
          </span>
          <HeartLike scope="reaction" target={reaction.id} label={reaction.title} size={32} />
        </li>
      ))}
    </ul>
  );
}

export function CoverPage({ catalog, songKey }: { catalog: SiteCatalog; songKey: string }): React.ReactElement {
  const song: Song | undefined = catalog.songs.find((item) => item.key === songKey);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setSelected(null);
  }, [songKey]);

  if (song === undefined) {
    return (
      <article>
        <h1>Cover não encontrado</h1>
        <p className="lead">
          Não existe cover <code>{songKey}</code> no catálogo.
        </p>
        <p>
          <a href="/covers/">Ver todos os covers</a>
        </p>
      </article>
    );
  }

  const reactions: readonly Reaction[] = song.reactions ?? [];
  const active = selected === null ? reactions[0] : reactions.find((item) => item.id === selected);

  return (
    <article className="cover-page" data-cover={song.key}>
      <nav className="breadcrumbs" aria-label="Trilha">
        <a href="/">Início</a> / <a href="/covers/">Covers</a> / <span>{song.title}</span>
      </nav>

      <header className="cover-page__head">
        <img src={song.thumb} alt={song.title} width={480} height={270} />
        <div>
          <h1>{song.title}</h1>
          <p className="meta">
            {song.artist} · {compact(song.views)} views · {song.totalReactions} reações · {duration(song.lengthSeconds)}
          </p>
          <p className="meta">Publicado em {datePt(song.publish)}</p>
          <div className="cover-page__actions">
            <FavoriteButton songKey={song.key} />
            <HeartLike scope="song" target={song.key} label={song.title} size={52} className="heart-like--cover" />
          </div>
        </div>
      </header>

      {active === undefined ? null : (
        <div className="player" data-player>
          <iframe src={active.embed} title={active.title} loading="lazy" allowFullScreen />
        </div>
      )}

      <section>
        <h2>Reações ({reactions.length})</h2>
        <ReactionList
          reactions={reactions}
          songKey={song.key}
          selectedId={active?.id ?? null}
          onSelect={setSelected}
        />
      </section>

      <p>
        <a href={`/covers/${song.key}.html`}>Abrir a página estática completa</a>
      </p>
    </article>
  );
}
