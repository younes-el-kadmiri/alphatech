'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Award, Users, Rocket, Shield, Zap, CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true, margin: '-80px' },
};

const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const stats = [
  { label: 'Innovation Focus', value: '100%', color: '[#00ffa3]' },
  { label: 'Tech Partners', value: '12+', color: '[#a855f7]' },
  { label: 'Solutions', value: '25+', color: '[#f59e0b]' },
  { label: 'Expert Team', value: '10+', color: '[#06b6d4]' },
];

export default function About() {
  const containerRef = useRef(null);
  
  return (
    <section id="about" className="relative py-24 bg-[#0a0a0f] overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00ffa3]/10 border border-[#00ffa3]/20 rounded-full mb-6">
              <span className="text-[#00ffa3] text-xs font-medium tracking-wider uppercase">Who We Are</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-6 leading-tight">
              A New Era of <span className="text-[#00ffa3]">IT Innovation</span> in Morocco
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              ALPHATech is a newly established technology enterprise driven by a vision to modernize the digital landscape. 
              Founded by <strong>El Kadmiri Younes</strong>, we bring a fresh, agile perspective to IT infrastructure and software development. 
              Our mission is to empower businesses with cutting-edge tools that were previously reserved for global giants.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Agile and responsive startup mindset',
                'Led by visionary CEO El Kadmiri Younes',
                'Committed to rapid digital transformation',
                'Uncompromising focus on quality and security'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00ffa3]/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#00ffa3]" />
                  </div>
                  <span className="text-white/80 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/[0.03] border border-white/5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00ffa3] to-[#00cc82] flex items-center justify-center text-[#0a0a0f] font-black text-xl shadow-lg shadow-[#00ffa3]/20">
                YK
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">El Kadmiri Younes</h4>
                <p className="text-[#00ffa3] text-sm font-medium">Founder & CEO</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" 
                alt="ALPHATech Innovation" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10">
                <p className="text-white/90 italic font-medium leading-relaxed">
                  "As a new force in the industry, we aren't just building IT systems; we're building the future of business in Morocco."
                </p>
              </div>
            </div>
            
            {/* Floating element */}
            <div className="absolute -top-6 -right-6 p-6 rounded-3xl bg-[#11111a] border border-white/10 shadow-2xl">
              <div className="text-3xl font-black text-[#00ffa3]">Est. 2026</div>
              <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 text-center">New Enterprise</div>
            </div>
          </motion.div>
        </div>

        {/* Stats grid */}
        <motion.div 
          {...staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} {...staggerItem} className="text-center p-8 rounded-3xl bg-white/[0.02] border border-white/5">
              <div className={`text-4xl font-black text-white mb-2`}>{stat.value}</div>
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
