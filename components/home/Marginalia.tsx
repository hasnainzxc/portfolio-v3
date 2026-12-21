import type { ReactNode } from 'react';

/**
 * Wraps a home <Section> and adds a small vertical mono note in the left page margin, level
 * with the section label. Decorative only (aria-hidden); shown ≥1280px where the gutter fits.
 */
export function Marginalia({ note, children }: { note: string; children: ReactNode }) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[4.5rem] right-[calc(50%+548px)] hidden rotate-180 font-mono text-[0.6875rem] tracking-[0.08em] whitespace-nowrap text-muted select-none [writing-mode:vertical-rl] xl:block"
      >
        {note}
      </span>
      {children}
    </div>
  );
}
