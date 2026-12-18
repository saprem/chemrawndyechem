'use client';

import { useMemo, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  FileSpreadsheet,
  FileDown,
  Search,
  Filter,
  ArrowDownCircle,
  ArrowUpCircle,
  ListOrdered,
} from 'lucide-react';
import { useStore } from '@/lib/store/StoreProvider';
import {
  Transaction,
  TransactionType,
  OrderStatus,
  PaymentStatus,
  UNITS,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from '@/lib/types';
import {
  transactionTotal,
  outstanding,
  interestAccrued,
  financialYearOf,
  quarterOf,
} from '@/lib/ledger';
import { formatCurrency, formatDate, todayISO, parseNumber } from '@/lib/format';
import { exportLedgerXlsx, exportTransactionsCsv } from '@/lib/export';
import { siteConfig } from '@/lib/siteConfig';
import {
  Modal,
  Field,
  inputCls,
  PrimaryButton,
  GhostButton,
  StatusPill,
  PaymentPill,
  EmptyState,
  cx,
} from './ui';

const ALL = 'all';

export default function OrdersLedger() {
  const { transactions, parties, bills, saveTransaction, deleteTransaction, newId, settings } = useStore();

  const [editing, setEditing] = useState<Transaction | null>(null);
  const [creating, setCreating] = useState(false);

  const [q, setQ] = useState('');
  const [fType, setFType] = useState<string>(ALL);
  const [fStatus, setFStatus] = useState<string>(ALL);
  const [fPayment, setFPayment] = useState<string>(ALL);
  const [fParty, setFParty] = useState<string>(ALL);
  const [fFy, setFFy] = useState<string>(ALL);
  const [fQuarter, setFQuarter] = useState<string>(ALL);

  const fys = useMemo(() => {
    const set = new Set(transactions.map((t) => financialYearOf(t.date)));
    return Array.from(set).sort().reverse();
  }, [transactions]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return transactions
      .filter((t) => {
        if (fType !== ALL && t.type !== fType) return false;
        if (fStatus !== ALL && t.status !== fStatus) return false;
        if (fPayment !== ALL && t.paymentStatus !== fPayment) return false;
        if (fParty !== ALL && t.partyId !== fParty) return false;
        if (fFy !== ALL && financialYearOf(t.date) !== fFy) return false;
        if (fQuarter !== ALL && quarterOf(t.date) !== fQuarter) return false;
        if (needle) {
          const hay = `${t.partyName} ${t.product} ${t.category || ''} ${t.billNo || ''} ${t.notes || ''}`.toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }, [transactions, q, fType, fStatus, fPayment, fParty, fFy, fQuarter]);

  const activeFilters = [fType, fStatus, fPayment, fParty, fFy, fQuarter].some((v) => v !== ALL) || q.trim() !== '';

  const exportLabel = () => {
    const parts: string[] = [];
    if (fFy !== ALL) parts.push(`FY ${fFy}`);
    if (fQuarter !== ALL) parts.push(fQuarter);
    if (fType !== ALL) parts.push(fType === 'sale' ? 'Sales' : 'Purchases');
    return parts.length ? parts.join(' ') : 'All data';
  };

  const doExportXlsx = () => {
    const label = exportLabel();
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    // Keep bills consistent with the current FY / quarter / type view.
    const filteredBills = bills.filter((b) => {
      if (fFy !== ALL && financialYearOf(b.date) !== fFy) return false;
      if (fQuarter !== ALL && quarterOf(b.date) !== fQuarter) return false;
      if (fType !== ALL && b.type !== fType) return false;
      return true;
    });
    exportLedgerXlsx({
      transactions: filtered,
      parties,
      bills: filteredBills,
      label,
      filename: `chemraw-ledger-${slug || 'all'}.xlsx`,
    });
  };

  const doExportCsv = () => {
    const slug = exportLabel().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    exportTransactionsCsv(filtered, `chemraw-transactions-${slug || 'all'}.csv`);
  };

  const resetFilters = () => {
    setQ('');
    setFType(ALL);
    setFStatus(ALL);
    setFPayment(ALL);
    setFParty(ALL);
    setFFy(ALL);
    setFQuarter(ALL);
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Orders &amp; Sell / Purchase Book</h2>
          <p className="text-sm text-gray-500">
            {filtered.length} of {transactions.length} entries
            {activeFilters ? ' (filtered)' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <GhostButton onClick={doExportCsv}>
            <FileDown className="w-4 h-4" /> CSV
          </GhostButton>
          <GhostButton onClick={doExportXlsx}>
            <FileSpreadsheet className="w-4 h-4" /> Excel ({exportLabel()})
          </GhostButton>
          <PrimaryButton onClick={() => setCreating(true)}>
            <Plus className="w-4 h-4" /> Add Entry
          </PrimaryButton>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search party, product, bill no…"
              className={cx(inputCls, 'pl-9')}
            />
          </div>
          <Select value={fType} onChange={setFType} label="Type">
            <option value={ALL}>All types</option>
            <option value="sale">Sales</option>
            <option value="purchase">Purchases</option>
          </Select>
          <Select value={fFy} onChange={setFFy} label="FY">
            <option value={ALL}>All years</option>
            {fys.map((fy) => (
              <option key={fy} value={fy}>
                FY {fy}
              </option>
            ))}
          </Select>
          <Select value={fQuarter} onChange={setFQuarter} label="Quarter">
            <option value={ALL}>All quarters</option>
            <option value="Q1">Q1</option>
            <option value="Q2">Q2</option>
            <option value="Q3">Q3</option>
            <option value="Q4">Q4</option>
          </Select>
          <Select value={fStatus} onChange={setFStatus} label="Status">
            <option value={ALL}>All statuses</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
          <Select value={fPayment} onChange={setFPayment} label="Payment">
            <option value={ALL}>All payments</option>
            {Object.entries(PAYMENT_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
          <Select value={fParty} onChange={setFParty} label="Party">
            <option value={ALL}>All parties</option>
            {parties.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
          {activeFilters && (
            <button onClick={resetFilters} className="text-sm text-primary-600 hover:underline inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<ListOrdered className="w-12 h-12" />}
          title={transactions.length === 0 ? 'No entries yet' : 'No entries match your filters'}
          hint={transactions.length === 0 ? 'Click “Add Entry” to record your first order.' : 'Try clearing the filters.'}
        />
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-3 py-2.5 font-medium">Date</th>
                <th className="px-3 py-2.5 font-medium">Party</th>
                <th className="px-3 py-2.5 font-medium">Product</th>
                <th className="px-3 py-2.5 font-medium text-right">Qty</th>
                <th className="px-3 py-2.5 font-medium text-right">Total</th>
                <th className="px-3 py-2.5 font-medium text-right">Outstanding</th>
                <th className="px-3 py-2.5 font-medium text-right">Interest</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 font-medium">Payment</th>
                <th className="px-3 py-2.5 font-medium">Deadline</th>
                <th className="px-3 py-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((t) => {
                const interest = interestAccrued(t);
                return (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {t.type === 'sale' ? (
                          <ArrowUpCircle className="w-4 h-4 text-success-500" aria-label="Sale" />
                        ) : (
                          <ArrowDownCircle className="w-4 h-4 text-primary-500" aria-label="Purchase" />
                        )}
                        {formatDate(t.date)}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-medium text-gray-900">{t.partyName}</td>
                    <td className="px-3 py-2.5">
                      {t.product}
                      {t.billNo && <span className="block text-[11px] text-gray-400">#{t.billNo}</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap">
                      {t.quantity} {t.unit}
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatCurrency(transactionTotal(t))}</td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatCurrency(outstanding(t))}</td>
                    <td className={cx('px-3 py-2.5 text-right whitespace-nowrap', interest > 0 && 'text-red-600 font-medium')}>
                      {interest > 0 ? formatCurrency(interest) : '—'}
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusPill status={t.status} label={ORDER_STATUS_LABELS[t.status]} />
                    </td>
                    <td className="px-3 py-2.5">
                      <PaymentPill status={t.paymentStatus} label={PAYMENT_STATUS_LABELS[t.paymentStatus]} />
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{formatDate(t.paymentDeadline)}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditing(t)}
                          className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg"
                          aria-label="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete this ${t.type} entry for ${t.partyName}?`)) void deleteTransaction(t.id);
                          }}
                          className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {(creating || editing) && (
        <TransactionForm
          existing={editing}
          parties={parties}
          defaults={settings}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={async (t) => {
            await saveTransaction(t);
            setCreating(false);
            setEditing(null);
          }}
          newId={newId}
        />
      )}
    </div>
  );
}

function Select({
  value,
  onChange,
  label,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cx(inputCls, 'w-auto bg-white')}
    >
      {children}
    </select>
  );
}

/* ----------------------------- Transaction form ----------------------------- */

interface Draft {
  type: TransactionType;
  date: string;
  partyId: string;
  partyName: string;
  product: string;
  category: string;
  quantity: string;
  unit: string;
  rate: string;
  taxPercent: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  amountPaid: string;
  paymentDeadline: string;
  interestRatePerMonth: string;
  billNo: string;
  notes: string;
}

function toDraft(t: Transaction | null, defaults: { defaultUnit: string; defaultTaxPercent: number; defaultInterestRatePerMonth: number }): Draft {
  if (t) {
    return {
      type: t.type,
      date: t.date,
      partyId: t.partyId || '',
      partyName: t.partyName,
      product: t.product,
      category: t.category || '',
      quantity: String(t.quantity),
      unit: t.unit,
      rate: String(t.rate),
      taxPercent: String(t.taxPercent),
      status: t.status,
      paymentStatus: t.paymentStatus,
      amountPaid: String(t.amountPaid),
      paymentDeadline: t.paymentDeadline || '',
      interestRatePerMonth: String(t.interestRatePerMonth),
      billNo: t.billNo || '',
      notes: t.notes || '',
    };
  }
  return {
    type: 'sale',
    date: todayISO(),
    partyId: '',
    partyName: '',
    product: '',
    category: '',
    quantity: '',
    unit: defaults.defaultUnit,
    rate: '',
    taxPercent: String(defaults.defaultTaxPercent),
    status: 'pending',
    paymentStatus: 'unpaid',
    amountPaid: '',
    paymentDeadline: '',
    interestRatePerMonth: String(defaults.defaultInterestRatePerMonth),
    billNo: '',
    notes: '',
  };
}

function TransactionForm({
  existing,
  parties,
  defaults,
  onClose,
  onSave,
  newId,
}: {
  existing: Transaction | null;
  parties: { id: string; name: string }[];
  defaults: { defaultUnit: string; defaultTaxPercent: number; defaultInterestRatePerMonth: number };
  onClose: () => void;
  onSave: (t: Transaction) => Promise<void>;
  newId: () => string;
}) {
  const [d, setD] = useState<Draft>(() => toDraft(existing, defaults));
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((prev) => ({ ...prev, [k]: v }));

  const previewTotal = useMemo(() => {
    const base = parseNumber(d.quantity) * parseNumber(d.rate);
    return base + (base * parseNumber(d.taxPercent)) / 100;
  }, [d.quantity, d.rate, d.taxPercent]);

  const canSave = d.partyName.trim() !== '' && d.product.trim() !== '';

  const handleSave = async () => {
    if (!canSave) return;
    setSaving(true);
    const now = new Date().toISOString();
    const t: Transaction = {
      id: existing?.id || newId(),
      date: d.date,
      type: d.type,
      partyId: d.partyId || undefined,
      partyName: d.partyName.trim(),
      product: d.product.trim(),
      category: d.category.trim() || undefined,
      quantity: parseNumber(d.quantity),
      unit: d.unit,
      rate: parseNumber(d.rate),
      taxPercent: parseNumber(d.taxPercent),
      status: d.status,
      paymentStatus: d.paymentStatus,
      amountPaid: parseNumber(d.amountPaid),
      paymentDeadline: d.paymentDeadline || undefined,
      interestRatePerMonth: parseNumber(d.interestRatePerMonth),
      billNo: d.billNo.trim() || undefined,
      billId: existing?.billId,
      notes: d.notes.trim() || undefined,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    try {
      await onSave(t);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      wide
      title={existing ? 'Edit entry' : 'New entry'}
      subtitle="Record a sale or purchase. Interest accrues automatically once a bill is past its deadline."
      onClose={onClose}
      footer={
        <>
          <GhostButton onClick={onClose}>Cancel</GhostButton>
          <PrimaryButton onClick={handleSave} disabled={!canSave || saving}>
            {saving ? 'Saving…' : existing ? 'Save changes' : 'Add entry'}
          </PrimaryButton>
        </>
      }
    >
      {/* Type toggle */}
      <div className="flex gap-2 mb-5">
        <TypeChip active={d.type === 'sale'} onClick={() => set('type', 'sale')} label="Sale (we sell)" tone="success" />
        <TypeChip active={d.type === 'purchase'} onClick={() => set('type', 'purchase')} label="Purchase (we buy)" tone="primary" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Date">
          <input type="date" value={d.date} onChange={(e) => set('date', e.target.value)} className={inputCls} />
        </Field>

        <Field label="Party" hint={parties.length === 0 ? 'Tip: add parties in the Parties tab to reuse them.' : undefined}>
          {parties.length > 0 ? (
            <select
              value={d.partyId || '__custom__'}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '__custom__') {
                  set('partyId', '');
                } else {
                  const p = parties.find((x) => x.id === v);
                  setD((prev) => ({ ...prev, partyId: v, partyName: p ? p.name : prev.partyName }));
                }
              }}
              className={inputCls}
            >
              <option value="__custom__">— One-off / type below —</option>
              {parties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          ) : null}
          {(d.partyId === '' || parties.length === 0) && (
            <input
              value={d.partyName}
              onChange={(e) => set('partyName', e.target.value)}
              placeholder="Party name"
              className={cx(inputCls, parties.length > 0 && 'mt-2')}
            />
          )}
        </Field>

        <Field label="Product">
          <input value={d.product} onChange={(e) => set('product', e.target.value)} placeholder="e.g. Titanium Dioxide" className={inputCls} />
        </Field>
        <Field label="Category (optional)">
          <input value={d.category} onChange={(e) => set('category', e.target.value)} placeholder="e.g. Pigments" className={inputCls} />
        </Field>

        <Field label="Quantity">
          <div className="flex gap-2">
            <input
              inputMode="decimal"
              value={d.quantity}
              onChange={(e) => set('quantity', e.target.value)}
              placeholder="0"
              className={inputCls}
            />
            <select value={d.unit} onChange={(e) => set('unit', e.target.value)} className={cx(inputCls, 'w-28')}>
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </Field>
        <Field label={`Rate (${siteConfig.currency.symbol} per unit, before tax)`}>
          <input inputMode="decimal" value={d.rate} onChange={(e) => set('rate', e.target.value)} placeholder="0" className={inputCls} />
        </Field>

        <Field label="Tax / GST %">
          <input inputMode="decimal" value={d.taxPercent} onChange={(e) => set('taxPercent', e.target.value)} className={inputCls} />
        </Field>
        <Field label="Order status">
          <select value={d.status} onChange={(e) => set('status', e.target.value as OrderStatus)} className={inputCls}>
            {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Payment status">
          <select value={d.paymentStatus} onChange={(e) => set('paymentStatus', e.target.value as PaymentStatus)} className={inputCls}>
            {Object.entries(PAYMENT_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </Field>
        <Field label={`Amount paid (${siteConfig.currency.symbol})`}>
          <input inputMode="decimal" value={d.amountPaid} onChange={(e) => set('amountPaid', e.target.value)} placeholder="0" className={inputCls} />
        </Field>

        <Field label="Payment deadline (optional)">
          <input type="date" value={d.paymentDeadline} onChange={(e) => set('paymentDeadline', e.target.value)} className={inputCls} />
        </Field>
        <Field label="Late interest (% per month)" hint="Charged on the overdue balance after the deadline.">
          <input inputMode="decimal" value={d.interestRatePerMonth} onChange={(e) => set('interestRatePerMonth', e.target.value)} className={inputCls} />
        </Field>

        <Field label="Bill / Invoice no. (optional)">
          <input value={d.billNo} onChange={(e) => set('billNo', e.target.value)} placeholder="e.g. INV-001" className={inputCls} />
        </Field>
        <Field label="Notes (optional)">
          <input value={d.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Anything to remember" className={inputCls} />
        </Field>
      </div>

      <div className="mt-5 flex items-center justify-between bg-primary-50 rounded-xl px-4 py-3">
        <span className="text-sm text-gray-600">Grand total (incl. tax)</span>
        <span className="text-lg font-semibold text-primary-700">{formatCurrency(previewTotal)}</span>
      </div>
    </Modal>
  );
}

function TypeChip({
  active,
  onClick,
  label,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  tone: 'success' | 'primary';
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'flex-1 py-2.5 rounded-lg font-medium text-sm border transition-all',
        active
          ? tone === 'success'
            ? 'bg-success-50 border-success-300 text-success-700'
            : 'bg-primary-50 border-primary-300 text-primary-700'
          : 'border-gray-200 text-gray-500 hover:bg-gray-50'
      )}
    >
      {label}
    </button>
  );
}
