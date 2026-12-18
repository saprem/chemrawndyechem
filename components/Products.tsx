'use client';

import { useMemo, useState } from 'react';
import {
  productsData,
  allProducts,
  allIndustries,
  FlatProduct,
} from '@/lib/productsData';
import {
  Search,
  X,
  Check,
  Plus,
  ShieldCheck,
  FlaskConical,
  Package,
  ChevronRight,
  Send,
  FileText,
} from 'lucide-react';
import { useEnquiry } from './EnquiryProvider';
import { siteConfig, whatsappLink } from '@/lib/siteConfig';

export default function Products() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [industry, setIndustry] = useState<string>('all');
  const [selected, setSelected] = useState<FlatProduct | null>(null);
  const { has, toggle, openDrawer } = useEnquiry();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProducts.filter((p) => {
      if (category !== 'all' && p.categoryId !== category) return false;
      if (industry !== 'all' && !(p.industries || []).includes(industry)) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.fullName,
        p.description,
        p.casNumber,
        p.hsnCode,
        ...(p.synonyms || []),
        ...(p.applications || []),
        ...(p.tags || []),
        ...(p.industries || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, industry]);

  return (
    <section id="products" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore {allProducts.length}+ chemical products across {productsData.length} categories. Search by name,
            CAS number or application, then add items to a quotation request.
          </p>
        </div>

        {/* Search + industry filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-3xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, CAS no., applications…"
              className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
          >
            <option value="all">All Industries</option>
            {allIndustries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <CategoryTab active={category === 'all'} onClick={() => setCategory('all')} label="All" icon="📦" />
          {productsData.map((cat) => (
            <CategoryTab
              key={cat.id}
              active={category === cat.id}
              onClick={() => setCategory(cat.id)}
              label={cat.name}
              icon={cat.icon}
            />
          ))}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <FlaskConical className="w-14 h-14 mx-auto mb-4 text-gray-300" />
            <p className="font-medium text-gray-700">No products match your search.</p>
            <p className="text-sm">Try a different keyword or clear the filters.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => {
              const added = has(product.id);
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col"
                >
                  <div
                    className="relative h-44 bg-gradient-to-br from-primary-50 to-accent-50 overflow-hidden cursor-pointer"
                    onClick={() => setSelected(product)}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-30 group-hover:scale-110 transition-transform duration-300">
                      {product.categoryIcon}
                    </div>
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary-700">
                        {product.categoryName}
                      </span>
                      {product.coa && (
                        <span className="px-2.5 py-1 bg-success-100 text-success-700 rounded-full text-xs font-medium flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> COA
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h4
                      className="text-xl font-heading font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors cursor-pointer"
                      onClick={() => setSelected(product)}
                    >
                      {product.name}
                    </h4>
                    {product.casNumber && (
                      <p className="text-xs text-gray-400 mb-2 font-mono">CAS {product.casNumber}</p>
                    )}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                      {product.description}
                    </p>

                    {product.applications && (
                      <div className="flex flex-wrap gap-2 mb-5">
                        {product.applications.slice(0, 3).map((app, i) => (
                          <span key={i} className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs rounded-full">
                            {app}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={() => setSelected(product)}
                        className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                      >
                        Details
                      </button>
                      <button
                        onClick={() =>
                          toggle({ id: product.id, name: product.name, categoryName: product.categoryName })
                        }
                        className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-1.5 ${
                          added
                            ? 'bg-success-100 text-success-700'
                            : 'bg-gradient-to-r from-primary-600 to-accent-500 text-white hover:shadow-lg'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-4 h-4" /> Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" /> Enquiry
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          added={has(selected.id)}
          onToggle={() =>
            toggle({ id: selected.id, name: selected.name, categoryName: selected.categoryName })
          }
          onOpenDrawer={openDrawer}
        />
      )}
    </section>
  );
}

function CategoryTab({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
        active
          ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      <span className="mr-2">{icon}</span>
      {label}
    </button>
  );
}

function ProductModal({
  product,
  onClose,
  added,
  onToggle,
  onOpenDrawer,
}: {
  product: FlatProduct;
  onClose: () => void;
  added: boolean;
  onToggle: () => void;
  onOpenDrawer: () => void;
}) {
  const quoteMessage = `Hello ${siteConfig.companyName}, I would like a quotation for ${product.name}${
    product.casNumber ? ` (CAS ${product.casNumber})` : ''
  }. Please share price, MOQ and availability.`;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-5 flex items-start justify-between z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{product.categoryIcon}</span>
              <span className="text-sm text-primary-600 font-medium">{product.categoryName}</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-gray-900">{product.fullName || product.name}</h3>
            {product.synonyms && (
              <p className="text-sm text-gray-500 mt-1">Also known as: {product.synonyms.join(', ')}</p>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Close">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-8">
          {/* Quick badges */}
          <div className="flex flex-wrap gap-3 mb-6">
            {product.casNumber && <Badge label="CAS No." value={product.casNumber} />}
            {product.hsnCode && <Badge label="HSN Code" value={product.hsnCode} />}
            {product.appearance && <Badge label="Appearance" value={product.appearance} />}
            {product.moq && <Badge label="MOQ" value={product.moq} />}
            {product.coa && (
              <span className="px-3 py-2 bg-success-100 text-success-700 rounded-xl text-sm font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> COA Available
              </span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {product.keyFeatures && (
            <Section title="Key Features">
              <ul className="grid sm:grid-cols-2 gap-2">
                {product.keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {product.specifications && (
            <Section title="Specifications">
              <div className="grid sm:grid-cols-2 gap-3">
                {Object.entries(product.specifications).map(([k, v]) => (
                  <div key={k} className="bg-gray-50 rounded-xl p-4">
                    <div className="text-xs text-gray-500 mb-1">{k}</div>
                    <div className="font-semibold text-gray-900">{v}</div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {product.grades && (
            <Section title="Available Grades">
              <div className="flex flex-wrap gap-2">
                {product.grades.map((g, i) => (
                  <span key={i} className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm">
                    {g}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {product.applications && (
            <Section title="Applications">
              <div className="flex flex-wrap gap-2">
                {product.applications.map((a, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">
                    <ChevronRight className="w-4 h-4 text-primary-500" /> {a}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {product.packaging && (
            <Section title="Packaging">
              <div className="flex flex-wrap gap-2">
                {product.packaging.map((p, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">
                    <Package className="w-4 h-4 text-gray-500" /> {p}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {product.safety && (product.safety.handling || product.safety.storage || product.safety.hazard || product.safety.shelfLife) && (
            <Section title="Safety & Storage">
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 space-y-2 text-sm">
                {product.safety.hazard && (
                  <p>
                    <span className="font-semibold text-amber-800">Hazard:</span>{' '}
                    <span className="text-gray-700">{product.safety.hazard}</span>
                  </p>
                )}
                {product.safety.handling && (
                  <p>
                    <span className="font-semibold text-amber-800">Handling:</span>{' '}
                    <span className="text-gray-700">{product.safety.handling}</span>
                  </p>
                )}
                {product.safety.storage && (
                  <p>
                    <span className="font-semibold text-amber-800">Storage:</span>{' '}
                    <span className="text-gray-700">{product.safety.storage}</span>
                  </p>
                )}
                {product.safety.shelfLife && (
                  <p>
                    <span className="font-semibold text-amber-800">Shelf life:</span>{' '}
                    <span className="text-gray-700">{product.safety.shelfLife}</span>
                  </p>
                )}
              </div>
            </Section>
          )}

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200 grid sm:grid-cols-3 gap-3">
            <button
              onClick={onToggle}
              className={`py-3.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                added ? 'bg-success-100 text-success-700' : 'border border-primary-600 text-primary-600 hover:bg-primary-50'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" /> Added to Enquiry
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" /> Add to Enquiry
                </>
              )}
            </button>
            <button
              onClick={() => {
                if (!added) onToggle();
                onClose();
                onOpenDrawer();
              }}
              className="py-3.5 rounded-xl font-semibold bg-gradient-to-r from-primary-600 to-accent-500 text-white hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5" /> Request Quote
            </button>
            <a
              href={whatsappLink(quoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 rounded-xl font-semibold bg-[#25D366] text-white hover:brightness-95 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" /> WhatsApp
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            Technical values are indicative — a full COA / MSDS is shared on enquiry.
          </p>
        </div>
      </div>
    </div>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl">
      <div className="text-[11px] uppercase tracking-wide text-gray-400">{label}</div>
      <div className="font-semibold text-gray-800 text-sm font-mono">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">{title}</h4>
      {children}
    </div>
  );
}
