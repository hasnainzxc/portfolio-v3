import { cn } from '@/lib/utils';

export type StatusDotProps = {
  /** Pulses (accent) when true; static muted dot when false. Pulse is disabled under reduced motion. */
  available?: boolean;
  /** Accessible label; omit when adjacent text already conveys the status. */
  label?: string;
  className?: string;
};

export function StatusDot({ available = true, label, className }: StatusDotProps) {
  return (
    <span
      className={cn('relative inline-flex size-2 shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {available && (
        <span className="absolute inset-0 animate-pulse-dot rounded-full bg-accent motion-reduce:hidden" />
      )}
      <span
        className={cn(
          'relative inline-flex size-2 rounded-full',
          available ? 'bg-accent' : 'bg-muted',
        )}
      />
    </span>
  );
}
