import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { mdxComponents } from '@/components/mdx/components';
import type { MDXComponentsMap } from '@/components/mdx/MDXContent';

/** Cuts owner placeholders ("TODO(owner)…") out of text so they never reach visitors. */
function stripTodo(children: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  for (const child of Children.toArray(children)) {
    if (typeof child === 'string') {
      const i = child.indexOf('TODO');
      if (i === -1) out.push(child);
      else {
        const kept = child.slice(0, i).trimEnd();
        if (kept) out.push(kept);
        break; // everything after a TODO marker is owner notes
      }
    } else out.push(child);
  }
  return out;
}

function hasText(nodes: ReactNode[]): boolean {
  return nodes.some((n) =>
    typeof n === 'string' ? n.trim() !== '' : isValidElement(n) || typeof n === 'number',
  );
}

function P({ children, ...props }: ComponentPropsWithoutRef<'p'>) {
  const kept = stripTodo(children);
  if (!hasText(kept)) return null;
  return <p {...props}>{kept}</p>;
}

function Li({ children, ...props }: ComponentPropsWithoutRef<'li'>) {
  const kept = stripTodo(children);
  if (!hasText(kept)) return null;
  return <li {...props}>{kept}</li>;
}

/** D's MDX components + placeholder-stripping p/li for case-study bodies. */
export const caseStudyComponents: MDXComponentsMap = { ...mdxComponents, p: P, li: Li };
