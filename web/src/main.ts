/**
 * Entrada da app Vite.
 *
 * Boot pequeno e explicito: cada modulo se monta sozinho quando encontra seu
 * elemento no DOM (`data-mount="..."`), entao a mesma entrada serve para
 * index, galeria, conta e perfil sem roteador.
 *
 * Nada aqui escreve em `src/assets`, `server` ou `dist` do site atual.
 */
import './styles/main.css';
import { applyStatic } from './lib/i18n.js';
import { all, create, el } from './lib/dom.js';
import { compact, duration } from './lib/format.js';
import { loadCatalog, type Catalog } from './features/catalog.js';
import { loadFavorites, label, saveFavorites, syncFavorite, toggleFavorite } from './features/favorites.js';

/**
 * Monta o `#fav-btn` do HTML antigo (quando existir).
 *
 * `data-video` carrega a **chave do cover** (`cover.key`), não o id do YouTube —
 * por isso a variável se chama `coverId`. É a mesma identidade que a API aceita
 * em `coverId` e devolve em `favoriteId`.
 *
 * O clique é otimista *e* sincronizado: `syncFavorite` envia ao servidor e, se a
 * API falhar, o espelho em `localStorage` continua valendo (hospedagem estática).
 * Sem esse sync a favorita nunca saía do navegador e não aparecia no perfil.
 */
async function mountFavorites(): Promise<void> {
  const found = el('#fav-btn');
  if (!(found instanceof HTMLButtonElement)) return;
  const button = found;
  const coverId = button.dataset['video'];
  if (coverId === undefined) return;

  let state = loadFavorites();
  let enviando = false;

  const render = (): void => {
    const active = state.favoriteId === coverId;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
    button.disabled = enviando;
    const count = button.querySelector('.fav__count');
    const status = button.querySelector('.fav__state');
    if (count !== null) count.textContent = String(state.votes[coverId] ?? 0);
    if (status !== null) status.textContent = label(state, coverId);
  };

  button.addEventListener('click', () => {
    if (enviando) return;
    enviando = true;
    state = toggleFavorite(state, coverId);
    saveFavorites(state); // espelho local: vale se a API não responder
    render();

    void syncFavorite(coverId, state)
      .then((resultado) => {
        if (resultado.ok) state = resultado.value;
      })
      .finally(() => {
        enviando = false;
        render();
      });
  });

  render();
}

function mountCounters(catalogSongs: number): void {
  for (const node of all<HTMLElement>('[data-count="songs"]')) node.textContent = String(catalogSongs);
}

/** Lista os covers do catalogo gerado (data/site.json) em cards. */
function mountCatalog(root: HTMLElement, catalog: Catalog): void {
  /** O container pode ser a propria `.covers` ou um wrapper dela. */
  const list = root.classList.contains('covers') ? root : el<HTMLElement>('.covers', root);
  if (list === null) return;
  list.replaceChildren(
    ...catalog.songs.map((song) => {
      const figure = create('article', { className: 'cover', attrs: { 'data-song': song.key } });
      const thumb = create('img', {
        attrs: {
          src: song.thumb,
          alt: song.title,
          loading: 'lazy',
          decoding: 'async',
          width: '480',
          height: '270',
        },
      });
      thumb.addEventListener('error', () => {
        if (thumb.src !== song.thumbFallback) thumb.src = song.thumbFallback;
      }, { once: true });

      const body = create('div', { className: 'cover__body' });
      body.append(
        create('span', { className: 'cover__title', text: song.title }),
        create('span', {
          className: 'cover__meta',
          text: `${compact(song.views)} views · ${song.totalReactions} reações · ${duration(song.lengthSeconds)}`,
        }),
      );

      const link = create('a', {
        className: 'cover__link',
        text: 'Ver no YouTube ↗',
        attrs: { href: song.url, target: '_blank', rel: 'noopener noreferrer' },
      });

      figure.append(thumb, body, link);
      return figure;
    }),
  );
}

async function boot(): Promise<void> {
  applyStatic();
  await mountFavorites();

  const counters = all('[data-count="songs"]');
  if (counters.length > 0) {
    const catalog = await loadCatalog();
    mountCounters(catalog.songs.length);
  }

  // Modulos com montagem sob demanda: a pagina declara data-mount e o modulo
  // correspondente e importado aqui (code-splitting preservado pelo Vite).
  for (const node of all<HTMLElement>('[data-mount]')) {
    const name = node.dataset['mount'];
    if (name === 'gallery') {
      const { Gallery } = await import('./features/gallery.js');
      const photos = Array.from(node.querySelectorAll<HTMLElement>('[data-photo], figure')).flatMap((figure, index) => {
        const image = figure.querySelector('img');
        if (image === null) return [];
        const src = image.getAttribute('src') ?? '';
        if (src.length === 0) return [];
        return [{
          id: figure.dataset['photo'] ?? `foto-${index + 1}`,
          src,
          alt: image.alt.length > 0 ? image.alt : `Foto ${index + 1}`,
        }];
      });
      if (photos.length > 0) new Gallery({ photos, root: node });
    }
    if (name === 'search') {
      const { mountUniversalSearch } = await import('./features/search.js');
      await mountUniversalSearch();
    }
    if (name === 'catalog') {
      const catalog = await loadCatalog();
      mountCatalog(node, catalog);
    }
  }
}

const start = (): void => {
  void boot();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
