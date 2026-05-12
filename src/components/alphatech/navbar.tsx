'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Monitor, Cpu, Cloud, Shield, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  {
    href: '#solutions',
    label: 'Solutions',
    children: [
      { href: '#hardware', label: 'Hardware', icon: Monitor },
      { href: '#software', label: 'Software', icon: Cpu },
    ],
  },
  {
    href: '#services',
    label: 'Services',
    children: [
      { href: '#services', label: 'Infrastructure', icon: Cloud },
      { href: '#services', label: 'Cybersecurity', icon: Shield },
    ],
  },
  { href: '#advantages', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }} className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00ffa3] to-[#00cc82] flex items-center justify-center shadow-lg shadow-[#00ffa3]/20 group-hover:shadow-[#00ffa3]/40 transition-shadow">
              <span className="text-[#0a0a0f] font-black text-lg tracking-tighter">A</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg leading-tight tracking-tight">
                ALPHA<span className="text-[#00ffa3]">Tech</span>
              </span>
              <span className="text-[10px] text-white/40 tracking-[0.2em] uppercase hidden sm:block">
                IT Integration
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="flex items-center gap-1 px-4 py-2 text-sm text-white/70 hover:text-[#00ffa3] transition-colors rounded-lg hover:bg-white/5"
                >
                  {link.label}
                  {link.children && <ChevronDown className="w-3 h-3" />}
                </button>
                <AnimatePresence>
                  {link.children && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-[#16161f]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/40 overflow-hidden"
                    >
                      {link.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => handleNavClick(child.href)}
                          className="flex items-center gap-3 w-full px-4 py-3 text-sm text-white/70 hover:text-[#00ffa3] hover:bg-white/5 transition-colors"
                        >
                          <child.icon className="w-4 h-4" />
                          {child.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-semibold text-sm rounded-lg hover:shadow-lg hover:shadow-[#00ffa3]/25 transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              Get a Quote
            </a>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center justify-between w-full px-4 py-3 text-white/70 hover:text-[#00ffa3] hover:bg-white/5 rounded-lg transition-colors text-sm"
                  >
                    {link.label}
                    {link.children && <ChevronDown className="w-4 h-4" />}
                  </button>
                  {link.children && (
                    <div className="ml-4 space-y-1">
                      {link.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => handleNavClick(child.href)}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-white/50 hover:text-[#00ffa3] transition-colors"
                        >
                          <child.icon className="w-3.5 h-3.5" />
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 mt-3 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-semibold text-sm rounded-lg"
              >
                <Phone className="w-4 h-4" />
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
