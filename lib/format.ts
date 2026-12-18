import { siteConfig } from './siteConfig';

const { symbol, locale } = siteConfig.currency;

/** Format a number as INR currency, e.g. 150000 -> "₹1,50,000.00". */
export function formatCurrency(value: number, withDecimals = true): string {
  if (!isFinite(value)) value = 0;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(value);
  return `${symbol}${formatted}`;
}

/** Format a plain number with locale grouping (no currency symbol). */
export function formatNumber(value: number, maxDecimals = 2): string {
  if (!isFinite(value)) value = 0;
  return new Intl.NumberFormat(locale, { maximumFractionDigits: maxDecimals }).format(value);
}

/** Parse a possibly-formatted money/number string back into a number. */
export function parseNumber(input: string | number | null | undefined): number {
  if (typeof input === 'number') return isFinite(input) ? input : 0;
  if (!input) return 0;
  const cleaned = String(input).replace(/[^0-9.\-]/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

/** Format an ISO date (yyyy-mm-dd) as DD/MM/YYYY for display. */
export function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = parseISO(iso);
  if (!d) return iso;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/** Today's date as an ISO yyyy-mm-dd string (local time). */
export function todayISO(): string {
  return toISODate(new Date());
}

/** Convert a Date to yyyy-mm-dd (local). */
export function toISODate(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/** Parse yyyy-mm-dd into a local Date (midnight), or null. */
export function parseISO(iso?: string): Date | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) {
    const d = new Date(iso);
    return isNaN(d.getTime()) ? null : d;
  }
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** Whole days from `from` until `to` (positive if `to` is later). */
export function daysBetween(from: Date, to: Date): number {
  const MS = 24 * 60 * 60 * 1000;
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate()).getTime();
  return Math.round((b - a) / MS);
}
