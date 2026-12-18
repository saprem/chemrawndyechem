'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, BookOpen, Printer, Image as ImageIcon } from 'lucide-react';
import { useStore } from '@/lib/store/StoreProvider';
import { Bill, BillLineItem, TransactionType, PaymentStatus, UNITS, PAYMENT_STATUS_LABELS } from '@/lib/types';
import { billTotal, lineAmount } from '@/lib/ledger';
import { formatCurrency, formatDate, todayISO, parseNumber } from '@/lib/format';
import { siteConfig } from '@/lib/siteConfig';
import { Modal, Field, inputCls, PrimaryButton, GhostButton, PaymentPill, EmptyState, cx } from './ui';
import { printBill } from './printBill';

/** Fields the Scan tab can hand to a new bill. All optional — verify before saving. */
export interface BillPrefill {
  image?: string;
  billNo?: string;
  date?: string;
  partyName?: string;
  partyGstin?: string;
  total?: number;
}

export default function Billbook({ prefill }: { prefill?: BillPrefill }) {
  const { bills, parties, settings, saveBill, deleteBill, newId } = useStore();
  const [editing, setEditing] = useState<Bill | null>(null);
  const [creating, setCreating] = useState(false);
  const [q, setQ] = useState('');

  // When arriving from the Scan tab with a prefilled draft, open the form.
  const hasPrefill = !!prefill && Object.keys(prefill).length > 0;
  useEffect(() => {
    if (hasPrefill) setCreating(true);
  }, [hasPrefill]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = needle
      ? bills.filter((b) => `${b.billNo} ${b.partyName} ${b.partyGstin || ''}`.toLowerCase().includes(needle))
      : bills;
    return [...list].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }, [bills, q]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Billbook</h2>
          <p className="text-sm text-gray-500">{bills.length} bills &amp; invoices</p>
        </div>
        <PrimaryButton onClick={() => setCreating(true)}>
          <Plus className="w-4 h-4" /> New Bill
        </PrimaryButton>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search bill no, party…" className={cx(inputCls, 'pl-9')} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="w-12 h-12" />}
          title={bills.length === 0 ? 'No bills yet' : 'No bills match your search'}
          hint={bills.length === 0 ? 'Create invoices (sales) and record supplier bills (purchases) here.' : undefined}
        />
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-3 py-2.5 font-medium">Bill No</th>
                <th className="px-3 py-2.5 font-medium">Date</th>
                <th className="px-3 py-2.5 font-medium">Party</th>
                <th className="px-3 py-2.5 font-medium">Type</th>
                <th className="px-3 py-2.5 font-medium text-right">Total</th>
                <th className="px-3 py-2.5 font-medium">Payment</th>
                <th className="px-3 py-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2.5 font-medium text-gray-900">
                    <span className="inline-flex items-center gap-1.5">
                      {b.billNo}
                      {b.scannedImage && <ImageIcon className="w-3.5 h-3.5 text-gray-400" aria-label="Has scanned image" />}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{formatDate(b.date)}</td>
                  <td className="px-3 py-2.5">{b.partyName}</td>
                  <td className="px-3 py-2.5">
                    <span className={cx('text-xs font-medium', b.type === 'sale' ? 'text-success-600' : 'text-primary-600')}>
                      {b.type === 'sale' ? 'Invoice' : 'Purchase'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatCurrency(billTotal(b))}</td>
                  <td className="px-3 py-2.5">
                    <PaymentPill status={b.paymentStatus} label={PAYMENT_STATUS_LABELS[b.paymentStatus]} />
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => printBill(b)} className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg" aria-label="Print">
                        <Printer className="w-4 h-4" />
                      </button>
                      <button onClick={() => setEditing(b)} className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg" aria-label="Edit">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete bill ${b.billNo}?`)) void deleteBill(b.id);
                        }}
                        className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(creating || editing) && (
        <BillForm
          existing={editing}
          parties={parties}
          defaults={settings}
          suggestedNo={suggestBillNo(bills, settings.billNoPrefix)}
          prefill={creating ? prefill : undefined}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={async (b) => {
            await saveBill(b);
            setCreating(false);
            setEditing(null);
          }}
          newId={newId}
        />
      )}
    </div>
  );
}

function suggestBillNo(bills: Bill[], prefix: string): string {
  return `${prefix}${String(bills.length + 1).padStart(3, '0')}`;
}

/* ------------------------------- Bill form ------------------------------- */

interface ItemDraft {
  id: string;
  product: string;
  hsn: string;
  quantity: string;
  unit: string;
  rate: string;
  taxPercent: string;
}

function BillForm({
  existing,
  parties,
  defaults,
  suggestedNo,
  prefill,
  onClose,
  onSave,
  newId,
}: {
  existing: Bill | null;
  parties: { id: string; name: string; address?: string; gstin?: string }[];
  defaults: { defaultUnit: string; defaultTaxPercent: number; defaultInterestRatePerMonth: number };
  suggestedNo: string;
  prefill?: BillPrefill;
  onClose: () => void;
  onSave: (b: Bill) => Promise<void>;
  newId: () => string;
}) {
  const [billNo, setBillNo] = useState(existing?.billNo || prefill?.billNo || suggestedNo);
  const [date, setDate] = useState(existing?.date || prefill?.date || todayISO());
  // Scanned bills are usually supplier bills (purchases); fresh invoices default to sale.
  const [type, setType] = useState<TransactionType>(existing?.type || (prefill?.image ? 'purchase' : 'sale'));
  const [partyId, setPartyId] = useState(existing?.partyId || '');
  const [partyName, setPartyName] = useState(existing?.partyName || prefill?.partyName || '');
  const [partyAddress, setPartyAddress] = useState(existing?.partyAddress || '');
  const [partyGstin, setPartyGstin] = useState(existing?.partyGstin || prefill?.partyGstin || '');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(existing?.paymentStatus || 'unpaid');
  const [amountPaid, setAmountPaid] = useState(String(existing?.amountPaid ?? ''));
  const [paymentDeadline, setPaymentDeadline] = useState(existing?.paymentDeadline || '');
  const [interestRate, setInterestRate] = useState(String(existing?.interestRatePerMonth ?? defaults.defaultInterestRatePerMonth));
  const [notes, setNotes] = useState(existing?.notes || '');
  const [scannedImage] = useState<string | undefined>(existing?.scannedImage || prefill?.image);
  const [saving, setSaving] = useState(false);

  const [items, setItems] = useState<ItemDraft[]>(() => {
    if (existing && existing.items.length) {
      return existing.items.map((it) => ({
        id: it.id,
        product: it.product,
        hsn: it.hsn || '',
        quantity: String(it.quantity),
        unit: it.unit,
        rate: String(it.rate),
        taxPercent: String(it.taxPercent),
      }));
    }
    // From a scan we often only know the grand total — seed a single editable line.
    if (prefill?.total && prefill.total > 0) {
      return [{ ...blankItem(defaults, newId), product: 'As per attached bill', quantity: '1', rate: String(prefill.total), taxPercent: '0' }];
    }
    return [blankItem(defaults, newId)];
  });

  const totals = useMemo(() => {
    let sub = 0;
    let tax = 0;
    for (const it of items) {
      const base = parseNumber(it.quantity) * parseNumber(it.rate);
      sub += base;
      tax += (base * parseNumber(it.taxPercent)) / 100;
    }
    return { sub, tax, total: sub + tax };
  }, [items]);

  const setItem = (id: string, patch: Partial<ItemDraft>) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const addItem = () => setItems((prev) => [...prev, blankItem(defaults, newId)]);
  const removeItem = (id: string) => setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));

  const canSave = partyName.trim() !== '' && billNo.trim() !== '' && items.some((it) => it.product.trim() !== '');

  const handleSave = async () => {
    if (!canSave) return;
    setSaving(true);
    const now = new Date().toISOString();
    const cleanItems: BillLineItem[] = items
      .filter((it) => it.product.trim() !== '' || parseNumber(it.quantity) > 0)
      .map((it) => ({
        id: it.id,
        product: it.product.trim(),
        hsn: it.hsn.trim() || undefined,
        quantity: parseNumber(it.quantity),
        unit: it.unit,
        rate: parseNumber(it.rate),
        taxPercent: parseNumber(it.taxPercent),
      }));
    const b: Bill = {
      id: existing?.id || newId(),
      billNo: billNo.trim(),
      date,
      type,
      partyId: partyId || undefined,
      partyName: partyName.trim(),
      partyAddress: partyAddress.trim() || undefined,
      partyGstin: partyGstin.trim() || undefined,
      items: cleanItems,
      notes: notes.trim() || undefined,
      paymentStatus,
      amountPaid: parseNumber(amountPaid),
      paymentDeadline: paymentDeadline || undefined,
      interestRatePerMonth: parseNumber(interestRate),
      scannedImage,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    try {
      await onSave(b);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      wide
      title={existing ? `Edit ${existing.billNo}` : 'New bill'}
      subtitle={type === 'sale' ? 'Invoice issued to a customer.' : 'Bill received from a supplier.'}
      onClose={onClose}
      footer={
        <>
          <GhostButton onClick={onClose}>Cancel</GhostButton>
          <PrimaryButton onClick={handleSave} disabled={!canSave || saving}>
            {saving ? 'Saving…' : 'Save bill'}
          </PrimaryButton>
        </>
      }
    >
      <div className="flex gap-2 mb-5">
        <button
          type="button"
          onClick={() => setType('sale')}
          className={cx(
            'flex-1 py-2.5 rounded-lg font-medium text-sm border',
            type === 'sale' ? 'bg-success-50 border-success-300 text-success-700' : 'border-gray-200 text-gray-500'
          )}
        >
          Invoice (Sale)
        </button>
        <button
          type="button"
          onClick={() => setType('purchase')}
          className={cx(
            'flex-1 py-2.5 rounded-lg font-medium text-sm border',
            type === 'purchase' ? 'bg-primary-50 border-primary-300 text-primary-700' : 'border-gray-200 text-gray-500'
          )}
        >
          Bill (Purchase)
        </button>
      </div>

      {scannedImage && (
        <div className="mb-5 flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scannedImage} alt="Scanned bill" className="w-24 h-24 object-cover rounded-lg border border-gray-200" />
          <p className="text-xs text-gray-500">
            A scanned image is attached to this bill. The fields below were pre-filled from it where possible — please verify every value.
          </p>
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4 mb-5">
        <Field label="Bill / Invoice no.">
          <input value={billNo} onChange={(e) => setBillNo(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Date">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Party">
          {parties.length > 0 ? (
            <select
              value={partyId || '__custom__'}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '__custom__') {
                  setPartyId('');
                } else {
                  const p = parties.find((x) => x.id === v);
                  setPartyId(v);
                  if (p) {
                    setPartyName(p.name);
                    if (p.address) setPartyAddress(p.address);
                    if (p.gstin) setPartyGstin(p.gstin);
                  }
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
          {(partyId === '' || parties.length === 0) && (
            <input
              value={partyName}
              onChange={(e) => setPartyName(e.target.value)}
              placeholder="Party name"
              className={cx(inputCls, parties.length > 0 && 'mt-2')}
            />
          )}
        </Field>
        <Field label="Party address" className="sm:col-span-2">
          <input value={partyAddress} onChange={(e) => setPartyAddress(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Party GSTIN">
          <input value={partyGstin} onChange={(e) => setPartyGstin(e.target.value)} className={cx(inputCls, 'font-mono')} />
        </Field>
      </div>

      {/* Line items */}
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-medium text-gray-900 text-sm">Line items</h4>
        <button onClick={addItem} className="text-sm text-primary-600 hover:underline inline-flex items-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add line
        </button>
      </div>
      <div className="space-y-2 mb-5">
        {items.map((it) => {
          const amount = lineAmount(parseNumber(it.quantity), parseNumber(it.rate));
          return (
            <div key={it.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                value={it.product}
                onChange={(e) => setItem(it.id, { product: e.target.value })}
                placeholder="Product"
                className={cx(inputCls, 'col-span-4')}
              />
              <input
                value={it.hsn}
                onChange={(e) => setItem(it.id, { hsn: e.target.value })}
                placeholder="HSN"
                className={cx(inputCls, 'col-span-1')}
              />
              <input
                inputMode="decimal"
                value={it.quantity}
                onChange={(e) => setItem(it.id, { quantity: e.target.value })}
                placeholder="Qty"
                className={cx(inputCls, 'col-span-1')}
              />
              <select value={it.unit} onChange={(e) => setItem(it.id, { unit: e.target.value })} className={cx(inputCls, 'col-span-1')}>
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
              <input
                inputMode="decimal"
                value={it.rate}
                onChange={(e) => setItem(it.id, { rate: e.target.value })}
                placeholder="Rate"
                className={cx(inputCls, 'col-span-2')}
              />
              <input
                inputMode="decimal"
                value={it.taxPercent}
                onChange={(e) => setItem(it.id, { taxPercent: e.target.value })}
                placeholder="Tax%"
                className={cx(inputCls, 'col-span-1')}
              />
              <div className="col-span-1 text-right text-xs text-gray-500 truncate" title={formatCurrency(amount)}>
                {formatCurrency(amount, false)}
              </div>
              <button
                onClick={() => removeItem(it.id)}
                className="col-span-1 flex justify-center text-gray-400 hover:text-red-600"
                aria-label="Remove line"
                disabled={items.length === 1}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Payment status">
              <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)} className={inputCls}>
                {Object.entries(PAYMENT_STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={`Amount paid (${siteConfig.currency.symbol})`}>
              <input inputMode="decimal" value={amountPaid} onChange={(e) => setAmountPaid(e.target.value)} placeholder="0" className={inputCls} />
            </Field>
            <Field label="Payment deadline">
              <input type="date" value={paymentDeadline} onChange={(e) => setPaymentDeadline(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Late interest (%/mo)">
              <input inputMode="decimal" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className={inputCls} />
            </Field>
          </div>
          <Field label="Notes">
            <input value={notes} onChange={(e) => setNotes(e.target.value)} className={inputCls} />
          </Field>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 self-start">
          <Row label="Subtotal" value={formatCurrency(totals.sub)} />
          <Row label="Tax" value={formatCurrency(totals.tax)} />
          <div className="border-t border-gray-200 mt-2 pt-2">
            <Row label="Total" value={formatCurrency(totals.total)} bold />
          </div>
        </div>
      </div>
    </Modal>
  );
}

function blankItem(defaults: { defaultUnit: string; defaultTaxPercent: number }, newId: () => string): ItemDraft {
  return {
    id: newId(),
    product: '',
    hsn: '',
    quantity: '',
    unit: defaults.defaultUnit,
    rate: '',
    taxPercent: String(defaults.defaultTaxPercent),
  };
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className={cx('text-sm', bold ? 'font-semibold text-gray-900' : 'text-gray-500')}>{label}</span>
      <span className={cx(bold ? 'text-lg font-bold text-primary-700' : 'text-sm text-gray-700')}>{value}</span>
    </div>
  );
}
