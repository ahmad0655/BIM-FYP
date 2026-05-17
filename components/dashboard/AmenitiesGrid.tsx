'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { SectionHeader } from '@/components/shared/SectionHeader';

interface AmenityProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

function AmenityItem({ icon, title, description, index }: AmenityProps) {
  return (
    <motion.div
      variants={fadeInUp}
      transition={{ delay: index * 0.1 }}
      className="group relative p-6 bg-surface hover:bg-surface-hover rounded-xl border border-gold/20 hover:border-gold/50 transition-all duration-300 text-center"
    >
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-lg font-heading font-bold text-white mb-2">
        {title}
      </h3>
      <p className="text-text-secondary text-sm">
        {description}
      </p>
    </motion.div>
  );
}

export function AmenitiesGrid() {
  const amenities = [
    { icon: '🏊', title: 'Olympic Pool', description: 'Heated saltwater pool with spa facilities' },
    { icon: '🏌️', title: 'Golf Course', description: 'Private 18-hole championship course' },
    { icon: '🍷', title: 'Wine Cellar', description: 'Climate-controlled wine storage for 5,000+ bottles' },
    { icon: '🎭', title: 'Theater', description: 'Private cinema with state-of-the-art sound' },
    { icon: '🏋️', title: 'Fitness Center', description: 'Full gym with sauna and steam room' },
    { icon: '🌿', title: 'Spa & Wellness', description: 'Luxurious retreat with massage facilities' },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Premium Amenities"
          subtitle="World-class facilities curated for exceptional living"
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {amenities.map((amenity, index) => (
            <AmenityItem key={amenity.title} {...amenity} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
