'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

interface MetricCardProps {
  label: string;
  value: string;
  icon: string;
  trend?: string;
  index: number;
}

function MetricCard({ label, value, icon, trend, index }: MetricCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-surface hover:bg-surface-hover rounded-2xl p-8 border border-gold/20 transition-all duration-300 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
      <div className="relative z-10">
        <div className="text-4xl mb-4">{icon}</div>
        <p className="text-text-tertiary text-sm font-accent tracking-widest uppercase mb-2">
          {label}
        </p>
        <p className="text-4xl font-heading font-bold text-gold mb-2">
          {value}
        </p>
        {trend && (
          <p className="text-sm text-green-400">
            ↑ {trend} from last month
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function MetricsCards() {
  const metrics = [
    { label: 'Properties', value: '2,847', icon: '🏠', trend: '12%' },
    { label: 'Total Value', value: '$4.2B', icon: '💰', trend: '8%' },
    { label: 'Active Listings', value: '1,203', icon: '✨', trend: '15%' },
    { label: 'Customer Satisfaction', value: '98%', icon: '⭐', trend: '2%' },
  ];

  return (
    <section id="metrics" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
            Market Overview
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-gold to-gold-light" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} {...metric} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
