import { Backend, Collection, DataBundle, Record } from './backend';

const TABLES: { [K in Collection]: string } = {
  parties: 'parties',
  transactions: 'transactions',
  bills: 'bills',
};

/**
 * Supabase-backed store using the PostgREST HTTP API directly (no SDK, so no
 * extra dependency). Each collection maps to a table of shape:
 *
 *   create table transactions (id text primary key, data jsonb);
 *
 * See Admin → Settings for the full SQL and setup steps.
 */
export class CloudBackend implements Backend {
  readonly kind = 'cloud' as const;
  private base: string;
  private key: string;

  constructor(url: string, anonKey: string) {
    this.base = url.replace(/\/+$/, '') + '/rest/v1';
    this.key = anonKey;
  }

  private headers(extra: Record2 = {}): Record2 {
    return {
      apikey: this.key,
      Authorization: `Bearer ${this.key}`,
      'Content-Type': 'application/json',
      ...extra,
    };
  }

  private async rows(collection: Collection): Promise<Record[]> {
    const res = await fetch(`${this.base}/${TABLES[collection]}?select=id,data`, {
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Load ${collection} failed: ${res.status} ${await safeText(res)}`);
    const data = (await res.json()) as { id: string; data: Record }[];
    return data.map((r) => r.data).filter(Boolean);
  }

  async load(): Promise<DataBundle> {
    const [parties, transactions, bills] = await Promise.all([
      this.rows('parties'),
      this.rows('transactions'),
      this.rows('bills'),
    ]);
    return {
      parties: parties as DataBundle['parties'],
      transactions: transactions as DataBundle['transactions'],
      bills: bills as DataBundle['bills'],
    };
  }

  async put(collection: Collection, item: Record): Promise<void> {
    const res = await fetch(`${this.base}/${TABLES[collection]}`, {
      method: 'POST',
      headers: this.headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify([{ id: item.id, data: item }]),
    });
    if (!res.ok) throw new Error(`Save failed: ${res.status} ${await safeText(res)}`);
  }

  async remove(collection: Collection, id: string): Promise<void> {
    const res = await fetch(
      `${this.base}/${TABLES[collection]}?id=eq.${encodeURIComponent(id)}`,
      { method: 'DELETE', headers: this.headers({ Prefer: 'return=minimal' }) }
    );
    if (!res.ok) throw new Error(`Delete failed: ${res.status} ${await safeText(res)}`);
  }

  async replaceAll(bundle: DataBundle): Promise<void> {
    await Promise.all([
      this.replaceCollection('parties', bundle.parties),
      this.replaceCollection('transactions', bundle.transactions),
      this.replaceCollection('bills', bundle.bills),
    ]);
  }

  private async replaceCollection(collection: Collection, items: Record[]): Promise<void> {
    const existing = await this.rows(collection);
    const newIds = new Set(items.map((i) => i.id));
    const toDelete = existing.map((e) => e.id).filter((id) => !newIds.has(id));
    if (toDelete.length) {
      const list = toDelete.map((id) => encodeURIComponent(id)).join(',');
      await fetch(`${this.base}/${TABLES[collection]}?id=in.(${list})`, {
        method: 'DELETE',
        headers: this.headers({ Prefer: 'return=minimal' }),
      });
    }
    if (items.length) {
      const res = await fetch(`${this.base}/${TABLES[collection]}`, {
        method: 'POST',
        headers: this.headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(items.map((i) => ({ id: i.id, data: i }))),
      });
      if (!res.ok) throw new Error(`Import failed: ${res.status} ${await safeText(res)}`);
    }
  }

  /** Quick connectivity check used by the Settings screen. */
  async ping(): Promise<void> {
    const res = await fetch(`${this.base}/${TABLES.parties}?select=id&limit=1`, {
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`${res.status} ${await safeText(res)}`);
  }
}

type Record2 = { [k: string]: string };

async function safeText(res: Response): Promise<string> {
  try {
    return (await res.text()).slice(0, 200);
  } catch {
    return '';
  }
}
