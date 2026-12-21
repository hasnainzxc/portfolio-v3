import { Section } from '@/components/ui/Section';
import { now } from '@/content/now';
import { isPlaceholder } from '@/lib/content';

import { formatMonth } from './dates';

/** `// now · dec 2026` — what I'm on right now (content/now.ts). Placeholders are hidden. */
export function NowBlock() {
  const items = now.items.filter((i) => !isPlaceholder(i.value));
  if (items.length === 0) return null;
  const keyWidth = Math.max(...items.map((i) => i.key.length));
  return (
    <Section id="now" label={`now · ${formatMonth(now.updated).toLowerCase()}`}>
      <div className="rounded-card border border-border bg-surface px-5 py-5 shadow-card sm:px-6 md:px-8 md:py-6">
        <dl className="grid gap-2.5 font-mono text-sm leading-6">
          {items.map((i) => (
            <div key={i.key} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
              <dt className="shrink-0 text-muted" style={{ minWidth: `${keyWidth}ch` }}>
                {i.key}
                <span aria-hidden="true" className="sm:hidden">
                  {' '}
                  :
                </span>
              </dt>
              <span aria-hidden="true" className="hidden text-muted sm:inline">
                :
              </span>
              <dd className="min-w-0 text-fg">{i.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 border-t border-border pt-3 font-mono text-xs text-muted">
          updated <time dateTime={now.updated}>{formatMonth(now.updated)}</time>
        </p>
      </div>
    </Section>
  );
}
