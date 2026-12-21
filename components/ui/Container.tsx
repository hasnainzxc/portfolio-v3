import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/utils';

export type ContainerProps = { as?: ElementType; className?: string } & Omit<
  ComponentPropsWithoutRef<'div'>,
  'className'
>;

/** Max 1120px, 20px side padding mobile / 32px desktop. */
export function Container({ as: Comp = 'div', className, ...props }: ContainerProps) {
  return <Comp className={cn('mx-auto w-full max-w-site px-5 md:px-8', className)} {...props} />;
}
