'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap, Server, Code2, Shield } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920"
          alt="Technology background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/60 via-transparent to-[#0a0a0f]/60" />
      </div>

      {/* Animated grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#00ffa3 1px, transparent 1px), linear-gradient(90deg, #00ffa3 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#00ffa3]/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[128px]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00ffa3]/10 border border-[#00ffa3]/20 rounded-full">
                <Zap className="w-3.5 h-3.5 text-[#00ffa3]" />
                <span className="text-[#00ffa3] text-xs font-medium tracking-wider uppercase">
                  IT Integration Leader in Morocco
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                Empowering SMEs
                <br />
                with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffa3] via-[#00ffa3] to-[#00cc82]">
                  Smart Technology
                </span>
              </h1>

              <p className="text-lg text-white/60 max-w-lg leading-relaxed">
                We deliver end-to-end IT solutions — from hardware infrastructure to custom software — 
                helping Moroccan SMEs digitalize, scale, and compete in the modern economy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollTo('#solutions')}
                className="group flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-bold text-sm rounded-xl hover:shadow-2xl hover:shadow-[#00ffa3]/25 transition-all hover:scale-105"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('#products')}
                className="group flex items-center gap-2 px-7 py-3.5 border border-white/15 text-white/80 font-medium text-sm rounded-xl hover:bg-white/5 hover:border-white/25 transition-all"
              >
                <Play className="w-4 h-4 text-[#00ffa3]" />
                View Products
              </button>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: '150+', label: 'SMEs Served' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '24/7', label: 'Support' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-black text-[#00ffa3]">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column - Feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: Server,
                title: 'Hardware Solutions',
                desc: 'Servers, networking, workstations, and complete IT infrastructure',
                gradient: 'from-[#00ffa3]/20 to-transparent',
                borderColor: 'border-[#00ffa3]/20',
              },
              {
                icon: Code2,
                title: 'Software Solutions',
                desc: 'Custom applications, ERPs, CRMs, and cloud-native platforms',
                gradient: 'from-[#a855f7]/20 to-transparent',
                borderColor: 'border-[#a855f7]/20',
              },
              {
                icon: Zap,
                title: 'Cloud & DevOps',
                desc: 'Cloud migration, CI/CD pipelines, and container orchestration',
                gradient: 'from-[#f59e0b]/20 to-transparent',
                borderColor: 'border-[#f59e0b]/20',
              },
              {
                icon: Shield,
                title: 'Cybersecurity',
                desc: 'Audits, firewalls, SIEM, and compliance management',
                gradient: 'from-[#ef4444]/20 to-transparent',
                borderColor: 'border-[#ef4444]/20',
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`group p-5 bg-gradient-to-br ${card.gradient} border ${card.borderColor} rounded-2xl backdrop-blur-sm hover:scale-[1.02] transition-all duration-300`}
              >
                <card.icon className="w-8 h-8 text-white/80 mb-3" />
                <h3 className="text-white font-bold text-sm mb-1">{card.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-[#00ffa3]/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
