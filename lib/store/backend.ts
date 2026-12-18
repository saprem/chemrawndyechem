import { Bill, Party, Transaction } from '../types';

export type Collection = 'parties' | 'transactions' | 'bills';

export interface DataBundle {
  parties: Party[];
  transactions: Transaction[];
  bills: Bill[];
}

export const EMPTY_BUNDLE: DataBundle = { parties: [], transactions: [], bills: [] };

/** Any record stored in a collection has at least an id. */
export type Record = Party | Transaction | Bill;

/**
 * A storage backend. Both the local (browser) and cloud (Supabase) backends
 * implement this so the rest of the app never cares where data lives.
 */
export interface Backend {
  readonly kind: 'local' | 'cloud';
  load(): Promise<DataBundle>;
  put(collection: Collection, item: Record): Promise<void>;
  remove(collection: Collection, id: string): Promise<void>;
  /** Bulk replace — used by Excel/JSON import. */
  replaceAll(bundle: DataBundle): Promise<void>;
}
