'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ListOrdered,
  Users,
  BookOpen,
  ScanLine,
  Settings as SettingsIcon,
  LogOut,
  Lock,
  HardDrive,
  Cloud,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { StoreProvider, useStore } from '@/lib/store/StoreProvider';
import Dashboard from './Dashboard';
import OrdersLedger from './OrdersLedger';
import Parties from './Parties';
import Billbook, { BillPrefill } from './Billbook';
import ScanBill from './ScanBill';
import Settings from './Settings';
import { cx } from './ui';

const AUTH_KEY = 'chemraw.admin.auth';

type TabId = 'dashboard' | 'ledger' | 'parties' | 'billbook' | 'scan' | 'settings';

const TABS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'ledger', label: 'Orders & Ledger', icon: ListOrdered },
  { id: 'parties', label: 'Parties', icon: Users },
  { id: 'billbook', label: 'Billbook', icon: BookOpen },
  { id: 'scan', label: 'Scan Bill', icon: ScanLine },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

export default function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null); // null = checking

  useEffect(() => {
    setAuthed(typeof window !== 'undefined' && window.sessionStorage.getItem(AUTH_KEY) === '1');
  }, []);

  if (authed === null) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50" />;
  }

  if (!authed) {
    return <LoginGate onSuccess={() => setAuthed(true)} />;
  }

  return (
    <StoreProvider>
      <AdminShell
        onLogout={() => {
          window.sessionStorage.removeItem(AUTH_KEY);
          setAuthed(false);
        }}
      />
    </StoreProvider>
  );
}

function LoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === siteConfig.adminPassword) {
      window.sessionStorage.setItem(AUTH_KEY, '1');
      onSuccess();
    } else {
      setErr(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50 p-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
        <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Lock className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-xl font-heading font-bold text-gray-900 text-center">Admin Area</h1>
        <p className="text-sm text-gray-500 text-center mb-6">{siteConfig.companyName} — order &amp; sell / purchase book</p>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="password"
            autoFocus
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
              setErr(false);
            }}
            placeholder="Enter admin password"
            className={cx(
              'w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500 transition-all',
              err ? 'border-red-400' : 'border-gray-300'
            )}
          />
          {err && <p className="text-sm text-red-500">Incorrect password.</p>}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Unlock
          </button>
        </form>
        <Link href="/" className="mt-5 flex items-center justify-center gap-1 text-sm text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-4 h-4" /> Back to website
        </Link>
      </div>
    </div>
  );
}

function AdminShell({ onLogout }: { onLogout: () => void }) {
  const { ready, loading, backendKind, notice, error } = useStore();
  const [tab, setTab] = useState<TabId>('dashboard');
  const [billPrefill, setBillPrefill] = useState<BillPrefill | undefined>();

  const go = (t: TabId) => {
    if (t !== 'billbook') setBillPrefill(undefined);
    setTab(t);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div>
              <div>
                <div className="font-heading font-bold text-gray-900 leading-tight">Admin</div>
                <div className="text-[11px] text-gray-400 leading-tight">{siteConfig.shortName}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full"
                title={backendKind === 'cloud' ? 'Syncing to Supabase' : 'Stored on this device'}
              >
                {backendKind === 'cloud' ? <Cloud className="w-3.5 h-3.5" /> : <HardDrive className="w-3.5 h-3.5" />}
                {backendKind === 'cloud' ? 'Cloud' : 'This device'}
              </span>
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 hidden sm:block">
                View site
              </Link>
              <button onClick={onLogout} className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600">
                <LogOut className="w-4 h-4" /> Lock
              </button>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex gap-1 overflow-x-auto -mb-px">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => go(t.id)}
                  className={cx(
                    'flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors',
                    active ? 'border-primary-600 text-primary-700' : 'border-transparent text-gray-500 hover:text-gray-800'
                  )}
                >
                  <Icon className="w-4 h-4" /> {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {notice && <div className="mb-4 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">{notice}</div>}
        {error && <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}

        {!ready ? (
          <div className="flex items-center justify-center py-24 text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading…
          </div>
        ) : (
          <>
            {loading && <div className="mb-3 text-xs text-gray-400 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Syncing…</div>}
            {tab === 'dashboard' && <Dashboard onGoToLedger={() => go('ledger')} />}
            {tab === 'ledger' && <OrdersLedger />}
            {tab === 'parties' && <Parties />}
            {tab === 'billbook' && <Billbook prefill={billPrefill} />}
            {tab === 'scan' && (
              <ScanBill
                onCreateBill={(prefill) => {
                  setBillPrefill(prefill);
                  setTab('billbook');
                }}
              />
            )}
            {tab === 'settings' && <Settings />}
          </>
        )}
      </main>
    </div>
  );
}
