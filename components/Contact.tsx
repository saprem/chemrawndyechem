'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle, Navigation } from 'lucide-react';
import { siteConfig, whatsappLink, mapsLink } from '@/lib/siteConfig';
import SocialLinks from './SocialLinks';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    productInterest: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) newErrors.phone = 'Phone number is invalid';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const composeMessage = () =>
    `New enquiry from the website:\n\n` +
    `Name: ${formData.name}\n` +
    `Company: ${formData.company || '-'}\n` +
    `Email: ${formData.email}\n` +
    `Phone: ${formData.phone}\n` +
    `Interested in: ${formData.productInterest || '-'}\n\n` +
    `Message:\n${formData.message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    // No backend required: hand the enquiry to WhatsApp, pre-filled.
    const url = whatsappLink(composeMessage());
    await new Promise((r) => setTimeout(r, 600));
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', company: '', message: '', productInterest: '' });
    }, 4000);
  };

  const contactInfo = [
    { icon: Phone, title: 'Phone', content: siteConfig.phoneDisplay, link: `tel:${siteConfig.phoneHref}` },
    { icon: Mail, title: 'Email', content: siteConfig.email, link: `mailto:${siteConfig.email}` },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: 'Chat with our team',
      link: whatsappLink(`Hello ${siteConfig.companyName}, I have an enquiry.`),
    },
    {
      icon: MapPin,
      title: 'Address',
      content: `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.country}`,
      link: mapsLink(),
    },
  ];

  const productOptions = ['Pigments', 'Dyes', 'Colors', 'Solvents', 'Binders & Resins', 'Specialty Chemicals', 'Custom Formulation', 'Other'];

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Have questions or need a quote? Reach us on WhatsApp, phone or email — our team replies promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact information */}
          <div>
            <div className="bg-gradient-to-br from-primary-600 to-accent-500 rounded-3xl p-10 md:p-12 text-white h-full">
              <h3 className="text-3xl font-heading font-bold mb-6">Contact Information</h3>
              <p className="text-primary-100 mb-10 leading-relaxed">
                Reach out through any of these channels, and our team will get back to you promptly.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const isExternal = info.link.startsWith('http');
                  return (
                    <a
                      key={index}
                      href={info.link}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300 group"
                    >
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">{info.title}</div>
                        <div className="text-primary-100">{info.content}</div>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(`Hello ${siteConfig.companyName}, I have an enquiry.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] rounded-xl font-semibold hover:brightness-95 transition"
                >
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </a>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/15 rounded-xl font-semibold hover:bg-white/25 transition"
                >
                  <Navigation className="w-5 h-5" /> Get Directions
                </a>
              </div>

              <div className="mt-10 pt-8 border-t border-white/20">
                <h4 className="font-semibold mb-4">Business Hours</h4>
                <div className="space-y-2 text-primary-100">
                  {siteConfig.businessHours.map((b) => (
                    <div key={b.day} className="flex justify-between">
                      <span>{b.day}:</span>
                      <span className="font-medium text-white">{b.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <SocialLinks variant="light" />
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Field id="name" label="Full Name *" error={errors.name}>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={inputClass(errors.name)} placeholder="John Doe" />
                </Field>
                <Field id="email" label="Email Address *" error={errors.email}>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={inputClass(errors.email)} placeholder="john@example.com" />
                </Field>
                <Field id="phone" label="Phone Number *" error={errors.phone}>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClass(errors.phone)} placeholder="+91 98765 43210" />
                </Field>
                <Field id="company" label="Company Name">
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass()} placeholder="Your Company" />
                </Field>
                <Field id="productInterest" label="Product Interest">
                  <select id="productInterest" name="productInterest" value={formData.productInterest} onChange={handleChange} className={`${inputClass()} bg-white`}>
                    <option value="">Select a product category</option>
                    {productOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field id="message" label="Message *" error={errors.message}>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} className={`${inputClass(errors.message)} resize-none`} placeholder="Tell us about your requirements..." />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Opening WhatsApp…
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send Enquiry
                    </>
                  )}
                </button>
                <p className="text-xs text-gray-400 text-center">
                  Submitting opens WhatsApp with your enquiry pre-filled so you can send it in one tap.
                </p>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-success-600" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">Enquiry Ready!</h3>
                <p className="text-gray-600 max-w-md">
                  We&apos;ve opened WhatsApp with your message. If it didn&apos;t open, you can reach us directly at{' '}
                  <a href={`mailto:${siteConfig.email}`} className="text-primary-600 font-medium">
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

function inputClass(error?: string) {
  return `w-full px-4 py-3 border ${
    error ? 'border-red-500' : 'border-gray-300'
  } rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none`;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default Contact;
