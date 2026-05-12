'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Lightbulb, Settings, Rocket, CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Discovery',
    desc: 'We start with a thorough analysis of your business needs, current infrastructure, and technology goals. Our consultants conduct interviews, assess systems, and identify opportunities for improvement.',
    color: '#00ffa3',
  },
  {
    icon: Lightbulb,
    step: '02',
    title: 'Strategy & Design',
    desc: 'Based on our findings, we design a tailored IT solution architecture. We present a detailed proposal with technology choices, timeline, budget, and expected ROI for your approval.',
    color: '#a855f7',
  },
  {
    icon: Settings,
    step: '03',
    title: 'Implementation',
    desc: 'Our certified engineers execute the plan with precision — from hardware installation and network configuration to software development and cloud deployment, following industry best practices.',
    color: '#f59e0b',
  },
  {
    icon: CheckCircle2,
    step: '04',
    title: 'Testing & Quality',
    desc: 'Rigorous testing ensures everything works flawlessly. We conduct performance benchmarks, security audits, user acceptance testing, and ensure all systems meet your specifications.',
    color: '#06b6d4',
  },
  {
    icon: Rocket,
    step: '05',
    title: 'Launch & Support',
    desc: 'Smooth deployment with minimal downtime, followed by comprehensive training for your team. Our 24/7 support ensures ongoing performance optimization and rapid issue resolution.',
    color: '#ef4444',
  },
];

export default function Process() {
  return (
    <section className="relative py-24 bg-[#0d0d14]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00ffa3]/3 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#06b6d4]/10 border border-[#06b6d4]/20 rounded-full mb-6">
            <span className="text-[#06b6d4] text-xs font-medium tracking-wider uppercase">Our Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            How We Work
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            Our proven 5-step methodology ensures every project is delivered on time, 
            on budget, and exceeds expectations. Transparent, collaborative, and results-driven.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00ffa3]/20 via-[#a855f7]/20 to-[#ef4444]/20" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 lg:mb-16 ${
                  index % 2 === 0 ? '' : 'lg:direction-rtl'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:col-start-2 lg:pl-16'} pb-8 lg:pb-0`}>
                  <div className={`flex items-start gap-4 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${step.color}12`, border: `1px solid ${step.color}20` }}
                    >
                      <step.icon className="w-6 h-6" style={{ color: step.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-xs font-bold tracking-wider"
                          style={{ color: step.color }}
                        >
                          STEP {step.step}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex absolute left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full border-2 items-center justify-center"
                  style={{ borderColor: step.color, backgroundColor: `${step.color}30` }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: step.color }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
