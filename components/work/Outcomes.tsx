import type { Project } from '@/lib/content';

/** "From X → Y" list. Renders nothing when empty. */
export function Outcomes({ outcomes }: { outcomes: Project['outcomes'] }) {
  const list = outcomes.filter((o) => !o.from.includes('TODO') && !o.to.includes('TODO'));
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="outcomes-label" className="mt-16 first:mt-0">
      <h2 id="outcomes-label" className="mb-6 eyebrow">
        <span aria-hidden="true">{'// '}</span>outcomes
      </h2>
      <ul className="grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2">
        {list.map((o) => (
          <li key={`${o.from}-${o.to}`} className="reveal bg-surface p-5">
            <p className="font-mono text-xs text-muted">from</p>
            <p className="mt-1 text-muted line-through decoration-border-strong">{o.from}</p>
            <p className="mt-3 font-mono text-xs text-accent">
              <span aria-hidden="true">→ </span>to
            </p>
            <p className="mt-1 font-medium text-fg">{o.to}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
