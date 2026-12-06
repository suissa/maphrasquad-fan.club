/**
 * Acesso ao DOM tipado e seguro.
 *
 * O front antigo repetia `document.getElementById(x)` e checava null em cada
 * uso. Aqui os helpers tornam a checagem explicita uma unica vez e o tipo
 * devolvido ja e o `HTMLElement` concreto.
 */
import { err, ok, type Result } from './result.js';

export class DomError extends Error {
  readonly selector: string;

  constructor(selector: string) {
    super(`elemento nao encontrado: ${selector}`);
    this.name = 'DomError';
    this.selector = selector;
  }
}

/** Busca por seletor e devolve Result — o consumidor decide o fallback. */
export function query<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): Result<T, DomError> {
  const found = root.querySelector<T>(selector);
  return found === null ? err(new DomError(selector)) : ok(found);
}

/** Busca que so aceita elementos (nao SVG/MathML). */
export function el<T extends HTMLElement = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): HTMLElement | null {
  const found = root.querySelector<T>(selector);
  return found instanceof HTMLElement ? found : null;
}

export function req<T extends HTMLElement = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T {
  const found = root.querySelector<T>(selector);
  if (found === null) throw new DomError(selector);
  return found;
}

export function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Cria elemento com classe e filhos em uma chamada. */
export function create<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: {
    readonly className?: string;
    readonly text?: string;
    readonly html?: string;
    readonly attrs?: Readonly<Record<string, string>>;
    readonly children?: readonly Node[];
  } = {},
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (options.className !== undefined) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.html !== undefined) node.innerHTML = options.html;
  if (options.attrs !== undefined) {
    for (const [key, value] of Object.entries(options.attrs)) node.setAttribute(key, value);
  }
  if (options.children !== undefined) node.append(...options.children);
  return node;
}

/** Delega um evento numa raiz e resolve o ancestral que casa com o seletor. */
export function delegate<K extends keyof HTMLElementEventMap, T extends HTMLElement>(
  root: HTMLElement,
  type: K,
  selector: string,
  handler: (event: HTMLElementEventMap[K], target: T) => void,
): () => void {
  const listener = (event: Event): void => {
    const start = event.target;
    if (!(start instanceof Element)) return;
    const match = start.closest<T>(selector);
    if (match === null || !root.contains(match)) return;
    handler(event as HTMLElementEventMap[K], match);
  };
  root.addEventListener(type, listener);
  return () => root.removeEventListener(type, listener);
}

/** Troca estado visivel sem depender de classe de CSS existente. */
export function setHidden(node: HTMLElement, hidden: boolean): void {
  node.hidden = hidden;
  node.setAttribute('aria-hidden', hidden ? 'true' : 'false');
}
