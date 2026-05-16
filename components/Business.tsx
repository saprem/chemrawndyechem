'use client';

import { Factory, Globe, Users, Sparkles } from 'lucide-react';

const Business = () => {
  const businessAreas = [
    {
      icon: Factory,
      title: 'Manufacturing Excellence',
      description: 'State-of-the-art facilities producing high-quality chemical products with precision and consistency.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Globe,
      title: 'Global Distribution',
      description: 'Worldwide supply chain network ensuring timely delivery to customers across continents.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Users,
      title: 'Technical Support',
      description: 'Expert consultation and after-sales support to help you achieve optimal results.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Sparkles,
      title: 'Custom Solutions',
      description: 'Tailored chemical formulations designed to meet specific industry requirements.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="company" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">Business</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            ChemRaw & DyeChemInds is a leading manufacturer and supplier of chemical products,
            serving diverse industries with innovative solutions and unwavering commitment to quality.
          </p>
        </div>

        {/* Business Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {businessAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:shadow-2xl hover:border-transparent transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${area.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-accent-500 rounded-3xl p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-white">25+</div>
              <div className="text-primary-100 font-medium">Years in Industry</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-white">500+</div>
              <div className="text-primary-100 font-medium">Products</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-white">50+</div>
              <div className="text-primary-100 font-medium">Countries Served</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-white">1000+</div>
              <div className="text-primary-100 font-medium">Satisfied Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Business;
