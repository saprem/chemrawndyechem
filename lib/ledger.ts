import { Bill, Transaction } from './types';
import { parseISO, daysBetween } from './format';
import { siteConfig } from './siteConfig';

/** Base amount before tax. */
export function lineAmount(quantity: number, rate: number): number {
  return round2(quantity * rate);
}

/** Tax amount for a base and a tax %. */
export function taxAmount(base: number, taxPercent: number): number {
  return round2((base * taxPercent) / 100);
}

/** Grand total for a transaction (base + tax). */
export function transactionTotal(t: Pick<Transaction, 'quantity' | 'rate' | 'taxPercent'>): number {
  const base = lineAmount(t.quantity, t.rate);
  return round2(base + taxAmount(base, t.taxPercent));
}

/** Outstanding (unpaid) amount on a transaction. */
export function outstanding(t: Pick<Transaction, 'quantity' | 'rate' | 'taxPercent' | 'amountPaid'>): number {
  return round2(Math.max(0, transactionTotal(t) - (t.amountPaid || 0)));
}

/** Number of days a transaction is overdue (0 if not past its deadline). */
export function overdueDays(deadline?: string, asOf: Date = new Date()): number {
  const d = parseISO(deadline);
  if (!d) return 0;
  const diff = daysBetween(d, asOf);
  return diff > 0 ? diff : 0;
}

/**
 * Interest accrued on the outstanding balance once a bill is past its payment
 * deadline. Charged at `interestRatePerMonth` % per month, pro-rated by day
 * (30-day month). Returns 0 while within the deadline or fully paid.
 */
export function interestAccrued(
  t: Pick<
    Transaction,
    'quantity' | 'rate' | 'taxPercent' | 'amountPaid' | 'paymentDeadline' | 'interestRatePerMonth' | 'paymentStatus'
  >,
  asOf: Date = new Date()
): number {
  if (t.paymentStatus === 'paid') return 0;
  const bal = outstanding(t);
  if (bal <= 0) return 0;
  const days = overdueDays(t.paymentDeadline, asOf);
  if (days <= 0) return 0;
  const rate = t.interestRatePerMonth ?? siteConfig.defaultInterestRatePerMonth;
  return round2((bal * (rate / 100) * days) / 30);
}

/** Total payable including accrued interest. */
export function totalWithInterest(t: Transaction, asOf: Date = new Date()): number {
  return round2(outstanding(t) + interestAccrued(t, asOf));
}

/* ------------------------------- Bills -------------------------------- */

export function billSubtotal(bill: Pick<Bill, 'items'>): number {
  return round2(bill.items.reduce((sum, it) => sum + lineAmount(it.quantity, it.rate), 0));
}

export function billTax(bill: Pick<Bill, 'items'>): number {
  return round2(
    bill.items.reduce((sum, it) => sum + taxAmount(lineAmount(it.quantity, it.rate), it.taxPercent), 0)
  );
}

export function billTotal(bill: Pick<Bill, 'items'>): number {
  return round2(billSubtotal(bill) + billTax(bill));
}

/* --------------------------- Date bucketing --------------------------- */

/**
 * Financial-year label for a date, honouring the configured FY start month.
 * With an April start: 2025-05-10 -> "2025-26", 2025-02-10 -> "2024-25".
 */
export function financialYearOf(iso: string): string {
  const d = parseISO(iso);
  if (!d) return 'Unknown';
  const startMonth = siteConfig.financialYearStartMonth; // 1-based
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const startYear = m >= startMonth ? y : y - 1;
  if (startMonth === 1) return String(startYear);
  const endYY = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endYY}`;
}

/** Quarter label within the financial year: Q1..Q4. */
export function quarterOf(iso: string): string {
  const d = parseISO(iso);
  if (!d) return 'Unknown';
  const startMonth = siteConfig.financialYearStartMonth; // 1-based
  const m = d.getMonth() + 1;
  const monthsSinceStart = (m - startMonth + 12) % 12;
  const q = Math.floor(monthsSinceStart / 3) + 1;
  return `Q${q}`;
}

/** Calendar year as a string. */
export function calendarYearOf(iso: string): string {
  const d = parseISO(iso);
  return d ? String(d.getFullYear()) : 'Unknown';
}

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/* --------------------------- Aggregations ----------------------------- */

export interface LedgerSummary {
  totalSales: number;
  totalPurchases: number;
  receivable: number; // customers owe us (from sales)
  payable: number; // we owe suppliers (from purchases)
  interestReceivable: number;
  interestPayable: number;
  inTransit: number;
  overdueCount: number;
  count: number;
}

export function summarise(transactions: Transaction[], asOf: Date = new Date()): LedgerSummary {
  const s: LedgerSummary = {
    totalSales: 0,
    totalPurchases: 0,
    receivable: 0,
    payable: 0,
    interestReceivable: 0,
    interestPayable: 0,
    inTransit: 0,
    overdueCount: 0,
    count: transactions.length,
  };
  for (const t of transactions) {
    if (t.status === 'cancelled') continue;
    const total = transactionTotal(t);
    const bal = outstanding(t);
    const interest = interestAccrued(t, asOf);
    if (t.type === 'sale') {
      s.totalSales += total;
      s.receivable += bal;
      s.interestReceivable += interest;
    } else {
      s.totalPurchases += total;
      s.payable += bal;
      s.interestPayable += interest;
    }
    if (t.status === 'in_transit') s.inTransit += 1;
    if (interest > 0) s.overdueCount += 1;
  }
  (Object.keys(s) as (keyof LedgerSummary)[]).forEach((k) => {
    if (typeof s[k] === 'number') (s[k] as number) = round2(s[k] as number);
  });
  s.count = transactions.length;
  s.inTransit = transactions.filter((t) => t.status === 'in_transit').length;
  return s;
}
