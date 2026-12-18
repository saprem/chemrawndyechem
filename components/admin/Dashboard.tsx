'use client';

import { useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  Truck,
  AlertTriangle,
  Percent,
  ReceiptText,
} from 'lucide-react';
import { useStore } from '@/lib/store/StoreProvider';
import { summarise, interestAccrued, outstanding, transactionTotal } from '@/lib/ledger';
import { formatCurrency, formatDate } from '@/lib/format';
import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from '@/lib/types';
import { StatusPill, PaymentPill, cx } from './ui';

export default function Dashboard({ onGoToLedger }: { onGoToLedger: () => void }) {
  const { transactions } = useStore();
  const summary = useMemo(() => summarise(transactions), [transactions]);

  const overdue = useMemo(
    () =>
      transactions
        .map((t) => ({ t, interest: interestAccrued(t) }))
        .filter((x) => x.interest > 0)
        .sort((a, b) => b.interest - a.interest)
        .slice(0, 5),
    [transactions]
  );

  const recent = useMemo(
    () => [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6),
    [transactions]
  );

  const cards = [
    { label: 'Total Sales', value: summary.totalSales, icon: TrendingUp, tone: 'success' as const },
    { label: 'Total Purchases', value: summary.totalPurchases, icon: TrendingDown, tone: 'primary' as const },
    { label: 'Receivable', value: summary.receivable, icon: Wallet, tone: 'success' as const, hint: 'Customers owe us' },
    { label: 'Payable', value: summary.payable, icon: CreditCard, tone: 'amber' as const, hint: 'We owe suppliers' },
    { label: 'Interest Receivable', value: summary.interestReceivable, icon: Percent, tone: 'success' as const },
    { label: 'Interest Payable', value: summary.interestPayable, icon: Percent, tone: 'amber' as const },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
          <p className="text-sm text-gray-500">A live snapshot across all recorded entries.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">{c.label}</span>
                <span
                  className={cx(
                    'w-9 h-9 rounded-lg flex items-center justify-center',
                    c.tone === 'success' && 'bg-success-100 text-success-600',
                    c.tone === 'primary' && 'bg-primary-100 text-primary-600',
                    c.tone === 'amber' && 'bg-amber-100 text-amber-600'
                  )}
                >
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(c.value, false)}</div>
              {c.hint && <div className="text-xs text-gray-400 mt-1">{c.hint}</div>}
            </div>
          );
        })}
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-center gap-4">
          <span className="w-11 h-11 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </span>
          <div>
            <div className="text-2xl font-bold text-gray-900">{summary.inTransit}</div>
            <div className="text-sm text-gray-500">Orders in transit</div>
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-center gap-4">
          <span className="w-11 h-11 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </span>
          <div>
            <div className="text-2xl font-bold text-gray-900">{summary.overdueCount}</div>
            <div className="text-sm text-gray-500">Overdue bills accruing interest</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Overdue list */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500" /> Needs attention
          </h3>
          {overdue.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">Nothing overdue. 🎉</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {overdue.map(({ t, interest }) => (
                <li key={t.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">{t.partyName}</div>
                    <div className="text-xs text-gray-400 truncate">
                      {t.product} · due {formatDate(t.paymentDeadline)}
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <div className="text-sm font-semibold text-red-600">+{formatCurrency(interest)}</div>
                    <div className="text-[11px] text-gray-400">{formatCurrency(outstanding(t))} due</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent activity */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <ReceiptText className="w-4 h-4 text-primary-500" /> Recent entries
            </h3>
            <button onClick={onGoToLedger} className="text-sm text-primary-600 hover:underline">
              View all
            </button>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">No entries yet.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {recent.map((t) => (
                <li key={t.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                      {t.partyName}
                      <span className="text-gray-400 font-normal"> · {t.product}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <StatusPill status={t.status} label={ORDER_STATUS_LABELS[t.status]} />
                      <PaymentPill status={t.paymentStatus} label={PAYMENT_STATUS_LABELS[t.paymentStatus]} />
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <div className={cx('text-sm font-semibold', t.type === 'sale' ? 'text-success-600' : 'text-primary-600')}>
                      {formatCurrency(transactionTotal(t), false)}
                    </div>
                    <div className="text-[11px] text-gray-400">{formatDate(t.date)}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
