'use client';

import { Kbd } from '@/components/ui/Kbd';
import { cn } from '@/lib/utils';

export const OPEN_COMMAND_MENU_EVENT = 'open-command-menu';

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_MENU_EVENT));
}

/** ⌘K hint button. The CommandMenu listens for `open-command-menu` on window. */
export function CommandMenuButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      className={cn(
        'inline-flex h-11 items-center gap-1 rounded-full px-2 text-muted transition-colors hover:bg-fg/5 hover:text-fg',
        className,
      )}
    >
      <span className="sr-only">Open command menu</span>
      <Kbd>⌘K</Kbd>
    </button>
  );
}
