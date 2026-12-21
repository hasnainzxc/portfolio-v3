import { Button } from '@/components/ui/Button';
import type { Project } from '@/lib/content';

const order = [
  ['live', 'Live'],
  ['repo', 'Repo'],
  ['docs', 'Docs'],
  ['store', 'Store'],
] as const;

export function ProjectLinks({ links }: { links: Project['links'] }) {
  const present = order.filter(([k]) => links[k]);
  if (present.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {present.map(([k, label], i) => (
        <li key={k}>
          <Button href={links[k]!} external variant={i === 0 ? 'primary' : 'ghost'} size="sm">
            {label} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </li>
      ))}
    </ul>
  );
}
