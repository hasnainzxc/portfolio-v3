import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

/** Serialisable logo (safe to pass from server to client components). */
export type LogoData = {
  id: string;
  label: string;
  /** simple-icons SVG path (24×24 viewBox). */
  path?: string;
  /** Brand colour, 6-digit hex without '#'. */
  hex?: string;
  /** Monogram text for brands without an icon. */
  mono?: string;
};

/** Strip a content/logos.ts entry down to what the renderer needs. */
export function toLogoData(l: {
  id: string;
  label: string;
  icon?: { path: string; hex: string };
  mono?: string;
}): LogoData {
  return {
    id: l.id,
    label: l.label,
    ...(l.icon ? { path: l.icon.path, hex: l.icon.hex } : {}),
    ...(l.mono ? { mono: l.mono } : {}),
  };
}

/** Relative luminance (0–1) of a 6-digit hex. */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Brand logo in `currentColor` (ink/muted at rest). Inside a `group`, hovering the group shows the
 * brand colour (near-black brands fall back to ink in dark mode so they never disappear).
 * Decorative: the caller provides the accessible name. Monogram tile when there's no icon.
 */
export function TechLogo({
  logo,
  className,
  monoClassName,
  brandOnHover = true,
}: {
  logo: LogoData;
  /** Sizing via height classes, e.g. `h-7`. */
  className?: string;
  /** Extra classes for the monogram tile only (e.g. bigger text / padding). */
  monoClassName?: string;
  brandOnHover?: boolean;
}) {
  const style = logo.hex
    ? ({
        '--brand': `#${logo.hex}`,
        '--brand-dark': luminance(logo.hex) < 0.06 ? 'var(--fg)' : `#${logo.hex}`,
      } as CSSProperties)
    : undefined;
  const hover =
    brandOnHover &&
    'transition-colors duration-200 group-hover:text-(--brand) dark:group-hover:text-(--brand-dark)';

  if (!logo.path) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex items-center justify-center rounded-md border border-current/40 px-1.5 font-mono text-[10px] leading-none font-bold tracking-tight whitespace-nowrap',
          className,
          monoClassName,
        )}
      >
        {logo.mono ?? logo.label}
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={cn('aspect-square w-auto shrink-0', hover, className)}
    >
      <path d={logo.path} />
    </svg>
  );
}
