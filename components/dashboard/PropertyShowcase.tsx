'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { LuxuryBadge } from '@/components/shared/LuxuryBadge';

interface PropertyCardProps {
  id: string;
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  featured?: boolean;
  index: number;
}

function PropertyCard({ name, location, price, beds, baths, sqft, image, featured, index }: PropertyCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      transition={{ delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden border border-gold/20 hover:border-gold/50 transition-all duration-300"
    >
      {/* Image Placeholder */}
      <div className="relative h-80 bg-gradient-to-br from-surface to-background overflow-hidden">
        <motion.div
          className="w-full h-full flex items-center justify-center text-6xl"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        >
          🏡
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {featured && (
          <div className="absolute top-4 right-4">
            <LuxuryBadge label="Featured" variant="default" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6 bg-surface group-hover:bg-surface-hover transition-colors duration-300">
        <h3 className="text-2xl font-heading font-bold text-white mb-2">
          {name}
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          📍 {location}
        </p>

        <div className="mb-4 pb-4 border-b border-divider">
          <p className="text-3xl font-heading font-bold text-gold mb-2">
            {price}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-text-tertiary text-xs font-accent tracking-widest uppercase mb-1">
              Beds
            </p>
            <p className="text-xl font-bold text-white">{beds}</p>
          </div>
          <div>
            <p className="text-text-tertiary text-xs font-accent tracking-widest uppercase mb-1">
              Baths
            </p>
            <p className="text-xl font-bold text-white">{baths}</p>
          </div>
          <div>
            <p className="text-text-tertiary text-xs font-accent tracking-widest uppercase mb-1">
              Sqft
            </p>
            <p className="text-xl font-bold text-white">{sqft}</p>
          </div>
        </div>

        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-gold/30 to-gold/10 border border-gold/50 text-gold font-accent font-bold tracking-widest uppercase hover:from-gold/50 hover:to-gold/20 transition-all duration-300">
          View 3D Model
        </button>
      </div>
    </motion.div>
  );
}

export function PropertyShowcase() {
  const properties = [
    {
      id: '1',
      name: 'Penthouse Paradise',
      location: 'Manhattan, New York',
      price: '$8.5M',
      beds: 4,
      baths: 5,
      sqft: '8,500',
      image: '',
      featured: true,
    },
    {
      id: '2',
      name: 'Coastal Sanctuary',
      location: 'Malibu, California',
      price: '$12.3M',
      beds: 5,
      baths: 6,
      sqft: '10,200',
      image: '',
    },
    {
      id: '3',
      name: 'Historic Manor',
      location: 'Hamptons, New York',
      price: '$15.7M',
      beds: 8,
      baths: 9,
      sqft: '15,800',
      image: '',
      featured: true,
    },
    {
      id: '4',
      name: 'Modern Masterpiece',
      location: 'Miami, Florida',
      price: '$6.2M',
      beds: 3,
      baths: 4,
      sqft: '6,500',
      image: '',
    },
  ];

  return (
    <section id="properties" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Featured Properties"
          subtitle="Handpicked luxury estates with immersive 3D visualization"
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {properties.map((property, index) => (
            <PropertyCard key={property.id} {...property} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
