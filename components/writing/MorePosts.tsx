import Image from 'next/image';
import Link from 'next/link';

import { formatDate } from '@/lib/format';
import type { Post } from '@/lib/content';
import { profile } from '@/content/profile';

export function MorePosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="more-posts" className="mx-auto mt-16 max-w-[1040px]">
      <h2 id="more-posts" className="mb-6 text-xl font-bold tracking-tight">
        More from {profile.displayName}
      </h2>
      <ul className="grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={p.permalink}
              className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[16/9] bg-surface-2">
                {p.cover && (
                  <Image
                    src={p.cover}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 768px) 340px, calc(100vw - 40px)"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg leading-snug font-bold tracking-tight group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-auto pt-3 font-mono text-xs text-muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingTime} min read
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
