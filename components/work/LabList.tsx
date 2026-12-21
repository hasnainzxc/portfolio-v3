import Image from 'next/image';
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
 * Lab thumbnail: the project's GitHub preview card (`cover`, 1200×630-ish → shown at 2:1 so the
 * whole card stays readable). Falls back to the designed initial tile when there's no cover.
 */
export function LabThumb({
  p,
  sizes,
  className,
}: {
  p: ProjectSummary;
  sizes: string;
  className?: string;
}) {
  if (!p.cover) return <LabTile p={p} className={className} />;
  return (
    <div
      className={cn(
        'relative aspect-[2/1] overflow-hidden rounded-xl border border-border bg-white transition-colors duration-200 group-hover:border-border-strong',
        className,
      )}
    >
      <Image
        src={p.cover}
        alt={`${p.title} — GitHub repository preview`}
        fill
        sizes={sizes}
        className="object-cover object-top transition-transform duration-500 ease-out-soft motion-safe:group-hover:scale-[1.02]"
      />
    </div>
  );
}

/**
 * Designed placeholder tile (no-cover fallback): paper surface, initial in Instrument Serif
 * italic, mono label.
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

/** /work "Lab" rows: GitHub preview thumbnail · title · pitch · meta. */
export function LabList({ projects }: { projects: ProjectSummary[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="group relative flex flex-col gap-4 p-4 transition-colors duration-200 hover:bg-surface-2/60 sm:p-5 md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:items-center md:gap-8 md:p-6"
        >
          <LabThumb p={p} sizes="(min-width: 768px) 272px, calc(100vw - 72px)" />
          <div className="min-w-0">
            <h3 className="flex items-baseline gap-2 text-lg font-semibold tracking-[-0.02em] text-fg">
              <Link
                href={p.href}
                className="inline-flex min-h-11 items-center transition-colors group-hover:text-accent after:absolute after:inset-0 after:content-[''] md:min-h-0"
              >
                {p.title}
              </Link>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
              >
                →
              </span>
            </h3>
            <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted">{p.pitch}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              <span>{labelOf(p)}</span>
              {p.links.repo && (
                <ExternalLink
                  href={p.links.repo}
                  className="relative z-10 min-h-11 min-w-11 text-fg md:min-h-0 md:min-w-0"
                >
                  repo
                </ExternalLink>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
