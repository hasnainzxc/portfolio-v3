import { Section } from '@/components/ui/Section';
import { profile } from '@/content/profile';

import { Counter } from './Counter';

/** "By the numbers" strip. Renders nothing until the owner provides stats. */
export function Stats() {
  const stats = profile.stats;
  if (stats.length === 0) return null;
  return (
    <Section id="numbers" label="by the numbers" className="border-b border-border">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-2 bg-surface p-5 sm:p-6">
            <dt className="font-mono text-xs text-muted">{s.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
              <Counter value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
