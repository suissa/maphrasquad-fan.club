/**
 * `/blog/` — artigos em React.
 *
 * O HTML antigo (`src/assets/blog.html` + `blog.js`) montava o blog em cima do
 * DOM imperativo: lista, artigo, like, estrelas, comentarios e o formulario de
 * compartilhamento eram todos strings de HTML. Aqui cada pedaco e componente e
 * as mesmas rotas da API sao reusedas pelo cliente tipado (`lib/api.ts`):
 *
 *  - `GET  /api/community?scope=blog&target=<slug>`  — hearts, rating e comentarios
 *  - `POST /api/hearts`    `{ scope: 'blog', target, visitorId, on }`
 *  - `POST /api/ratings`   `{ scope: 'blog', target, visitorId, rating }` (1..5)
 *  - `POST /api/comments`  `{ scope: 'blog', target, body, visitorId }`
 *  - `POST /api/blog/share` `{ slug, publicUrl }` (exige sessao)
 *
 * A pagina NAO tem hero proprio: o cabecalho e o do app (`Nav`) e o `<main>`
 * comeca direto no filtro/lista, como no resto do sistema React.
 */
import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactElement } from 'react';
import { api, loadGeneratedJson } from '../lib/api.js';
import { norm } from '../lib/escape.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import { useRouter } from '../lib/router.js';
import { visitorId } from '../lib/storage.js';
import {
  articlesInLang,
  findArticle,
  renderMarkdown,
  type BlogArticle,
} from '../features/blog.js';
import { PageLoader } from '../components/PageLoader.js';
import type { Comment, CommunityPayload } from '../types/domain.js';

const ARTICLES_PATH = '/data/blog-articles.json';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly articles: readonly BlogArticle[] }
  | { readonly kind: 'error'; readonly message: string };

function isArticle(value: unknown): value is BlogArticle {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item['slug'] === 'string' && typeof item['title'] === 'string' && typeof item['body'] === 'string';
}

function asArticles(value: unknown): readonly BlogArticle[] {
  return Array.isArray(value) ? value.filter(isArticle) : [];
}

function useArticles(initial?: readonly BlogArticle[]): LoadState {
  const [state, setState] = useState<LoadState>(
    initial === undefined ? { kind: 'loading' } : { kind: 'ready', articles: initial },
  );

  useEffect(() => {
    // prerender: os artigos ja vieram do disco, sem fetch no navegador
    if (initial !== undefined) return;
    const controller = new AbortController();
    void (async () => {
      const generated = await loadGeneratedJson<unknown>(ARTICLES_PATH, controller.signal);
      let cms: readonly BlogArticle[] = [];
      try {
        const response = await fetch('/api/blog/articles', { credentials: 'same-origin', signal: controller.signal });
        if (response.ok) {
          const payload = await response.json() as { articles?: unknown };
          cms = asArticles(payload.articles);
        }
      } catch { /* PostgreSQL CMS is optional for static-only deployments. */ }
      if (controller.signal.aborted) return;
      const base = generated.ok ? asArticles(generated.value) : [];
      const merged = new Map<string, BlogArticle>();
      for (const article of base) merged.set(`${article.slug}-${article.language}`, article);
      for (const article of cms) merged.set(`${article.slug}-${article.language}`, article);
      setState({ kind: 'ready', articles: [...merged.values()] });
    })();
    return () => controller.abort();
  }, [initial]);

  return state;
}

function formatDate(value: string, lang: Lang): string {
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) return value;
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', { dateStyle: 'long' }).format(timestamp);
}

/* --------------------------------- lista ---------------------------------- */

function ArticleCard({
  article,
  lang,
  onOpen,
}: {
  readonly article: BlogArticle;
  readonly lang: Lang;
  readonly onOpen: (slug: string) => void;
}): ReactElement {
  return (
    <li className="community-card forum-topic blog-card">
      <p className="community-card__eyebrow blog-date">{formatDate(article.date, lang)}</p>
      <h2>
        <a
          href={`/blog/${encodeURIComponent(article.slug)}/`}
          onClick={(event) => {
            event.preventDefault();
            onOpen(article.slug);
          }}
        >
          {article.title}
        </a>
      </h2>
      <p className="forum-excerpt">{article.excerpt}</p>
      <div className="forum-topic__footer">
        {article.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
        <button className="blog-read" type="button" onClick={() => onOpen(article.slug)}>
          {t('blog.read', lang)} →
        </button>
      </div>
    </li>
  );
}

/**
 * Lista dos artigos: mesma identidade do forum (`community-page` + `forum-*`).
 * Nada antes do primeiro post — sem hero, sem kicker, sem filtro no topo.
 */
function ArticleList({
  articles,
  lang,
  onOpen,
}: {
  readonly articles: readonly BlogArticle[];
  readonly lang: Lang;
  readonly onOpen: (slug: string) => void;
}): ReactElement {
  const [query, setQuery] = useState('');
  const needle = norm(query.trim().replace(/^#/, ''));

  const filtered = useMemo(() => {
    if (needle.length === 0) return articles;
    return articles.filter((article) => {
      const text = norm([article.title, article.excerpt, article.body, article.tags.join(' ')].join(' '));
      return text.includes(needle);
    });
  }, [articles, needle]);

  return (
    <article className="community-page forum-page blog-page">
      <ul className="community-cards forum-topics blog-list">
        {filtered.length === 0 ? (
          <li className="forum-empty">{articles.length === 0 ? t('blog.empty', lang) : t('blog.noMatches', lang)}</li>
        ) : (
          filtered.map((article) => (
            <ArticleCard
              key={`${article.slug}-${article.language}`}
              article={article}
              lang={lang}
              onOpen={onOpen}
            />
          ))
        )}
      </ul>

      <label className="community-page__search blog-search">
        <span>{t('blog.filterLabel', lang)}</span>
        <input
          type="search"
          value={query}
          placeholder={t('blog.filterPlaceholder', lang)}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      </label>
    </article>
  );
}

/* ------------------------------ interações -------------------------------- */

interface CommunityState {
  readonly hearts: { readonly count: number; readonly mine: boolean };
  readonly rating: { readonly avg: number; readonly count: number; readonly mine: number };
  readonly comments: readonly Comment[];
}

const EMPTY_STATE: CommunityState = {
  hearts: { count: 0, mine: false },
  rating: { avg: 0, count: 0, mine: 0 },
  comments: [],
};

function toState(payload: CommunityPayload | undefined): CommunityState {
  if (payload === undefined) return EMPTY_STATE;
  const comments = payload.comments;
  return {
    hearts: payload.hearts ?? EMPTY_STATE.hearts,
    rating: payload.ratings ?? EMPTY_STATE.rating,
    comments: Array.isArray(comments) ? comments : [],
  };
}

function Stars({
  value,
  mine,
  lang,
  onRate,
}: {
  readonly value: number;
  readonly mine: number;
  readonly lang: Lang;
  readonly onRate: (stars: number) => void;
}): ReactElement {
  return (
    <div className="blog-rating">
      <span>{t('blog.rating', lang)}</span>
      <div className="blog-stars" role="group" aria-label={t('blog.rating', lang)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={star <= mine ? 'is-active' : undefined}
            aria-label={`${star} ${t('blog.stars', lang)}`}
            aria-pressed={star <= mine}
            onClick={() => onRate(star)}
          >
            ★
          </button>
        ))}
      </div>
      <small>{value > 0 ? `${value.toFixed(1)} / 5` : '—'}</small>
    </div>
  );
}

function CommentForm({
  lang,
  onSubmit,
}: {
  readonly lang: Lang;
  readonly onSubmit: (input: { readonly author: string; readonly body: string }) => Promise<boolean>;
}): ReactElement {
  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (busy || body.trim().length === 0) return;
    setBusy(true);
    void onSubmit({ author, body }).then((ok) => {
      setBusy(false);
      if (ok) {
        setBody('');
      }
    });
  };

  return (
    <form className="blog-comment-form" onSubmit={submit}>
      <input
        name="author"
        maxLength={24}
        autoComplete="nickname"
        value={author}
        placeholder={t('blog.author', lang)}
        onChange={(event) => setAuthor(event.currentTarget.value)}
      />
      <textarea
        name="body"
        maxLength={600}
        required
        value={body}
        placeholder={t('blog.placeholder', lang)}
        onChange={(event) => setBody(event.currentTarget.value)}
      />
      <button type="submit" disabled={busy}>
        {t('blog.send', lang)}
      </button>
    </form>
  );
}

function ShareForm({ slug, lang }: { readonly slug: string; readonly lang: Lang }): ReactElement {
  const [open, setOpen] = useState(false);
  const [publicUrl, setPublicUrl] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    void api.blogShare({ slug, publication: publicUrl }).then((result) => {
      setBusy(false);
      setStatus(result.ok ? t('blog.sharePending', lang) : t('blog.articleError', lang));
      if (result.ok) setPublicUrl('');
    });
  };

  return (
    <>
      <button className="blog-action" type="button" onClick={() => setOpen((value) => !value)}>
        ↗ {t('blog.share', lang)}
      </button>
      {open ? (
        <form className="blog-share-form" onSubmit={submit}>
          <p>{t('blog.shareHelp', lang)}</p>
          <label>
            {t('blog.publicUrl', lang)}
            <input
              name="publicUrl"
              type="url"
              placeholder="https://"
              required
              value={publicUrl}
              onChange={(event) => setPublicUrl(event.currentTarget.value)}
            />
          </label>
          <button type="submit" disabled={busy}>
            {t('blog.submitShare', lang)}
          </button>
          {status.length > 0 ? <p role="status">{status}</p> : null}
        </form>
      ) : null}
    </>
  );
}

/* -------------------------------- artigo ---------------------------------- */

function ArticleView({
  article,
  lang,
  onBack,
}: {
  readonly article: BlogArticle;
  readonly lang: Lang;
  readonly onBack: () => void;
}): ReactElement {
  const [state, setState] = useState<CommunityState>(EMPTY_STATE);
  const scrollTop = useCallback((): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const load = useCallback(
    (signal?: AbortSignal): void => {
      void api.community('blog', article.slug, visitorId(), signal).then((result) => {
        if (result.ok) setState(toState(result.value));
      });
    },
    [article.slug],
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const like = (): void => {
    void api
      .setHeart({ scope: 'blog', target: article.slug, visitorId: visitorId(), on: !state.hearts.mine })
      .then((result) => {
        if (result.ok) setState((current) => ({ ...current, hearts: result.value.hearts }));
      });
  };

  const rate = (stars: number): void => {
    void api.setRating({ scope: 'blog', target: article.slug, rating: stars, visitorId: visitorId() }).then((result) => {
      if (result.ok) setState((current) => ({ ...current, rating: result.value.rating }));
    });
  };

  const comment = (input: { readonly author: string; readonly body: string }): Promise<boolean> => {
    const name = input.author.trim();
    const text = name.length > 0 ? `${name}: ${input.body.trim()}` : input.body.trim();
    return api.comment({ scope: 'blog', target: article.slug, body: text, visitorId: visitorId() }).then((result) => {
      if (!result.ok) return false;
      load();
      return true;
    });
  };

  const html = useMemo(() => renderMarkdown(article.body), [article.body]);

  return (
    <article className="community-page forum-page blog-page">
      <div className="blog-article">
      <button className="blog-back" type="button" onClick={onBack}>
        ← {t('blog.back', lang)}
      </button>
      <p className="blog-date">{formatDate(article.date, lang)}</p>
      <h1>{article.title}</h1>
      {article.excerpt.length > 0 ? <p className="blog-excerpt">{article.excerpt}</p> : null}
      <div className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />

      <section className="blog-actions">
        <button
          className={state.hearts.mine ? 'blog-action is-active' : 'blog-action'}
          type="button"
          aria-pressed={state.hearts.mine}
          onClick={like}
        >
          {state.hearts.mine ? '♥' : '♡'} {t('blog.like', lang)} <b>{state.hearts.count}</b>
        </button>
        <Stars value={state.rating.avg} mine={state.rating.mine} lang={lang} onRate={rate} />
        <ShareForm slug={article.slug} lang={lang} />
      </section>

      <section className="blog-comments">
        <h2>{t('blog.comments', lang)}</h2>
        <CommentForm lang={lang} onSubmit={comment} />
        <p className="blog-auth-note">{t('blog.login', lang)}</p>
        {state.comments.length === 0 ? (
          <p className="blog-empty">{t('blog.first', lang)}</p>
        ) : (
          state.comments.map((item) => (
            <article className="blog-comment" key={item.id}>
              <b>{item.author}</b>
              <time dateTime={item.created_at}>
                {new Date(item.created_at).toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')}
              </time>
              <p>{item.body}</p>
            </article>
          ))
        )}
      </section>
      <p className="blog-static">
        <a href={`/blog.html?article=${encodeURIComponent(article.slug)}`} onClick={scrollTop}>
          {t('blog.static', lang)}
        </a>
      </p>
      </div>
    </article>
  );
}

/* --------------------------------- pagina --------------------------------- */

/**
 * A rota aceita o slug em duas formas, como o resto do app:
 *  - `/blog/<slug>/`            (rota limpa, canonica)
 *  - `/blog/?article=<slug>`    (deep link do site antigo e dos feeds)
 */
function slugFromPath(path: string): string {
  const match = /^\/blog\/(?:en\/)?([^/]+)\/$/.exec(path);
  if (match !== null && match[1] !== undefined) return decodeURIComponent(match[1]);
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get('article') ?? '';
}

export function BlogPage({
  initialArticles,
}: {
  readonly initialArticles?: readonly BlogArticle[] | undefined;
} = {}): ReactElement {
  const lang = useLang();
  const { navigate } = useRouter();
  const loaded = useArticles(initialArticles);
  const path = useRouter().path;
  const slug = slugFromPath(path);

  const open = useCallback(
    (next: string) => {
      navigate(`/blog/${encodeURIComponent(next)}/`);
    },
    [navigate],
  );
  const back = useCallback(() => {
    navigate('/blog/');
  }, [navigate]);

  if (loaded.kind === 'loading') return <PageLoader />;
  if (loaded.kind === 'error') {
    return (
      <article className="community-page forum-page blog-page">
        <p className="forum-empty">{`${t('blog.error', lang)} ${loaded.message}`}</p>
      </article>
    );
  }

  const articles = articlesInLang(loaded.articles, lang);
  // `/blog/<slug>-en/` diz o idioma do artigo na propria URL: sem tirar o
  // sufixo o slug nao casa com o artigo e a pagina dizia "não encontrado".
  const inglesNaRota = slug.endsWith('-en');
  const slugArtigo = inglesNaRota ? slug.slice(0, -3) : slug;

  if (slugArtigo.length > 0) {
    const article = findArticle(loaded.articles, slugArtigo, inglesNaRota ? 'en' : lang);
    if (article !== undefined) return <ArticleView article={article} lang={inglesNaRota ? 'en' : lang} onBack={back} />;
    return (
      <article className="community-page forum-page blog-page">
        <p className="forum-empty">{t('blog.missing', lang)}</p>
        <button className="blog-back" type="button" onClick={back}>
          ← {t('blog.back', lang)}
        </button>
        <a className="blog-read" href={`/blog.html?article=${encodeURIComponent(slug)}`}>
          {t('blog.static', lang)}
        </a>
      </article>
    );
  }

  return <ArticleList articles={articles} lang={lang} onOpen={open} />;
}
