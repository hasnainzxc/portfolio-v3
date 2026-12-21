import { Chip } from '@/components/ui/Chip';
import { cn } from '@/lib/utils';

/** Up to `max` stack chips plus a "+N" overflow chip. */
export function StackChips({
  stack,
  max = 3,
  className,
}: {
  stack: string[];
  max?: number;
  className?: string;
}) {
  if (stack.length === 0) return null;
  const shown = stack.slice(0, max);
  const rest = stack.length - shown.length;
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)} aria-label="Stack">
      {shown.map((s) => (
        <li key={s}>
          <Chip>{s}</Chip>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Chip>
            <span aria-hidden="true">+{rest}</span>
            <span className="sr-only">and {rest} more</span>
          </Chip>
        </li>
      )}
    </ul>
  );
}
