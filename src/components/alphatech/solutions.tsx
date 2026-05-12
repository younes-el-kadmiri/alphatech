'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, CheckCircle2, Server, Code2 
} from 'lucide-react';
import { hardwareSolutions, softwareSolutions } from '@/lib/data';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: '-60px' },
};

const staggerItem = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

function SolutionCard({ solution }: { solution: any }) {
  return (
    <motion.div
      {...staggerItem}
      className="group relative p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all duration-500 hover:bg-white/[0.04] overflow-hidden"
    >
      {/* Background Image on Hover */}
      {solution.image && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
          <img src={solution.image} alt="" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${solution.color}08, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div
          className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: `${solution.color}15`, border: `1px solid ${solution.color}25` }}
        >
          <solution.icon className="w-6 h-6" style={{ color: solution.color }} />
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00ffa3] transition-colors">
          {solution.title}
        </h3>

        <p className="text-sm text-white/50 leading-relaxed mb-4">
          {solution.desc}
        </p>

        <div className="space-y-2">
          {solution.features.slice(0, 3).map((feature: string) => (
            <div key={feature} className="flex items-center gap-2 text-xs text-white/40">
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: solution.color }} />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-white/5">
          <Link 
            href={`/solutions/${solution.id}`}
            className="flex items-center gap-2 text-xs font-medium text-white/50 hover:text-white transition-colors group/btn"
          >
            Explore Solution
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 bg-[#0d0d14]">
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ffa3]/20 to-transparent" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00ffa3]/10 border border-[#00ffa3]/20 rounded-full mb-6">
            <span className="text-[#00ffa3] text-xs font-medium tracking-wider uppercase">Our Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Hardware & Software Ecosystem
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            Discover our comprehensive suite of IT solutions designed to unify your infrastructure 
            and accelerate your digital journey.
          </p>
        </motion.div>

        {/* Hardware Solutions */}
        <div id="hardware" className="mb-24">
          <motion.div {...fadeInUp} className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#00ffa3]/10 border border-[#00ffa3]/20 flex items-center justify-center">
              <Server className="w-5 h-5 text-[#00ffa3]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Hardware Infrastructure</h3>
              <p className="text-xs text-white/40">Physical systems & equipment</p>
            </div>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {hardwareSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </motion.div>
        </div>

        {/* Software Solutions */}
        <div id="software">
          <motion.div {...fadeInUp} className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#a855f7]/10 border border-[#a855f7]/20 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[#a855f7]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Software & Cloud</h3>
              <p className="text-xs text-white/40">Digital platforms & custom development</p>
            </div>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {softwareSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
