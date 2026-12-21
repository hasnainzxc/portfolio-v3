import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type Level = 1 | 2 | 3 | 4;
export type HeadingSize = 'display' | 'xl' | 'lg' | 'md' | 'sm';

export type HeadingProps = {
  /** Semantic level (h1–h4). Default 2. */
  level?: Level;
  /** Visual size, independent of level. Defaults: 1→display, 2→lg, 3→md, 4→sm. */
  size?: HeadingSize;
} & ComponentPropsWithoutRef<'h2'>;

const sizes: Record<HeadingSize, string> = {
  display: 'text-display font-semibold tracking-[-0.035em] text-balance',
  xl: 'text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-balance leading-tight',
  lg: 'text-xl md:text-2xl font-semibold tracking-tight leading-tight',
  md: 'text-lg font-semibold tracking-tight',
  sm: 'text-base font-semibold',
};
const defaults: Record<Level, HeadingSize> = { 1: 'display', 2: 'lg', 3: 'md', 4: 'sm' };

export function Heading({ level = 2, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn('text-fg', sizes[size ?? defaults[level]], className)} {...props} />;
}
