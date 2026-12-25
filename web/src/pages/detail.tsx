/**
 * Paginas de detalhe (analise vocal, reacao, sugestao) em React.
 *
 * Antes eram HTML escrito a mao por `scripts/seo/pages.mjs`; agora sao
 * componentes como o resto do app. O conteudo vem dos mesmos JSON
 * (`/data/content.json` e `/data/site.json`), entao a pagina nao depende de
 * dado novo no servidor.
 */
import type { ReactElement, ReactNode } from 'react';
import { compact, datePt, duration } from '../lib/format.js';
import { BestReactionNotice } from '../components/BestReactionNotice.js';
import { t, useLang } from '../lib/i18n.js';
import type { AnalysisEntry, Reaction, SiteCatalog, Suggestion } from '../types/domain.js';
import type { SiteContent } from '../types/content.js';

interface Crumb {
  readonly label: string;
  readonly href: string;
}

interface DetailShellProps {
  readonly crumbs: readonly Crumb[];
  readonly kicker: string;
  readonly title: string;
  readonly lead: ReactNode;
  readonly meta?: string;
  readonly children?: ReactNode;
}

function Crumbs({ items }: { readonly items: readonly Crumb[] }): ReactElement {
  const lang = useLang();
  return (
    <nav className="detail-crumbs" aria-label={t('detail.crumbs', lang)}>
      {items.map((item, index) => (
        <span key={`${item.href}-${index}`}>
          {index > 0 ? <span aria-hidden="true" className="detail-crumbs__sep">›</span> : null}
          {index === items.length - 1 ? (
            <span aria-current="page">{item.label}</span>
          ) : (
            <a href={item.href}>{item.label}</a>
          )}
        </span>
      ))}
    </nav>
  );
}

function DetailShell({ crumbs, kicker, title, lead, meta, children }: DetailShellProps): ReactElement {
  return (
    <article className="community-page detail-page">
      <header className="community-page__hero">
        <Crumbs items={crumbs} />
        <p className="community-page__kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {meta !== undefined ? <p className="detail-page__meta">{meta}</p> : null}
      </header>
      {children}
    </article>
  );
}

function Embed({ src, title }: { readonly src: string; readonly title: string }): ReactElement {
  return (
    <div className="detail-page__video">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

function NotFoundDetail({ what }: { readonly what: string }): ReactElement {
  const lang = useLang();
  return (
    <article className="community-page detail-page">
      <header className="community-page__hero">
        <h1>{t('detail.missingTitle', lang)}</h1>
        <p className="lead">{what}</p>
      </header>
      <p>
        <a className="community-page__button" href="/">← {t('detail.backHome', lang)}</a>
      </p>
    </article>
  );
}

/** Detalhe de uma analise vocal: `/analysis/<id>/`. */
export function AnalysisDetailPage({
  content,
  catalog,
  id,
}: {
  readonly content: SiteContent;
  readonly catalog: SiteCatalog;
  readonly id: string;
}): ReactElement {
  const lang = useLang();
  const entry: AnalysisEntry | undefined = content.analysis
    .flatMap((group) => group.entries)
    .find((candidate) => candidate.id === id);
  if (entry === undefined) {
    return <NotFoundDetail what={t('detail.missingAnalysis', lang)} />;
  }
  const song = catalog.songs.find((candidate) => candidate.key === entry.songKey);
  const others = content.analysis
    .flatMap((group) => group.entries)
    .filter((candidate) => candidate.id !== entry.id)
    .slice(0, 8);

  return (
    <DetailShell
      crumbs={[
        { label: t('nav.home', lang), href: '/' },
        { label: t('nav.analysis', lang), href: '/analysis/' },
        { label: entry.channel, href: `/analysis/${entry.id}/` },
      ]}
      kicker={t('detail.analysisKicker', lang)}
      title={entry.title}
      lead={
        <>
          {t('detail.analysisLead', lang)} <strong>{song?.song ?? entry.songKey}</strong>
          {song ? ` (${song.artist})` : ''}.
        </>
      }
      meta={`${entry.channel} · ${datePt(entry.published)} · ${duration(entry.lengthSeconds)} · ${compact(entry.views)} views`}
    >
      {entry.embed.length > 0 ? <Embed src={entry.embed} title={entry.title} /> : null}
      <p className="detail-page__actions">
        <a className="community-page__button" href={entry.url} target="_blank" rel="noopener noreferrer">
          {t('detail.watch', lang)}
        </a>
        {song !== undefined ? (
          <a className="community-page__button" href={`/cover/${song.key}/`}>
            {t('detail.seeCover', lang)}
          </a>
        ) : null}
      </p>
      {others.length > 0 ? (
        <>
          <h2 className="detail-page__title">{t('detail.otherAnalyses', lang)}</h2>
          <ul className="detail-page__links">
            {others.map((other) => (
              <li key={other.id}>
                <a href={`/analysis/${other.id}/`}>{other.channel}</a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </DetailShell>
  );
}

/** Detalhe de uma reacao: `/reactions/<songKey>/<id>/`. */
export function ReactionDetailPage({
  catalog,
  songKey,
  id,
}: {
  readonly catalog: SiteCatalog;
  readonly songKey: string;
  readonly id: string;
}): ReactElement {
  const lang = useLang();
  const song = catalog.songs.find((candidate) => candidate.key === songKey);
  const reaction: Reaction | undefined = song?.reactions.find((candidate) => candidate.id === id);
  if (song === undefined || reaction === undefined) {
    return <NotFoundDetail what={t('detail.missingReaction', lang)} />;
  }
  const siblings = song.reactions.filter((candidate) => candidate.id !== reaction.id).slice(0, 8);
  const total = song.totalReactions > 0 ? song.totalReactions : song.reactions.length;

  return (
    <DetailShell
      crumbs={[
        { label: t('nav.home', lang), href: '/' },
        { label: t('nav.reactions', lang), href: '/reactions/' },
        { label: song.song, href: `/reactions/${song.key}/` },
        { label: reaction.channel, href: `/reactions/${song.key}/${reaction.id}/` },
      ]}
      kicker={t('detail.reactionKicker', lang)}
      title={reaction.title}
      lead={
        <>
          {t('detail.reactionLead', lang)} <strong>{reaction.channel}</strong>{' '}
          {t('detail.reactionLeadTo', lang)} <strong>{song.song}</strong> ({song.artist}).
        </>
      }
      meta={`${reaction.channel} · ${datePt(reaction.published)} · ${duration(reaction.lengthSeconds)} · ${compact(reaction.views)} views · ${t('detail.ofReactions', lang).replace('{n}', String(total))}`}
    >
      {reaction.embed.length > 0 ? <Embed src={reaction.embed} title={reaction.title} /> : null}
      <p className="detail-page__actions">
        <a className="community-page__button" href={reaction.url} target="_blank" rel="noopener noreferrer">
          {t('detail.watch', lang)}
        </a>
        <a className="community-page__button" href={`/reactions/${song.key}/`}>
          {t('detail.allReactions', lang).replace('{n}', String(total))}
        </a>
        <a className="community-page__button" href={`/cover/${song.key}/`}>
          {t('detail.seeCover', lang)}
        </a>
      </p>
      {siblings.length > 0 ? (
        <>
          <h2 className="detail-page__title">{t('detail.otherReactions', lang)}</h2>
          <ul className="detail-page__links">
            {siblings.map((other) => (
              <li key={other.id}>
                <a href={`/reactions/${song.key}/${other.id}/`}>{other.channel}</a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </DetailShell>
  );
}

/** Todas as reacoes de um cover: `/reactions/<songKey>/`. */
export function SongReactionsPage({
  catalog,
  songKey,
}: {
  readonly catalog: SiteCatalog;
  readonly songKey: string;
}): ReactElement {
  const lang = useLang();
  const song = catalog.songs.find((candidate) => candidate.key === songKey);
  if (song === undefined) {
    return <NotFoundDetail what={t('detail.missingCover', lang)} />;
  }
  return (
    <DetailShell
      crumbs={[
        { label: t('nav.home', lang), href: '/' },
        { label: t('nav.reactions', lang), href: '/reactions/' },
        { label: song.song, href: `/reactions/${song.key}/` },
      ]}
      kicker={t('detail.reactionsOf', lang).replace('{n}', String(song.totalReactions))}
      title={`${song.artist} - ${song.song}`}
      lead={
        <>
          {t('detail.reactionsLead', lang)} <strong>{song.song}</strong> ({song.artist}){' '}
          {t('detail.reactionsLeadEnd', lang)}
        </>
      }
      meta={`${compact(song.totalViewsReactions)} views ${t('detail.inReactions', lang)}`}
    >
      <BestReactionNotice />
      <ul className="detail-page__list">
        {song.reactions.map((reaction) => (
          <li key={reaction.id} className="detail-page__item">
            <a href={`/reactions/${song.key}/${reaction.id}/`}>{reaction.title}</a>
            <span>
              {reaction.channel} · {compact(reaction.views)} views · {datePt(reaction.published)}
            </span>
          </li>
        ))}
      </ul>
      <p className="detail-page__actions">
        <a className="community-page__button" href={`/cover/${song.key}/`}>
          {t('detail.seeCover', lang)}
        </a>
      </p>
    </DetailShell>
  );
}

/** Detalhe de uma musica sugerida: `/suggestions/<id>/`. */
export function SuggestionDetailPage({
  content,
  id,
}: {
  readonly content: SiteContent;
  readonly id: string;
}): ReactElement {
  const lang = useLang();
  const item: Suggestion | undefined = content.suggestions.find((candidate) => candidate.id === id);
  if (item === undefined) {
    return <NotFoundDetail what={t('detail.missingSuggestion', lang)} />;
  }
  const others = content.suggestions.filter((candidate) => candidate.id !== item.id).slice(0, 8);

  return (
    <DetailShell
      crumbs={[
        { label: t('nav.home', lang), href: '/' },
        { label: t('nav.suggestions', lang), href: '/suggestions/' },
        { label: item.song, href: `/suggestions/${item.id}/` },
      ]}
      kicker={`${item.artist} · ${String(item.year)}`}
      title={item.title}
      lead={item.why}
      meta={duration(item.lengthSeconds)}
    >
      <ul className="detail-page__tags">
        {(item.tags ?? []).map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>
      {item.embed !== undefined && item.embed.length > 0 ? <Embed src={item.embed} title={item.title} /> : null}
      <p className="detail-page__actions">
        <a className="community-page__button" href={item.url} target="_blank" rel="noopener noreferrer">
          {t('detail.listen', lang)}
        </a>
        <a className="community-page__button" href="/suggestions/">
          {t('detail.allSuggestions', lang)}
        </a>
      </p>
      {others.length > 0 ? (
        <>
          <h2 className="detail-page__title">{t('detail.otherSuggestions', lang)}</h2>
          <ul className="detail-page__links">
            {others.map((other) => (
              <li key={other.id}>
                <a href={`/suggestions/${other.id}/`}>{other.song}</a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </DetailShell>
  );
}
