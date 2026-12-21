import Link from 'next/link';

import { Section } from '@/components/ui/Section';
import { getPosts } from '@/lib/content';

import { formatDate } from './dates';
import { MoreLink } from './SelectedWork';

export function LatestWriting() {
  const posts = getPosts().slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <Section id="writing" label="writing" action={<MoreLink href="/writing">All posts</MoreLink>}>
      <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={p.permalink}
              className="group flex flex-col gap-1.5 px-5 py-5 transition-colors hover:bg-surface-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6 md:px-8"
            >
              <h3 className="text-base font-medium text-fg transition-colors group-hover:text-accent md:text-lg">
                {p.title}
              </h3>
              <p className="shrink-0 font-mono text-xs text-muted">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span aria-hidden="true"> · </span>
                {p.readingTime} min read
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
