'use client';

import Navbar from '@/components/alphatech/navbar';
import Hero from '@/components/alphatech/hero';
import About from '@/components/alphatech/about';
import ProductsShowcase from '@/components/alphatech/products-showcase';
import Partners from '@/components/alphatech/partners';
import Solutions from '@/components/alphatech/solutions';
import Services from '@/components/alphatech/services';
import Process from '@/components/alphatech/process';
import Advantages from '@/components/alphatech/advantages';
import Contact from '@/components/alphatech/contact';
import Footer from '@/components/alphatech/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <Hero />
      <About />
      <ProductsShowcase />
      <Partners />
      <Solutions />
      <Services />
      <Process />
      <Advantages />
      <Contact />
      <Footer />
    </div>
  );
}
