/**
 * Página de cover no app — markup e classes IDENTICOS ao site original
 * (`http://localhost:8118/<cover>.html` + `styles/site.css`):
 *
 *  - `.watch` com breadcrumb, `.watch__stage` em 2 colunas:
 *      - `.watch__aside`: `.watch__emblem`, `.candle`, `.chan`, `.fav`,
 *        `.community` (com o coração animado `HeartLike` + comentários),
 *        `.watch__stats` (`.pill`s)
 *      - `.watch__player` -> `.player` (embed do cover da MAPHRA)
 *  - `.watch__title` + `.blurb`
 *  - `#watch-collections`:
 *      - `#analises` (`.section` + `.rx-grid` + `.rx`) quando houver análises
 *      - `#reacoes` (`.count-hero` + `.section__head` + `.rx-grid` + `.rx`)
 */
import { useEffect, useMemo, useState, type FormEvent, type ReactElement } from 'react';
import { HeartLike } from '../components/HeartLike.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { useFavorite } from '../features/favorite.js';
import { api } from '../lib/api.js';
import { visitorId } from '../lib/storage.js';
import { compact, datePt, duration } from '../lib/format.js';
import { findSongByParam } from '../lib/coverUrl.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import type { SiteContent } from '../types/content.js';
import type { Comment, CommunityRankingEntry, CommunityRankingKind, Reaction, SiteCatalog, Song } from '../types/domain.js';

function FavoriteButton({ songKey, atual }: { songKey: string; atual: Lang }): ReactElement {
  const { isFavorite, votesFor, toggle, error } = useFavorite();
  const active = isFavorite(songKey);
  const count = votesFor(songKey);

  return (
    <>
      <button
        className={`fav${active ? ' is-active' : ''}`}
        id="fav-btn"
        type="button"
        data-fav-key={songKey}
        data-cover-id={songKey}
        aria-pressed={active}
        aria-label={t('cover.favorite', atual)}
        onClick={() => toggle(songKey)}
      >
        <span className="fav__star" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.6 6.9 7.4.5-5.7 4.8 1.9 7.3L12 17.6 5.8 21.5l1.9-7.3L2 9.4l7.4-.5z" />
          </svg>
        </span>
        <span className="fav__text">
          <span className="fav__label">{t('cover.favorite', atual)}</span>
          <span className="fav__state" id="fav-state">
            {active ? t('fav.on', atual) : `${count} ${t('fav.off', atual)}`}
          </span>
        </span>
        <span className="fav__count" id="fav-count">
          {count}
        </span>
      </button>
      {error === null ? null : (
        <p className="fav-react__error" role="status">
          {t('cover.favError', atual)}
        </p>
      )}
    </>
  );
}

function extractComments(raw: unknown): readonly Comment[] {
  if (Array.isArray(raw)) return raw as readonly Comment[];
  if (raw !== null && typeof raw === 'object' && 'items' in raw) {
    const items = (raw as { items?: unknown }).items;
    if (Array.isArray(items)) return items as readonly Comment[];
  }
  return [];
}

function SongCommunity({ song, atual }: { song: Song; atual: Lang }): ReactElement {
  const [comments, setComments] = useState<readonly Comment[]>([]);
  const [nick, setNick] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let alive = true;
    void api.community('song', song.key, visitorId()).then((res) => {
      if (!alive || !res.ok) return;
      setComments(extractComments(res.value.comments));
    });
    return () => {
      alive = false;
    };
  }, [song.key]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const text = body.trim();
    if (text.length === 0 || sending) return;
    setSending(true);
    setError('');
    const res = await api.comment({
      scope: 'song',
      target: song.key,
      body: text,
      visitorId: visitorId(),
    });
    setSending(false);
    if (!res.ok) {
      setError(t('common.error', atual));
      return;
    }
    if (res.value.comments !== undefined) {
      setComments(extractComments(res.value.comments));
    }
    setBody('');
  };

  return (
    <section className="community" data-community="" data-scope="song" data-target={song.key}>
      <div className="community__head">
        <h3 className="community__title">
          {atual === 'en' ? 'Comments' : 'Comentários'}
          <CountUpNumber className="community__count" value={comments.length} />
        </h3>
      </div>

      <div className="community__list">
        {comments.length === 0 ? (
          <p className="community__empty">
            {atual === 'en' ? 'No messages yet. Be the first!' : 'Nenhum recado ainda. Seja o primeiro!'}
          </p>
        ) : (
          comments.map((item) => (
            <div key={item.id} className="community__item">
              <div className="community__meta">
                <b>{item.author}</b>
              </div>
              <p className="community__body">{item.body}</p>
            </div>
          ))
        )}
      </div>

      <form className="community__form" onSubmit={(e) => void onSubmit(e)}>
        <input
          className="community__nick"
          type="text"
          maxLength={24}
          placeholder={atual === 'en' ? 'Your nickname' : 'Seu apelido'}
          aria-label={atual === 'en' ? 'Your nickname' : 'Seu apelido'}
          value={nick}
          onChange={(e) => setNick(e.target.value)}
        />
        <textarea
          className="community__text"
          maxLength={600}
          rows={3}
          placeholder={atual === 'en' ? 'Leave a note for the squad…' : 'Deixe seu recado para a galera…'}
          aria-label={atual === 'en' ? 'Leave a note for the squad…' : 'Deixe seu recado para a galera…'}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="community__foot">
          <button className="community__send" type="submit" disabled={sending}>
            {atual === 'en' ? 'Send' : 'Enviar'}
          </button>
          <p className="community__error">{error}</p>
        </div>
      </form>
    </section>
  );
}

function SongRankings({ song, atual }: { song: Song; atual: Lang }): ReactElement {
  const [rankings, setRankings] = useState<Readonly<Record<CommunityRankingKind, readonly CommunityRankingEntry[]>> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void api.rankingBySong(song.key, visitorId(), controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setFailed(true);
        return;
      }
      setRankings(result.value.rankings);
      setFailed(false);
    });
    return () => controller.abort();
  }, [song.key]);

  const kinds: readonly CommunityRankingKind[] = ['technical_analysis', 'remix', 'mashup'];
  const hasEntries = rankings !== null && kinds.some((kind) => rankings[kind].length > 0);

  return (
    <section className="section" id="community-rankings" data-song-rankings={song.key}>
      <div className="section__head">
        <h2 className="section__title">
          <span className="st-main">{atual === 'en' ? 'Community rankings' : 'Rankings da comunidade'}</span>
          <span className="st-sub">
            {atual === 'en' ? 'Community contributions related to this song' : 'Contribuições da comunidade relacionadas a esta música'}
          </span>
        </h2>
        <div className="section__aside">
          <a className="analysis-group__link" href={`/app/rankings/?song=${encodeURIComponent(song.key)}`}>
            {atual === 'en' ? 'Browse rankings' : 'Explorar rankings'}
          </a>
        </div>
      </div>
      {failed ? <p role="status">{t('common.error', atual)}</p> : null}
      {!failed && rankings !== null && !hasEntries ? (
        <p className="empty">{atual === 'en' ? 'No community contributions yet.' : 'Ainda não há contribuições da comunidade.'}</p>
      ) : null}
      {rankings !== null ? kinds.map((kind) => {
        const entries = rankings[kind];
        if (entries.length === 0) return null;
        const label = t(`rankings.kind.${kind}`, atual);
        return (
          <div className="community-ranking-group" key={kind}>
            <h3>{label}</h3>
            <ul>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <a href={entry.url} target="_blank" rel="noopener noreferrer external">{entry.title}</a>
                  <span>{entry.author} · ★ <CountUpNumber value={entry.average} decimalPlaces={1} /> (<CountUpNumber value={entry.reviews} />)</span>
                </li>
              ))}
            </ul>
          </div>
        );
      }) : null}
    </section>
  );
}

function ReactionCard({
  item,
  index,
  kindLabel,
  atual,
}: {
  item: Reaction;
  index: number;
  kindLabel: string;
  atual: Lang;
}): ReactElement {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="rx reveal in" data-searchable={`${item.title} ${item.channel}`.toLowerCase()}>
      {playing ? (
        <div className="rx__media is-playing">
          <iframe
            src={`${item.embed}${item.embed.includes('?') ? '&' : '?'}autoplay=1`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          className="rx__media"
          type="button"
          data-embed={item.embed}
          aria-label={atual === 'en' ? `Play ${item.title}` : `Tocar ${item.title}`}
          onClick={() => setPlaying(true)}
        >
          <img
            src={item.thumb}
            alt=""
            loading="lazy"
            width={320}
            height={180}
            onError={(event) => {
              const img = event.currentTarget;
              if (item.thumbFallback && img.src !== item.thumbFallback) {
                img.src = item.thumbFallback;
              }
            }}
          />
          <span className="rx__dur">{item.length || duration(item.lengthSeconds)}</span>
          <span className="rx__play" />
        </button>
      )}
      <div className="rx__meta">
        <span className="rx__rank">
          #{index + 1} · {kindLabel}
        </span>
        <a className="rx__title" href={item.url} target="_blank" rel="noopener noreferrer">
          {item.title}
        </a>
        <div className="rx__chan">
          {item.avatar ? <img src={item.avatar} alt="" loading="lazy" /> : null}
          <span>{item.channel}</span>
        </div>
        <p className="rx__stats">
          <span>
            <CountUpNumber value={item.views} formattingFn={compact} /> {atual === 'en' ? 'views' : 'visualizações'}
          </span>
          <span className="dot">·</span>
          <span>{datePt(item.published)}</span>
        </p>
        <div className="rx__community">
          <HeartLike scope="reaction" target={item.id} label={item.title} size={28} />
        </div>
      </div>
    </article>
  );
}

export function CoverPage({
  catalog,
  content,
  songKey,
}: {
  catalog: SiteCatalog;
  content?: SiteContent;
  songKey: string;
}): ReactElement {
  const atual = useLang();
  const song: Song | undefined = findSongByParam(catalog.songs, songKey);

  const analyses = useMemo(() => {
    if (song === undefined || content === undefined) return [];
    const group = content.analysis.find((item) => item.songKey === song.key);
    return group?.entries ?? [];
  }, [song, content]);

  const reactions = useMemo(() => {
    if (song === undefined) return [];
    return [...(song.reactions ?? [])].sort((a, b) => b.views - a.views);
  }, [song]);

  if (song === undefined) {
    return (
      <section className="watch">
        <h1 className="watch__title">{t('cover.notFound', atual)}</h1>
        <p className="blurb">
          <code>{songKey}</code>
        </p>
        <p>
          <a className="pill pill--accent" href="/covers/">
            {t('cover.allCovers', atual)}
          </a>
        </p>
      </section>
    );
  }

  return (
    <>
      <section className="watch" data-cover={song.key}>
        <p
          className="fade-up in"
          style={{
            fontSize: '12px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--silver-dim)',
            margin: '0 0 14px',
          }}
        >
          <a href="/">{t('nav.gallery', atual)}</a> <span style={{ opacity: 0.5 }}>/</span> {song.artist} — {song.song}
        </p>

        <div className="watch__stage fade-up in">
          <div className="watch__player">
            <div className="player" data-player>
              <iframe
                src={song.embed}
                title={song.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <aside className="watch__aside">
            <div className="chan">
              <span
                className="chan__avatar"
                style={{ display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', color: 'var(--violet-soft)' }}
              >
                M
              </span>
              <div>
                <div className="chan__name">{song.artist}</div>
                <div className="chan__meta">{song.song}</div>
              </div>
            </div>

            <div className="watch__actions">
              <FavoriteButton songKey={song.key} atual={atual} />
              <HeartLike scope="song" target={song.key} label={song.title} size={46} className="heart-like--cover" />
            </div>

            <SongCommunity song={song} atual={atual} />

            <div className="watch__stats">
              <span className="pill">
                <CountUpNumber value={song.views} /> {atual === 'en' ? 'views' : 'visualizações'}
              </span>
              <span className="pill">{datePt(song.publish)}</span>
              <span className="pill">
                {atual === 'en' ? 'Duration' : 'Duração'}: {duration(song.lengthSeconds)}
              </span>
              {analyses.length > 0 ? (
                <a className="pill" href="#analises">
                  {atual === 'en' ? 'Vocal analyses' : 'Ver análises vocais'}
                </a>
              ) : null}
              <a className="pill pill--accent" href={song.url} target="_blank" rel="noopener noreferrer">
                {atual === 'en' ? 'Open on YouTube' : 'Abrir no YouTube'}
              </a>
            </div>
          </aside>
        </div>

        <h1 className="watch__title fade-up in">{song.title}</h1>
        <p className="blurb fade-up in">
          {atual === 'en' ? (
            <>
              Vocal cover of <b>{song.song}</b> ({song.artist}), published on the MAPHRA channel. Below are{' '}
              <b>the most watched YouTube reactions</b> to this cover — ordered from highest to lowest views.
            </>
          ) : (
            <>
              Cover vocal de <b>{song.song}</b> ({song.artist}), publicado no canal MAPHRA. Abaixo estão{' '}
              <b>as reações mais acessadas do YouTube</b> para este cover — do mais visto para o menos visto. Cada item
              é embutido e toca direto na página.
            </>
          )}
        </p>
      </section>

      <div id="watch-collections">
        <SongRankings song={song} atual={atual} />
        {analyses.length > 0 ? (
          <section className="section" id="analises">
            <div className="section__head reveal in">
              <h2 className="section__title">
                <span className="st-main">{atual === 'en' ? 'Vocal analyses' : 'Análises vocais'}</span>
                <span className="st-sub">
                  {atual === 'en'
                    ? 'Singing teachers and vocal coaches breaking down this cover'
                    : 'Professores de canto e vocal coaches analisando este cover'}
                </span>
              </h2>
              <div className="section__aside">
                <a className="analysis-group__link" href="/analises/">
                  {atual === 'en' ? 'All analyses' : 'Todas as análises'}
                </a>
                <span className="pill pill--accent">
                  <CountUpNumber value={analyses.length} /> {atual === 'en' ? 'analyses' : 'análises'}
                </span>
              </div>
            </div>
            <div className="rx-grid" id="analysis-grid">
              {analyses.map((entry, idx) => (
                <ReactionCard
                  key={entry.id}
                  item={entry}
                  index={idx}
                  kindLabel={atual === 'en' ? 'Vocal analysis' : 'Análise vocal'}
                  atual={atual}
                />
              ))}
            </div>
          </section>
        ) : null}

        <section className="section" id="reacoes">
          <div className="count-hero reveal in">
            <CountUpNumber as="div" className="count-hero__num" value={song.totalReactions} />
            <div className="count-hero__label">
              <span>{t('cover.reactionsHeading', atual)}</span>
              <small>
                {atual === 'en'
                  ? 'Found on YouTube · most viewed first'
                  : 'Encontradas no YouTube · do mais visto para o menos visto'}
              </small>
            </div>
            <div className="count-hero__spark">
              <svg className="crest" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z" />
                <path d="M14 27V13l6 8 6-8v14" />
              </svg>
            </div>
          </div>

          <div className="section__head reveal in">
            <h2 className="section__title">
              <span className="st-main">{t('cover.reactionsHeading', atual)}</span>
              <span className="st-sub">
                {atual === 'en'
                  ? 'Found on YouTube · most viewed first'
                  : 'Encontradas no YouTube · do mais visto para o menos visto'}
              </span>
            </h2>
            <div className="section__aside">
              <span className="pill pill--accent">{atual === 'en' ? 'Most viewed first' : 'Mais vistos primeiro'}</span>
            </div>
          </div>

          <div className="rx-grid" id="rx-grid">
            {reactions.length === 0 ? (
              <p className="empty">{t('cover.noReactions', atual)}</p>
            ) : (
              reactions.map((reaction, idx) => (
                <ReactionCard
                  key={reaction.id}
                  item={reaction}
                  index={idx}
                  kindLabel={atual === 'en' ? 'Reaction' : 'Reação'}
                  atual={atual}
                />
              ))
            )}
          </div>
        </section>
      </div>
    </>
  );
}
