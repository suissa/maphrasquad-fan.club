/**
 * Numero animado com CountUp.js (`autoAnimate: true` via IntersectionObserver).
 *
 * SEO / SSR: o HTML inicial sempre traz o valor real formatado (nunca `0`),
 * evitando ruído como `0 10 Covers` ou `0 121,158,856 Views` para crawlers
 * e leitores de tela. A animação roda apenas no cliente e respeita
 * `prefers-reduced-motion`.
 */
import { useEffect, useRef, type ReactElement } from 'react';
import { CountUp, type CountUpOptions } from 'countup.js';
import { useLang, type Lang } from '../lib/i18n.js';

export function countUpDurationFor(value: number): number {
  const abs = Math.abs(value);
  if (abs <= 1000) return 10;
  if (abs <= 1_000_000) return 20;
  return 30;
}

export interface CountUpNumberProps {
  readonly value: number;
  readonly as?: 'span' | 'b' | 'div';
  readonly className?: string;
  readonly decimalPlaces?: number;
  readonly duration?: number;
  readonly lang?: Lang;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly formattingFn?: (n: number) => string;
}

function formatStatic(
  value: number,
  lang: Lang,
  decimalPlaces: number,
  prefix: string | undefined,
  suffix: string | undefined,
  formattingFn: ((n: number) => string) | undefined,
): string {
  const formatted =
    formattingFn !== undefined
      ? formattingFn(value)
      : value.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR', {
          minimumFractionDigits: decimalPlaces,
          maximumFractionDigits: decimalPlaces,
        });
  return `${prefix ?? ''}${formatted}${suffix ?? ''}`;
}

export function CountUpNumber({
  value,
  as = 'span',
  className,
  decimalPlaces = 0,
  duration,
  lang,
  prefix,
  suffix,
  formattingFn,
}: CountUpNumberProps): ReactElement {
  const activeLang = useLang();
  const resolvedLang = lang ?? activeLang;
  const elRef = useRef<HTMLElement | null>(null);
  const safeValue = Number.isFinite(value) ? value : 0;
  const initialText = formatStatic(safeValue, resolvedLang, decimalPlaces, prefix, suffix, formattingFn);

  useEffect(() => {
    const el = elRef.current;
    if (el === null) return;

    if (safeValue === 0) {
      el.textContent = initialText;
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      el.textContent = initialText;
      return;
    }

    const options: CountUpOptions = {
      startVal: 0,
      decimalPlaces,
      duration: duration ?? countUpDurationFor(safeValue),
      useGrouping: true,
      separator: resolvedLang === 'en' ? ',' : '.',
      decimal: resolvedLang === 'en' ? '.' : ',',
      autoAnimate: true,
      autoAnimateOnce: true,
    };
    if (prefix !== undefined) options.prefix = prefix;
    if (suffix !== undefined) options.suffix = suffix;
    if (formattingFn !== undefined) options.formattingFn = formattingFn;

    const instance = new CountUp(el, safeValue, options);
    return () => {
      instance.onDestroy();
    };
  }, [safeValue, initialText, decimalPlaces, duration, resolvedLang, prefix, suffix, formattingFn]);

  const setRef = (node: HTMLElement | null): void => {
    elRef.current = node;
  };

  if (as === 'b') {
    return (
      <b ref={setRef} className={className} data-count-to={safeValue} suppressHydrationWarning>
        {initialText}
      </b>
    );
  }
  if (as === 'div') {
    return (
      <div ref={setRef} className={className} data-count-to={safeValue} suppressHydrationWarning>
        {initialText}
      </div>
    );
  }
  return (
    <span ref={setRef} className={className} data-count-to={safeValue} suppressHydrationWarning>
      {initialText}
    </span>
  );
}
