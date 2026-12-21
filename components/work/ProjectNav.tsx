import Link from 'next/link';

import type { Project } from '@/lib/content';

export function ProjectNav({ prev, next }: { prev?: Project; next?: Project }) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="More projects"
      className="mt-20 grid gap-px overflow-hidden rounded-card border border-border bg-border shadow-card sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.permalink}
          className="group bg-surface p-5 transition-colors hover:bg-surface-2 sm:p-6"
        >
          <span className="font-mono text-xs text-muted">
            <span aria-hidden="true">← </span>previous
          </span>
          <span className="mt-1.5 block font-semibold text-fg group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span className="hidden bg-surface sm:block" />
      )}
      {next && (
        <Link
          href={next.permalink}
          className="group bg-surface p-5 text-right transition-colors hover:bg-surface-2 sm:p-6"
        >
          <span className="font-mono text-xs text-muted">
            next<span aria-hidden="true"> →</span>
          </span>
          <span className="mt-1.5 block font-semibold text-fg group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
