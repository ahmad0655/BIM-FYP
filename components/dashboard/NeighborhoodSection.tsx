'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from '@/lib/animations';
import { SectionHeader } from '@/components/shared/SectionHeader';

interface NeighborhoodHighlight {
  name: string;
  description: string;
  distance: string;
}

interface NeighborhoodSectionProps {
  highlights?: NeighborhoodHighlight[];
}

export function NeighborhoodSection({ highlights }: NeighborhoodSectionProps) {
  const defaultHighlights: NeighborhoodHighlight[] = highlights || [
    { name: 'Michelin Stars', description: 'World-renowned fine dining', distance: '0.5 km' },
    { name: 'Private Marina', description: 'Luxury yacht facilities', distance: '1.2 km' },
    { name: 'Shopping District', description: 'Exclusive boutiques and galleries', distance: '0.8 km' },
    { name: 'Golf Club', description: 'Championship courses nearby', distance: '2.1 km' },
    { name: 'Museums', description: 'Cultural and art institutions', distance: '1.5 km' },
    { name: 'Beaches', description: 'Private access to pristine shores', distance: '0.3 km' },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Exclusive Neighborhood"
          subtitle="Located in the most prestigious areas worldwide"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <motion.div
            variants={slideInFromLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeInUp}
              className="mb-8"
            >
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                Our properties are strategically located in the world&apos;s most coveted addresses. Each neighborhood offers unparalleled access to luxury amenities, cultural attractions, and pristine natural environments.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Experience the perfect blend of tranquility and urban sophistication. From world-class dining to exclusive shopping, everything is within moments.
              </p>
            </motion.div>

            <motion.button
              variants={fadeInUp}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold-light text-background font-accent font-bold tracking-widest uppercase hover:shadow-xl hover:shadow-gold/40 transition-all duration-300"
            >
              Explore Locations
            </motion.button>
          </motion.div>

          {/* Right - Highlights Grid */}
          <motion.div
            variants={slideInFromRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {defaultHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.name}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-background/50 rounded-xl border border-gold/20 hover:border-gold/50 transition-all duration-300"
              >
                <h3 className="text-gold font-heading font-bold mb-2">
                  {highlight.name}
                </h3>
                <p className="text-text-secondary text-sm mb-3">
                  {highlight.description}
                </p>
                <p className="text-xs font-accent tracking-widest uppercase text-text-tertiary">
                  {highlight.distance} away
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
