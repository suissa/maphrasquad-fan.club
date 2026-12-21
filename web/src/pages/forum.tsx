/**
 * Fórum da comunidade — versão React.
 *
 * Antes esta tela era um HTML gerado (`scripts/pages/forum.mjs` + `assets/forum.js`),
 * com fontes do site antigo. Agora ela vive no app e herda a tipografia padrão
 * do React (títulos em Supernova, texto em Expletus Sans — ver `styles/pages.css`).
 *
 * A API não mudou: `web/src/lib/api.ts` já expunha as leituras e ganhou as
 * escritas (criar discussão, responder, votar, denunciar). Regras de negócio
 * continuam no servidor:
 *  - somente sessão publica, responde, vota e denuncia (401 sem sessão);
 *  - voto é -1, 0 ou 1 por usuário e alvo, com agregados calculados na API;
 *  - a árvore de respostas já vem pronta (`replies` aninhadas) e limitada em
 *    profundidade pelo servidor — a tela só desenha.
 */
import { useCallback, useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import { useSession } from '../components/SessionBox.js';
import type {
  ForumCategory,
  ForumReply,
  ForumReportReason,
  ForumTopic,
  ForumVote,
} from '../types/domain.js';

const PAGE_SIZE = 20;

const SORTS = ['newest', 'active', 'popular', 'oldest'] as const;
type Sort = (typeof SORTS)[number];

const REPORT_REASONS: readonly ForumReportReason[] = [
  'spam',
  'harassment',
  'hate',
  'sexual',
  'violence',
  'misinformation',
  'other',
];

type ListState =
  | { readonly kind: 'loading' }
  | {
      readonly kind: 'ready';
      readonly topics: readonly ForumTopic[];
      readonly total: number;
      readonly page: number;
      readonly pages: number;
    }
  | { readonly kind: 'error' };

type DetailState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly topic: ForumTopic; readonly replies: readonly ForumReply[] }
  | { readonly kind: 'notFound' }
  | { readonly kind: 'error' };

interface Votable {
  readonly id: string;
  readonly score: number;
  readonly myVote: ForumVote;
}

function fill(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    values[key] === undefined ? whole : String(values[key]),
  );
}

function dateLabel(iso: string, lang: Lang): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsed);
}

function authorLabel(author: { readonly name: string; readonly nick: string | null }): string {
  return author.nick ?? author.name;
}

function CategoryOptions({
  categories,
  includeAll,
  lang,
}: {
  readonly categories: readonly ForumCategory[];
  readonly includeAll: boolean;
  readonly lang: Lang;
}): ReactElement {
  return (
    <>
      {includeAll ? <option value="">{t('forum.allCategories', lang)}</option> : null}
      {categories.map((category) => (
        <option key={category.id} value={category.id}>
          {category.name}
        </option>
      ))}
    </>
  );
}

function VoteButtons({
  targetType,
  item,
  lang,
  busy,
  onVote,
}: {
  readonly targetType: 'topic' | 'reply';
  readonly item: Votable;
  readonly lang: Lang;
  readonly busy: boolean;
  readonly onVote: (targetType: 'topic' | 'reply', item: Votable, value: ForumVote) => void;
}): ReactElement {
  return (
    <div className="forum-votes">
      <button
        type="button"
        className="forum-vote"
        aria-label={t('forum.voteUp', lang)}
        aria-pressed={item.myVote === 1}
        disabled={busy}
        onClick={() => onVote(targetType, item, item.myVote === 1 ? 0 : 1)}
      >
        ▲
      </button>
      <span className="forum-votes__score">{item.score}</span>
      <button
        type="button"
        className="forum-vote"
        aria-label={t('forum.voteDown', lang)}
        aria-pressed={item.myVote === -1}
        disabled={busy}
        onClick={() => onVote(targetType, item, item.myVote === -1 ? 0 : -1)}
      >
        ▼
      </button>
    </div>
  );
}

function ReportBox({
  targetType,
  targetId,
  lang,
  onNotice,
}: {
  readonly targetType: 'topic' | 'reply';
  readonly targetId: string;
  readonly lang: Lang;
  readonly onNotice: (message: string, error?: boolean) => void;
}): ReactElement {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const reason = String(data.get('reason') ?? 'other') as ForumReportReason;
    const details = String(data.get('details') ?? '').trim();
    setBusy(true);
    const result = await api.forumReport({ targetType, targetId, reason, details });
    setBusy(false);
    if (!result.ok) {
      onNotice(result.error.status === 401 ? t('forum.signInToReport', lang) : t('forum.reportError', lang), true);
      return;
    }
    setOpen(false);
    onNotice(t('forum.reported', lang));
  }

  if (!open) {
    return (
      <button
        type="button"
        className="forum-report__open"
        aria-label={t('forum.reportAria', lang)}
        onClick={() => setOpen(true)}
      >
        {t('forum.report', lang)}
      </button>
    );
  }

  return (
    <form className="forum-report__form" onSubmit={(event) => void submit(event)}>
      <p className="forum-report__title">{t('forum.reportTitle', lang)}</p>
      <label>
        {t('forum.reportReason', lang)}
        <select name="reason" defaultValue="other">
          {REPORT_REASONS.map((reason) => (
            <option key={reason} value={reason}>
              {t(`forum.reason.${reason}`, lang)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('forum.reportDetails', lang)}
        <input name="details" type="text" maxLength={1000} />
      </label>
      <div className="forum-report__actions">
        <button type="submit" disabled={busy}>
          {t('forum.reportSend', lang)}
        </button>
        <button type="button" className="forum-report__cancel" onClick={() => setOpen(false)}>
          {t('forum.reportCancel', lang)}
        </button>
      </div>
    </form>
  );
}

function ReplyTree({
  replies,
  lang,
  busy,
  onVote,
  onNotice,
}: {
  readonly replies: readonly ForumReply[];
  readonly lang: Lang;
  readonly busy: boolean;
  readonly onVote: (targetType: 'topic' | 'reply', item: Votable, value: ForumVote) => void;
  readonly onNotice: (message: string, error?: boolean) => void;
}): ReactElement | null {
  if (replies.length === 0) return null;
  return (
    <>
      {replies.map((reply) => (
        <article className="forum-reply" key={reply.id} data-forum-reply={reply.id}>
          <p className="forum-meta">
            {authorLabel(reply.author)} · {dateLabel(reply.createdAt, lang)}
          </p>
          <p className="forum-body">
            {reply.status === 'deleted' ? <em>—</em> : reply.body}
          </p>
          {reply.status !== 'deleted' ? (
            <div className="forum-actions">
              <VoteButtons targetType="reply" item={reply} lang={lang} busy={busy} onVote={onVote} />
              <ReportBox targetType="reply" targetId={reply.id} lang={lang} onNotice={onNotice} />
            </div>
          ) : null}
          {reply.replies.length > 0 ? (
            <div className="forum-replies__nested">
              <ReplyTree
                replies={reply.replies}
                lang={lang}
                busy={busy}
                onVote={onVote}
                onNotice={onNotice}
              />
            </div>
          ) : null}
        </article>
      ))}
    </>
  );
}

export function ForumPage(): ReactElement {
  const lang = useLang();
  const session = useSession();

  // A discussão aberta vive na query (`?topic=…`): o app é servido em `/app/`
  // e navegar para um caminho novo trocaria a base. A query mantém a URL
  // recarregável e o botão voltar do navegador funcionando.
  const [openTopic, setOpenTopic] = useState<string | undefined>(
    () => typeof window === "undefined" ? undefined : new URLSearchParams(window.location.search).get('topic') ?? undefined,
  );
  const activeTopicId = openTopic;

  const [categories, setCategories] = useState<readonly ForumCategory[]>([]);
  const [category, setCategory] = useState('');
  const [queryDraft, setQueryDraft] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('newest');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>({ kind: 'loading' });
  const [detail, setDetail] = useState<DetailState | null>(null);
  const [notice, setNotice] = useState<{ readonly message: string; readonly error: boolean } | null>(null);
  const [busyVote, setBusyVote] = useState(false);
  const [sending, setSending] = useState(false);
  const [revision, setRevision] = useState(0);

  const onNotice = useCallback((message: string, error = false): void => {
    setNotice(message.length > 0 ? { message, error } : null);
  }, []);

  function openTopicView(id: string): void {
    setNotice(null);
    setOpenTopic(id);
    window.history.pushState({}, '', `?topic=${encodeURIComponent(id)}`);
    window.scrollTo({ top: 0 });
  }

  function closeTopicView(): void {
    setNotice(null);
    setOpenTopic(undefined);
    window.history.pushState({}, '', window.location.pathname);
    window.scrollTo({ top: 0 });
  }

  // botão voltar/avançar do navegador: a query é a fonte da verdade
  useEffect(() => {
    const onPop = (): void => {
      setOpenTopic(new URLSearchParams(window.location.search).get('topic') ?? undefined);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  /* categorias: uma vez por idioma (o rótulo vem da API) */
  useEffect(() => {
    const controller = new AbortController();
    void api.forumCategories(controller.signal).then((result) => {
      if (controller.signal.aborted || !result.ok) return;
      setCategories(result.value);
    });
    return () => controller.abort();
  }, []);

  /* lista: só quando não há discussão aberta */
  useEffect(() => {
    if (activeTopicId !== undefined) return;
    setDetail(null);
    const controller = new AbortController();
    setList({ kind: 'loading' });
    void api
      .forumTopics(
        { category, query, sort, page, limit: PAGE_SIZE },
        controller.signal,
      )
      .then((result) => {
        if (controller.signal.aborted) return;
        if (!result.ok) {
          setList({ kind: 'error' });
          return;
        }
        setList({
          kind: 'ready',
          topics: result.value.topics,
          total: result.value.total,
          page: result.value.page,
          pages: Math.max(1, result.value.pages),
        });
      });
    return () => controller.abort();
  }, [activeTopicId, category, query, sort, page, revision]);

  /* discussão aberta: tópico + árvore de respostas */
  useEffect(() => {
    if (activeTopicId === undefined) return;
    const controller = new AbortController();
    setDetail({ kind: 'loading' });
    void Promise.all([
      api.forumTopic(activeTopicId, controller.signal),
      api.forumReplies(activeTopicId, controller.signal),
    ]).then(([topicResult, repliesResult]) => {
      if (controller.signal.aborted) return;
      if (!topicResult.ok) {
        setDetail({ kind: topicResult.error.status === 404 ? 'notFound' : 'error' });
        return;
      }
      setDetail({
        kind: 'ready',
        topic: topicResult.value,
        replies: repliesResult.ok ? repliesResult.value : [],
      });
    });
    return () => controller.abort();
  }, [activeTopicId, revision]);

  async function vote(
    targetType: 'topic' | 'reply',
    item: Votable,
    value: ForumVote,
  ): Promise<void> {
    setBusyVote(true);
    setNotice(null);
    const result = await api.forumVote({ targetType, targetId: item.id, value });
    setBusyVote(false);
    if (!result.ok) {
      onNotice(result.error.status === 401 ? t('forum.signInToVote', lang) : t('forum.voteError', lang), true);
      return;
    }
    setRevision((current) => current + 1);
  }

  async function publish(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setNotice(null);
    const result = await api.forumCreateTopic({
      categoryId: String(data.get('categoryId') ?? ''),
      title: String(data.get('title') ?? '').trim(),
      body: String(data.get('body') ?? '').trim(),
    });
    setSending(false);
    if (!result.ok) {
      onNotice(
        result.error.status === 401 ? t('forum.signInToPost', lang) : t('forum.publishError', lang),
        true,
      );
      return;
    }
    form.reset();
    // abre a discussão primeiro: `openTopicView` limpa o aviso anterior
    openTopicView(result.value.id);
    onNotice(t('forum.published', lang));
  }

  async function reply(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (activeTopicId === undefined) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setNotice(null);
    const result = await api.forumCreateReply(activeTopicId, {
      body: String(data.get('body') ?? '').trim(),
    });
    setSending(false);
    if (!result.ok) {
      onNotice(
        result.error.status === 401 ? t('forum.signInToReply', lang) : t('forum.replyError', lang),
        true,
      );
      return;
    }
    form.reset();
    onNotice(t('forum.replyPosted', lang));
    setRevision((current) => current + 1);
  }

  function submitSearch(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setPage(1);
    setQuery(queryDraft.trim());
  }

  const status =
    notice !== null ? (
      <p className={notice.error ? 'community-page__notice' : 'community-page__status'} role="status">
        {notice.message}
      </p>
    ) : null;

  /* ------------------------------ discussão ------------------------------ */
  if (activeTopicId !== undefined) {
    return (
      <article className="community-page forum-page">
        <button type="button" className="forum-back" onClick={closeTopicView}>
          {t('forum.back', lang)}
        </button>
        {detail === null || detail.kind === 'loading' ? (
          <p className="forum-status" role="status">
            {t('forum.loadingTopic', lang)}
          </p>
        ) : null}
        {detail?.kind === 'notFound' ? (
          <p className="community-page__notice" role="alert">
            {t('forum.notFound', lang)}
          </p>
        ) : null}
        {detail?.kind === 'error' ? (
          <p className="community-page__notice" role="alert">
            {t('forum.detailError', lang)}
          </p>
        ) : null}
        {detail?.kind === 'ready' ? (
          <>
            <header className="community-page__hero forum-detail__hero">
              <p className="community-page__kicker">{detail.topic.category.name}</p>
              <h1 data-forum-topic={detail.topic.id}>{detail.topic.title}</h1>
              <p className="forum-meta">
                {authorLabel(detail.topic.author)} · {dateLabel(detail.topic.createdAt, lang)}
              </p>
            </header>
            <p className="forum-body forum-body--topic">{detail.topic.body}</p>
            <div className="forum-actions">
              <VoteButtons
                targetType="topic"
                item={detail.topic}
                lang={lang}
                busy={busyVote}
                onVote={(type, item, value) => void vote(type, item, value)}
              />
              <ReportBox
                targetType="topic"
                targetId={detail.topic.id}
                lang={lang}
                onNotice={onNotice}
              />
            </div>
            {status}
            <section className="forum-section" aria-label={t('forum.replies', lang)}>
              <h2>
                {t('forum.replies', lang)} ({detail.topic.replyCount})
              </h2>
              <div className="forum-replies">
                <ReplyTree
                  replies={detail.replies}
                  lang={lang}
                  busy={busyVote}
                  onVote={(type, item, value) => void vote(type, item, value)}
                  onNotice={onNotice}
                />
              </div>
            </section>
            {session.loading ? null : session.user === null ? (
              <p className="community-page__notice">
                <a href="/account/">{t('forum.signInToReply', lang)}</a>
              </p>
            ) : (
              <form className="community-form forum-form forum-reply-form" onSubmit={(event) => void reply(event)}>
                <label>
                  {t('forum.replyLabel', lang)}
                  <textarea
                    name="body"
                    rows={4}
                    required
                    maxLength={12000}
                    placeholder={t('forum.replyPlaceholder', lang)}
                  />
                </label>
                <button type="submit" disabled={sending}>
                  {t('forum.sendReply', lang)}
                </button>
              </form>
            )}
          </>
        ) : null}
      </article>
    );
  }

  /* -------------------------------- lista -------------------------------- */
  return (
    <article className="community-page forum-page" data-topic="reddit maphra">
      <header className="community-page__hero forum-list__hero">
        <h1>{t('forum.title', lang)}</h1>
        <p className="lead">{t('forum.intro', lang)}</p>
      </header>

      <section
        className="forum-manifesto"
        aria-label={lang === 'en' ? 'Reddit Maphra — Open Community Manifesto' : 'Reddit Maphra — Manifesto da Comunidade Aberta'}
        data-entity="reddit maphra"
      >
        <div className="forum-manifesto__head">
          <span className="forum-manifesto__kicker">
            <strong>Reddit Maphra</strong> · {lang === 'en' ? 'Open Fan Floor' : 'Espaço Aberto'}
          </span>
          <ul className="forum-manifesto__pills" aria-label="Reddit Maphra highlights">
            <li>{lang === 'en' ? 'Zero shadowbans' : 'Zero shadowban'}</li>
            <li>{lang === 'en' ? 'Phone-verified' : 'Conta via celular'}</li>
            <li>{lang === 'en' ? 'No bot filters' : 'Sem filtro de bot'}</li>
          </ul>
        </div>

        <h2 className="forum-manifesto__title">
          {lang === 'en' ? 'This is not Reddit.' : 'Isso aqui não é Reddit.'}
        </h2>

        {lang === 'en' ? (
          <div className="forum-manifesto__copy">
            <p>
              <strong>This is not Reddit.</strong> Nobody gets auto-banned, shadowbanned, or has posts wiped out over a
              bot filter, an arbitrary mod, or an external link.
            </p>
            <p>
              <strong>Got an account? You can post.</strong> Covers, reactions, vocal breakdowns, mashups, galleries,
              healthy debates, or anything about Maphra — the floor is yours.
            </p>
            <p>
              And the reason it works this way is simple: accounts here are tied directly to your phone, not a throwaway
              email. Less spam, fewer fakes, zero storefront censorship.
            </p>
          </div>
        ) : (
          <div className="forum-manifesto__copy">
            <p>
              <strong>Isso aqui não é Reddit.</strong> Aqui ninguém leva ban automático, shadowban ou post derrubado por
              causa de filtro de bot, moderador arbitrário ou link externo.
            </p>
            <p>
              <strong>Tem conta? Pode postar.</strong> Covers, reações, análises vocais, mashups, galerias, tretas
              saudáveis ou qualquer coisa sobre a Maphra — o espaço é seu.
            </p>
            <p>
              E o motivo de funcionar assim é simples: aqui a conta é atrelada diretamente ao seu celular, não a um
              e-mail descartável. Menos spam, menos conta fake, zero censura de vitrine.
            </p>
          </div>
        )}

        <footer className="forum-manifesto__foot">
          <span className="forum-manifesto__tag">
            <em>Reddit Maphra</em> · <em>Maphra Reddit</em> · MAPHRA SQUAD
          </span>
          <a className="forum-manifesto__cta" href="/account/">
            {lang === 'en' ? 'Verify with your phone →' : 'Entrar com seu celular →'}
          </a>
        </footer>
      </section>

      <form className="forum-filters" role="search" aria-label={t('forum.filtersAria', lang)} onSubmit={submitSearch}>
        <label>
          {t('forum.categoryAria', lang)}
          <select
            value={category}
            onChange={(event) => {
              setPage(1);
              setCategory(event.target.value);
            }}
          >
            <CategoryOptions categories={categories} includeAll lang={lang} />
          </select>
        </label>
        <label>
          <span className="forum-filters__search-label">{t('forum.searchAria', lang)}</span>
          <input
            type="search"
            maxLength={100}
            value={queryDraft}
            placeholder={t('forum.searchPlaceholder', lang)}
            aria-label={t('forum.searchAria', lang)}
            onChange={(event) => setQueryDraft(event.target.value)}
          />
        </label>
        <label>
          {t('forum.sortAria', lang)}
          <select
            value={sort}
            onChange={(event) => {
              setPage(1);
              setSort(event.target.value as Sort);
            }}
          >
            {SORTS.map((value) => (
              <option key={value} value={value}>
                {t(`forum.sort${value.charAt(0).toUpperCase()}${value.slice(1)}`, lang)}
              </option>
            ))}
          </select>
        </label>
        <button type="submit">{t('forum.searchButton', lang)}</button>
      </form>

      {status}

      {list.kind === 'loading' ? (
        <p className="forum-status" role="status">
          {t('forum.loading', lang)}
        </p>
      ) : null}

      {list.kind === 'error' ? (
        <p className="community-page__notice" role="alert">
          {t('forum.loadError', lang)}
        </p>
      ) : null}

      {list.kind === 'ready' ? (
        <>
          <p className="forum-count" role="status">
            {fill(t('forum.found', lang), { n: list.total })}
          </p>
          {list.topics.length === 0 ? (
            <p className="forum-empty">{t('forum.empty', lang)}</p>
          ) : (
            <section className="forum-topics" aria-label={t('forum.title', lang)}>
              {list.topics.map((topic) => (
                <article className="community-card forum-topic" key={topic.id} data-forum-topic-card={topic.id}>
                  <p className="community-card__eyebrow">{topic.category.name}</p>
                  <h2>
                    <a
                      href={`?topic=${encodeURIComponent(topic.id)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        openTopicView(topic.id);
                      }}
                    >
                      {topic.title}
                    </a>
                  </h2>
                  <p className="forum-excerpt">{topic.body}</p>
                  <p className="forum-meta">
                    {authorLabel(topic.author)} · {dateLabel(topic.createdAt, lang)}
                  </p>
                  <div className="forum-topic__footer">
                    <span>{fill(t('forum.replyCount', lang), { n: topic.replyCount })}</span>
                    <span>{fill(t('forum.voteCount', lang), { n: topic.voteCount })}</span>
                    <VoteButtons
                      targetType="topic"
                      item={topic}
                      lang={lang}
                      busy={busyVote}
                      onVote={(type, item, value) => void vote(type, item, value)}
                    />
                    <ReportBox targetType="topic" targetId={topic.id} lang={lang} onNotice={onNotice} />
                  </div>
                </article>
              ))}
            </section>
          )}

          <nav className="forum-pagination" aria-label={t('forum.paginationAria', lang)}>
            <button type="button" disabled={list.page <= 1} onClick={() => setPage(list.page - 1)}>
              {t('forum.previous', lang)}
            </button>
            <span>{fill(t('forum.pageLabel', lang), { page: list.page, pages: list.pages })}</span>
            <button type="button" disabled={list.page >= list.pages} onClick={() => setPage(list.page + 1)}>
              {t('forum.next', lang)}
            </button>
          </nav>
        </>
      ) : null}

      {session.loading ? null : session.user === null ? (
        <p className="community-page__notice">
          <a href="/account/">{t('forum.signInToPost', lang)}</a>
        </p>
      ) : (
        <form className="community-form forum-form forum-create-form" onSubmit={(event) => void publish(event)}>
          <h2>{t('forum.createTitle', lang)}</h2>
          <label>
            {t('forum.categoryLabel', lang)}
            <select name="categoryId" required defaultValue="">
              <option value="" disabled>
                {t('forum.selectCategory', lang)}
              </option>
              <CategoryOptions categories={categories} includeAll={false} lang={lang} />
            </select>
          </label>
          <label>
            {t('forum.titleLabel', lang)}
            <input name="title" required minLength={5} maxLength={120} />
          </label>
          <label>
            {t('forum.messageLabel', lang)}
            <textarea name="body" rows={5} required maxLength={12000} />
          </label>
          <button type="submit" disabled={sending}>
            {t('forum.publish', lang)}
          </button>
        </form>
      )}
    </article>
  );
}
