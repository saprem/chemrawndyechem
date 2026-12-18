import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin — Order & Sell/Purchase Book',
  // Keep the internal admin area out of search engines.
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
