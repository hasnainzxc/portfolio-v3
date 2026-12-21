'use client';

import { useEffect, useRef, useState } from 'react';

import { calendlyThemeUrl, loadCalendly } from '@/lib/calendly';

type Status = 'idle' | 'loading' | 'ready' | 'failed';

export function CalendlyInline({ url }: { url: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const read = () =>
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        setStatus('loading');
        const timer = window.setTimeout(() => !cancelled && setStatus('failed'), 8000);
        loadCalendly()
          .then(() => {
            if (cancelled) return;
            window.clearTimeout(timer);
            setStatus('ready');
          })
          .catch(() => {
            if (cancelled) return;
            window.clearTimeout(timer);
            setStatus('failed');
          });
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  // (Re)initialise inline widget when ready or theme changes.
  useEffect(() => {
    const el = host.current;
    if (status !== 'ready' || !el || !window.Calendly) return;
    el.replaceChildren();
    window.Calendly.initInlineWidget({ url: calendlyThemeUrl(url, theme), parentElement: el });
  }, [status, theme, url]);

  return (
    <div className="relative min-h-[1000px] rounded-card border border-border bg-surface md:min-h-[700px]">
      <div ref={host} className="absolute inset-0" aria-busy={status === 'loading'} />
      {(status === 'idle' || status === 'loading') && (
        <div aria-hidden="true" className="absolute inset-0 animate-pulse space-y-4 p-6">
          <div className="h-6 w-1/3 rounded bg-surface-2" />
          <div className="h-4 w-1/2 rounded bg-surface-2" />
          <div className="h-64 rounded bg-surface-2" />
        </div>
      )}
      {status === 'failed' && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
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
