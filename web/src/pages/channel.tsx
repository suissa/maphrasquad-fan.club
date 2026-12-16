/**
 * Pagina /channel/ — videos do canal oficial @maphrasquad no YouTube.
 *
 * Os dados vem do snapshot atualizado 1x por dia pelo cron (`social/maphrasquad.json`).
 * Nada e digitado a mao: titulo, capa, data, views e likes sao os do YouTube.
 */
import { useEffect, useState, type ReactElement } from 'react';
import { PageLoader } from '../components/PageLoader.js';
import { loadChannel } from '../features/channel.js';
import { useLang } from '../lib/i18n.js';
import type { ChannelSnapshot, ChannelVideo } from '../types/channel.js';

export interface ChannelPageProps {
  readonly initial?: ChannelSnapshot | null | undefined;
}

const COPY = {
  pt: {
    kicker: 'Canal oficial',
    title: 'Channel',
    lead: 'Todos os vídeos publicados no canal @maphrasquad no YouTube, com os dados reais atualizados diariamente.',
    videos: 'vídeos',
    views: 'visualizações',
    likes: 'curtidas',
    subscribers: 'inscritos',
    watch: 'Assistir no YouTube',
    openChannel: 'Abrir o canal no YouTube',
    loading: 'Carregando vídeos do canal…',
    error: 'Não consegui carregar os vídeos do canal agora.',
    empty: 'Nenhum vídeo publicado no canal ainda.',
    updated: 'Atualizado em',
  },
  en: {
    kicker: 'Official channel',
    title: 'Channel',
    lead: 'Every video published on the @maphrasquad YouTube channel, with real data refreshed daily.',
    videos: 'videos',
    views: 'views',
    likes: 'likes',
    subscribers: 'subscribers',
    watch: 'Watch on YouTube',
    openChannel: 'Open the channel on YouTube',
    loading: 'Loading channel videos…',
    error: 'Could not load the channel videos right now.',
    empty: 'No videos published on the channel yet.',
    updated: 'Updated on',
  },
} as const;

function formatNumber(value: number | null, lang: 'pt' | 'en'): string {
  if (value === null) return '—';
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(value);
}

function formatDate(iso: string, lang: 'pt' | 'en'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'medium' }).format(date);
}

export function ChannelPage({ initial }: ChannelPageProps): ReactElement {
  const lang = useLang();
  const copy = COPY[lang];
  const [snapshot, setSnapshot] = useState<ChannelSnapshot | null>(initial ?? null);
  const [loading, setLoading] = useState(initial === undefined || initial === null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    void loadChannel().then((data) => {
      if (!alive) return;
      if (data !== null) {
        setSnapshot(data);
        setFailed(false);
      } else if (initial === undefined || initial === null) {
        setFailed(true);
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [initial]);

  if (loading && snapshot === null) {
    return (
      <section className="community-page channel-page" data-channel-page>
        <p className="lead">{copy.loading}</p>
        <PageLoader />
      </section>
    );
  }

  if (snapshot === null) {
    return (
      <section className="community-page channel-page" data-channel-page>
        <header className="community-page__hero">
          <p className="community-page__kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
        </header>
        <p className="error" role="alert">{failed ? copy.error : copy.empty}</p>
      </section>
    );
  }

  const videos: readonly ChannelVideo[] = snapshot.videos;
  return (
    <section className="community-page channel-page" data-channel-page>
      <header className="page-head channel-head">
        <div>
          <p className="community-page__kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="channel-stats" aria-label={snapshot.channel.displayName}>
          <span className="channel-handle">@{snapshot.channel.handle.replace(/^@/, '')}</span>
          <span>{formatNumber(snapshot.channel.subscribers, lang)} {copy.subscribers}</span>
          <span>{formatNumber(snapshot.channel.videos ?? videos.length, lang)} {copy.videos}</span>
          <span>{formatNumber(snapshot.channel.totalViews, lang)} {copy.views}</span>
          <a className="btn" href={snapshot.channel.url} target="_blank" rel="noopener noreferrer">
            {copy.openChannel}
          </a>
        </div>
      </header>

      {videos.length === 0 ? <p className="empty">{copy.empty}</p> : null}

      <div className="channel-grid">
        {videos.map((video) => (
          <article key={video.id} className="channel-card" data-channel-video={video.id}>
            <a href={video.url} target="_blank" rel="noopener noreferrer" className="channel-card__thumb">
              {video.thumbnailUrl !== null ? (
                <img src={video.thumbnailUrl} alt={video.title} loading="lazy" />
              ) : null}
            </a>
            <div className="channel-card__body">
              <h2>
                <a href={video.url} target="_blank" rel="noopener noreferrer">
                  {video.title}
                </a>
              </h2>
              <p className="channel-card__meta">
                <span>{formatDate(video.publishedAt, lang)}</span>
                <span>{formatNumber(video.views, lang)} {copy.views}</span>
                <span>{formatNumber(video.likes, lang)} {copy.likes}</span>
              </p>
              <a className="channel-card__watch" href={video.url} target="_blank" rel="noopener noreferrer">
                {copy.watch} ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="channel-updated">
        {copy.updated} {formatDate(snapshot.generatedAt, lang)}
      </p>
    </section>
  );
}
