'use client';

import { X, Trash2, Send, Mail, ShoppingCart } from 'lucide-react';
import { useEnquiry } from './EnquiryProvider';
import { siteConfig, whatsappLink } from '@/lib/siteConfig';

export default function EnquiryDrawer() {
  const { items, isOpen, closeDrawer, remove, clear } = useEnquiry();

  const buildMessage = () => {
    const lines = items.map((it, i) => `${i + 1}. ${it.name} (${it.categoryName})`);
    return `Hello ${siteConfig.companyName}, I would like a quotation for:\n\n${lines.join(
      '\n'
    )}\n\nPlease share pricing, MOQ and availability. Thank you.`;
  };

  const emailHref = () => {
    const subject = encodeURIComponent('Product Enquiry / Quotation Request');
    const body = encodeURIComponent(buildMessage());
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Enquiry list"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-heading font-bold text-gray-900">Your Enquiry</h2>
            <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
              {items.length}
            </span>
          </div>
          <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Close">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-16">
              <ShoppingCart className="w-14 h-14 mb-4 text-gray-300" />
              <p className="font-medium text-gray-700 mb-1">Your enquiry list is empty</p>
              <p className="text-sm">
                Browse the products and tap <span className="font-semibold">“Add to Enquiry”</span> to build a
                quotation request.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((it) => (
                <li
                  key={it.id}
                  className="flex items-center justify-between gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{it.name}</p>
                    <p className="text-sm text-gray-500">{it.categoryName}</p>
                  </div>
                  <button
                    onClick={() => remove(it.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label={`Remove ${it.name}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-5 space-y-3">
            <a
              href={whatsappLink(buildMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:brightness-95 transition-all"
            >
              <Send className="w-5 h-5" /> Send Enquiry on WhatsApp
            </a>
            <a
              href={emailHref()}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              <Mail className="w-5 h-5" /> Send by Email
            </a>
            <button
              onClick={clear}
              className="w-full py-2 text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              Clear list
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
