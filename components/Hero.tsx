'use client';

import Link from 'next/link';
import { ArrowRight, Beaker, Award, TrendingUp } from 'lucide-react';

const Hero = () => {
  const stats = [
    { icon: Beaker, value: '500+', label: 'Products' },
    { icon: Award, value: '25+', label: 'Years Experience' },
    { icon: TrendingUp, value: '1000+', label: 'Happy Clients' },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230056e0' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v6h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
              Leading Chemical Solutions Provider
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-gray-900 leading-tight">
              Quality <span className="text-gradient">Chemicals</span> for Every Industry
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              We deliver premium pigments, dyes, and specialty chemicals that power innovation across textile, coating, plastic, and food industries worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#products"
                className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#contact"
                className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-all duration-300 flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center lg:text-left">
                    <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                      <Icon className="w-5 h-5 text-primary-600" />
                      <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[600px]">
              {/* Placeholder for chemical/lab imagery */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-accent-400/20 rounded-3xl backdrop-blur-3xl"></div>

              {/* Floating Cards */}
              <div className="absolute top-20 left-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs animate-float">
                <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-success-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">ISO Certified</h3>
                <p className="text-sm text-gray-600">Quality assurance you can trust</p>
              </div>

              <div className="absolute bottom-20 right-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Beaker className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">R&D Excellence</h3>
                <p className="text-sm text-gray-600">Innovation-driven solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
