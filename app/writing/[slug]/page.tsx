import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MDXContent } from '@/components/mdx/MDXContent';
import { mdxComponents } from '@/components/mdx/components';
import { Chip, Container, Heading, ReadingProgress } from '@/components/ui';
import { getPost, getPosts } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { blogPostingJsonLd, JsonLd } from '@/lib/jsonld';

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

  return (
    <Container className="py-section md:py-section-lg">
      <ReadingProgress />
      <JsonLd data={blogPostingJsonLd(post)} />
      <p className="mb-6 font-mono text-sm text-muted">
        <Link href="/writing" className="link-draw hover:text-fg">
          writing
        </Link>{' '}
        / {post.slug}
      </p>
      <header className="max-w-3xl">
        <Heading level={1} size="xl">
          {post.title}
        </Heading>
        <p className="mt-4 font-mono text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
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
      </header>

      {post.cover && (
        <div className="relative mt-10 aspect-[16/9] max-w-2xl overflow-hidden rounded-card border border-border bg-surface-2 shadow-card">
          <Image
            src={post.cover}
            alt={`Cover image for ${post.title}`}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 768px) 672px, calc(100vw - 40px)"
            className="object-cover"
          />
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <div className="min-w-0">
          {toc.length > 0 && (
            <details className="mb-8 rounded-card border border-border bg-surface p-4 lg:hidden">
              <summary className="flex min-h-11 cursor-pointer items-center font-mono text-sm">
                On this page
              </summary>
              <nav aria-label="Table of contents" className="mt-2">
                <Toc items={toc} />
              </nav>
            </details>
          )}
          <article className="prose-site">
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
        {toc.length > 0 && (
          <aside className="hidden lg:block">
            <nav aria-label="Table of contents" className="sticky top-24">
              <p className="mb-3 eyebrow">{'// on this page'}</p>
              <Toc items={toc} />
            </nav>
          </aside>
        )}
      </div>

      <nav aria-label="More posts" className="mt-16 grid max-w-3xl gap-4 sm:grid-cols-2">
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
