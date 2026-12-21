'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { nav, socials } from '@/lib/site';
import { cn } from '@/lib/utils';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * <768px menu: 44px trigger → full-screen sheet (portaled to body).
 * Closes on route change, Esc, backdrop click. Focus-trapped; body scroll locked.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const sheetId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Close on route change (derived during render — no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !sheet) return;
      const items = Array.from(sheet.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={sheetId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg/5"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-bg/70" onClick={close} aria-hidden="true" />
            <div
              ref={sheetRef}
              id={sheetId}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="glass absolute! inset-x-2 top-2 flex max-h-[calc(100dvh-1rem)] animate-fade-up flex-col overflow-y-auto rounded-3xl px-5 pt-1.5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            >
              <div className="-mr-3.5 flex h-13 items-center justify-between">
                <span className="font-mono text-sm font-medium">
                  <span className="text-muted">~/</span>hasnain
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="inline-flex size-11 items-center justify-center rounded-full text-fg hover:bg-fg/5"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-4">
                <ul className="flex flex-col">
                  {[{ href: '/', label: 'Home' }, ...nav].map((item, i) => {
                    const active =
                      item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                    return (
                      <li key={item.href} className="border-b border-border last:border-b-0">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'flex min-h-14 items-baseline gap-4 py-3 text-2xl font-semibold tracking-[-0.03em]',
                            active ? 'text-accent' : 'text-fg',
                          )}
                        >
                          <span className="font-mono text-xs font-normal text-muted">
                            {String(i).padStart(2, '0')}
                          </span>
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
                <Button href="/contact" onClick={() => setOpen(false)} className="w-full">
                  Book a call
                </Button>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted">
                  {socials.map((s) => (
                    <li key={s.label}>
                      {s.href.startsWith('mailto:') ? (
                        <a
                          href={s.href}
                          className="inline-flex min-h-11 min-w-11 items-center hover:text-accent"
                        >
                          {s.label}
                        </a>
                      ) : (
                        <ExternalLink href={s.href} className="min-h-11 min-w-11">
                          {s.label}
                        </ExternalLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
