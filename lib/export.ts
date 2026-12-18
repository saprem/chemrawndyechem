import { Bill, Party, Transaction, ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS, PARTY_TYPE_LABELS } from './types';
import {
  interestAccrued,
  lineAmount,
  outstanding,
  overdueDays,
  taxAmount,
  transactionTotal,
  totalWithInterest,
  billSubtotal,
  billTax,
  billTotal,
  summarise,
  financialYearOf,
  quarterOf,
} from './ledger';
import { formatDate } from './format';
import { CellValue, SheetData, downloadXlsx, downloadCsv } from './xlsx';
import { DataBundle } from './store/backend';

const TXN_HEADER = [
  'Date',
  'Type',
  'Party',
  'Product',
  'Category',
  'Quantity',
  'Unit',
  'Rate',
  'Amount',
  'Tax %',
  'Tax Amount',
  'Total',
  'Status',
  'Payment Status',
  'Amount Paid',
  'Outstanding',
  'Payment Deadline',
  'Overdue Days',
  'Interest %/mo',
  'Interest Accrued',
  'Total + Interest',
  'Bill No',
  'FY',
  'Quarter',
  'Notes',
];

export function transactionRows(transactions: Transaction[]): CellValue[][] {
  const asOf = new Date();
  const rows: CellValue[][] = [TXN_HEADER];
  for (const t of transactions) {
    const amount = lineAmount(t.quantity, t.rate);
    rows.push([
      formatDate(t.date),
      t.type === 'sale' ? 'Sale' : 'Purchase',
      t.partyName,
      t.product,
      t.category || '',
      t.quantity,
      t.unit,
      t.rate,
      amount,
      t.taxPercent,
      taxAmount(amount, t.taxPercent),
      transactionTotal(t),
      ORDER_STATUS_LABELS[t.status],
      PAYMENT_STATUS_LABELS[t.paymentStatus],
      t.amountPaid,
      outstanding(t),
      formatDate(t.paymentDeadline),
      overdueDays(t.paymentDeadline, asOf),
      t.interestRatePerMonth,
      interestAccrued(t, asOf),
      totalWithInterest(t, asOf),
      t.billNo || '',
      financialYearOf(t.date),
      quarterOf(t.date),
      t.notes || '',
    ]);
  }
  return rows;
}

export function partyRows(parties: Party[]): CellValue[][] {
  const rows: CellValue[][] = [
    ['Name', 'Type', 'Phone', 'Email', 'GSTIN', 'Address', 'Notes'],
  ];
  for (const p of parties) {
    rows.push([
      p.name,
      PARTY_TYPE_LABELS[p.type],
      p.phone || '',
      p.email || '',
      p.gstin || '',
      p.address || '',
      p.notes || '',
    ]);
  }
  return rows;
}

export function billRows(bills: Bill[]): CellValue[][] {
  const rows: CellValue[][] = [
    ['Bill No', 'Date', 'Type', 'Party', 'GSTIN', 'Items', 'Subtotal', 'Tax', 'Total', 'Payment Status', 'Amount Paid', 'Deadline'],
  ];
  for (const b of bills) {
    const itemSummary = b.items
      .map((it) => `${it.product} (${it.quantity}${it.unit} @ ${it.rate})`)
      .join('; ');
    rows.push([
      b.billNo,
      formatDate(b.date),
      b.type === 'sale' ? 'Invoice (Sale)' : 'Bill (Purchase)',
      b.partyName,
      b.partyGstin || '',
      itemSummary,
      billSubtotal(b),
      billTax(b),
      billTotal(b),
      PAYMENT_STATUS_LABELS[b.paymentStatus],
      b.amountPaid,
      formatDate(b.paymentDeadline),
    ]);
  }
  return rows;
}

export function summaryRows(transactions: Transaction[], label: string): CellValue[][] {
  const s = summarise(transactions);
  return [
    ['Summary', label],
    ['Transactions', transactions.length],
    ['Total Sales', s.totalSales],
    ['Total Purchases', s.totalPurchases],
    ['Receivable (customers owe us)', s.receivable],
    ['Payable (we owe suppliers)', s.payable],
    ['Interest Receivable', s.interestReceivable],
    ['Interest Payable', s.interestPayable],
    ['Orders In Transit', s.inTransit],
    ['Overdue Bills', s.overdueCount],
    ['Generated On', formatDate(new Date().toISOString().slice(0, 10))],
  ];
}

export interface ExportOptions {
  transactions: Transaction[];
  parties: Party[];
  bills: Bill[];
  label: string; // e.g. "FY 2025-26 Q2" or "All data"
  filename: string;
}

export function exportLedgerXlsx(opts: ExportOptions): void {
  const sheets: SheetData[] = [
    { name: 'Summary', rows: summaryRows(opts.transactions, opts.label) },
    { name: 'Transactions', rows: transactionRows(opts.transactions) },
    { name: 'Bills', rows: billRows(opts.bills) },
    { name: 'Parties', rows: partyRows(opts.parties) },
  ];
  downloadXlsx(opts.filename, sheets);
}

export function exportTransactionsCsv(transactions: Transaction[], filename: string): void {
  downloadCsv(filename, transactionRows(transactions));
}

/* --------------------------- JSON backup ------------------------------ */

export function exportJsonBackup(bundle: DataBundle): void {
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `chemraw-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseJsonBackup(text: string): DataBundle {
  const parsed = JSON.parse(text);
  return {
    parties: Array.isArray(parsed.parties) ? parsed.parties : [],
    transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    bills: Array.isArray(parsed.bills) ? parsed.bills : [],
  };
}
