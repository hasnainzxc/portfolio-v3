import { Chip } from '@/components/ui/Chip';
import { techLabel } from '@/content/tech';
import type { Project } from '@/lib/content';
import { cn } from '@/lib/utils';

import { groupLabels } from './summary';

export function StackGroups({
  stack,
  compact = false,
  id = 'stack-label',
  className,
}: {
  stack: Project['stack'];
  /** Sidebar variant: label above chips, tighter spacing. */
  compact?: boolean;
  /** Heading id — must be unique if rendered twice on a page. */
  id?: string;
  className?: string;
}) {
  const groups = stack.filter((g) => g.items.length > 0);
  if (groups.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cn(compact ? 'mt-8' : 'mt-16', className)}>
      <h2 id={id} className={cn('eyebrow', compact ? 'mb-3' : 'mb-6')}>
        <span aria-hidden="true">{'// '}</span>stack
      </h2>
      <dl className="border-t border-border">
        {groups.map((g) => (
          <div
            key={g.group}
            className={cn(
              'reveal grid border-b border-border',
              compact
                ? 'gap-2 py-3'
                : 'gap-3 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline',
            )}
          >
            <dt className="font-mono text-xs text-muted">{groupLabels[g.group] ?? g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((id) => (
                  <li key={id}>
                    <Chip>{techLabel(id)}</Chip>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
