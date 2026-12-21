import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type ChipProps = {
  children: ReactNode;
  /** `accent` tints the chip with the accent colour. */
  tone?: 'default' | 'accent';
  className?: string;
};

/** Mono pill for stack items, tags, meta. */
export function Chip({ children, tone = 'default', className }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs leading-5',
        tone === 'accent'
          ? 'border-transparent bg-accent-soft text-accent'
          : 'border-border bg-surface-2 text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
