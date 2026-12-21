'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

import s from './ticker.module.css';

/** Marquee of tech labels. Pauses on hover/focus or via the toggle (WCAG 2.2.2). */
export function Ticker({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn(s.root, 'flex items-center gap-4')} data-paused={paused}>
      <div className={cn(s.viewport, 'min-w-0 flex-1')}>
        <div className={s.track}>
          <ul className={s.list} aria-label="Tech I've shipped with">
            {items.map((t) => (
              <li key={t} className={s.item}>
                {t}
              </li>
            ))}
          </ul>
          <ul className={cn(s.list, s.dup)} aria-hidden="true">
            {items.map((t) => (
              <li key={t} className={s.item}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className={cn(
          s.toggle,
          'inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full font-mono text-xs text-muted transition-colors hover:text-accent md:min-h-8',
        )}
      >
        <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        <span className="sr-only">{paused ? 'Play' : 'Pause'} tech ticker</span>
      </button>
    </div>
  );
}
