import type { ReactNode } from 'react';
import { clsx } from 'clsx';

type BadgeProps = {
  icon?: ReactNode;
  children: ReactNode;
  variant?: 'solid' | 'soft' | 'outline';
};

export function Badge({ icon, children, variant = 'soft' }: BadgeProps) {
  const base =
    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase';
  const variants = {
    solid: 'bg-brand text-slate-50 shadow-sm shadow-brand/40',
    soft: 'bg-brand-light/20 text-brand-light ring-1 ring-inset ring-brand-light/30',
    outline: 'border border-brand/40 text-brand-light'
  };

  return (
    <span className={clsx(base, variants[variant])}>
      {icon}
      {children}
    </span>
  );
}
