import Link from 'next/link';

import { projectTransitionName } from '@/lib/transitions';

import { LabThumb } from './LabList';
import { ProjectThumb } from './ProjectThumb';
import { StackChips } from './StackChips';
import type { ProjectSummary } from './summary';

/**
 * Numbered project rows (01, 02 … in large Instrument Serif italic) inside one solid card. ≥768px: two columns — text left,
 * cover thumbnail always visible on the right. <768px: cover stacked on top of the text.
 */
export function ProjectRows({
  projects,
  headingLevel = 3,
}: {
  projects: ProjectSummary[];
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as const;
  const pad = Math.max(2, String(projects.length).length);

  return (
    <ol className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {projects.map((p, i) => (
        <li key={p.slug}>
          <Link
            href={p.href}
            className="group flex flex-col gap-5 p-4 transition-colors duration-200 hover:bg-surface-2/60 sm:p-5 md:grid md:grid-cols-[minmax(0,1fr)_18rem] md:items-center md:gap-10 md:p-6 lg:grid-cols-[minmax(0,1fr)_20rem]"
          >
            {p.kind === 'lab' ? (
              <LabThumb
                p={p}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, calc(100vw - 72px)"
                className="md:order-2"
              />
            ) : (
              <ProjectThumb
                title={p.title}
                cover={p.cover}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, calc(100vw - 72px)"
                className="md:order-2"
                transitionName={projectTransitionName(p.slug)}
              />
            )}
            <div className="flex min-w-0 gap-4 md:gap-6">
              <span
                className="w-9 shrink-0 font-serif text-[2rem] leading-[0.9] text-[color-mix(in_srgb,var(--accent)_80%,var(--surface))] italic tabular-nums transition-colors duration-200 group-hover:text-accent md:w-16 md:text-[3rem]"
                aria-hidden="true"
              >
                {String(i + 1).padStart(pad, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <H className="flex items-baseline gap-2 text-lg font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent md:text-xl">
                  {p.title}
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </H>
                <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted md:text-[0.95rem]">
                  {p.pitch}
                </p>
                {(p.year || p.role) && (
                  <p className="mt-3 font-mono text-xs leading-5 text-muted">
                    {[p.year, p.role].filter(Boolean).join(' · ')}
                  </p>
                )}
                <StackChips stack={p.stack} className="mt-4" />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
