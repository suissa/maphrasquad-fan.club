/**
 * i18n PT-BR / EN — mesma semantica do app.js antigo (`data-i18n` no HTML,
 * dicionario em memoria, `maphra-lang` no localStorage) + hook `useLang()`
 * para componentes React re-renderizarem ao trocar o idioma e evento
 * `langchange` no `document` para o carrossel 3D.
 */
import { useSyncExternalStore } from 'react';
import { KEYS, readString, writeString } from './storage.js';

export type Lang = 'pt' | 'en';

export type Dict = {
  readonly [key: string]: string;
};

export const PT: Dict = {
  'nav.home': 'Início',
  'nav.covers': 'Covers',
  'nav.gallery': 'Galeria',
  'nav.bio': 'Biografia',
  'nav.vision': 'Minha visão',
  'nav.reactions': 'Reações',
  'nav.analysis': 'Análises',
  'nav.suggestions': 'Sugestões',
  'nav.posts': 'Posts',
  'nav.mcp': 'MCP',
  'nav.blog': 'Blog',
  'nav.forum': 'Fórum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilações',
  'nav.news': 'Novidades / Updates',
  'nav.account': 'Conta',
  'lang.label': 'Alternar idioma',
  'menu.open': 'Abrir menu',
  'menu.close': 'Fechar menu',
  'stats.covers': 'Covers',
  'stats.views': 'Visualizações',
  'stats.reactions': 'Reações',
  'carousel.prev': 'Anterior',
  'carousel.next': 'Próximo',
  'carousel.ctaFallback': 'Ver as reações →',
  'carousel.hint': 'Role o mouse ou deslize para o lado',
  'search.label': 'Busca universal',
  'search.placeholder': 'Buscar covers, reações, análises, posts…',
  'search.empty': 'Nada encontrado para',
  'cover.notFound': 'Cover não encontrado',
  'cover.allCovers': 'Ver todos os covers',
  'cover.favorite': 'Minha favorita',
  'cover.favHintActive': 'Esta é a sua favorita. Salvar outra troca o voto.',
  'cover.favHintInactive': 'Só dá para ter uma favorita por vez.',
  'cover.favError': 'não foi possível salvar a favorita agora',
  'cover.published': 'Publicado em',
  'cover.views': 'views',
  'cover.reactions': 'reações',
  'cover.reactionsHeading': 'Reações',
  'cover.noReactions': 'Sem reações registradas para este cover.',
  'cover.staticPage': 'Abrir a página estática completa',
  'footer.legal': 'arquivo não oficial de fãs.',
  'fav.on': 'favorita agora',
  'fav.off': 'cliques',
  'fav.toastOn': 'Agora esta e a sua favorita.',
  'fav.toastOff': 'Voto transferido.',
  'community.commentPlaceholder': 'Escreva um comentário...',
  'community.commentSend': 'Comentar',
  'community.ratingLabel': 'Sua nota',
  'community.loading': 'Carregando...',
  'community.offline': 'Sem conexão com o servidor — votos salvos neste navegador.',
  'common.retry': 'Tentar de novo',
  'common.error': 'Algo deu errado.',
  'rankings.title': 'Rankings da comunidade',
  'rankings.lead': 'Descubra e avalie análises técnicas, remixes e mashups. Cada categoria tem seu próprio top 10.',
  'rankings.kind.technical_analysis': 'Análise técnica',
  'rankings.kind.remix': 'Remix',
  'rankings.kind.mashup': 'Mashup',
  'rankings.criteriaTitle': 'O que avaliar',
  'rankings.criteria.technical_analysis': 'Profundidade da análise, fundamentação e qualidade técnica da voz, interpretação, produção ou performance.',
  'rankings.criteria.remix': 'Criatividade da releitura, qualidade da produção e resultado musical.',
  'rankings.criteria.mashup': 'Compatibilidade entre as músicas, criatividade e qualidade da execução.',
  'rankings.filterSong': 'Filtrar por música da MAPHRA',
  'rankings.allSongs': 'Todas as músicas',
  'rankings.relatedSong': 'Cover relacionado',
  'rankings.by': 'Por',
  'rankings.average': 'Nota média',
  'rankings.watch': 'Assistir',
  'rankings.search': 'Buscar rankings públicos',
  'rankings.searchPlaceholder': 'Título, autoria ou música…',
  'rankings.pagination': 'Paginação dos rankings',
  'rankings.myPagination': 'Paginação dos meus envios',
  'rankings.previous': 'Anterior',
  'rankings.next': 'Próxima',
  'rankings.loginToRate': 'Entre na sua conta para avaliar.',
  'rankings.login': 'Entrar',
  'rankings.formCredits': 'Créditos (opcional)',
  'rankings.formSong': 'Música da MAPHRA relacionada',
  'rankings.formSongs': 'Músicas relacionadas (selecione ao menos duas para mashup)',
  'rankings.formSoftware': 'Software ou método utilizado (opcional)',
  'rankings.formRemixType': 'Tipo de remix (opcional)',
  'rankings.formMashupStyle': 'Estilo de transição ou combinação (opcional)',
  'rankings.mashupSongsRequired': 'Selecione pelo menos duas músicas para um mashup.',
  'rankings.noSong': 'Sem vínculo com uma música específica',
  'rankings.loading': 'Carregando ranking…',
  'rankings.error': 'Não foi possível carregar o ranking agora.',
  'rankings.empty': 'Nenhum conteúdo neste ranking ainda. Envie o primeiro.',
  'rankings.reviews': 'avaliações',
  'rankings.fewReviews': 'poucas avaliações',
  'rankings.rate': 'Avaliar de 1 a 5 estrelas',
  'rankings.starLabel': 'Dar {n} estrela(s)',
  'rankings.own': 'seu envio',
  'rankings.sent': 'Enviado para moderação. Ele aparecerá no ranking após a aprovação.',
  'rankings.updated': 'Alterações enviadas para nova revisão.',
  'rankings.deleted': 'Envio excluído. Você pode restaurá-lo nos seus envios.',
  'rankings.restored': 'Envio restaurado e encaminhado para nova revisão.',
  'rankings.submit': 'Enviar conteúdo para este ranking',
  'rankings.editing': 'Editar envio',
  'rankings.edit': 'Editar',
  'rankings.delete': 'Excluir',
  'rankings.restore': 'Restaurar',
  'rankings.saveEdit': 'Salvar alterações',
  'rankings.cancelEdit': 'Cancelar edição',
  'rankings.formTitle': 'Título',
  'rankings.formAuthor': 'Autoria',
  'rankings.formUrl': 'URL canônica (YouTube)',
  'rankings.formDescription': 'Descrição do conteúdo (20 a 1.000 caracteres)',
  'rankings.formImage': 'Imagem de apresentação (URL HTTPS, opcional)',
  'rankings.send': 'Enviar',
  'rankings.sending': 'Enviando…',
  'rankings.submitNote': 'Envios ficam pendentes até a revisão da equipe. Se não informar uma imagem, a miniatura será obtida do link do YouTube. Uma avaliação por pessoa e conteúdo; ninguém avalia o próprio envio, e o mesmo link só pode ser enviado uma vez.',
  'rankings.mineTitle': 'Meus envios',
  'rankings.mineEmpty': 'Você ainda não enviou conteúdo para os rankings.',
  'rankings.myError': 'Não foi possível carregar o status dos seus envios.',
  'rankings.status.pending': 'Pendente de moderação',
  'rankings.status.approved': 'Aprovado',
  'rankings.status.rejected': 'Não aprovado',
} as const;

export const EN: Dict = {
  'nav.home': 'Home',
  'nav.covers': 'Covers',
  'nav.gallery': 'Gallery',
  'nav.bio': 'Biography',
  'nav.vision': 'My Vision',
  'nav.reactions': 'Reactions',
  'nav.analysis': 'Analyses',
  'nav.suggestions': 'Suggestions',
  'nav.posts': 'Posts',
  'nav.mcp': 'MCP',
  'nav.blog': 'Blog',
  'nav.forum': 'Forum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilations',
  'nav.news': 'Updates',
  'nav.account': 'Account',
  'lang.label': 'Switch language',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'stats.covers': 'Covers',
  'stats.views': 'Views',
  'stats.reactions': 'Reactions',
  'carousel.prev': 'Previous',
  'carousel.next': 'Next',
  'carousel.ctaFallback': 'See reactions →',
  'carousel.hint': 'Scroll or swipe sideways',
  'search.label': 'Universal search',
  'search.placeholder': 'Search covers, reactions, analyses, posts…',
  'search.empty': 'Nothing found for',
  'cover.notFound': 'Cover not found',
  'cover.allCovers': 'See all covers',
  'cover.favorite': 'My favorite',
  'cover.favHintActive': 'This is your favorite. Saving another moves your vote.',
  'cover.favHintInactive': 'You can only have one favorite at a time.',
  'cover.favError': 'could not save your favorite right now',
  'cover.published': 'Published on',
  'cover.views': 'views',
  'cover.reactions': 'reactions',
  'cover.reactionsHeading': 'Reactions',
  'cover.noReactions': 'No reactions recorded for this cover.',
  'cover.staticPage': 'Open full static page',
  'footer.legal': 'unofficial fan archive.',
  'fav.on': 'your favorite now',
  'fav.off': 'clicks',
  'fav.toastOn': 'This is now your favorite.',
  'fav.toastOff': 'Vote moved.',
  'community.commentPlaceholder': 'Write a comment...',
  'community.commentSend': 'Comment',
  'community.ratingLabel': 'Your rating',
  'community.loading': 'Loading...',
  'community.offline': 'No server connection — votes saved in this browser.',
  'common.retry': 'Try again',
  'common.error': 'Something went wrong.',
  'rankings.title': 'Community rankings',
  'rankings.lead': 'Discover and rate technical analyses, remixes and mashups. Each category has its own top 10.',
  'rankings.kind.technical_analysis': 'Technical analysis',
  'rankings.kind.remix': 'Remix',
  'rankings.kind.mashup': 'Mashup',
  'rankings.criteriaTitle': 'What to evaluate',
  'rankings.criteria.technical_analysis': 'Depth, supporting evidence and technical quality of the vocals, interpretation, production or performance.',
  'rankings.criteria.remix': 'Creativity of the reinterpretation, production quality and musical result.',
  'rankings.criteria.mashup': 'Compatibility between songs, creativity and execution quality.',
  'rankings.filterSong': 'Filter by a MAPHRA song',
  'rankings.allSongs': 'All songs',
  'rankings.relatedSong': 'Related cover',
  'rankings.by': 'By',
  'rankings.average': 'Average rating',
  'rankings.watch': 'Watch',
  'rankings.search': 'Search public rankings',
  'rankings.searchPlaceholder': 'Title, creator or song…',
  'rankings.pagination': 'Ranking pagination',
  'rankings.myPagination': 'My submissions pagination',
  'rankings.previous': 'Previous',
  'rankings.next': 'Next',
  'rankings.loginToRate': 'Sign in to rate entries.',
  'rankings.login': 'Sign in',
  'rankings.formCredits': 'Credits (optional)',
  'rankings.formSong': 'Related MAPHRA song',
  'rankings.formSongs': 'Related songs (select at least two for a mashup)',
  'rankings.formSoftware': 'Software or method used (optional)',
  'rankings.formRemixType': 'Remix type (optional)',
  'rankings.formMashupStyle': 'Transition or combination style (optional)',
  'rankings.mashupSongsRequired': 'Select at least two songs for a mashup.',
  'rankings.noSong': 'No specific song',
  'rankings.loading': 'Loading ranking…',
  'rankings.error': 'Could not load the ranking right now.',
  'rankings.empty': 'Nothing in this ranking yet. Submit the first one.',
  'rankings.reviews': 'reviews',
  'rankings.fewReviews': 'few reviews',
  'rankings.rate': 'Rate from 1 to 5 stars',
  'rankings.starLabel': 'Give {n} star(s)',
  'rankings.own': 'your submission',
  'rankings.sent': 'Submitted for moderation. It will appear in the ranking after approval.',
  'rankings.updated': 'Changes submitted for review.',
  'rankings.deleted': 'Submission deleted. You can restore it from your submissions.',
  'rankings.restored': 'Submission restored and sent for review.',
  'rankings.submit': 'Submit content to this ranking',
  'rankings.editing': 'Edit submission',
  'rankings.edit': 'Edit',
  'rankings.delete': 'Delete',
  'rankings.restore': 'Restore',
  'rankings.saveEdit': 'Save changes',
  'rankings.cancelEdit': 'Cancel edit',
  'rankings.formTitle': 'Title',
  'rankings.formAuthor': 'Author',
  'rankings.formUrl': 'Canonical URL (YouTube)',
  'rankings.formDescription': 'Content description (20 to 1,000 characters)',
  'rankings.formImage': 'Presentation image (HTTPS URL, optional)',
  'rankings.send': 'Submit',
  'rankings.sending': 'Submitting…',
  'rankings.submitNote': 'Submissions stay pending until reviewed by the team. If no image is provided, the thumbnail is derived from the YouTube link. One review per person and item; nobody rates their own submission, and the same link can only be submitted once.',
  'rankings.mineTitle': 'My submissions',
  'rankings.mineEmpty': 'You have not submitted any ranking content yet.',
  'rankings.myError': 'Could not load the status of your submissions.',
  'rankings.status.pending': 'Pending moderation',
  'rankings.status.approved': 'Approved',
  'rankings.status.rejected': 'Not approved',
} as const;

const DICTS: Readonly<Record<Lang, Dict>> = { pt: PT, en: EN };

const listeners = new Set<() => void>();

function detectLang(): Lang {
  const stored = readString(KEYS.lang);
  if (stored === 'pt' || stored === 'en') return stored;
  const fromHtml = typeof document !== 'undefined' ? document.documentElement.lang : 'pt-BR';
  return fromHtml.startsWith('en') ? 'en' : 'pt';
}

let current: Lang = detectLang();
if (typeof document !== 'undefined') {
  document.documentElement.lang = current === 'en' ? 'en' : 'pt-BR';
}

export function lang(): Lang {
  return current;
}

export function subscribeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Hook React reativo ao idioma atual. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, lang, () => 'pt');
}

/** Traduz uma chave; chave desconhecida devolve o proprio id (nunca texto vazio). */
export function t(key: string, active: Lang = current): string {
  const dict: Dict = DICTS[active];
  const value = dict[key];
  return value === undefined ? key : value;
}

export function setLang(next: Lang): void {
  if (next === current) {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
    }
    return;
  }
  current = next;
  writeString(KEYS.lang, next);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
    applyStatic();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  }
  for (const listener of listeners) listener();
}

/** Aplica `data-i18n` / `data-i18n-placeholder` em toda a pagina. */
export function applyStatic(root: ParentNode = document): void {
  for (const node of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const key = node.dataset['i18n'];
    if (key !== undefined) node.textContent = t(key);
  }
  for (const node of root.querySelectorAll<HTMLElement>('[data-i18n-placeholder]')) {
    const key = node.dataset['i18nPlaceholder'];
    if (key !== undefined) node.setAttribute('placeholder', t(key));
  }
}

/** Formata numero no idioma ativo (pt-BR usa ponto de milhar e virgula decimal). */
export function formatNumber(value: number, active: Lang = current): string {
  return value.toLocaleString(active === 'en' ? 'en-US' : 'pt-BR');
}
