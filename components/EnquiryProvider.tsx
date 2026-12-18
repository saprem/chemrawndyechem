'use client';

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';

export interface EnquiryItem {
  id: string;
  name: string;
  categoryName: string;
}

interface EnquiryContextValue {
  items: EnquiryItem[];
  count: number;
  isOpen: boolean;
  add: (item: EnquiryItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  toggle: (item: EnquiryItem) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);
const STORAGE_KEY = 'chemraw.enquiry';

export default function EnquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const add = (item: EnquiryItem) =>
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev : [...prev, item]));
  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clear = () => setItems([]);
  const has = (id: string) => items.some((p) => p.id === id);
  const toggle = (item: EnquiryItem) =>
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev.filter((p) => p.id !== item.id) : [...prev, item]));

  const value: EnquiryContextValue = {
    items,
    count: items.length,
    isOpen,
    add,
    remove,
    clear,
    has,
    toggle,
    openDrawer: () => setIsOpen(true),
    closeDrawer: () => setIsOpen(false),
  };

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used within <EnquiryProvider>');
  return ctx;
}
