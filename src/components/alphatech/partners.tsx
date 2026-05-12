'use client';

import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
};

const partners = [
  'Microsoft', 'AWS', 'Google Cloud', 'Cisco', 'Dell', 'HP Enterprise',
  'Lenovo', 'VMware', 'Fortinet', 'Ubiquiti', 'Veeam', 'Odoo',
];

export default function Partners() {
  return (
    <section className="relative py-24 bg-[#0a0a0f] overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00ffa3]/5 via-transparent to-transparent opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p {...fadeInUp} className="text-center text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-16">
          Official Distribution & Integration Partners
        </motion.p>

        <motion.div
          {...fadeInUp}
          className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
        >
          {partners.map((partner) => (
            <span 
              key={partner} 
              className="text-2xl md:text-4xl font-black text-white tracking-tighter hover:text-[#00ffa3] transition-colors cursor-default"
            >
              {partner.toUpperCase()}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
