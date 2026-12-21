import { TechLogo, toLogoData } from '@/components/ui/TechLogo';
import { logoGroups, logos } from '@/content/logos';
import { cn } from '@/lib/utils';

/**
 * Grouped logo grid (content/logos.ts). AI & LLM first and larger (full width, bigger tiles);
 * the rest sit two groups per row on desktop. Tiles rise in on scroll (.reveal, reduced-motion safe).
 */
export function Toolbelt() {
  const groups = logoGroups
    .map((g) => ({ ...g, items: logos.filter((l) => l.group === g.id).map(toLogoData) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2">
      {groups.map((g, gi) => {
        const big = gi === 0;
        return (
          <section
            key={g.id}
            aria-labelledby={`tool-${g.id}`}
            className={cn(big && 'lg:col-span-2')}
          >
            <h3
              id={`tool-${g.id}`}
              className="flex items-baseline gap-3 font-mono text-xs tracking-[0.08em] text-muted uppercase"
            >
              <span>
                <span aria-hidden="true">{'// '}</span>
                {g.label}
              </span>
              <span aria-hidden="true" className="h-px flex-1 translate-y-[-0.25em] bg-border" />
              <span className="text-accent tabular-nums">
                {String(g.items.length).padStart(2, '0')}
                <span className="sr-only"> tools</span>
              </span>
            </h3>
            <ul
              className={cn(
                'mt-4 grid gap-3',
                big ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7' : 'grid-cols-3 sm:grid-cols-5',
              )}
            >
              {g.items.map((l) => (
                <li key={l.id} className="reveal">
                  <div
                    className={cn(
                      'group flex h-full flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface text-fg shadow-card transition-[transform,border-color,box-shadow] duration-200 ease-out-soft hover:border-border-strong hover:shadow-card-hover motion-safe:hover:-translate-y-0.5',
                      big ? 'px-3 pt-7 pb-5' : 'px-2 pt-5 pb-4',
                    )}
                  >
                    <TechLogo
                      logo={l}
                      className={big ? 'h-14' : 'h-10'}
                      monoClassName={
                        big ? 'rounded-lg px-3 text-sm' : 'rounded-lg px-2 text-[0.6875rem]'
                      }
                    />
                    <span className="text-center font-mono text-xs leading-tight text-muted transition-colors group-hover:text-fg">
                      {l.label}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
