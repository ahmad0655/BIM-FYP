'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

export function Header() {
  const navItems = [
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'Properties', href: '#properties' },
    { label: 'Analytics', href: '#analytics' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-divider"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
            <span className="text-background font-bold text-sm">RE</span>
          </div>
          <span className="text-xl font-heading font-bold text-white hidden sm:inline">
            Luxury Estates
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-text-secondary hover:text-gold transition-colors duration-300 font-accent text-sm tracking-widest uppercase"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <button className="px-6 py-2 rounded-full bg-gradient-to-r from-gold to-gold-light text-background font-accent font-bold text-sm tracking-widest uppercase hover:shadow-lg hover:shadow-gold/30 transition-all duration-300">
          Schedule Tour
        </button>
      </div>
    </motion.header>
  );
}
