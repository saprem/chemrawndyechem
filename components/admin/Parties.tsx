'use client';

import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Users, Phone, Mail } from 'lucide-react';
import { useStore } from '@/lib/store/StoreProvider';
import { Party, PartyType, PARTY_TYPE_LABELS } from '@/lib/types';
import { Modal, Field, inputCls, PrimaryButton, GhostButton, EmptyState, cx } from './ui';

export default function Parties() {
  const { parties, transactions, saveParty, deleteParty, newId } = useStore();
  const [editing, setEditing] = useState<Party | null>(null);
  const [creating, setCreating] = useState(false);
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = needle
      ? parties.filter((p) => `${p.name} ${p.phone || ''} ${p.email || ''} ${p.gstin || ''}`.toLowerCase().includes(needle))
      : parties;
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [parties, q]);

  const txnCount = (id: string) => transactions.filter((t) => t.partyId === id).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Parties</h2>
          <p className="text-sm text-gray-500">{parties.length} customers &amp; suppliers</p>
        </div>
        <PrimaryButton onClick={() => setCreating(true)}>
          <Plus className="w-4 h-4" /> Add Party
        </PrimaryButton>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search parties…" className={cx(inputCls, 'pl-9')} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="w-12 h-12" />}
          title={parties.length === 0 ? 'No parties yet' : 'No parties match your search'}
          hint={parties.length === 0 ? 'Add customers and suppliers to reuse them across entries and bills.' : undefined}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{p.name}</h3>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary-50 text-primary-700">
                    {PARTY_TYPE_LABELS[p.type]}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setEditing(p)} className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg" aria-label="Edit">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      const n = txnCount(p.id);
                      const extra = n > 0 ? `\n\n${n} linked entr${n === 1 ? 'y' : 'ies'} will keep the name but lose the link.` : '';
                      if (confirm(`Delete ${p.name}?${extra}`)) void deleteParty(p.id);
                    }}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-gray-600">
                {p.phone && (
                  <a href={`tel:${p.phone}`} className="flex items-center gap-2 hover:text-primary-600">
                    <Phone className="w-3.5 h-3.5 text-gray-400" /> {p.phone}
                  </a>
                )}
                {p.email && (
                  <a href={`mailto:${p.email}`} className="flex items-center gap-2 hover:text-primary-600 truncate">
                    <Mail className="w-3.5 h-3.5 text-gray-400" /> {p.email}
                  </a>
                )}
                {p.gstin && <div className="text-xs text-gray-400 font-mono">GSTIN {p.gstin}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {(creating || editing) && (
        <PartyForm
          existing={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={async (p) => {
            await saveParty(p);
            setCreating(false);
            setEditing(null);
          }}
          newId={newId}
        />
      )}
    </div>
  );
}

function PartyForm({
  existing,
  onClose,
  onSave,
  newId,
}: {
  existing: Party | null;
  onClose: () => void;
  onSave: (p: Party) => Promise<void>;
  newId: () => string;
}) {
  const [name, setName] = useState(existing?.name || '');
  const [type, setType] = useState<PartyType>(existing?.type || 'customer');
  const [phone, setPhone] = useState(existing?.phone || '');
  const [email, setEmail] = useState(existing?.email || '');
  const [gstin, setGstin] = useState(existing?.gstin || '');
  const [address, setAddress] = useState(existing?.address || '');
  const [notes, setNotes] = useState(existing?.notes || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;
    setSaving(true);
    const now = new Date().toISOString();
    const p: Party = {
      id: existing?.id || newId(),
      name: name.trim(),
      type,
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      gstin: gstin.trim() || undefined,
      address: address.trim() || undefined,
      notes: notes.trim() || undefined,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    try {
      await onSave(p);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={existing ? 'Edit party' : 'New party'}
      onClose={onClose}
      footer={
        <>
          <GhostButton onClick={onClose}>Cancel</GhostButton>
          <PrimaryButton onClick={handleSave} disabled={!name.trim() || saving}>
            {saving ? 'Saving…' : 'Save'}
          </PrimaryButton>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Name">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Company or person" className={inputCls} />
        </Field>
        <Field label="Type">
          <select value={type} onChange={(e) => setType(e.target.value as PartyType)} className={inputCls}>
            {Object.entries(PARTY_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone">
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91…" className={inputCls} />
          </Field>
          <Field label="Email">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={inputCls} />
          </Field>
        </div>
        <Field label="GSTIN">
          <input value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="15-digit GSTIN" className={cx(inputCls, 'font-mono')} />
        </Field>
        <Field label="Address">
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={2} className={cx(inputCls, 'resize-none')} />
        </Field>
        <Field label="Notes">
          <input value={notes} onChange={(e) => setNotes(e.target.value)} className={inputCls} />
        </Field>
      </div>
    </Modal>
  );
}
