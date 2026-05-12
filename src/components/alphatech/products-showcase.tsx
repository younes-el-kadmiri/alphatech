'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, CheckCircle2, Info, ChevronRight, PhoneCall, Calendar
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { products } from '@/lib/data';
import AppointmentBooking from './appointment-booking';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

const categories = ['All', 'Servers', 'Telephony', 'Access Control', 'Databases', 'Networking'];

export default function ProductsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showBooking, setShowBooking] = useState(false);

  const filteredProducts = products.filter(p => 
    selectedCategory === 'All' || p.category === selectedCategory
  );

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="relative py-24 bg-[#0a0a0f] overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div {...fadeInUp} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00ffa3]/10 border border-[#00ffa3]/20 rounded-full mb-6">
              <span className="text-[#00ffa3] text-xs font-medium tracking-wider uppercase">Product Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Premium Hardware & Systems
            </h2>
            <p className="text-white/50 leading-relaxed">
              Explore our curated selection of enterprise-grade solutions. From telephony to biometric access control, 
              we provide the infrastructure that powers modern business.
            </p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat 
                ? 'bg-[#00ffa3] text-[#0a0a0f]' 
                : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-[#16161f]/40 border border-white/5 rounded-2xl p-5 hover:border-[#00ffa3]/30 transition-all cursor-pointer"
                onClick={() => {
                  setSelectedProduct(product);
                  setShowBooking(false);
                }}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${product.color}15`, border: `1px solid ${product.color}25` }}
                  >
                    <product.icon className="w-6 h-6" style={{ color: product.color }} />
                  </div>
                  <div className="flex-grow">
                    <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">
                      {product.category}
                    </div>
                    <h3 className="text-white font-bold mb-2 group-hover:text-[#00ffa3] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white/40">{product.price}</span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-[#00ffa3] opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Product Detail Modal */}
        <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
          <DialogContent className="!max-w-[90vw] lg:!max-w-[1200px] bg-[#11111a] border-white/10 text-white p-0 overflow-hidden rounded-[2rem] max-h-[85vh]">
            {selectedProduct && (
              <div className="grid lg:grid-cols-[0.8fr_1.2fr] h-full">
                {/* Left Side: Image */}
                <div className="relative h-48 lg:h-full">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent lg:bg-gradient-to-r" />
                </div>

                {/* Right Side: Content or Booking */}
                <div className="p-8 lg:p-12 overflow-y-auto custom-scrollbar">
                  <AnimatePresence mode="wait">
                    {!showBooking ? (
                      <motion.div
                        key="info"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <DialogHeader className="space-y-4">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest">
                            <selectedProduct.icon className="w-4 h-4" style={{ color: selectedProduct.color }} />
                            {selectedProduct.category}
                          </div>
                          <DialogTitle className="text-3xl lg:text-5xl font-black text-white leading-tight">
                            {selectedProduct.name}
                          </DialogTitle>
                          <DialogDescription className="text-white/60 text-lg lg:text-xl leading-relaxed max-w-3xl">
                            {selectedProduct.longDescription}
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-12">
                          <div>
                            <h4 className="text-xs font-bold text-[#00ffa3] uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                              <Info className="w-5 h-5" /> Technical Specifications
                            </h4>
                            <div className="grid sm:grid-cols-2 gap-4">
                              {selectedProduct.specs.map((spec: string) => (
                                <div key={spec} className="flex items-center gap-4 p-5 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                  <div className="w-2.5 h-2.5 rounded-full bg-[#00ffa3] shadow-[0_0_15px_#00ffa3]" />
                                  <span className="text-base text-white/90 font-semibold">{spec}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-8">
                            <div>
                              <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Starting Investment</div>
                              <div className="text-3xl font-black text-white">{selectedProduct.price}</div>
                            </div>
                            <button 
                              onClick={() => setShowBooking(true)}
                              className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-bold text-sm rounded-xl hover:shadow-2xl hover:shadow-[#00ffa3]/30 transition-all hover:scale-105 active:scale-95"
                            >
                              Book Consultation
                              <Calendar className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="booking"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <button 
                          onClick={() => setShowBooking(false)}
                          className="text-[10px] font-bold text-white/40 hover:text-white mb-8 flex items-center gap-2 uppercase tracking-widest"
                        >
                          <ChevronRight className="w-4 h-4 rotate-180" /> Back to details
                        </button>
                        <AppointmentBooking solutionName={selectedProduct.name} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
