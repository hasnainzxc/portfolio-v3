import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { now, type NowProject, type NowStatus } from '@/content/now';
import { isPlaceholder } from '@/lib/content';
import { cn } from '@/lib/utils';

import { formatMonth } from './dates';

const statusText: Record<NowStatus, string> = {
  building: 'building',
  shipping: 'shipping',
  submitted: 'submitted · awaiting review',
  researching: 'researching',
};
/** Live work pulses in accent; waiting/thinking states get a steady dot. */
const pulsing: Record<NowStatus, boolean> = {
  building: true,
  shipping: true,
  submitted: false,
  researching: false,
};

function StatusPill({ status }: { status: NowStatus }) {
  const live = pulsing[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-xs leading-none',
        live
          ? 'border-transparent bg-accent-soft text-accent'
          : 'border-border bg-surface-2 text-fg',
      )}
    >
      <span aria-hidden="true" className="relative inline-flex size-2 shrink-0">
        {live && (
          <span className="absolute inset-0 animate-pulse-dot rounded-full bg-accent motion-reduce:hidden" />
        )}
        <span
          className={cn('relative inline-flex size-2 rounded-full', live ? 'bg-accent' : 'bg-fg')}
        />
      </span>
      <span>
        <span className="sr-only">Status: </span>
        {statusText[status]}
      </span>
    </span>
  );
}

function NowCard({ p, index, pad }: { p: NowProject; index: number; pad: number }) {
  const blurb = isPlaceholder(p.blurb) ? null : p.blurb;
  const tags = (p.tags ?? []).filter((t) => !isPlaceholder(t));
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:border-border-strong hover:shadow-card-hover motion-safe:hover:-translate-y-1 md:p-8">
      {/* terracotta top rule + faint accent tint */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-accent-soft to-transparent"
      />
      <div className="relative flex items-start justify-between gap-4">
        <StatusPill status={p.status} />
        <span
          aria-hidden="true"
          className="-mt-1 font-serif text-[2.5rem] leading-none text-[color-mix(in_srgb,var(--accent)_70%,var(--surface))] italic tabular-nums transition-colors duration-200 group-hover:text-accent"
        >
          {String(index + 1).padStart(pad, '0')}
        </span>
      </div>
      <h3 className="relative mt-6 text-[1.75rem] leading-[1.1] font-bold tracking-[-0.03em] text-balance text-fg md:text-[2rem]">
        {p.name}
      </h3>
      {blurb && <p className="relative mt-3 max-w-[48ch] leading-relaxed text-muted">{blurb}</p>}
      {(tags.length > 0 || p.href) && (
        <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-6">
          {tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {p.href && (
            <Button href={p.href} variant="link" size="sm" className="ml-auto">
              open <span aria-hidden="true">→</span>
              <span className="sr-only">{p.name}</span>
            </Button>
          )}
        </div>
      )}
    </li>
  );
}

/**
 * Featured "Now" section (content/now.ts): hero-style heading, one large card per project with a
 * live status pill, then a compact mono key : value strip. Placeholders are hidden.
 */
export function NowBlock() {
  const projects = now.projects.filter((p) => !isPlaceholder(p.name));
  const items = now.items.filter((i) => !isPlaceholder(i.value));
  if (projects.length === 0 && items.length === 0) return null;
  const pad = Math.max(2, String(projects.length).length);
  return (
    <Section id="now" label={`now · ${formatMonth(now.updated).toLowerCase()}`}>
      <p className="max-w-[20ch] text-[clamp(2rem,3.2vw+1rem,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-fg">
        What I&apos;m{' '}
        <em className="font-serif text-[1.08em] leading-[0.9] font-normal tracking-[-0.01em] text-accent italic">
          working on
        </em>{' '}
        right now.
      </p>
      {projects.length > 0 && (
        <ul className={cn('mt-10 grid gap-4 md:gap-6', projects.length > 1 && 'md:grid-cols-2')}>
          {projects.map((p, i) => (
            <NowCard key={p.name} p={p} index={i} pad={pad} />
          ))}
        </ul>
      )}
      <dl className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-xs leading-5 sm:text-sm">
        {items.map((i) => (
          <div key={i.key} className="flex gap-2">
            <dt className="text-muted">{i.key}</dt>
            <span aria-hidden="true" className="text-muted">
              :
            </span>
            <dd className="text-fg">{i.value}</dd>
          </div>
        ))}
        <div className="flex gap-2 sm:ml-auto">
          <dt className="text-muted">updated</dt>
          <span aria-hidden="true" className="text-muted">
            :
          </span>
          <dd className="text-fg">
            <time dateTime={now.updated}>{formatMonth(now.updated).toLowerCase()}</time>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
