/**
 * Domain types for the admin order / sell-purchase book.
 */

export type TransactionType = 'purchase' | 'sale';
export type OrderStatus = 'pending' | 'in_transit' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid';
export type PartyType = 'customer' | 'supplier' | 'both';
export type StorageMode = 'local' | 'cloud';

export interface Party {
  id: string;
  name: string;
  type: PartyType;
  phone?: string;
  email?: string;
  gstin?: string;
  address?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/** A single ledger row — an order / sale / purchase, in transit or settled. */
export interface Transaction {
  id: string;
  date: string; // ISO yyyy-mm-dd
  type: TransactionType; // purchase = we buy, sale = we sell
  partyId?: string;
  partyName: string; // denormalised so exports/rows are self-contained
  product: string;
  category?: string;
  quantity: number;
  unit: string; // kg, L, MT, drum, bag, pcs…
  rate: number; // price per unit (before tax)
  taxPercent: number; // GST %
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  amountPaid: number;
  paymentDeadline?: string; // ISO date
  interestRatePerMonth: number; // % per month, applied once overdue
  billNo?: string;
  billId?: string; // link to a Bill in the billbook
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BillLineItem {
  id: string;
  product: string;
  hsn?: string;
  quantity: number;
  unit: string;
  rate: number;
  taxPercent: number;
}

/** A bill / invoice in the billbook. */
export interface Bill {
  id: string;
  billNo: string;
  date: string; // ISO yyyy-mm-dd
  type: TransactionType; // sale = invoice issued, purchase = bill received
  partyId?: string;
  partyName: string;
  partyAddress?: string;
  partyGstin?: string;
  items: BillLineItem[];
  notes?: string;
  paymentStatus: PaymentStatus;
  amountPaid: number;
  paymentDeadline?: string;
  interestRatePerMonth: number;
  /** Optional data-URL of a scanned bill photo (from the Scan tab). */
  scannedImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  storageMode: StorageMode;
  supabaseUrl: string;
  supabaseAnonKey: string;
  defaultInterestRatePerMonth: number;
  defaultUnit: string;
  defaultTaxPercent: number;
  /** Prefix used when auto-suggesting the next bill number, e.g. "INV-". */
  billNoPrefix: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  storageMode: 'local',
  supabaseUrl: '',
  supabaseAnonKey: '',
  defaultInterestRatePerMonth: 1.5,
  defaultUnit: 'kg',
  defaultTaxPercent: 18,
  billNoPrefix: 'INV-',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  in_transit: 'In Transit',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Unpaid',
  partial: 'Partial',
  paid: 'Paid',
};

export const PARTY_TYPE_LABELS: Record<PartyType, string> = {
  customer: 'Customer',
  supplier: 'Supplier',
  both: 'Customer & Supplier',
};

export const UNITS = ['kg', 'g', 'MT', 'L', 'mL', 'drum', 'bag', 'carton', 'pcs'];
