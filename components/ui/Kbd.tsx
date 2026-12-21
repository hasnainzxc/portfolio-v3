import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

export type KbdProps = ComponentPropsWithoutRef<'kbd'>;

export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border border-border-strong bg-surface-2 px-1.5 font-mono text-xs text-muted',
        className,
      )}
      {...props}
    />
  );
}
