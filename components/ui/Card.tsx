import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/utils';

export type CardProps<T extends ElementType = 'div'> = {
  as?: T;
  /** Adds hover border affordance (use when the card is a link/clickable). */
  interactive?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

/** Solid content surface: white card, 1px hairline, radius 16px. Glass never goes here. */
export function Card<T extends ElementType = 'div'>({
  as,
  interactive = false,
  className,
  ...props
}: CardProps<T>) {
  const Comp: ElementType = as ?? 'div';
  return (
    <Comp
      className={cn(
        'rounded-card border border-border bg-surface p-5 shadow-card sm:p-6',
        interactive && 'lift hover:border-border-strong hover:shadow-card-hover',
        className,
      )}
      {...props}
    />
  );
}
