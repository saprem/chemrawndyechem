'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import { AppSettings, Bill, DEFAULT_SETTINGS, Party, Transaction } from '../types';
import { Backend, DataBundle, EMPTY_BUNDLE } from './backend';
import { LocalBackend } from './local';
import { CloudBackend } from './cloud';

const SETTINGS_KEY = 'chemraw.settings';

function loadSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function persistSettings(s: AppSettings): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

function cloudConfigured(s: AppSettings): boolean {
  return s.storageMode === 'cloud' && !!s.supabaseUrl.trim() && !!s.supabaseAnonKey.trim();
}

function makeBackend(s: AppSettings): Backend {
  if (cloudConfigured(s)) return new CloudBackend(s.supabaseUrl.trim(), s.supabaseAnonKey.trim());
  return new LocalBackend();
}

interface StoreContextValue {
  ready: boolean;
  loading: boolean;
  error: string | null;
  notice: string | null;
  backendKind: 'local' | 'cloud';
  settings: AppSettings;
  parties: Party[];
  transactions: Transaction[];
  bills: Bill[];
  reload: () => Promise<void>;
  saveParty: (p: Party) => Promise<void>;
  deleteParty: (id: string) => Promise<void>;
  saveTransaction: (t: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  saveBill: (b: Bill) => Promise<void>;
  deleteBill: (id: string) => Promise<void>;
  saveSettings: (s: AppSettings) => void;
  importBundle: (bundle: DataBundle) => Promise<void>;
  clearAll: () => Promise<void>;
  getBundle: () => DataBundle;
  newId: () => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [bundle, setBundle] = useState<DataBundle>(EMPTY_BUNDLE);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const backendRef = useRef<Backend>(new LocalBackend());

  const effectiveKind: 'local' | 'cloud' = cloudConfigured(settings) ? 'cloud' : 'local';

  const refresh = useCallback(async (s: AppSettings) => {
    setLoading(true);
    setError(null);
    setNotice(null);
    const backend = makeBackend(s);
    backendRef.current = backend;
    if (s.storageMode === 'cloud' && !cloudConfigured(s)) {
      setNotice('Cloud storage is selected but not configured yet — using local storage. Add your Supabase URL and key in Settings.');
    }
    try {
      const data = await backend.load();
      setBundle(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
      setBundle(EMPTY_BUNDLE);
    } finally {
      setLoading(false);
      setReady(true);
    }
  }, []);

  // Initial load (settings come from localStorage on the client only).
  useEffect(() => {
    const s = loadSettings();
    setSettings(s);
    void refresh(s);
  }, [refresh]);

  const reload = useCallback(() => refresh(settings), [refresh, settings]);

  const saveSettings = useCallback(
    (s: AppSettings) => {
      persistSettings(s);
      setSettings(s);
      void refresh(s);
    },
    [refresh]
  );

  const mutate = useCallback(
    async (fn: (b: Backend) => Promise<void>, optimistic: (prev: DataBundle) => DataBundle) => {
      const backend = backendRef.current;
      try {
        await fn(backend);
        setBundle((prev) => optimistic(prev));
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Save failed');
        throw e;
      }
    },
    []
  );

  const saveParty = useCallback(
    (p: Party) =>
      mutate(
        (b) => b.put('parties', p),
        (prev) => ({ ...prev, parties: upsert(prev.parties, p) })
      ),
    [mutate]
  );
  const deleteParty = useCallback(
    (id: string) =>
      mutate(
        (b) => b.remove('parties', id),
        (prev) => ({ ...prev, parties: prev.parties.filter((x) => x.id !== id) })
      ),
    [mutate]
  );
  const saveTransaction = useCallback(
    (t: Transaction) =>
      mutate(
        (b) => b.put('transactions', t),
        (prev) => ({ ...prev, transactions: upsert(prev.transactions, t) })
      ),
    [mutate]
  );
  const deleteTransaction = useCallback(
    (id: string) =>
      mutate(
        (b) => b.remove('transactions', id),
        (prev) => ({ ...prev, transactions: prev.transactions.filter((x) => x.id !== id) })
      ),
    [mutate]
  );
  const saveBill = useCallback(
    (bill: Bill) =>
      mutate(
        (b) => b.put('bills', bill),
        (prev) => ({ ...prev, bills: upsert(prev.bills, bill) })
      ),
    [mutate]
  );
  const deleteBill = useCallback(
    (id: string) =>
      mutate(
        (b) => b.remove('bills', id),
        (prev) => ({ ...prev, bills: prev.bills.filter((x) => x.id !== id) })
      ),
    [mutate]
  );

  const importBundle = useCallback(
    async (data: DataBundle) => {
      await backendRef.current.replaceAll(data);
      setBundle(data);
    },
    []
  );

  const clearAll = useCallback(async () => {
    const empty = { parties: [], transactions: [], bills: [] };
    await backendRef.current.replaceAll(empty);
    setBundle(empty);
  }, []);

  const getBundle = useCallback(() => bundle, [bundle]);
  const newId = useCallback(
    () =>
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    []
  );

  const value: StoreContextValue = {
    ready,
    loading,
    error,
    notice,
    backendKind: effectiveKind,
    settings,
    parties: bundle.parties,
    transactions: bundle.transactions,
    bills: bundle.bills,
    reload,
    saveParty,
    deleteParty,
    saveTransaction,
    deleteTransaction,
    saveBill,
    deleteBill,
    saveSettings,
    importBundle,
    clearAll,
    getBundle,
    newId,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  const idx = list.findIndex((x) => x.id === item.id);
  if (idx >= 0) {
    const copy = list.slice();
    copy[idx] = item;
    return copy;
  }
  return [item, ...list];
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within <StoreProvider>');
  return ctx;
}
