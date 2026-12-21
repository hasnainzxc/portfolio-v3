import type { Metadata } from 'next';

import { Container, Heading } from '@/components/ui';
import { WritingBrowser } from '@/components/writing/WritingBrowser';
import { getPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Essays and notes on security, AI, blockchain and the web.',
  alternates: { canonical: '/writing' },
};

export default function WritingPage() {
  const posts = getPosts().map(
    ({ slug, title, date, summary, tags, readingTime, permalink, cover }) => ({
      slug,
      title,
      date,
      summary,
      tags,
      readingTime,
      permalink,
      cover,
    }),
  );
  const tags = [...new Set(posts.flatMap((p) => p.tags))].sort();

  return (
    <Container className="py-section md:py-section-lg">
      <p className="mb-4 eyebrow">{'// writing'}</p>
      <Heading level={1} size="xl">
        Writing
      </Heading>
      <p className="mt-4 max-w-prose text-muted">Notes on security, AI and the web.</p>
      <WritingBrowser posts={posts} tags={tags} />
    </Container>
  );
}
