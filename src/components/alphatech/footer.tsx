'use client';

import { motion } from 'framer-motion';
import {
  Monitor, Cpu, Cloud, Shield, ArrowUp,
  Github, Linkedin, Twitter,
} from 'lucide-react';

const footerLinks = {
  solutions: [
    { label: 'Hardware Solutions', href: '#hardware' },
    { label: 'Software Development', href: '#software' },
    { label: 'Cloud Services', href: '#services' },
    { label: 'Cybersecurity', href: '#services' },
    { label: 'IT Consulting', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#about' },
    { label: 'Careers', href: '#contact' },
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Help Center', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'SLA Policy', href: '#' },
    { label: 'Status Page', href: '#' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    if (href === '#') return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#07070b] border-t border-white/5">
      {/* Back to top */}
      <div className="flex justify-center -mt-6">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-[#00ffa3] text-[#0a0a0f] flex items-center justify-center hover:shadow-lg hover:shadow-[#00ffa3]/25 transition-all hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00ffa3] to-[#00cc82] flex items-center justify-center">
                <span className="text-[#0a0a0f] font-black text-lg tracking-tighter">A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight tracking-tight">
                  ALPHA<span className="text-[#00ffa3]">Tech</span>
                </span>
                <span className="text-[10px] text-white/40 tracking-[0.2em] uppercase">IT Integration</span>
              </div>
            </a>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm">
              Empowering Moroccan SMEs with end-to-end IT solutions. From hardware infrastructure 
              to custom software, we are your trusted technology partner for growth and digital transformation.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-[#00ffa3] hover:bg-[#00ffa3]/10 hover:border-[#00ffa3]/20 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm text-white/35 hover:text-[#00ffa3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm text-white/35 hover:text-[#00ffa3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm text-white/35 hover:text-[#00ffa3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} ALPHATech. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
