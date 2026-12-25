/**
 * Catálogo de vídeos cadastrados pela comunidade (Remixes, Mashups e Reações).
 *
 * Exibe apenas conteúdos devidamente registrados no sistema (fonte única da verdade
 * compartilhada com Rankings). O cadastro é só um campo de URL do YouTube: o
 * servidor busca título, canal, capa e views e valida pelo título se o vídeo é
 * da MAPHRA e da categoria. Nada é gravado sem sessão.
 */
import { useCallback, useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { loadCatalog } from '../features/catalog.js';
import { useLang } from '../lib/i18n.js';
import { BestReactionNotice } from '../components/BestReactionNotice.js';
import { PageLoader } from '../components/PageLoader.js';
import { useSession } from '../components/SessionBox.js';
import type { CommunityRankingEntry, CommunityRankingKind } from '../types/domain.js';

export interface CommunityCatalogPageProps {
  readonly kind: Extract<CommunityRankingKind, 'remix' | 'mashup' | 'reaction' | 'music_video'>;
}

interface SongOption {
  readonly key: string;
  readonly title: string;
}

const COPY: Record<
  CommunityCatalogPageProps['kind'],
  {
    readonly pt: {
      readonly title: string; readonly lead: string; readonly cta: string;
      readonly login: string; readonly added: string; readonly empty: string;
    };
    readonly en: {
      readonly title: string; readonly lead: string; readonly cta: string;
      readonly login: string; readonly added: string; readonly empty: string;
    };
  }
> = {
  remix: {
    pt: {
      title: 'Remixes',
      lead: 'Remixes cadastrados no sistema. Para cadastrar um novo, entre na sua conta e cole o link do YouTube: o sistema lê o título, confere se é um remix da MAPHRA e adiciona sozinho.',
      cta: 'Cadastrar remix por link',
      login: 'Entrar para cadastrar',
      added: 'Vídeo adicionado:',
      empty: 'Nenhum remix cadastrado para este filtro ainda.',
    },
    en: {
      title: 'Remixes',
      lead: 'Remixes registered in the system. To add a new one, sign in and paste the YouTube link: the system reads the title, checks that it is a MAPHRA remix and adds it.',
      cta: 'Add remix by link',
      login: 'Sign in to add',
      added: 'Video added:',
      empty: 'No remixes registered for this filter yet.',
    },
  },
  mashup: {
    pt: {
      title: 'Mashups',
      lead: 'Mashups cadastrados no sistema. Para cadastrar um novo, entre na sua conta e cole o link do YouTube: o sistema lê o título, confere se é um mashup da MAPHRA e adiciona sozinho.',
      cta: 'Cadastrar mashup por link',
      login: 'Entrar para cadastrar',
      added: 'Vídeo adicionado:',
      empty: 'Nenhum mashup cadastrado para este filtro ainda.',
    },
    en: {
      title: 'Mashups',
      lead: 'Mashups registered in the system. To add a new one, sign in and paste the YouTube link: the system reads the title, checks that it is a MAPHRA mashup and adds it.',
      cta: 'Add mashup by link',
      login: 'Sign in to add',
      added: 'Video added:',
      empty: 'No mashups registered for this filter yet.',
    },
  },
  reaction: {
    pt: {
      title: 'Reações',
      lead: 'Vídeos de reaction cadastrados no sistema. Para cadastrar um novo, entre na sua conta e cole o link do YouTube: o sistema lê o título, confere se é uma reação à MAPHRA e adiciona sozinho.',
      cta: 'Cadastrar reação por link',
      login: 'Entrar para cadastrar',
      added: 'Vídeo adicionado:',
      empty: 'Nenhuma reação cadastrada para este filtro ainda.',
    },
    en: {
      title: 'Reactions',
      lead: 'Reaction videos registered in the system. To add a new one, sign in and paste the YouTube link: the system reads the title, checks that it is a MAPHRA reaction and adds it.',
      cta: 'Add reaction by link',
      login: 'Sign in to add',
      added: 'Video added:',
      empty: 'No reactions registered for this filter yet.',
    },
  },
  music_video: {
    pt: {
      title: 'Best Music Videos',
      lead: 'Indicações da comunidade para os melhores videoclipes. Para indicar um clipe, entre na sua conta e cole o link do YouTube: o sistema busca título, canal, capa e visualizações reais automaticamente.',
      cta: 'Indicar videoclipe por link',
      login: 'Entrar para indicar',
      added: 'Videoclipe indicado:',
      empty: 'Nenhum videoclipe indicado ainda.',
    },
    en: {
      title: 'Best Music Videos',
      lead: 'Community nominations for the best music videos. To nominate one, sign in and paste the YouTube link: the system fetches the real title, channel, thumbnail and views automatically.',
      cta: 'Nominate music video by link',
      login: 'Sign in to nominate',
      added: 'Music video nominated:',
      empty: 'No music videos nominated yet.',
    },
  },
};

/** "253.986 visualizacoes" / "253,986 views" — formato do idioma da tela. */
function formatViews(views: number, lang: 'pt' | 'en'): string {
  const total = new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(views);
  return lang === 'pt' ? `${total} visualizações` : `${total} views`;
}

function resolveThumb(entry: CommunityRankingEntry): string | null {
  if (entry.presentationImage) return entry.presentationImage;
  if (entry.thumbnailUrl) return entry.thumbnailUrl;
  if (entry.platform === 'youtube' && entry.externalId) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(entry.externalId)}/hqdefault.jpg`;
  }
  return null;
}

export function CommunityCatalogPage({ kind }: CommunityCatalogPageProps): ReactElement {
  const lang = useLang();
  const { user } = useSession();
  const copy = COPY[kind][lang];

  const [entries, setEntries] = useState<readonly CommunityRankingEntry[]>([]);
  const [songs, setSongs] = useState<readonly SongOption[]>([]);
  const [songFilter, setSongFilter] = useState('');
  const [query, setQuery] = useState('');
  // Catalogo sai do mais visto para o menos visto; a nota da comunidade continua
  // visivel em cada card e pode ser escolhida como ordem.
  const [sort, setSort] = useState<'views' | 'rating'>('views');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  useEffect(() => {
    void loadCatalog()
      .then((catalog) => {
        setSongs(catalog.songs.map((song) => ({ key: song.key, title: song.title })));
      })
      .catch(() => {
        setSongs([]);
      });
  }, []);

  const loadEntries = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await api.rankings(kind, {
      limit: 50,
      sort,
      ...(songFilter ? { song: songFilter } : {}),
      ...(query.trim() ? { query: query.trim() } : {}),
    });
    if (result.ok) {
      setEntries(result.value.top);
    } else {
      setError(result.error.message);
    }
    setLoading(false);
  }, [kind, songFilter, query, sort]);

  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    const link = url.trim();
    if (link === '') return;
    setSubmitting(true);
    setSubmitMessage(null);
    // O servidor busca o video e decide: cadastra ou responde "video invalido".
    const result = await api.submitRankingByUrl({ kind, url: link });
    setSubmitting(false);
    if (!result.ok) {
      setSubmitMessage(result.error.status === 401 ? copy.login : result.error.message);
      return;
    }
    setUrl('');
    setFormOpen(false);
    const { video } = result.value;
    const views = typeof video.views === 'number' ? ` (${formatViews(video.views, lang)})` : '';
    setSubmitMessage(`${copy.added} ${video.title} — ${video.channel}${views}`);
    await loadEntries();
  };

  return (
    <section className="community-catalog" data-catalog-kind={kind}>
      <header className="page-head">
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
        <div className="catalog-actions">
          {user ? (
            <button
              type="button"
              className="btn btn--primary"
              aria-expanded={formOpen}
              onClick={() => setFormOpen((prev) => !prev)}
            >
              {copy.cta}
            </button>
          ) : (
            <a className="btn btn--primary" href="/account/">
              {copy.login}
            </a>
          )}
          <a className="btn" href={`/rankings/?kind=${kind}`}>
            {lang === 'pt' ? 'Ver no Ranking' : 'Open in Rankings'}
          </a>
        </div>
      </header>

      {kind === 'reaction' ? <BestReactionNotice /> : null}

      {submitMessage ? <p className="notice" role="status" data-catalog-message>{submitMessage}</p> : null}

      {formOpen && user ? (
        <form className="ranking-form" data-catalog-form onSubmit={(event) => void handleSubmit(event)}>
          <label>
            {lang === 'pt' ? 'Link do vídeo no YouTube' : 'YouTube video link'}
            <input
              type="url"
              name="url"
              required
              autoFocus
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </label>
          <p className="form-note">
            {kind === 'music_video'
              ? lang === 'pt'
                ? 'O sistema busca o título, o canal, a capa e as visualizações reais no YouTube e adiciona a indicação (sem restrição de artista).'
                : 'The system fetches the real title, channel, thumbnail and views from YouTube and adds the nomination (any artist).'
              : lang === 'pt'
                ? 'O sistema busca o título e o canal e confere se o vídeo é da MAPHRA. Se não for, ele avisa e não cadastra.'
                : 'The system reads the title and channel and checks that the video is MAPHRA. If it is not, it says so and adds nothing.'}
          </p>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting
              ? lang === 'pt' ? 'Conferindo no YouTube…' : 'Checking YouTube…'
              : lang === 'pt' ? 'Cadastrar vídeo' : 'Add video'}
          </button>
        </form>
      ) : null}

      <div className="catalog-filters">
        <input
          type="search"
          aria-label={lang === 'pt' ? 'Buscar conteúdo' : 'Search content'}
          placeholder={lang === 'pt' ? 'Buscar por título, canal ou música…' : 'Search by title, channel or song…'}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label={lang === 'pt' ? 'Filtrar por música' : 'Filter by song'}
          value={songFilter}
          onChange={(e) => setSongFilter(e.target.value)}
        >
          <option value="">{lang === 'pt' ? 'Todas as músicas' : 'All songs'}</option>
          {songs.map((song) => (
            <option key={song.key} value={song.key}>
              {song.title}
            </option>
          ))}
        </select>
        <select
          aria-label={lang === 'pt' ? 'Ordenar catálogo' : 'Sort catalog'}
          value={sort}
          onChange={(e) => setSort(e.target.value === 'rating' ? 'rating' : 'views')}
        >
          <option value="views">{lang === 'pt' ? 'Mais visualizados' : 'Most viewed'}</option>
          <option value="rating">{lang === 'pt' ? 'Melhor avaliados' : 'Best rated'}</option>
        </select>
      </div>

      {loading ? <PageLoader /> : null}
      {error ? <p className="error" role="alert">{error}</p> : null}
      {!loading && !error && entries.length === 0 ? <p className="empty">{copy.empty}</p> : null}

      <div className="ranking-cards">
        {entries.map((entry) => {
          const thumb = resolveThumb(entry);
          return (
            <article key={entry.id} className="ranking-card">
              {thumb ? (
                <a href={entry.url} target="_blank" rel="noopener noreferrer" className="ranking-card__thumb">
                  <img src={thumb} alt={entry.title} loading="lazy" />
                </a>
              ) : null}
              <div className="ranking-card__body">
                <h3>
                  <a href={entry.url} target="_blank" rel="noopener noreferrer">
                    {entry.title}
                  </a>
                </h3>
                <p className="ranking-card__meta">
                  {entry.author} · {entry.average.toFixed(1)} ★ ({entry.reviews}) · {formatViews(entry.views, lang)}
                  {entry.isMine ? ` · ${lang === 'pt' ? 'sua sugestão' : 'your suggestion'}` : ''}
                </p>
                {entry.description ? <p className="ranking-card__desc">{entry.description}</p> : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
