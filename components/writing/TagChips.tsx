import Link from 'next/link';

import { cn } from '@/lib/utils';

export function TagChips({ tags, active }: { tags: string[]; active?: string }) {
  const base =
    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3.5 font-mono text-xs transition-colors';
  return (
    <nav aria-label="Filter posts by tag">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href="/writing"
            aria-current={!active ? 'true' : undefined}
            className={cn(
              base,
              !active
                ? 'border-accent bg-accent text-accent-fg'
                : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
            )}
          >
            all
          </Link>
        </li>
        {tags.map((t) => (
          <li key={t}>
            <Link
              href={`/writing?tag=${encodeURIComponent(t)}`}
              aria-current={active === t ? 'true' : undefined}
              className={cn(
                base,
                active === t
                  ? 'border-accent bg-accent text-accent-fg'
                  : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
              )}
            >
              {t}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
