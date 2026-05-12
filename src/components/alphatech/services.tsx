'use client';

import { motion } from 'framer-motion';
import {
  Cloud, Shield, Wrench, HeadphonesIcon, GraduationCap,
  Settings, BarChart3, Truck, ArrowRight,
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
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

const services = [
  {
    icon: Cloud,
    title: 'Cloud Migration & Management',
    desc: 'Seamless migration of your on-premise infrastructure to AWS, Azure, or Google Cloud. We handle architecture design, data transfer, and ongoing management to ensure minimal downtime and maximum performance.',
    items: ['Cloud Readiness Assessment', 'Architecture Design', 'Data Migration', 'Cost Optimization', '24/7 Monitoring'],
    color: '#00ffa3',
    tag: 'Most Popular',
  },
  {
    icon: Shield,
    title: 'Cybersecurity Services',
    desc: 'Protect your business with our multi-layered security approach. From vulnerability assessments and penetration testing to SIEM deployment and compliance management, we keep your digital assets safe.',
    items: ['Vulnerability Assessment', 'Penetration Testing', 'SIEM Deployment', 'Incident Response', 'Compliance (ISO 27001)'],
    color: '#ef4444',
    tag: 'Critical',
  },
  {
    icon: Wrench,
    title: 'IT Infrastructure Setup',
    desc: 'End-to-end infrastructure design and deployment including server rooms, structured cabling, networking, power solutions, and physical security for businesses of all sizes.',
    items: ['Server Room Design', 'Structured Cabling', 'Network Architecture', 'Power & Cooling', 'Physical Security'],
    color: '#a855f7',
    tag: null,
  },
  {
    icon: Settings,
    title: 'Maintenance & Support',
    desc: 'Proactive monitoring, preventive maintenance, and rapid incident response to keep your IT systems running at peak performance. Our SLA-backed support ensures minimal business disruption.',
    items: ['Proactive Monitoring', 'Preventive Maintenance', 'Help Desk Support', 'SLA Guarantees', 'Remote & On-site'],
    color: '#f59e0b',
    tag: null,
  },
  {
    icon: GraduationCap,
    title: 'Training & Consulting',
    desc: 'Empower your team with technology training programs and strategic IT consulting. We help you make informed decisions about technology investments and digital transformation roadmaps.',
    items: ['IT Strategy Consulting', 'Digital Transformation', 'Staff Training', 'Technology Audits', 'Roadmap Planning'],
    color: '#06b6d4',
    tag: null,
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    desc: 'Transform your raw data into actionable insights with our business intelligence and analytics solutions. We build custom dashboards, data pipelines, and predictive models.',
    items: ['BI Dashboards', 'Data Warehousing', 'ETL Pipelines', 'Reporting Systems', 'Predictive Analytics'],
    color: '#ec4899',
    tag: 'New',
  },
];

export default function Services() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative py-24 bg-[#0a0a0f]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-full mb-6">
            <span className="text-[#a855f7] text-xs font-medium tracking-wider uppercase">Our Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            What We Do Best
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            From infrastructure to innovation, our comprehensive service portfolio covers every aspect of 
            your IT journey. Each service is delivered by certified professionals with proven expertise.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          {...staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              {...staggerItem}
              className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all duration-300 hover:bg-white/[0.04] flex flex-col"
            >
              {/* Tag */}
              {service.tag && (
                <div
                  className="absolute top-4 right-4 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full"
                  style={{
                    backgroundColor: `${service.color}20`,
                    color: service.color,
                    border: `1px solid ${service.color}30`,
                  }}
                >
                  {service.tag}
                </div>
              )}

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ backgroundColor: `${service.color}12`, border: `1px solid ${service.color}20` }}
              >
                <service.icon className="w-7 h-7" style={{ color: service.color }} />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5 flex-grow">
                {service.desc}
              </p>

              {/* Items */}
              <div className="flex flex-wrap gap-2 mb-5">
                {service.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-white/40"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-white/5">
                <button 
                  onClick={() => scrollTo('#contact')}
                  className="flex items-center gap-2 text-xs font-medium text-white/50 hover:text-white transition-colors group/btn"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          {...fadeInUp}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#00ffa3]/10 via-[#00ffa3]/5 to-[#a855f7]/10 border border-[#00ffa3]/15 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Need a Custom Solution?
          </h3>
          <p className="text-white/50 mb-6 max-w-lg mx-auto">
            Every business is unique. Let our experts design a tailored IT strategy 
            that aligns with your goals, budget, and timeline.
          </p>
          <button
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-bold text-sm rounded-xl hover:shadow-2xl hover:shadow-[#00ffa3]/25 transition-all hover:scale-105"
          >
            <HeadphonesIcon className="w-4 h-4" />
            Schedule a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
