import React from 'react';

type BadgeVariant = 'emerald' | 'blue' | 'amber' | 'red' | 'purple' | 'cyan' | 'zinc' | 'orange' | 'pink' | 'indigo';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20',
  blue: 'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20',
  amber: 'bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20',
  red: 'bg-red-500/10 text-red-400 ring-1 ring-red-500/20',
  purple: 'bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20',
  zinc: 'bg-zinc-500/10 text-zinc-400 ring-1 ring-zinc-500/20',
  orange: 'bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20',
  pink: 'bg-pink-500/10 text-pink-400 ring-1 ring-pink-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20',
};

export default function Badge({ children, variant = 'zinc', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}