import type { ReactNode } from 'react';
import { clsx } from 'clsx';

type CardProps = {
  title: string;
  description?: string;
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function Card({ title, description, meta, children, className }: CardProps) {
  return (
    <article
      className={clsx(
        'glass gradient-border relative flex h-full flex-col gap-4 rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-100 sm:text-xl">{title}</h3>
        {meta ? <div className="text-sm text-slate-400">{meta}</div> : null}
      </div>
      {description ? <p className="text-sm text-slate-300 sm:text-base">{description}</p> : null}
      {children}
    </article>
  );
}
