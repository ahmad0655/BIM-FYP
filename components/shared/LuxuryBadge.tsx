'use client';

interface LuxuryBadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
  className?: string;
}

export function LuxuryBadge({ label, variant = 'default', className = '' }: LuxuryBadgeProps) {
  const variantStyles = {
    default: 'bg-gold/20 text-gold border border-gold/50',
    success: 'bg-green-500/20 text-green-300 border border-green-500/50',
    warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50',
    error: 'bg-red-500/20 text-red-300 border border-red-500/50',
  };

  return (
    <span className={`
      px-4 py-1.5 rounded-full text-sm font-accent font-semibold
      tracking-widest uppercase transition-all duration-300
      hover:shadow-lg hover:shadow-gold/20
      ${variantStyles[variant]} ${className}
    `}>
      {label}
    </span>
  );
}
