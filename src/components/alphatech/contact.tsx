'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

const staggerItem = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Boulevard Mohammed V', 'Casablanca, Morocco 20000'],
    color: '#00ffa3',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+212 5 22 00 00 00', '+212 6 00 00 00 00'],
    color: '#a855f7',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['contact@alphatech.ma', 'support@alphatech.ma'],
    color: '#f59e0b',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon - Fri: 8:30 - 18:00', 'Sat: 9:00 - 13:00'],
    color: '#06b6d4',
  },
];

const serviceOptions = [
  'Hardware Solutions',
  'Software Development',
  'Cloud Migration',
  'Cybersecurity',
  'IT Infrastructure',
  'Maintenance & Support',
  'Consulting',
  'Other',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Message sent successfully!', {
      description: 'Our team will get back to you within 24 hours.',
    });

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0a0a0f]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ffa3]/20 to-transparent" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-[#00ffa3]/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00ffa3]/10 border border-[#00ffa3]/20 rounded-full mb-6">
            <span className="text-[#00ffa3] text-xs font-medium tracking-wider uppercase">Contact Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Let&apos;s Build Together
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            Ready to transform your business with technology? Get in touch for a free consultation. 
            Our team will respond within 24 hours with a tailored proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            {...staggerItem}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5"
              >
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${info.color}12`, border: `1px solid ${info.color}20` }}
                >
                  <info.icon className="w-5 h-5" style={{ color: info.color }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">{info.title}</h4>
                  {info.lines.map((line) => (
                    <p key={line} className="text-xs text-white/45">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-48 rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00ffa3]/5 to-[#a855f7]/5" />
              <div className="relative text-center">
                <MapPin className="w-8 h-8 text-[#00ffa3]/40 mx-auto mb-2" />
                <p className="text-xs text-white/30">Casablanca, Morocco</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            {...staggerItem}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+212 6 00 00 00 00"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Service Needed *</label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white/70 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#16161f]">Select a service</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#16161f]">{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60">Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white/70 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#16161f]">Select budget</option>
                    <option value="50k-100k" className="bg-[#16161f]">50,000 - 100,000 MAD</option>
                    <option value="100k-250k" className="bg-[#16161f]">100,000 - 250,000 MAD</option>
                    <option value="250k-500k" className="bg-[#16161f]">250,000 - 500,000 MAD</option>
                    <option value="500k+" className="bg-[#16161f]">500,000+ MAD</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60">Project Details *</label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your project, requirements, and timeline..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#00ffa3]/40 focus:ring-1 focus:ring-[#00ffa3]/20 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-bold text-sm rounded-xl hover:shadow-2xl hover:shadow-[#00ffa3]/25 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-[#0a0a0f]/30 border-t-[#0a0a0f] rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
