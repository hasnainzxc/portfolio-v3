'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type RefObject } from 'react';

import { nav } from '@/lib/site';
import { cn } from '@/lib/utils';

import { CommandMenuButton } from './CommandMenuButton';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type UAData = { brands?: { brand: string }[] };

/**
 * Progressive enhancement: SVG refraction on the desktop nav pill, Chromium only
 * (other engines ignore url() in backdrop-filter or render it incorrectly).
 */
function useRefraction(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ua = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
    const chromium = ua?.brands?.some((b) => b.brand === 'Chromium') ?? false;
    if (!chromium) return;
    const mq = window.matchMedia(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference) and (not (prefers-reduced-transparency: reduce)) and (not (prefers-contrast: more))',
    );
    const apply = () => el.classList.toggle('glass-refract', mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => {
      mq.removeEventListener('change', apply);
      el.classList.remove('glass-refract');
    };
  }, [ref]);
}

export function Header() {
  const pathname = usePathname();
  const pillRef = useRef<HTMLDivElement>(null);
  useRefraction(pillRef);

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-2 pt-2 md:px-4 md:pt-4">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:shadow-card"
      >
        Skip to content
      </a>
      <div
        ref={pillRef}
        className="glass pointer-events-auto mx-auto flex h-14 max-w-site items-center justify-between gap-2 rounded-2xl pr-1.5 pl-4 md:h-[3.25rem] md:w-fit md:max-w-none md:rounded-full md:pr-1.5 md:pl-5"
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-mono text-sm font-medium tracking-tight md:mr-3"
          aria-label="Hasnain — home"
        >
          <span className="text-muted">~/</span>
          <span className="text-fg">hasnain</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          {nav.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-9 items-center rounded-full px-3.5 text-sm transition-colors duration-200',
                  active
                    ? 'bg-accent-soft font-medium text-accent'
                    : 'text-muted hover:bg-fg/5 hover:text-fg',
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <span className="mx-1.5 h-5 w-px bg-border-strong" aria-hidden="true" />
          <CommandMenuButton />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-0.5 md:hidden">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
