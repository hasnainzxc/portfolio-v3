import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

export type ExternalLinkProps = {
  href: string;
  /** Show the ↗ glyph. Default true. */
  arrow?: boolean;
} & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'>;

/** Off-site link: new tab, rel="noopener noreferrer", trailing ↗, SR hint. */
export function ExternalLink({
  href,
  arrow = true,
  className,
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'link-draw inline-flex items-center gap-0.5 hover:text-accent',
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <span aria-hidden="true" className="text-[0.85em]">
          ↗
        </span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
