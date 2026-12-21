import { StatusDot } from '@/components/ui/StatusDot';
import { profile } from '@/content/profile';
import { cn } from '@/lib/utils';

import { Pipeline } from './pipeline/Pipeline';

/**
 * Hero right column: one glass frame holding the live pipeline diagram, with the status merged
 * underneath as a compact strip (availability + mono `key : value` rows).
 */
export function StatusBlock({ className }: { className?: string }) {
  const rows = profile.status.filter((r) => r.key !== 'role');
  const keyWidth = Math.max(...rows.map((r) => r.key.length));
  return (
    <div className={cn('glass rounded-3xl p-1.5', className)}>
      <div className="flex items-center gap-1.5 px-3.5 pt-2.5 pb-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="ml-2 font-mono text-xs text-muted">~/hasnain/pipeline</span>
      </div>
      <div className="rounded-[1.125rem] border border-border bg-surface">
        <Pipeline className="px-3 pt-5 pb-3 sm:px-4" />
        <div className="border-t border-border px-4 py-3.5 sm:px-5">
          <p className="flex gap-2.5 text-sm leading-6 font-medium text-fg">
            <span className="flex h-6 shrink-0 items-center">
              <StatusDot available={profile.available} />
            </span>
            <span>{profile.available ? profile.availability : 'not taking new work'}</span>
          </p>
          <dl className="mt-2 grid gap-1 font-mono text-xs leading-5">
            {rows.map((r) => (
              <div key={r.key} className="flex gap-2">
                <dt className="shrink-0 text-muted" style={{ width: `${keyWidth}ch` }}>
                  {r.key}
                </dt>
                <span aria-hidden="true" className="text-muted">
                  :
                </span>
                <dd className="min-w-0 text-fg">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
