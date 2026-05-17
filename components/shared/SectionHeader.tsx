'use client';

import { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function SectionHeader({ title, subtitle, children, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-text-secondary text-lg">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
      <div className="h-1 w-20 bg-gradient-to-r from-gold to-gold-light animate-slideInLeft" />
    </div>
  );
}
