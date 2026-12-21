import Image from 'next/image';
import { ViewTransition } from 'react';

import { MORPH } from '@/lib/transitions';

import { cn } from '@/lib/utils';

/**
 * 16:10 cover thumbnail (always visible). Falls back to a quiet placeholder with the
 * project's initial in Instrument Serif italic so grids never jump.
 * Pass `transitionName` (from lib/transitions) on exactly one thumb per page to get the hero morph.
 */
export function ProjectThumb({
  title,
  cover,
  sizes,
  className,
  transitionName,
}: {
  title: string;
  cover: string | null;
  sizes: string;
  className?: string;
  /** View Transition name (projectTransitionName(slug)) — morphs into the case-study hero. */
  transitionName?: string;
}) {
  const box = (
    <div
      className={cn(
        'relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-2 transition-colors duration-200 group-hover:border-border-strong',
        className,
      )}
    >
      {cover ? (
        <Image
          src={cover}
          alt={`${title} — screenshot`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 ease-out-soft motion-safe:group-hover:scale-[1.02]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-muted italic"
        >
          {title.trim().charAt(0)}
        </span>
      )}
    </div>
  );
  if (!transitionName || !cover) return box;
  return (
    <ViewTransition name={transitionName} share={MORPH} default="none">
      {box}
    </ViewTransition>
  );
}
