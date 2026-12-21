/**
 * 2px accent hairline at the top of the viewport that fills as the page scrolls.
 * Pure CSS scroll-driven animation (`animation-timeline: scroll()`); hidden where unsupported
 * and under reduced motion (see `.reading-progress` in globals.css). Decorative.
 */
export function ReadingProgress() {
  return <div aria-hidden="true" className="reading-progress" />;
}
