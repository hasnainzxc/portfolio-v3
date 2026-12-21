import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MDXContent } from '@/components/mdx/MDXContent';
import { mdxComponents } from '@/components/mdx/components';
import { Chip, Container, ReadingProgress } from '@/components/ui';
import { AuthorCard, Avatar } from '@/components/writing/AuthorCard';
import { MorePosts } from '@/components/writing/MorePosts';
import { ShareButton } from '@/components/writing/ShareButton';
import { profile } from '@/content/profile';
import { getPost, getPosts } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { blogPostingJsonLd, JsonLd } from '@/lib/jsonld';
import { SITE_URL } from '@/lib/site';

type Params = { slug: string };
type TocItem = { title: string; url: string; items?: TocItem[] };

export function generateStaticParams(): Params[] {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: post.canonicalUrl ?? post.permalink },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
      url: post.permalink,
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary },
  };
}

function Toc({ items }: { items: TocItem[] }) {
  return (
    <ol className="space-y-2 text-sm">
      {items.map((i) => (
        <li key={i.url}>
          <a
            href={i.url}
            className="flex min-h-11 items-center text-muted transition-colors hover:text-fg md:block md:min-h-0 md:py-1"
          >
            {i.title}
          </a>
          {i.items && i.items.length > 0 && (
            <div className="mt-1 ml-3 border-l border-border pl-3">
              <Toc items={i.items} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const posts = getPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  const newer = idx > 0 ? posts[idx - 1] : undefined;
  const older = idx < posts.length - 1 ? posts[idx + 1] : undefined;
  const toc = post.toc as TocItem[];

  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);
  const url = `${SITE_URL}${post.permalink}`;

  return (
    <Container className="py-section md:py-section-lg">
      <ReadingProgress />
      <JsonLd data={blogPostingJsonLd(post)} />
      <p className="mx-auto mb-8 max-w-[680px] font-mono text-sm text-muted">
        <Link href="/writing" className="link-draw hover:text-fg">
          writing
        </Link>{' '}
        / {post.slug}
      </p>
      <header className="mx-auto max-w-[680px]">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <Link
              key={t}
              href={`/writing?tag=${encodeURIComponent(t)}`}
              className="inline-flex min-h-11 min-w-11 items-center [&>*]:w-full [&>*]:justify-center"
            >
              <Chip>{t}</Chip>
            </Link>
          ))}
        </div>
        <h1 className="mt-2 text-[2.25rem] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-fg sm:text-[2.75rem] md:text-[3.5rem]">
          {post.title}
        </h1>
        <p
          className="mt-5 text-xl leading-snug text-muted md:text-[1.375rem]"
          style={{ fontFamily: 'var(--font-reading), ui-serif, Georgia, serif' }}
        >
          {post.summary}
        </p>
        <div
          data-testid="byline"
          className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-4"
        >
          <div className="flex items-center gap-3">
            <Avatar size={44} />
            <div className="text-sm leading-tight">
              <p className="flex items-center gap-2">
                <span className="font-semibold">{profile.displayName}</span>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center link-draw text-accent"
                >
                  Follow
                </Link>
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min
                read
              </p>
            </div>
          </div>
          <ShareButton url={url} />
        </div>
      </header>

      {post.cover && (
        <figure className="relative mx-auto mt-10 aspect-[16/9] max-w-[1040px] overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-card">
          <Image
            src={post.cover}
            alt={`Cover image for ${post.title}`}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1120px) 1040px, calc(100vw - 40px)"
            className="object-cover"
          />
        </figure>
      )}

      <div className="relative mx-auto mt-12 max-w-[680px]">
        {toc.length > 0 && (
          <>
            <details className="mb-8 rounded-card border border-border bg-surface p-4 xl:hidden">
              <summary className="flex min-h-11 cursor-pointer items-center font-mono text-sm">
                On this page
              </summary>
              <nav aria-label="Table of contents" className="mt-2">
                <Toc items={toc} />
              </nav>
            </details>
            <aside className="absolute top-0 right-full bottom-0 mr-6 hidden w-44 xl:block">
              <nav aria-label="Table of contents" className="sticky top-24">
                <p className="mb-3 eyebrow">{'// on this page'}</p>
                <Toc items={toc} />
              </nav>
            </aside>
          </>
        )}
        <article className="prose-site prose-reading">
          <MDXContent code={post.body} components={mdxComponents} />
        </article>
        {post.canonicalUrl && (
          <p className="mt-10 text-sm text-muted">
            Originally published at{' '}
            <a href={post.canonicalUrl} className="underline" rel="canonical noopener noreferrer">
              {new URL(post.canonicalUrl).hostname}
            </a>
            .
          </p>
        )}
      </div>

      <div className="mx-auto mt-16 max-w-[680px]">
        <AuthorCard />
      </div>

      <MorePosts posts={more} />

      <nav
        aria-label="More posts"
        className="mx-auto mt-12 grid max-w-[1040px] gap-4 sm:grid-cols-2"
      >
        {older ? (
          <Link
            href={older.permalink}
            className="rounded-card border border-border p-4 hover:border-border-strong hover:bg-surface-2"
          >
            <span className="font-mono text-xs text-muted">← older</span>
            <span className="mt-1 block font-medium">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link
            href={newer.permalink}
            className="rounded-card border border-border p-4 text-right hover:border-border-strong hover:bg-surface-2"
          >
            <span className="font-mono text-xs text-muted">newer →</span>
            <span className="mt-1 block font-medium">{newer.title}</span>
          </Link>
        )}
      </nav>
    </Container>
  );
}
