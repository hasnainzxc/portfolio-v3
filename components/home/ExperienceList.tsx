import { Section } from '@/components/ui/Section';
import { experience } from '@/content/experience';
import { isPlaceholder } from '@/lib/content';

import { formatDuration, formatMonth } from './dates';
import { MoreLink } from './SelectedWork';

/** Compact reverse-chron experience; full timeline lives on /about. */
export function ExperienceList() {
  if (experience.length === 0) return null;
  return (
    <Section
      id="experience"
      label="experience"
      action={<MoreLink href="/about">Full story</MoreLink>}
    >
      <ol className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
        {experience.map((e) => {
          const bullets = e.bullets.filter((b) => !b.includes('TODO')).slice(0, 2);
          return (
            <li
              key={`${e.company}-${e.start}`}
              className="grid gap-3 px-5 py-6 sm:px-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:px-8 md:py-7"
            >
              <p className="font-mono text-xs leading-6 text-muted">
                <time dateTime={e.start}>{formatMonth(e.start)}</time>
                {' — '}
                {e.end ? <time dateTime={e.end}>{formatMonth(e.end)}</time> : 'now'}
                <br />
                <span className="text-muted">{formatDuration(e.start, e.end)}</span>
              </p>
              <div>
                <h3 className="text-base font-semibold text-fg md:text-lg">
                  {e.role}
                  <span className="font-normal text-muted"> · {e.company}</span>
                </h3>
                {!isPlaceholder(e.location) && (
                  <p className="mt-0.5 font-mono text-xs text-muted">{e.location}</p>
                )}
                {bullets.length > 0 && (
                  <ul className="mt-3 grid max-w-[68ch] gap-1.5 text-sm leading-relaxed text-muted">
                    {bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[0.6em] h-px w-2.5 shrink-0 bg-border-strong"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
