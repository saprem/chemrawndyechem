import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Business from '@/components/Business';
import Values from '@/components/Values';
import Products from '@/components/Products';
import Customers from '@/components/Customers';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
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
  );
}
