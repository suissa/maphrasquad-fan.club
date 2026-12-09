/**
 * Catálogo de vídeos cadastrados pela comunidade (Remixes, Mashups e Reações).
 *
 * Exibe apenas conteúdos devidamente registrados no sistema (fonte única da verdade
 * compartilhada com Rankings). Qualquer pessoa pode sugerir um novo item se ele ainda
 * não existir; usuários autenticados ficam vinculados à sugestão e ganham pontos no
 * MaphraGrowthz conforme aprovação e boas avaliações.
 */
import { useCallback, useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { loadCatalog } from '../features/catalog.js';
import { visitorId } from '../lib/storage.js';
import { useLang } from '../lib/i18n.js';
import { PageLoader } from '../components/PageLoader.js';
import { sessionHandle, useSession } from '../components/SessionBox.js';
import type { CommunityRankingEntry, CommunityRankingKind } from '../types/domain.js';

export interface CommunityCatalogPageProps {
  readonly kind: Extract<CommunityRankingKind, 'remix' | 'mashup' | 'reaction'>;
}

interface SongOption {
  readonly key: string;
  readonly title: string;
}

const COPY: Record<
  CommunityCatalogPageProps['kind'],
  {
    readonly pt: { readonly title: string; readonly lead: string; readonly cta: string; readonly empty: string };
    readonly en: { readonly title: string; readonly lead: string; readonly cta: string; readonly empty: string };
  }
> = {
  remix: {
    pt: {
      title: 'Remixes',
      lead: 'Remixes cadastrados no sistema. Se um remix ainda não existe aqui, sugira abaixo — usuários logados ficam vinculados ao conteúdo e ganham pontos quanto melhor for avaliado.',
      cta: 'Sugerir novo remix',
      empty: 'Nenhum remix cadastrado para este filtro ainda.',
    },
    en: {
      title: 'Remixes',
      lead: 'Remixes registered in the system. If a remix is missing, suggest it below — signed-in users stay linked to the entry and earn points as it gets rated.',
      cta: 'Suggest new remix',
      empty: 'No remixes registered for this filter yet.',
    },
  },
  mashup: {
    pt: {
      title: 'Mashups',
      lead: 'Mashups cadastrados no sistema. Se um mashup ainda não existe aqui, sugira abaixo — usuários logados ficam vinculados ao conteúdo e ganham pontos quanto melhor for avaliado.',
      cta: 'Sugerir novo mashup',
      empty: 'Nenhum mashup cadastrado para este filtro ainda.',
    },
    en: {
      title: 'Mashups',
      lead: 'Mashups registered in the system. If a mashup is missing, suggest it below — signed-in users stay linked to the entry and earn points as it gets rated.',
      cta: 'Suggest new mashup',
      empty: 'No mashups registered for this filter yet.',
    },
  },
  reaction: {
    pt: {
      title: 'Reações',
      lead: 'Vídeos de reaction cadastrados no sistema. Se uma reação ainda não existe aqui, sugira abaixo — usuários logados ficam vinculados ao conteúdo e ganham pontos quanto melhor for avaliado.',
      cta: 'Sugerir nova reação',
      empty: 'Nenhuma reação cadastrada para este filtro ainda.',
    },
    en: {
      title: 'Reactions',
      lead: 'Reaction videos registered in the system. If a reaction is missing, suggest it below — signed-in users stay linked to the entry and earn points as it gets rated.',
      cta: 'Suggest new reaction',
      empty: 'No reactions registered for this filter yet.',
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
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const [songKey, setSongKey] = useState('');
  const [description, setDescription] = useState('');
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
    setSubmitting(true);
    setSubmitMessage(null);
    const result = await api.submitRanking({
      kind,
      title,
      author,
      url,
      description,
      visitorId: visitorId(),
      ...(songKey ? { songKey } : {}),
    });
    setSubmitting(false);
    if (!result.ok) {
      setSubmitMessage(result.error.message);
      return;
    }
    setTitle('');
    setAuthor('');
    setUrl('');
    setSongKey('');
    setDescription('');
    setFormOpen(false);
    setSubmitMessage(
      lang === 'pt'
        ? 'Sugestão registrada e enviada para moderação. Após aprovação, ela aparece aqui e no Ranking.'
        : 'Suggestion registered and sent for moderation. Once approved, it appears here and in Rankings.',
    );
    await loadEntries();
  };

  return (
    <section className="community-catalog" data-catalog-kind={kind}>
      <header className="page-head">
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
        <div className="catalog-actions">
          <button
            type="button"
            className="btn btn--primary"
            aria-expanded={formOpen}
            onClick={() => setFormOpen((prev) => !prev)}
          >
            {copy.cta}
          </button>
          <a className="btn" href={`/rankings/?kind=${kind}`}>
            {lang === 'pt' ? 'Ver no Ranking' : 'Open in Rankings'}
          </a>
        </div>
      </header>

      {submitMessage ? <p className="notice" role="status">{submitMessage}</p> : null}

      {formOpen ? (
        <form className="ranking-form" onSubmit={(event) => void handleSubmit(event)}>
          <p className="form-note">
            {user
              ? lang === 'pt'
                ? `Sugestão vinculada à sua conta (@${sessionHandle(user)}) para pontuação no MaphraGrowthz.`
                : `Linked to your account (@${sessionHandle(user)}) for MaphraGrowthz points.`
              : lang === 'pt'
                ? 'Dica: entre na sua Conta para vincular esta sugestão ao seu perfil e ganhar pontos.'
                : 'Tip: sign in to your Account to link this suggestion to your profile and earn points.'}
          </p>
          <label>
            {lang === 'pt' ? 'Título' : 'Title'}
            <input type="text" required minLength={3} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label>
            {lang === 'pt' ? 'Autoria / Canal' : 'Author / Channel'}
            <input type="text" required value={author} onChange={(e) => setAuthor(e.target.value)} />
          </label>
          <label>
            URL (https)
            <input type="url" required placeholder="https://www.youtube.com/watch?v=..." value={url} onChange={(e) => setUrl(e.target.value)} />
          </label>
          <label>
            {lang === 'pt' ? 'Música relacionada' : 'Related song'}
            <select value={songKey} onChange={(e) => setSongKey(e.target.value)}>
              <option value="">{lang === 'pt' ? 'Selecione (opcional)' : 'Select (optional)'}</option>
              {songs.map((song) => (
                <option key={song.key} value={song.key}>
                  {song.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            {lang === 'pt' ? 'Descrição (mín. 20 caracteres)' : 'Description (min. 20 chars)'}
            <textarea required minLength={20} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? (lang === 'pt' ? 'Enviando…' : 'Sending…') : lang === 'pt' ? 'Cadastrar conteúdo' : 'Register content'}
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
