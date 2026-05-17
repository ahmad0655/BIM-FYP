'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { GoldAccent } from '@/components/shared/GoldAccent';

export function Footer() {
  const footerLinks = [
    { title: 'Company', links: ['About', 'Careers', 'Blog'] },
    { title: 'Services', links: ['Buying', 'Selling', 'Property Mgmt'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies'] },
  ];

  return (
    <motion.footer
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="bg-surface border-t border-divider"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-heading font-bold text-gold mb-4">Luxury Estates</h3>
            <p className="text-text-tertiary text-sm leading-relaxed">
              Curated luxury real estate experiences with cutting-edge 3D visualization technology.
            </p>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section) => (
            <motion.div key={section.title} variants={fadeInUp}>
              <h4 className="font-accent font-bold text-white mb-4 tracking-widest uppercase text-sm">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-text-tertiary hover:text-gold transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-divider pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-tertiary text-sm">
              © 2026 Luxury Estates. All rights reserved.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Instagram', 'Twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-text-tertiary hover:text-gold transition-colors text-sm"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
