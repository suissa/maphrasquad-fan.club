/**
 * Galeria de fotos — port do gallery.js antigo.
 *
 * Mantem: lightbox com navegacao circular, coracao, nota 1..5 e barra de
 * controles compartilhada entre o card e o lightbox. A diferenca e que o
 * estado vem de um store e o DOM e reconstruido por funcao pura.
 */
import { all, create, delegate, req, setHidden } from '../lib/dom.js';
import { esc } from '../lib/escape.js';
import { compact } from '../lib/format.js';
import { visitorId } from '../lib/storage.js';
import { Community, heartOf, ratingOf } from './community.js';
import type { HeartState, RatingState } from '../types/domain.js';

export interface Photo {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

export interface GalleryOptions {
  readonly photos: readonly Photo[];
  readonly root: HTMLElement;
  readonly scope?: string;
}

const STAR_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.92 6.06 6.68.93-4.86 4.68 1.18 6.63L12 17.52 6.08 20.7l1.18-6.63L2.4 9.39l6.68-.93L12 2.4z"/></svg>';
const HEART_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>';
const SHARE_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>';

function heartBar(id: string, heart: HeartState): HTMLElement {
  const button = create('button', {
    className: `gal-heart${heart.mine ? ' is-active' : ''}`,
    html: HEART_SVG,
    attrs: {
      type: 'button',
      'data-gal-heart': id,
      'aria-pressed': heart.mine ? 'true' : 'false',
      'aria-label': `Gostei da foto ${id}`,
    },
  });
  const count = create('span', { className: 'gal-heart__count', text: compact(heart.count) });
  button.append(count);
  return button;
}

function ratingBar(id: string, rating: RatingState): HTMLElement {
  const wrapper = create('div', {
    className: 'gal-rate',
    attrs: { 'role': 'group', 'aria-label': `Nota da foto ${id}` },
  });
  for (let value = 1; value <= 5; value += 1) {
    const star = create('button', {
      className: `gal-rate__star${rating.mine >= value ? ' is-on' : ''}`,
      html: STAR_SVG,
      attrs: {
        type: 'button',
        'data-gal-rate': id,
        'data-value': String(value),
        'aria-label': `${value} de 5`,
      },
    });
    wrapper.append(star);
  }
  const avg = create('span', {
    className: 'gal-rate__avg',
    text: rating.count > 0 ? rating.avg.toFixed(1) : '',
  });
  wrapper.append(avg);
  return wrapper;
}

function buildBar(photo: Photo, heart: HeartState, rating: RatingState): HTMLElement {
  const bar = create('div', {
    className: 'gal-card__bar',
    attrs: { 'data-gal-bar': photo.id },
  });
  const share = create('button', {
    className: 'gal-share',
    html: SHARE_SVG,
    attrs: { type: 'button', 'data-gal-share': photo.id, 'aria-label': 'Compartilhar foto' },
  });
  bar.append(heartBar(photo.id, heart), ratingBar(photo.id, rating), share);
  return bar;
}

function buildCard(photo: Photo, heart: HeartState, rating: RatingState): HTMLElement {
  const card = create('figure', { className: 'gal-card', attrs: { 'data-gal-card': photo.id } });
  const img = create('img', {
    attrs: { src: photo.src, alt: photo.alt, loading: 'lazy', decoding: 'async' },
  });
  const button = create('button', {
    className: 'gal-card__open',
    attrs: { type: 'button', 'data-gal-open': photo.id, 'aria-label': `Abrir ${photo.alt}` },
    children: [img],
  });
  card.append(button, buildBar(photo, heart, rating));
  if (photo.caption !== undefined) {
    card.append(create('figcaption', { className: 'gal-card__caption', text: photo.caption }));
  }
  return card;
}

export class Gallery {
  private readonly options: GalleryOptions;
  private readonly community: Community;
  private readonly grid: HTMLElement;
  private active = -1;
  private lightbox: HTMLElement | null = null;
  private lightboxImage: HTMLImageElement | null = null;
  private lightboxFoot: HTMLElement | null = null;

  constructor(options: GalleryOptions, community: Community = new Community()) {
    this.options = options;
    this.community = community;
    // o container montado pode ser o proprio grid (`.gal-grid[data-mount]`)
    // ou um wrapper que o contenha
    this.grid = options.root.classList.contains('gal-grid')
      ? options.root
      : req('.gal-grid', options.root);
    this.render();
    this.bind();
    void this.community.hydrate(
      options.photos.map((photo) => photo.id),
      visitorId(),
    );
    this.community.subscribe(() => this.syncBars());
  }

  private render(): void {
    this.grid.replaceChildren(
      ...this.options.photos.map((photo) =>
        buildCard(photo, heartOf(this.community.state, photo.id), ratingOf(this.community.state, photo.id)),
      ),
    );
  }

  private syncBars(): void {
    const state = this.community.state;
    for (const bar of all<HTMLElement>('[data-gal-bar]', this.options.root)) {
      const id = bar.dataset['galBar'];
      if (id === undefined) continue;
      const heart = heartOf(state, id);
      const rating = ratingOf(state, id);
      const heartButton = bar.querySelector<HTMLElement>('.gal-heart');
      if (heartButton !== null) {
        heartButton.classList.toggle('is-active', heart.mine);
        heartButton.setAttribute('aria-pressed', heart.mine ? 'true' : 'false');
        const count = heartButton.querySelector('.gal-heart__count');
        if (count !== null) count.textContent = compact(heart.count);
      }
      for (const star of all<HTMLElement>('.gal-rate__star', bar)) {
        const value = Number(star.dataset['value'] ?? '0');
        star.classList.toggle('is-on', rating.mine >= value);
      }
      const avg = bar.querySelector('.gal-rate__avg');
      if (avg !== null) avg.textContent = rating.count > 0 ? rating.avg.toFixed(1) : '';
    }
    if (this.active >= 0) this.renderLightboxControls();
  }

  private bind(): void {
    const scope = this.options.scope ?? 'gallery';
    const vid = visitorId();

    delegate(this.options.root, 'click', '[data-gal-heart]', (event, target) => {
      event.preventDefault();
      const id = target.dataset['galHeart'];
      if (id === undefined) return;
      target.classList.remove('is-pop');
      void target.offsetWidth;
      target.classList.add('is-pop');
      void this.community.toggleHeart({ id, scope, visitorId: vid });
    });

    delegate(this.options.root, 'click', '[data-gal-rate]', (event, target) => {
      event.preventDefault();
      const id = target.dataset['galRate'];
      const value = Number(target.dataset['value'] ?? '0');
      if (id === undefined || value < 1 || value > 5) return;
      void this.community.rate({ id, rating: value, scope, visitorId: vid });
    });

    delegate(this.options.root, 'click', '[data-gal-open]', (event, target) => {
      event.preventDefault();
      const id = target.dataset['galOpen'];
      if (id === undefined) return;
      const index = this.options.photos.findIndex((photo) => photo.id === id);
      if (index >= 0) this.open(index);
    });

    delegate(this.options.root, 'click', '[data-gal-share]', (event, target) => {
      event.preventDefault();
      const id = target.dataset['galShare'];
      const photo = this.options.photos.find((item) => item.id === id);
      if (photo === undefined) return;
      void navigator.share?.({ title: photo.alt, url: new URL(photo.src, location.href).toString() }).catch(() => undefined);
    });
  }

  private ensureLightbox(): HTMLElement {
    if (this.lightbox !== null) return this.lightbox;
    const box = create('div', {
      className: 'gal-lb',
      attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Foto ampliada' },
    });
    box.hidden = true;

    const close = create('button', {
      className: 'gal-lb__close',
      text: '×',
      attrs: { type: 'button', 'data-gal-close': '', 'aria-label': 'Fechar' },
    });
    const prev = create('button', {
      className: 'gal-lb__nav gal-lb__nav--prev',
      text: '‹',
      attrs: { type: 'button', 'data-gal-prev': '', 'aria-label': 'Foto anterior' },
    });
    const next = create('button', {
      className: 'gal-lb__nav gal-lb__nav--next',
      text: '›',
      attrs: { type: 'button', 'data-gal-next': '', 'aria-label': 'Próxima foto' },
    });
    const image = create('img', { className: 'gal-lb__img', attrs: { alt: '' } });
    const foot = create('div', { className: 'gal-lb__foot' });

    box.append(close, prev, image, next, foot);
    this.options.root.append(box);

    delegate(box, 'click', '[data-gal-close]', () => this.close());
    delegate(box, 'click', '[data-gal-prev]', () => this.step(-1));
    delegate(box, 'click', '[data-gal-next]', () => this.step(1));
    box.addEventListener('click', (event) => {
      if (event.target === box) this.close();
    });
    document.addEventListener('keydown', (event) => {
      if (this.active < 0) return;
      if (event.key === 'Escape') this.close();
      if (event.key === 'ArrowLeft') this.step(-1);
      if (event.key === 'ArrowRight') this.step(1);
    });

    this.lightbox = box;
    this.lightboxImage = image;
    this.lightboxFoot = foot;
    return box;
  }

  private renderLightboxControls(): void {
    if (this.lightboxFoot === null) return;
    const photo = this.options.photos[this.active];
    if (photo === undefined) return;
    this.lightboxFoot.replaceChildren(buildBar(photo, heartOf(this.community.state, photo.id), ratingOf(this.community.state, photo.id)));
  }

  open(index: number): void {
    if (this.options.photos.length === 0) return;
    const box = this.ensureLightbox();
    this.active = (index + this.options.photos.length) % this.options.photos.length;
    const photo = this.options.photos[this.active];
    if (photo === undefined) return;
    if (this.lightboxImage !== null) {
      this.lightboxImage.src = photo.src;
      this.lightboxImage.alt = photo.alt;
    }
    this.renderLightboxControls();
    setHidden(box, false);
    document.body.classList.add('gal-lb-open');
  }

  step(delta: number): void {
    if (this.active < 0) return;
    this.open(this.active + delta);
  }

  close(): void {
    if (this.lightbox === null) return;
    // devolve o foco ao gatilho antes de esconder: `aria-hidden` num elemento
    // que ainda contem o foco e bloqueado pelos navegadores
    const opener = this.options.root.querySelector<HTMLElement>(`[data-gal-open="${CSS.escape(
      this.options.photos[this.active]?.id ?? '',
    )}"]`);
    if (this.lightbox.contains(document.activeElement)) opener?.focus();
    setHidden(this.lightbox, true);
    document.body.classList.remove('gal-lb-open');
    this.active = -1;
  }

  /** Realca o card depois de um voto (usado pelo clique em "coracao"). */
  highlight(id: string): void {
    const card = this.options.root.querySelector<HTMLElement>(`[data-gal-card="${CSS.escape(id)}"]`);
    if (card === null) return;
    card.classList.add('is-highlight');
    setTimeout(() => card.classList.remove('is-highlight'), 900);
  }

  /** Util para testes/consumidores que querem o titulo do card aberto. */
  current(): Photo | null {
    return this.options.photos[this.active] ?? null;
  }
}

export function escAttribute(value: string): string {
  return esc(value);
}
