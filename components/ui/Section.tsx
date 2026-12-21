import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { Container } from './Container';

export type SectionProps = {
  /** Renders a mono `// label` eyebrow. */
  label?: string;
  /** Optional right-aligned slot on the label row (e.g. "All work →" link). */
  action?: ReactNode;
  id?: string;
  className?: string;
  /** Wrap children in <Container>. Default true. */
  contained?: boolean;
  children: ReactNode;
};

/** Page section with 96px / 128px vertical rhythm. */
export function Section({
  label,
  action,
  id,
  className,
  contained = true,
  children,
}: SectionProps) {
  const labelId = id && label ? `${id}-label` : undefined;
  const inner = (
    <>
      {(label || action) && (
        <div className="mb-6 flex items-center justify-between gap-4 md:mb-8">
          {label && (
            <h2 id={labelId} className="eyebrow font-normal">
              <span aria-hidden="true">{'// '}</span>
              {label}
            </h2>
          )}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </>
  );
  return (
    <section
      id={id}
      aria-labelledby={labelId}
      className={cn('py-section md:py-section-lg', className)}
    >
      {contained ? <Container>{inner}</Container> : inner}
    </section>
  );
}
