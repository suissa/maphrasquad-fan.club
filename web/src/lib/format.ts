/**
 * Formatacao de numeros, datas e duracoes — port fiel das funcoes do
 * scripts/build-site.mjs (compactPt, exactPt, agoPt, datePt, dur) para o
 * cliente nao divergir do HTML gerado no build atual.
 */
import { formatNumber } from './i18n.js';

const MONTHS_PT = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
] as const;

function pad2(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

/** 1.2 mi / 340 mil / 12,4 bi — igual ao servidor. */
export function compact(value: number): string {
  const v = Number.isFinite(value) ? value : 0;
  const oneDecimal = (n: number): string => n.toFixed(1).replace('.0', '').replace('.', ',');
  if (v >= 1e9) return `${oneDecimal(v / 1e9)} bi`;
  if (v >= 1e6) return `${oneDecimal(v / 1e6)} mi`;
  if (v >= 1e3) return `${oneDecimal(v / 1e3)} mil`;
  return String(v);
}

export function exact(value: number): string {
  return formatNumber(Number.isFinite(value) ? value : 0);
}

/** m:ss ou h:mm:ss a partir de segundos. */
export function duration(seconds: number): string {
  const sec = Math.max(0, Math.floor(seconds));
  if (sec === 0) return '';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`;
}

/** Data ISO -> "12 de março de 2026". */
export function datePt(iso: string | null | undefined): string {
  if (iso === null || iso === undefined || iso.length === 0) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const month = MONTHS_PT[d.getMonth()] ?? '';
  return `${d.getDate()} de ${month} de ${d.getFullYear()}`;
}

/** Data ISO -> "há 3 h" / "agora". */
export function timeAgo(iso: string | null | undefined, now: number = Date.now()): string {
  if (iso === null || iso === undefined || iso.length === 0) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return 'agora';
  const minutes = Math.floor(diff / 60);
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'há 1 dia';
  if (days < 30) return `há ${days} dias`;
  const months = Math.floor(days / 30);
  if (months === 1) return 'há 1 mês';
  if (months < 12) return `há ${months} meses`;
  const years = Math.floor(months / 12);
  return years === 1 ? 'há 1 ano' : `há ${years} anos`;
}
