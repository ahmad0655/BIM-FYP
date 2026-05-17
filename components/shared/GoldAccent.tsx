'use client';

interface GoldAccentProps {
  variant?: 'underline' | 'gradient' | 'glow';
  className?: string;
}

export function GoldAccent({ variant = 'underline', className = '' }: GoldAccentProps) {
  const variants = {
    underline: 'h-1 w-16 bg-gradient-to-r from-gold to-gold-light',
    gradient: 'absolute inset-0 bg-gradient-to-r from-gold via-gold-light to-gold opacity-0 group-hover:opacity-10 transition-opacity duration-300',
    glow: 'w-full h-full bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 blur-xl'
  };

  return <div className={`${variants[variant]} ${className}`} />;
}
