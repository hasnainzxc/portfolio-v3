import Link from 'next/link';

import { ExternalLink } from '@/components/ui/ExternalLink';
import { cn } from '@/lib/utils';

import { statusLabels, type ProjectSummary } from './summary';

/** First letter/digit of the title (skips symbols). */
const initialOf = (title: string) => /[\p{L}\p{N}]/u.exec(title)?.[0] ?? '·';

/** Mono label: primary tech if listed, else kind · status (only facts from frontmatter). */
const labelOf = (p: ProjectSummary) =>
  [p.stack[0]?.toLowerCase() ?? p.kind, statusLabels[p.status].toLowerCase()].join(' · ');

/**
 * Designed placeholder tile for lab projects (their only "covers" are GitHub OG cards, which are
 * unreadable at thumbnail size): paper surface, initial in Instrument Serif italic, mono label.
 */
export function LabTile({
  p,
  size = 'md',
  className,
}: {
  p: ProjectSummary;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-2 transition-colors duration-200 group-hover:border-border-strong',
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-strong)_1px,transparent_1.2px)] [mask-image:linear-gradient(135deg,transparent_35%,#000)] bg-[size:12px_12px] opacity-60" />
      <span
        className={cn(
          'absolute font-serif leading-none text-accent italic transition-transform duration-500 ease-out-soft motion-safe:group-hover:-translate-y-0.5',
          size === 'sm' ? 'top-1.5 left-2.5 text-[2rem]' : 'top-4 left-5 text-[4.5rem]',
        )}
      >
        {initialOf(p.title)}
      </span>
      <span
        className={cn(
          'absolute font-mono text-muted',
          size === 'sm'
            ? 'right-2 bottom-1.5 text-[0.5625rem]'
            : 'right-4 bottom-3 text-[0.6875rem]',
        )}
      >
        {size === 'sm' ? p.kind : labelOf(p)}
      </span>
    </div>
  );
}

/** /work "Lab" rows: placeholder tile · title · pitch · meta. */
export function LabList({ projects }: { projects: ProjectSummary[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-2 px-4 py-4 sm:px-6 md:grid-cols-[6.5rem_14rem_minmax(0,1fr)_auto] md:items-center md:gap-x-8"
        >
          <LabTile p={p} size="sm" className="row-span-3 rounded-lg md:row-span-1" />
          <h3 className="font-semibold text-fg">
            <Link
              href={p.href}
              className="-my-3 block py-3 hover:text-accent md:my-0 md:inline md:py-0"
            >
              {p.title}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-muted">{p.pitch}</p>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span>{labelOf(p)}</span>
            {p.links.repo && (
              <ExternalLink
                href={p.links.repo}
                className="min-h-11 min-w-11 text-fg md:min-h-0 md:min-w-0"
              >
                repo
              </ExternalLink>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
