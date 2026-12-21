'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, type ReactNode } from 'react';

import { ExternalLink } from '@/components/ui/ExternalLink';
import { cn } from '@/lib/utils';

import { LabList } from './LabList';
import { ProjectRows } from './ProjectRows';
import { ProjectThumb } from './ProjectThumb';
import { StackChips } from './StackChips';
import { groupLabels, type ProjectSummary } from './summary';

const groupsOf = (projects: ProjectSummary[]) =>
  Object.keys(groupLabels).filter((g) => projects.some((p) => p.groups.includes(g)));

/** Reads `?stack=<group>` and filters. Wrap in <Suspense> (fallback: <WorkBrowserStatic>). */
export function WorkBrowser({ projects }: { projects: ProjectSummary[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const raw = params.get('stack');
  const active = raw && groupsOf(projects).includes(raw) ? raw : null;

  const setStack = useCallback(
    (g: string | null) => {
      const q = new URLSearchParams(params.toString());
      if (g) q.set('stack', g);
      else q.delete('stack');
      const s = q.toString();
      router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  return <WorkView projects={projects} active={active} onSelect={setStack} />;
}

/** Unfiltered prerender used as the Suspense fallback (identical layout, no layout shift). */
export function WorkBrowserStatic({ projects }: { projects: ProjectSummary[] }) {
  return <WorkView projects={projects} active={null} />;
}

function WorkView({
  projects,
  active,
  onSelect,
}: {
  projects: ProjectSummary[];
  active: string | null;
  onSelect?: (g: string | null) => void;
}) {
  const groups = groupsOf(projects);
  const setStack = onSelect ?? (() => {});
  const visible = active ? projects.filter((p) => p.groups.includes(active)) : projects;
  const caseStudies = visible.filter((p) => p.kind === 'case-study');
  const client = visible.filter((p) => p.kind === 'client');
  const lab = visible.filter((p) => p.kind === 'lab');

  return (
    <>
      <div role="group" aria-label="Filter by stack" className="flex flex-wrap gap-2">
        <FilterChip pressed={!active} onClick={() => setStack(null)}>
          all <span>{projects.length}</span>
        </FilterChip>
        {groups.map((g) => (
          <FilterChip
            key={g}
            pressed={active === g}
            onClick={() => setStack(active === g ? null : g)}
          >
            {groupLabels[g]?.toLowerCase()}{' '}
            <span>{projects.filter((p) => p.groups.includes(g)).length}</span>
          </FilterChip>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {active
          ? `Showing ${visible.length} projects using ${groupLabels[active]}`
          : `Showing all ${visible.length} projects`}
      </p>

      {visible.length === 0 && (
        <p className="mt-16 font-mono text-sm text-muted">No projects match this filter.</p>
      )}

      {caseStudies.length > 0 && (
        <Block label="case studies" count={caseStudies.length}>
          <ProjectRows projects={caseStudies} />
        </Block>
      )}

      {client.length > 0 && (
        <Block label="client work" count={client.length}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {client.map((p) => (
              <li key={p.slug} className="reveal">
                <ClientCard p={p} />
              </li>
            ))}
          </ul>
        </Block>
      )}

      {lab.length > 0 && (
        <Block label="lab" count={lab.length} note="side projects & experiments">
          <LabList projects={lab} />
        </Block>
      )}
    </>
  );
}

function FilterChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 font-mono text-xs transition-colors sm:min-h-9',
        pressed
          ? 'border-accent bg-accent text-accent-fg'
          : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
      )}
    >
      {children}
    </button>
  );
}

function Block({
  label,
  count,
  note,
  children,
}: {
  label: string;
  count: number;
  note?: string;
  children: ReactNode;
}) {
  const id = `work-${label.replace(/\s+/g, '-')}`;
  return (
    <section aria-labelledby={id} className="mt-16 md:mt-20">
      <h2 id={id} className="mb-6 flex items-baseline gap-3 eyebrow md:mb-8">
        <span>
          <span aria-hidden="true">{'// '}</span>
          {label}
        </span>
        <span>{String(count).padStart(2, '0')}</span>
        {note && <span className="hidden tracking-normal normal-case sm:inline">· {note}</span>}
      </h2>
      {children}
    </section>
  );
}

function ClientCard({ p }: { p: ProjectSummary }) {
  return (
    <article className="group relative flex h-full lift flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card hover:border-border-strong hover:shadow-card-hover">
      <div className="p-2 pb-0">
        <ProjectThumb
          title={p.title}
          cover={p.cover}
          sizes="(max-width: 640px) calc(100vw - 56px), (max-width: 1024px) 50vw, 360px"
          className="rounded-[0.6rem]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-fg">
          <Link
            href={p.href}
            className="-my-3 block py-3 group-hover:text-accent after:absolute after:inset-0"
          >
            {p.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.pitch}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <StackChips stack={p.stack} max={2} />
          {p.links.live && (
            <ExternalLink
              href={p.links.live}
              className="relative z-10 inline-flex min-h-11 min-w-11 items-center justify-end font-mono text-xs text-muted hover:text-accent"
            >
              live
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
