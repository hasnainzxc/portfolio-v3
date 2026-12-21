import Image from 'next/image';
import { ViewTransition } from 'react';

import { MORPH } from '@/lib/transitions';

/** Minimal browser chrome around a screenshot. */
export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  transitionName,
}: {
  src: string;
  alt: string;
  url?: string;
  priority?: boolean;
  /** Shared View Transition name — the project-row thumbnail morphs into this image. */
  transitionName?: string;
}) {
  let host: string | undefined;
  try {
    host = url ? new URL(url).host.replace(/^www\./, '') : undefined;
  } catch {
    host = undefined;
  }
  const shot = (
    <div className="relative aspect-[16/10] bg-surface-2">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1056px"
        className="object-cover object-top"
      />
    </div>
  );
  return (
    <figure className="overflow-hidden rounded-card border border-border-strong bg-surface shadow-2xl shadow-black/30">
      <div
        className="flex items-center gap-3 border-b border-border px-3 py-2.5 sm:px-4"
        aria-hidden="true"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </div>
        {host && (
          <div className="mx-auto max-w-[60%] truncate rounded-[5px] border border-border bg-bg px-3 py-0.5 font-mono text-[0.6875rem] text-muted">
            {host}
          </div>
        )}
      </div>
      {transitionName ? (
        <ViewTransition name={transitionName} share={MORPH} default="none">
          {shot}
        </ViewTransition>
      ) : (
        shot
      )}
    </figure>
  );
}
