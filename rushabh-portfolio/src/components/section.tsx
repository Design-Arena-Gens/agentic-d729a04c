import { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6">
        <header className="flex flex-col gap-3">
          {eyebrow ? (
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-light">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="text-balance font-display text-3xl leading-tight text-slate-100 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-3xl text-pretty text-base text-slate-300 sm:text-lg">
              {description}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
