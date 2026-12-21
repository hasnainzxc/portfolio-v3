import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Hand-drawn strike-through (default) or underline under a phrase. Decorative only (aria-hidden
 * SVG); the words stay real text. Draws in once on load; static under reduced motion
 * (see .scribble in globals.css).
 */
export function Scribble({
  children,
  variant = 'strike',
  className,
}: {
  children: ReactNode;
  variant?: 'strike' | 'underline';
  className?: string;
}) {
  const underline = variant === 'underline';
  return (
    <span className={cn('relative inline-block', !underline && 'whitespace-nowrap', className)}>
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className={cn(
          'scribble pointer-events-none absolute overflow-visible text-accent',
          underline
            ? 'bottom-[-0.12em] left-[-2%] h-[0.3em] w-[104%]'
            : 'top-[38%] left-[-4%] h-[0.42em] w-[108%]',
        )}
      >
        {underline ? (
          <>
            <path pathLength={1} d="M3 22 C 40 12, 90 30, 130 18 S 182 14, 197 20" />
            <path
              pathLength={1}
              className="scribble-2"
              d="M14 32 C 60 22, 110 34, 150 26 S 186 24, 194 28"
            />
          </>
        ) : (
          <>
            <path
              pathLength={1}
              d="M4 24 C 30 14, 58 30, 86 19 S 140 12, 162 22 S 190 26, 197 15"
            />
            <path
              pathLength={1}
              className="scribble-2"
              d="M8 30 C 40 20, 70 33, 104 24 S 158 17, 194 27"
            />
          </>
        )}
      </svg>
    </span>
  );
}
