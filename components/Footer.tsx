'use client';

import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
  ];

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Customers', href: '#customers' },
    { name: 'Compliances', href: '#compliances' },
    { name: 'Contact', href: '#contact' },
  ];

  const locations = [
    {
      city: 'Corporate Office',
      address: '123 Chemical Complex, Industrial Area',
      city2: 'Mumbai, Maharashtra 400001',
      country: 'India',
    },
    {
      city: 'Manufacturing Unit',
      address: 'Plot No. 456, GIDC Estate',
      city2: 'Ahmedabad, Gujarat 382000',
      country: 'India',
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-white leading-tight">
                  ChemRaw
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  & DyeChemInds
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Leading supplier of high-quality pigments, dyes, and specialty chemicals for diverse industrial applications worldwide.
            </p>
            <div className="flex items-center space-x-3 mb-3">
              <Mail className="w-5 h-5 text-primary-400" />
              <a href="mailto:info@chemrawndyechem.com" className="hover:text-white transition-colors">
                info@chemrawndyechem.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-primary-400" />
              <a href="tel:+911234567890" className="hover:text-white transition-colors">
                +91 123 456 7890
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white text-lg mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-heading font-semibold text-white text-lg mb-6">
              Our Locations
            </h3>
            <div className="space-y-6">
              {locations.map((location, index) => (
                <div key={index}>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-white mb-1">{location.city}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {location.address}<br />
                        {location.city2}<br />
                        {location.country}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-heading font-semibold text-white text-lg mb-6">
              Follow Us
            </h3>
            <p className="text-gray-400 mb-6">
              Stay connected with us on social media for updates and industry insights.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-primary-600 hover:to-accent-500 transition-all duration-300 transform hover:-translate-y-1"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} ChemRaw & DyeChemInds. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Quality Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
