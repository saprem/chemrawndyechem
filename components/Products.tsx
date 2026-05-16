'use client';

import { useState } from 'react';
import { productsData, ProductCategory, ProductSubItem } from '@/lib/productsData';
import { ChevronRight, X } from 'lucide-react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(productsData[0].id);
  const [selectedProduct, setSelectedProduct] = useState<ProductSubItem | null>(null);

  const currentCategory = productsData.find(cat => cat.id === selectedCategory);

  return (
    <section id="products" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore our comprehensive range of high-quality chemical products designed for various industrial applications.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {productsData.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-1 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Category Description */}
        {currentCategory && (
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 mb-12 text-center">
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-3">
              {currentCategory.name}
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {currentCategory.description}
            </p>
          </div>
        )}

        {/* Products Grid */}
        {currentCategory && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentCategory.items.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image Placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-30">{currentCategory.icon}</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Details
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h4 className="text-xl font-heading font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {product.description}
                  </p>

                  {/* Applications */}
                  {product.applications && product.applications.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {product.applications.slice(0, 3).map((app, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between z-10">
                <h3 className="text-2xl font-heading font-bold text-gray-900">
                  {selectedProduct.name}
                </h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-8">
                {/* Product Image Placeholder */}
                <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-8 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-9xl opacity-20">{currentCategory?.icon}</div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Description</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                </div>

                {/* Specifications */}
                {selectedProduct.specifications && (
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {Object.entries(selectedProduct.specifications).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 rounded-xl p-4">
                          <div className="text-sm text-gray-600 mb-1">{key}</div>
                          <div className="font-semibold text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Applications */}
                {selectedProduct.applications && selectedProduct.applications.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Applications</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.applications.map((app, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-xl"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span className="font-medium">{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProduct(null)}
                    className="block w-full py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-xl text-center hover:shadow-lg transition-all duration-300"
                  >
                    Request Quote for {selectedProduct.name}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
