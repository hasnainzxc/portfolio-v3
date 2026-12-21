import type { ReactNode } from 'react';

/**
 * Hand-drawn strike-through over a word. Decorative only (aria-hidden SVG); the word stays
 * real text. Draws in once on load; static under reduced motion (see .scribble in globals.css).
 */
export function Scribble({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className="scribble pointer-events-none absolute top-[38%] left-[-4%] h-[0.42em] w-[108%] overflow-visible text-accent"
      >
        <path pathLength={1} d="M4 24 C 30 14, 58 30, 86 19 S 140 12, 162 22 S 190 26, 197 15" />
        <path
          pathLength={1}
          className="scribble-2"
          d="M8 30 C 40 20, 70 33, 104 24 S 158 17, 194 27"
        />
      </svg>
    </span>
  );
}
