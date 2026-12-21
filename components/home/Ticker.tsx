'use client';

import { useState } from 'react';

import { TechLogo, type LogoData } from '@/components/ui/TechLogo';
import { cn } from '@/lib/utils';

import s from './ticker.module.css';

function Items({ items, dup }: { items: LogoData[]; dup?: boolean }) {
  return items.map((l) => (
    <li key={l.id} className={cn(s.item, 'group')}>
      <TechLogo logo={l} className="h-[22px] md:h-7" />
      {/* Hover tooltip (visual only); the accessible name is the sr-only label. */}
      <span aria-hidden="true" className={s.tip}>
        {l.label}
      </span>
      {!dup && <span className="sr-only">{l.label}</span>}
    </li>
  ));
}

/** Marquee of tech logos. Pauses on hover/focus or via the toggle (WCAG 2.2.2). */
export function Ticker({ items }: { items: LogoData[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn(s.root, 'flex items-center gap-4')} data-paused={paused}>
      <div className={cn(s.viewport, 'min-w-0 flex-1')}>
        <div className={s.track}>
          <ul className={s.list} aria-label="Tech I build with">
            <Items items={items} />
          </ul>
          <ul className={cn(s.list, s.dup)} aria-hidden="true">
            <Items items={items} dup />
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
