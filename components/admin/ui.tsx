'use client';

import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { OrderStatus, PaymentStatus } from '@/lib/types';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const inputCls =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm';

/** Labelled form field wrapper. */
export function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={cx('block', className)}>
      <span className="block text-xs font-medium text-gray-600 mb-1">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-gray-400 mt-1">{hint}</span>}
    </label>
  );
}

/** Centered modal with a sticky header. */
export function Modal({
  title,
  subtitle,
  onClose,
  children,
  footer,
  wide,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90] flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={cx(
          'bg-white rounded-2xl w-full shadow-2xl my-4 flex flex-col max-h-[94vh]',
          wide ? 'max-w-4xl' : 'max-w-lg'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-start justify-between rounded-t-2xl">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg" aria-label="Close">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="px-6 py-5 overflow-y-auto">{children}</div>
        {footer && (
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-3 flex justify-end gap-2 rounded-b-2xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = 'button',
  disabled,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx(
        'px-4 py-2 rounded-lg font-medium text-sm text-white bg-gradient-to-r from-primary-600 to-accent-500 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5',
        className
      )}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  className,
  danger,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'px-4 py-2 rounded-lg font-medium text-sm border transition-colors inline-flex items-center justify-center gap-1.5',
        danger
          ? 'border-red-200 text-red-600 hover:bg-red-50'
          : 'border-gray-200 text-gray-700 hover:bg-gray-50',
        className
      )}
    >
      {children}
    </button>
  );
}

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-gray-100 text-gray-700',
  in_transit: 'bg-amber-100 text-amber-700',
  delivered: 'bg-success-100 text-success-700',
  cancelled: 'bg-red-100 text-red-600',
};

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  unpaid: 'bg-red-100 text-red-600',
  partial: 'bg-amber-100 text-amber-700',
  paid: 'bg-success-100 text-success-700',
};

export function StatusPill({ status, label }: { status: OrderStatus; label: string }) {
  return <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium', STATUS_STYLES[status])}>{label}</span>;
}

export function PaymentPill({ status, label }: { status: PaymentStatus; label: string }) {
  return <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium', PAYMENT_STYLES[status])}>{label}</span>;
}

export function EmptyState({ icon, title, hint }: { icon: ReactNode; title: string; hint?: string }) {
  return (
    <div className="text-center py-16 text-gray-500">
      <div className="flex justify-center mb-3 text-gray-300">{icon}</div>
      <p className="font-medium text-gray-700">{title}</p>
      {hint && <p className="text-sm">{hint}</p>}
    </div>
  );
}
