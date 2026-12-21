/**
 * View Transition names shared between pages (React <ViewTransition name>).
 * The same name on the project-row thumbnail and the case-study hero makes the browser morph one into
 * the other on navigation. Names must be unique per page — use only on ProjectRows thumbs + the hero.
 */
export const projectTransitionName = (slug: string) => `project-${slug}`;

/** CSS class (see app/globals.css `.morph`) for shared-element pairs. */
export const MORPH = 'morph';
