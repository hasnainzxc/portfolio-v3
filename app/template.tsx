import { ViewTransition, type ReactNode } from 'react';

/**
 * Re-mounts on every navigation, so its <ViewTransition> exits (old page) and enters (new page):
 * a short root cross-fade. Header/footer live in the layout and stay put. Named project thumbnails
 * inside still pair up and morph. Unsupported browsers / reduced motion: an instant swap.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
