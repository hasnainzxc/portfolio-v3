'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import { Chip } from '@/components/ui';
import { formatDate } from '@/lib/format';

import { TagChips } from './TagChips';

export type PostItem = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime: number;
  permalink: string;
};

function List({ posts, tags, tag }: { posts: PostItem[]; tags: string[]; tag?: string }) {
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
  const years = [...new Set(shown.map((p) => p.date.slice(0, 4)))];
  return (
    <>
      <div className="mt-8">
        <TagChips tags={tags} active={tag} />
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {tag ? `${shown.length} posts tagged ${tag}` : ''}
      </p>
      <div className="mt-12 space-y-12">
        {shown.length === 0 && (
          <p className="text-muted">
            No posts tagged “{tag}”.{' '}
            <Link href="/writing" className="underline">
              Show all
            </Link>
          </p>
        )}
        {years.map((year) => (
          <section key={year} aria-labelledby={`y-${year}`}>
            <h2 id={`y-${year}`} className="mb-4 eyebrow">
              {year}
            </h2>
            <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
              {shown
                .filter((p) => p.date.startsWith(year))
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={p.permalink}
                      className="group block px-5 py-5 transition-colors hover:bg-surface-2 sm:px-6"
                    >
                      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                        <h3 className="text-lg font-semibold tracking-tight group-hover:text-accent">
                          {p.title}
                        </h3>
                        <p className="shrink-0 font-mono text-xs text-muted">
                          <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingTime} min
                        </p>
                      </div>
                      <p className="mt-2 line-clamp-2 max-w-prose text-sm text-muted">
                        {p.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function Filtered(props: { posts: PostItem[]; tags: string[] }) {
  const tag = useSearchParams().get('tag') ?? undefined;
  return <List {...props} tag={tag} />;
}

export function WritingBrowser(props: { posts: PostItem[]; tags: string[] }) {
  return (
    <Suspense fallback={<List {...props} />}>
      <Filtered {...props} />
    </Suspense>
  );
}
