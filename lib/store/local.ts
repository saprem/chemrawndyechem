import { Backend, Collection, DataBundle, EMPTY_BUNDLE, Record } from './backend';

const KEYS: { [K in Collection]: string } = {
  parties: 'chemraw.parties',
  transactions: 'chemraw.transactions',
  bills: 'chemraw.bills',
};

function readArray<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeArray<T>(key: string, value: T[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** localStorage-backed store. Zero setup, per-device, works offline. */
export class LocalBackend implements Backend {
  readonly kind = 'local' as const;

  async load(): Promise<DataBundle> {
    return {
      parties: readArray(KEYS.parties),
      transactions: readArray(KEYS.transactions),
      bills: readArray(KEYS.bills),
    };
  }

  async put(collection: Collection, item: Record): Promise<void> {
    const key = KEYS[collection];
    const list = readArray<Record>(key);
    const idx = list.findIndex((r) => r.id === item.id);
    if (idx >= 0) list[idx] = item;
    else list.push(item);
    writeArray(key, list);
  }

  async remove(collection: Collection, id: string): Promise<void> {
    const key = KEYS[collection];
    writeArray(
      key,
      readArray<Record>(key).filter((r) => r.id !== id)
    );
  }

  async replaceAll(bundle: DataBundle): Promise<void> {
    writeArray(KEYS.parties, bundle.parties);
    writeArray(KEYS.transactions, bundle.transactions);
    writeArray(KEYS.bills, bundle.bills);
  }
}

export function emptyBundle(): DataBundle {
  return { ...EMPTY_BUNDLE, parties: [], transactions: [], bills: [] };
}
