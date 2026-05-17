'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from '@/lib/animations';
import { GoldAccent } from '@/components/shared/GoldAccent';
import { LuxuryBadge } from '@/components/shared/LuxuryBadge';

export function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-background to-surface relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={slideInFromLeft}>
            <motion.div variants={fadeInUp} className="mb-4">
              <LuxuryBadge label="Premium Collection" variant="default" />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight"
            >
              Redefine Luxury Living
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-text-secondary mb-8 leading-relaxed max-w-lg"
            >
              Experience curated properties with immersive 3D visualization. Discover your dream home before stepping foot inside.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold-light text-background font-accent font-bold tracking-widest uppercase hover:shadow-xl hover:shadow-gold/40 transition-all duration-300">
                Explore Properties
              </button>
              <button className="px-8 py-4 rounded-full border-2 border-gold text-gold font-accent font-bold tracking-widest uppercase hover:bg-gold/10 transition-all duration-300">
                Schedule Consultation
              </button>
            </motion.div>
          </motion.div>

          {/* Right Visual - 3D Placeholder */}
          <motion.div
            variants={slideInFromRight}
            className="relative h-96 md:h-full min-h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-surface to-background rounded-2xl overflow-hidden border border-gold/30">
              {/* 3D Model will be rendered here */}
              <div className="w-full h-full flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-center"
                >
                  <div className="text-6xl mb-4">🏛️</div>
                  <p className="text-text-secondary">3D Model Viewer</p>
                </motion.div>
              </div>
            </div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -bottom-4 -left-4 w-24 h-24 border border-gold/30 rounded-lg"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute -top-4 -right-4 w-32 h-32 border border-gold/20 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
