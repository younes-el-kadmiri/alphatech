'use client';

import { motion } from 'framer-motion';
import {
  Clock, ThumbsUp, DollarSign, TrendingUp,
  Users, ShieldCheck, Lightbulb, Globe,
} from 'lucide-react';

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
  initial: { opacity: 0, y: 25, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

const advantages = [
  {
    icon: Lightbulb,
    title: 'End-to-End Integration',
    desc: 'One partner for all your IT needs. From hardware procurement and installation to software development and cloud migration, we manage the entire lifecycle so you can focus on your core business.',
    color: '#00ffa3',
  },
  {
    icon: Users,
    title: 'Local Expertise, Global Standards',
    desc: 'Our team combines deep knowledge of the Moroccan business landscape with international certifications from Microsoft, Cisco, AWS, and CompTIA. We understand your market and deliver world-class solutions.',
    color: '#a855f7',
  },
  {
    icon: Clock,
    title: 'Rapid Deployment',
    desc: 'Our proven methodologies and pre-configured solutions enable us to deploy complex IT projects up to 40% faster than traditional approaches, minimizing disruption to your operations.',
    color: '#f59e0b',
  },
  {
    icon: DollarSign,
    title: 'Cost-Effective Solutions',
    desc: 'We leverage our partnerships with major vendors and our efficient delivery model to offer enterprise-grade solutions at prices accessible to SMEs. Flexible financing and leasing options available.',
    color: '#06b6d4',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Support & SLA Guarantee',
    desc: 'Our dedicated support team is available around the clock with guaranteed response times. We offer SLA-backed maintenance contracts with defined escalation procedures and proactive monitoring.',
    color: '#ef4444',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Architecture',
    desc: 'Every solution we design is built for growth. As your business expands, your IT infrastructure scales seamlessly without costly overhauls. Future-proof technology decisions, today.',
    color: '#ec4899',
  },
  {
    icon: ThumbsUp,
    title: 'Proven Track Record',
    desc: 'With over 150 satisfied clients and 500+ completed projects across Morocco, our portfolio speaks for itself. We bring real-world experience and measurable results to every engagement.',
    color: '#8b5cf6',
  },
  {
    icon: Globe,
    title: 'Strategic Partnerships',
    desc: 'Official partnerships with Dell, HP, Cisco, Microsoft, AWS, and other global leaders give us access to the latest technology, training, and competitive pricing for our clients.',
    color: '#14b8a6',
  },
];

export default function Advantages() {
  return (
    <section id="advantages" className="relative py-24 bg-[#0d0d14]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-full mb-6">
            <span className="text-[#f59e0b] text-xs font-medium tracking-wider uppercase">Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            The ALPHATech Advantage
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            We combine deep technical expertise with a genuine commitment to your success. 
            Here is why over 150 Moroccan SMEs trust us as their technology partner.
          </p>
        </motion.div>

        {/* Advantages grid */}
        <motion.div
          {...staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {advantages.map((adv, index) => (
            <motion.div
              key={adv.title}
              {...staggerItem}
              className={`group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all duration-300 hover:bg-white/[0.04] ${
                index >= 4 ? 'lg:mt-0' : ''
              }`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${adv.color}12`, border: `1px solid ${adv.color}20` }}
              >
                <adv.icon className="w-6 h-6" style={{ color: adv.color }} />
              </div>

              <h3 className="text-sm font-bold text-white mb-2">{adv.title}</h3>
              <p className="text-xs text-white/45 leading-relaxed">
                {adv.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial */}
        <motion.div
          {...fadeInUp}
          className="mt-20 max-w-3xl mx-auto text-center"
        >
          <div className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0d0d14] border border-white/10 rounded-full">
              <span className="text-white/40 text-xs">Client Testimonial</span>
            </div>
            <blockquote className="text-white/70 italic leading-relaxed mb-6">
              &ldquo;ALPHATech transformed our entire IT infrastructure. From the initial assessment to 
              final deployment, their team was professional, responsive, and delivered beyond our expectations. 
              Our operational efficiency improved by 35% within the first quarter.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00ffa3] to-[#00cc82] flex items-center justify-center">
                <span className="text-[#0a0a0f] font-bold text-sm">MK</span>
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-white">Mohamed Kabbaj</div>
                <div className="text-xs text-white/40">CEO, Kabbaj Industries</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
