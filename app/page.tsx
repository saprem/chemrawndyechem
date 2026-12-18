import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Business from '@/components/Business';
import Values from '@/components/Values';
import Products from '@/components/Products';
import Customers from '@/components/Customers';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import EnquiryProvider from '@/components/EnquiryProvider';
import EnquiryDrawer from '@/components/EnquiryDrawer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <EnquiryProvider>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <Business />
        <Values />
        <Products />
        <Customers />
        <Services />
        <Contact />
        <Footer />
      </main>
      <EnquiryDrawer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
