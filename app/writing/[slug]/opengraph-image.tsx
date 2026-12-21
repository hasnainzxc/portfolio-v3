import { getPost, getPosts } from '@/lib/content';
import { OG_SIZE, renderOg } from '@/lib/og';

export const alt = 'Blog post';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return renderOg({ title: p?.title ?? 'Writing', kind: 'writing' });
}
