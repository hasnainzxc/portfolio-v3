import { Container } from '@/components/ui/Container';
import { techLabel, type TechId } from '@/content/tech';
import { getProjects } from '@/lib/content';

import { Ticker } from './Ticker';

/** Slow marquee of tech used across published projects (frontmatter stack ids only). */
export function StackTicker() {
  const ids = new Set<TechId>();
  for (const p of getProjects()) for (const g of p.stack) for (const id of g.items) ids.add(id);
  const items = [...ids].map((id) => techLabel(id));
  if (items.length === 0) return null;
  return (
    <section aria-label="Stack" className="border-y border-border bg-surface/40">
      <Container className="py-3 font-mono text-xs text-muted sm:text-sm">
        <Ticker items={items} />
      </Container>
    </section>
  );
}
