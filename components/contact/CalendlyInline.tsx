'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';

import { calendlyThemeUrl, warmCalendly } from '@/lib/calendly';

type Status = 'loading' | 'ready' | 'failed';

/**
 * Inline Calendly embed. Renders Calendly's own iframe directly (the same URL widget.js would
 * build) so the first paint doesn't wait on a script round-trip; widget.js is warmed on idle
 * for the popup buttons. Skeleton mirrors Calendly's layout (header, month grid, time column).
 */
function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}
const getTheme = () =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
const noopSubscribe = () => () => {};

export function CalendlyInline({ url }: { url: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => 'light' as const);
  const origin = useSyncExternalStore(
    noopSubscribe,
    () => window.location.hostname,
    () => '',
  );
  const [loadedSrc, setLoadedSrc] = useState('');
  const [timedOutSrc, setTimedOutSrc] = useState('');

  // Warm widget.js + css on idle (2s timeout) for the popup buttons elsewhere on the page.
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warmCalendly, { timeout: 2000 });
      return () =>
        (window as Window & { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(warmCalendly, 1500);
    return () => window.clearTimeout(t);
  }, []);

  const src = useMemo(() => {
    const u = new URL(calendlyThemeUrl(url, theme));
    u.searchParams.set('embed_type', 'Inline');
    if (origin) u.searchParams.set('embed_domain', origin);
    return u.toString();
  }, [url, theme, origin]);

  // 8s fallback per iframe URL.
  useEffect(() => {
    if (!origin) return;
    const timer = window.setTimeout(() => setTimedOutSrc(src), 8000);
    return () => window.clearTimeout(timer);
  }, [src, origin]);

  const status: Status = loadedSrc === src ? 'ready' : timedOutSrc === src ? 'failed' : 'loading';

  return (
    <div className="relative min-h-[1000px] overflow-hidden rounded-card border border-border bg-surface md:min-h-[700px]">
      {origin && (
        <iframe
          key={theme}
          src={src}
          title="Book a 30 minute call"
          loading="eager"
          onLoad={() => setLoadedSrc(src)}
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
      {status === 'loading' && (
        <div
          aria-hidden="true"
          data-testid="calendly-skeleton"
          className="pointer-events-none absolute inset-0 animate-pulse p-6 sm:p-8 md:grid md:grid-cols-[14rem_1fr_9rem] md:gap-8"
        >
          <div className="hidden space-y-3 md:block">
            <div className="size-10 rounded-full bg-surface-2" />
            <div className="h-4 w-24 rounded bg-surface-2" />
            <div className="h-6 w-40 rounded bg-surface-2" />
            <div className="h-3 w-28 rounded bg-surface-2" />
          </div>
          <div className="space-y-4">
            <div className="h-6 w-1/2 rounded bg-surface-2" />
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => (
                <div key={i} className="aspect-square rounded-full bg-surface-2" />
              ))}
            </div>
          </div>
          <div className="mt-6 hidden space-y-2 md:mt-0 md:block">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="h-10 rounded-md bg-surface-2" />
            ))}
          </div>
        </div>
      )}
      {status === 'failed' && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface p-6 text-center"
        >
          <p className="text-muted">The scheduler didn&apos;t load.</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-fg"
          >
            Open scheduling page ↗
          </a>
        </div>
      )}
    </div>
  );
}
