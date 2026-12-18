'use client';

import { useEffect, useState } from 'react';
import { siteConfig, whatsappLink } from '@/lib/siteConfig';

/** Inline WhatsApp glyph (keeps brand mark without an extra icon dependency). */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.003 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.257.59 4.46 1.71 6.405L3.2 28.8l6.57-1.72a12.74 12.74 0 0 0 6.233 1.59h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.332-6.635-3.752-9.055A12.72 12.72 0 0 0 16.003 3.2zm0 2.133c2.846 0 5.52 1.11 7.533 3.122a10.6 10.6 0 0 1 3.12 7.545c0 5.884-4.788 10.667-10.668 10.667h-.004a10.6 10.6 0 0 1-5.4-1.48l-.387-.23-4.003 1.05 1.068-3.903-.252-.4a10.56 10.56 0 0 1-1.62-5.637c0-5.884 4.787-10.667 10.667-10.667zm-3.9 5.07c-.198 0-.52.074-.792.37-.272.297-1.04 1.016-1.04 2.478s1.065 2.874 1.213 3.072c.148.198 2.096 3.2 5.077 4.487.708.306 1.26.489 1.69.625.71.226 1.356.194 1.867.118.57-.085 1.754-.717 2.002-1.41.247-.692.247-1.285.173-1.41-.074-.123-.272-.197-.57-.345-.297-.149-1.754-.866-2.026-.965-.272-.1-.47-.148-.668.149-.198.296-.767.964-.94 1.162-.173.198-.346.223-.643.075-.297-.15-1.253-.462-2.387-1.473-.882-.786-1.478-1.757-1.651-2.054-.173-.296-.019-.456.13-.604.134-.133.297-.346.446-.52.148-.173.197-.296.296-.494.099-.198.05-.371-.025-.52-.074-.148-.652-1.62-.917-2.213-.223-.502-.454-.51-.668-.52-.173-.007-.37-.009-.568-.009z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(`Hello ${siteConfig.companyName}, I have an enquiry.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <span className="flex items-center justify-center w-14 h-14">
        <WhatsAppGlyph className="w-8 h-8" />
      </span>
      <span className="hidden sm:block pr-5 font-semibold">Chat with us</span>
      {/* Pulsing ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping -z-10" />
    </a>
  );
}

export { WhatsAppGlyph };
