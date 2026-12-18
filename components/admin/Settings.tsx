'use client';

import { useRef, useState } from 'react';
import {
  HardDrive,
  Cloud,
  Check,
  Loader2,
  Copy,
  Download,
  Upload,
  Trash2,
  AlertTriangle,
  Database,
} from 'lucide-react';
import { useStore } from '@/lib/store/StoreProvider';
import { AppSettings, StorageMode, UNITS } from '@/lib/types';
import { exportJsonBackup, parseJsonBackup } from '@/lib/export';
import { CloudBackend } from '@/lib/store/cloud';
import { Field, inputCls, PrimaryButton, GhostButton, cx } from './ui';

const SQL = `-- Run this once in the Supabase SQL editor (Database → SQL editor):
create table if not exists parties (id text primary key, data jsonb);
create table if not exists transactions (id text primary key, data jsonb);
create table if not exists bills (id text primary key, data jsonb);

alter table parties enable row level security;
alter table transactions enable row level security;
alter table bills enable row level security;

-- Single-admin internal tool: allow the anon key full access.
-- For multiple users, use Supabase Auth and tighten these policies.
create policy "anon all" on parties      for all using (true) with check (true);
create policy "anon all" on transactions for all using (true) with check (true);
create policy "anon all" on bills        for all using (true) with check (true);`;

export default function Settings() {
  const { settings, saveSettings, backendKind, notice, error, getBundle, importBundle, clearAll } = useStore();
  const [draft, setDraft] = useState<AppSettings>(settings);
  const [savedFlash, setSavedFlash] = useState(false);
  const [testState, setTestState] = useState<'idle' | 'testing' | 'ok' | 'fail'>('idle');
  const [testMsg, setTestMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof AppSettings>(k: K, v: AppSettings[K]) => setDraft((p) => ({ ...p, [k]: v }));

  const save = () => {
    saveSettings(draft);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const testConnection = async () => {
    setTestState('testing');
    setTestMsg('');
    try {
      await new CloudBackend(draft.supabaseUrl.trim(), draft.supabaseAnonKey.trim()).ping();
      setTestState('ok');
      setTestMsg('Connected — tables reachable.');
    } catch (e) {
      setTestState('fail');
      setTestMsg(e instanceof Error ? e.message : 'Connection failed');
    }
  };

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(SQL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the user can select the text manually */
    }
  };

  const onImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const bundle = parseJsonBackup(text);
      if (
        confirm(
          `Import ${bundle.parties.length} parties, ${bundle.transactions.length} entries and ${bundle.bills.length} bills? This replaces current data in ${backendKind} storage.`
        )
      ) {
        await importBundle(bundle);
        alert('Import complete.');
      }
    } catch {
      alert('That file could not be read as a ChemRaw backup.');
    } finally {
      if (importRef.current) importRef.current.value = '';
    }
  };

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold text-gray-900 mb-1">Settings</h2>
      <p className="text-sm text-gray-500 mb-6">Storage, ledger defaults and backups.</p>

      {notice && (
        <div className="mb-4 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">{notice}</div>
      )}
      {error && <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}

      {/* Storage mode */}
      <Section title="Where your data is stored" icon={<Database className="w-4 h-4" />}>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          <StorageCard
            active={draft.storageMode === 'local'}
            onClick={() => set('storageMode', 'local' as StorageMode)}
            icon={<HardDrive className="w-5 h-5" />}
            title="This device"
            desc="Saved in this browser only. Fast, private, works offline. No sync between devices."
          />
          <StorageCard
            active={draft.storageMode === 'cloud'}
            onClick={() => set('storageMode', 'cloud' as StorageMode)}
            icon={<Cloud className="w-5 h-5" />}
            title="Cloud (Supabase)"
            desc="Syncs across all your devices. Free Supabase project needed (setup below)."
          />
        </div>

        <div className="text-xs text-gray-500 mb-4">
          Currently active: <span className="font-medium text-gray-700">{backendKind === 'cloud' ? 'Cloud (Supabase)' : 'This device'}</span>
        </div>

        {draft.storageMode === 'cloud' && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Supabase Project URL" hint="Project Settings → API → Project URL">
                <input
                  value={draft.supabaseUrl}
                  onChange={(e) => set('supabaseUrl', e.target.value)}
                  placeholder="https://xxxx.supabase.co"
                  className={inputCls}
                />
              </Field>
              <Field label="Supabase anon public key" hint="Project Settings → API → anon public">
                <input
                  value={draft.supabaseAnonKey}
                  onChange={(e) => set('supabaseAnonKey', e.target.value)}
                  placeholder="eyJhbGciOi…"
                  className={cx(inputCls, 'font-mono')}
                />
              </Field>
            </div>

            <div className="flex items-center gap-3">
              <GhostButton onClick={testConnection}>
                {testState === 'testing' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Test connection
              </GhostButton>
              {testState === 'ok' && <span className="text-sm text-success-600">{testMsg}</span>}
              {testState === 'fail' && <span className="text-sm text-red-600">{testMsg}</span>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-600">1. Create the tables (one-time)</span>
                <button onClick={copySql} className="text-xs text-primary-600 hover:underline inline-flex items-center gap-1">
                  <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy SQL'}
                </button>
              </div>
              <pre className="text-[11px] text-gray-600 bg-white border border-gray-200 rounded-lg p-3 overflow-auto max-h-48 whitespace-pre-wrap">
                {SQL}
              </pre>
            </div>
          </div>
        )}
      </Section>

      {/* Ledger defaults */}
      <Section title="Ledger defaults" icon={<Check className="w-4 h-4" />}>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Default unit">
            <select value={draft.defaultUnit} onChange={(e) => set('defaultUnit', e.target.value)} className={inputCls}>
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Default tax / GST %">
            <input
              inputMode="decimal"
              value={String(draft.defaultTaxPercent)}
              onChange={(e) => set('defaultTaxPercent', Number(e.target.value) || 0)}
              className={inputCls}
            />
          </Field>
          <Field label="Default late interest (% per month)">
            <input
              inputMode="decimal"
              value={String(draft.defaultInterestRatePerMonth)}
              onChange={(e) => set('defaultInterestRatePerMonth', Number(e.target.value) || 0)}
              className={inputCls}
            />
          </Field>
          <Field label="Bill number prefix">
            <input value={draft.billNoPrefix} onChange={(e) => set('billNoPrefix', e.target.value)} className={inputCls} />
          </Field>
        </div>
      </Section>

      <div className="flex items-center gap-3 mb-8">
        <PrimaryButton onClick={save}>{savedFlash ? 'Saved ✓' : 'Save settings'}</PrimaryButton>
        {draft.storageMode !== settings.storageMode && (
          <span className="text-xs text-amber-600">Storage mode changes apply after saving.</span>
        )}
      </div>

      {/* Backup & restore */}
      <Section title="Backup &amp; restore" icon={<Download className="w-4 h-4" />}>
        <p className="text-sm text-gray-500 mb-3">
          Export a full JSON backup of parties, entries and bills — keep it safe or move data between devices.
        </p>
        <input ref={importRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onImportFile(e.target.files?.[0])} />
        <div className="flex flex-wrap gap-2">
          <GhostButton onClick={() => exportJsonBackup(getBundle())}>
            <Download className="w-4 h-4" /> Export backup (JSON)
          </GhostButton>
          <GhostButton onClick={() => importRef.current?.click()}>
            <Upload className="w-4 h-4" /> Import backup
          </GhostButton>
        </div>
      </Section>

      {/* Danger zone */}
      <div className="border border-red-200 rounded-xl p-5 bg-red-50/40">
        <h3 className="font-semibold text-red-700 flex items-center gap-2 mb-1">
          <AlertTriangle className="w-4 h-4" /> Danger zone
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Permanently deletes everything in <span className="font-medium">{backendKind === 'cloud' ? 'cloud' : 'this device'}</span> storage.
          Export a backup first.
        </p>
        <GhostButton
          danger
          onClick={() => {
            if (confirm('Delete ALL parties, entries and bills? This cannot be undone.')) {
              if (confirm('Really delete everything? Make sure you exported a backup.')) void clearAll();
            }
          }}
        >
          <Trash2 className="w-4 h-4" /> Clear all data
        </GhostButton>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
        <span className="text-primary-600">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function StorageCard({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'text-left p-4 rounded-xl border-2 transition-all',
        active ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
      )}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className={cx(active ? 'text-primary-600' : 'text-gray-400')}>{icon}</span>
        <span className="font-medium text-gray-900">{title}</span>
        {active && <Check className="w-4 h-4 text-primary-600 ml-auto" />}
      </div>
      <p className="text-xs text-gray-500">{desc}</p>
    </button>
  );
}
