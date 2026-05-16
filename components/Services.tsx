'use client';

import { Microscope, Truck, HeadphonesIcon, FileCheck, Beaker, GraduationCap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Beaker,
      title: 'Custom Formulation',
      description: 'Our R&D team develops tailored chemical solutions to meet your specific requirements and applications.',
      features: [
        'Dedicated research team',
        'Rapid prototyping',
        'Application testing',
        'Technical documentation',
      ],
    },
    {
      icon: Microscope,
      title: 'Quality Testing',
      description: 'Comprehensive quality control and testing services ensuring product consistency and compliance.',
      features: [
        'In-house laboratory',
        'Third-party certifications',
        'Batch testing',
        'COA documentation',
      ],
    },
    {
      icon: Truck,
      title: 'Logistics & Supply Chain',
      description: 'Reliable global distribution network ensuring timely delivery to your location.',
      features: [
        'Worldwide shipping',
        'Warehouse facilities',
        'Just-in-time delivery',
        'Real-time tracking',
      ],
    },
    {
      icon: HeadphonesIcon,
      title: 'Technical Support',
      description: 'Expert consultation and ongoing support to help you achieve optimal results.',
      features: [
        '24/7 availability',
        'Application guidance',
        'Troubleshooting',
        'Process optimization',
      ],
    },
    {
      icon: FileCheck,
      title: 'Regulatory Compliance',
      description: 'Complete documentation and compliance support for regulatory requirements.',
      features: [
        'REACH compliance',
        'FDA documentation',
        'Safety data sheets',
        'Environmental reports',
      ],
    },
    {
      icon: GraduationCap,
      title: 'Training Programs',
      description: 'Comprehensive training on product handling, application techniques, and safety protocols.',
      features: [
        'On-site training',
        'Online resources',
        'Safety workshops',
        'Best practices guide',
      ],
    },
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Comprehensive support services designed to maximize the value you get from our products and partnerships.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-primary-300 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-400"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Compliances Section */}
        <div id="compliances" className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 border border-gray-200">
          <h3 className="text-3xl font-heading font-bold text-gray-900 text-center mb-12">
            Certifications & <span className="text-gradient">Compliances</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { name: 'ISO 9001:2015', desc: 'Quality Management' },
              { name: 'ISO 14001:2015', desc: 'Environmental Management' },
              { name: 'REACH', desc: 'EU Chemical Regulation' },
              { name: 'FDA', desc: 'Food Grade Approved' },
              { name: 'GMP', desc: 'Good Manufacturing Practice' },
              { name: 'OEKO-TEX', desc: 'Textile Safety' },
              { name: 'KOSHER', desc: 'Food Certification' },
              { name: 'HALAL', desc: 'Food Certification' },
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-success-100 to-success-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileCheck className="w-8 h-8 text-success-600" />
                </div>
                <div className="font-bold text-gray-900 mb-1">{cert.name}</div>
                <div className="text-sm text-gray-600">{cert.desc}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              Commitment to Excellence
            </h4>
            <p className="text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
              Our certifications demonstrate our unwavering commitment to quality, safety, and environmental responsibility.
              We continuously invest in maintaining the highest standards across all our operations and products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
