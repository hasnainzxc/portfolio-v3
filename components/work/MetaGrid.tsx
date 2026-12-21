import type { ReactNode } from 'react';

import { StatusDot } from '@/components/ui/StatusDot';
import { isPlaceholder, type Project } from '@/lib/content';

import { statusLabels } from './summary';

/** Year · Role · Team · Status — placeholder fields are dropped. */
export function MetaGrid({
  project,
  layout = 'row',
}: {
  project: Project;
  /** `row`: 2/4-column strip. `stack`: one column, for the sticky case-study sidebar. */
  layout?: 'row' | 'stack';
}) {
  const items: { label: string; value: ReactNode }[] = [];
  if (!isPlaceholder(project.year)) items.push({ label: 'Year', value: project.year });
  if (!isPlaceholder(project.role)) items.push({ label: 'Role', value: project.role });
  if (!isPlaceholder(project.team)) items.push({ label: 'Team', value: project.team });
  items.push({
    label: 'Status',
    value: (
      <span className="inline-flex items-center gap-2">
        <StatusDot available={project.status === 'live'} />
        {statusLabels[project.status]}
      </span>
    ),
  });
  return (
    <dl
      className={
        layout === 'stack'
          ? 'grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-5 lg:grid-cols-1'
          : 'grid grid-cols-2 gap-x-6 gap-y-6 border-y border-border py-6 md:grid-cols-4'
      }
    >
      {items.map((it) => (
        <div key={it.label} className="min-w-0">
          <dt className="font-mono text-xs text-muted">{it.label.toLowerCase()}</dt>
          <dd className="mt-1.5 text-sm text-fg">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
