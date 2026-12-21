'use client';

import Image from 'next/image';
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
  cover?: string;
};

function List({ posts, tags, tag }: { posts: PostItem[]; tags: string[]; tag?: string }) {
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
  const [featured, ...rest] = shown;
  return (
    <>
      <div className="mt-8">
        <TagChips tags={tags} active={tag} />
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {tag ? `${shown.length} posts tagged ${tag}` : ''}
      </p>
      <div className="mt-12">
        {shown.length === 0 && (
          <p className="text-muted">
            No posts tagged “{tag}”.{' '}
            <Link href="/writing" className="underline">
              Show all
            </Link>
          </p>
        )}
        {featured && (
          <Link
            href={featured.permalink}
            data-testid="featured-post"
            className="group grid overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong motion-reduce:hover:translate-y-0 md:grid-cols-[1.15fr_1fr]"
          >
            <div className="relative aspect-[16/9] bg-surface-2 md:aspect-auto md:min-h-72">
              {featured.cover && (
                <Image
                  src={featured.cover}
                  alt=""
                  aria-hidden="true"
                  fill
                  priority
                  sizes="(min-width: 768px) 560px, calc(100vw - 40px)"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="eyebrow">{'// latest'}</p>
              <h2 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-balance group-hover:text-accent md:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 line-clamp-3 font-[family-name:var(--font-reading)] text-lg text-muted">
                {featured.summary}
              </p>
              <p className="mt-5 font-mono text-xs text-muted">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time> ·{' '}
                {featured.readingTime} min read
              </p>
            </div>
          </Link>
        )}
        {rest.length > 0 && (
          <ul className="mt-6 divide-y divide-border">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.permalink}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 py-7 sm:gap-8"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted">
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingTime} min read
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold tracking-tight group-hover:text-accent sm:text-[1.375rem]">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-prose font-[family-name:var(--font-reading)] text-muted">
                      {p.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 3).map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                  <div className="relative aspect-[4/3] w-24 overflow-hidden rounded-xl border border-border bg-surface-2 sm:aspect-[3/2] sm:w-48">
                    {p.cover && (
                      <Image
                        src={p.cover}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(min-width: 640px) 192px, 96px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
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
