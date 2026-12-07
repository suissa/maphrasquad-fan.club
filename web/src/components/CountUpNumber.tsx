/**
 * Numero animado com CountUp.js (`autoAnimate: true` via IntersectionObserver).
 *
 * Regra de duracao:
 *  - ate 1.000 -> 10s
 *  - ate 1.000.000 -> 20s
 *  - acima de 1.000.000 -> 30s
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

  useEffect(() => {
    const el = elRef.current;
    if (el === null) return;

    const safeValue = Number.isFinite(value) ? value : 0;
    if (safeValue === 0) {
      el.textContent = '0';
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
  }, [value, decimalPlaces, duration, resolvedLang, prefix, suffix, formattingFn]);

  const setRef = (node: HTMLElement | null): void => {
    elRef.current = node;
  };

  if (as === 'b') {
    return (
      <b ref={setRef} className={className} data-count-to={value}>
        0
      </b>
    );
  }
  if (as === 'div') {
    return (
      <div ref={setRef} className={className} data-count-to={value}>
        0
      </div>
    );
  }
  return (
    <span ref={setRef} className={className} data-count-to={value}>
      0
    </span>
  );
}
