'use client';

import { Building2, Factory, Shirt, PaintBucket, Package, UtensilsCrossed } from 'lucide-react';

const Customers = () => {
  const industries = [
    {
      icon: Shirt,
      name: 'Textile Industry',
      description: 'Providing dyes and chemicals for fabric dyeing, printing, and finishing processes.',
      clients: '200+',
    },
    {
      icon: PaintBucket,
      name: 'Paint & Coatings',
      description: 'High-quality pigments and additives for architectural and industrial coatings.',
      clients: '150+',
    },
    {
      icon: Package,
      name: 'Plastics Industry',
      description: 'Color masterbatches and additives for plastic manufacturing and processing.',
      clients: '120+',
    },
    {
      icon: Building2,
      name: 'Construction',
      description: 'Pigments and chemicals for concrete, ceramics, and building materials.',
      clients: '100+',
    },
    {
      icon: UtensilsCrossed,
      name: 'Food & Beverage',
      description: 'FDA-approved food-grade colors for various food and beverage applications.',
      clients: '80+',
    },
    {
      icon: Factory,
      name: 'Manufacturing',
      description: 'Specialty chemicals and solutions for diverse manufacturing processes.',
      clients: '150+',
    },
  ];

  const testimonials = [
    {
      company: 'Global Textiles Ltd.',
      industry: 'Textile Manufacturing',
      quote: 'ChemRaw has been our trusted partner for over 10 years. Their consistent quality and reliable supply chain have been crucial to our success.',
      author: 'Rajesh Kumar',
      position: 'Production Manager',
    },
    {
      company: 'Premium Coatings Inc.',
      industry: 'Paint Industry',
      quote: 'The technical support and custom formulations provided by ChemRaw have helped us develop innovative products that stand out in the market.',
      author: 'Sarah Johnson',
      position: 'R&D Director',
    },
    {
      company: 'PlastiTech Solutions',
      industry: 'Plastics',
      quote: 'Exceptional product quality and competitive pricing. Their color masterbatches have significantly improved our manufacturing efficiency.',
      author: 'Michael Chen',
      position: 'Operations Head',
    },
  ];

  return (
    <section id="customers" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Industries We <span className="text-gradient">Serve</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Trusted by leading companies across diverse industries worldwide, delivering excellence in every partnership.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">{industry.clients}</div>
                    <div className="text-xs text-gray-500">Clients</div>
                  </div>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
                  {industry.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-heading font-bold text-gray-900 text-center mb-12">
            What Our Customers Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-6xl text-primary-100 font-serif">&ldquo;</div>

                {/* Content */}
                <div className="relative z-10">
                  <p className="text-gray-700 leading-relaxed mb-6 italic">
                    {testimonial.quote}
                  </p>

                  <div className="border-t border-gray-200 pt-6">
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <div className="text-sm text-primary-600 font-medium mt-1">
                      {testimonial.company}
                    </div>
                    <div className="text-xs text-gray-500">{testimonial.industry}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-accent-500 rounded-3xl p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-8">
            Trusted Globally
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-primary-100">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">1000+</div>
              <div className="text-primary-100">Active Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-primary-100">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-primary-100">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customers;
