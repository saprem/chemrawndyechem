'use client';

import { Shield, Leaf, Lightbulb, Heart, Target, Users2 } from 'lucide-react';

const Values = () => {
  const values = [
    {
      icon: Shield,
      title: 'Quality First',
      description: 'Uncompromising commitment to delivering products that meet the highest international standards.',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Environment-friendly processes and products that contribute to a greener tomorrow.',
      gradient: 'from-green-500 to-green-600',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Continuous research and development to create cutting-edge chemical solutions.',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Transparent business practices and ethical conduct in all our interactions.',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Customer Focus',
      description: 'Understanding and exceeding customer expectations through personalized service.',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      icon: Users2,
      title: 'Collaboration',
      description: 'Building strong partnerships and fostering teamwork for mutual growth.',
      gradient: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">Values</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our core values drive everything we do, from product development to customer service,
            ensuring we remain a trusted partner in the chemical industry.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>

                {/* Decorative Element */}
                <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${value.gradient} rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* Vision Section */}
        <div id="vision" className="mt-20 relative">
          <div className="bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 rounded-3xl p-12 md:p-16 text-center overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
              }}></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Our Vision
              </h2>
              <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
                To be the global leader in chemical innovation, recognized for our commitment to quality,
                sustainability, and customer satisfaction. We envision a future where our products
                contribute to a more vibrant, sustainable, and prosperous world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
