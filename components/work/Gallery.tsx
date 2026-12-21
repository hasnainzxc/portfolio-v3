'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

/** Screenshot grid + keyboard lightbox (Esc closes, ←/→ step, focus returns to the thumbnail). */
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef<number>(0);
  const n = images.length;
  const alt = (i: number) => `${title} — screenshot ${i + 1} of ${n}`;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    lastOpened.current = open;
  }, [open]);

  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const thumbsEl = thumbs.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      thumbsEl[lastOpened.current]?.focus();
    };
  }, [isOpen, close, step]);

  if (n === 0) return null;

  return (
    <section aria-labelledby="gallery-label" className="mt-16">
      <h2 id="gallery-label" className="mb-6 eyebrow">
        <span aria-hidden="true">{'// '}</span>gallery
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((src, i) => (
          <li key={src} className="reveal">
            <button
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-card border border-border bg-surface-2 transition-colors hover:border-border-strong"
              aria-label={`Open ${alt(i)}`}
            >
              <Image
                src={src}
                alt={alt(i)}
                fill
                sizes="(max-width: 768px) 50vw, 360px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          className="fixed inset-0 z-[60] flex flex-col bg-bg/95 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2 sm:px-6">
            <p className="font-mono text-xs text-muted" aria-live="polite">
              {String(open + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-mono text-xs text-muted hover:text-fg"
            >
              close <span aria-hidden="true">esc</span>
            </button>
          </div>
          <div
            className="relative min-h-0 flex-1"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <Image
              key={images[open]}
              src={images[open]!}
              alt={alt(open)}
              fill
              sizes="100vw"
              className="animate-fade-up object-contain p-4 sm:p-10"
            />
          </div>
          {n > 1 && (
            <div className="flex justify-center gap-2 border-t border-border px-4 py-2">
              {[
                [-1, '← prev', 'Previous image'],
                [1, 'next →', 'Next image'],
              ].map(([d, label, aria]) => (
                <button
                  key={label as string}
                  type="button"
                  onClick={() => step(d as number)}
                  aria-label={aria as string}
                  className={cn(
                    'inline-flex min-h-11 min-w-24 items-center justify-center rounded-full border border-border px-3 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-fg',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
