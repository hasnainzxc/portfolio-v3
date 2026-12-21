import { cn } from '@/lib/utils';

/**
 * Decorative copy icon that morphs into a check mark when `copied` (SVG path swap: the copy
 * squares shrink out, the tick draws in). Pair it with a polite live region for the announcement.
 */
export function CopyCheckIcon({ copied, className }: { copied: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      data-copied={copied}
      className={cn('copy-check size-4 shrink-0', className)}
    >
      <path className="cc-copy" d="M9 9h10v10H9z" />
      <path className="cc-copy" d="M5 15V5h10" />
      <path className="cc-check" pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
