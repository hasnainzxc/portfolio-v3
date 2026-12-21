import { getProject, getProjects } from '@/lib/content';
import { OG_SIZE, renderOg } from '@/lib/og';

export const alt = 'Case study';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return renderOg({ title: p?.title ?? 'Work', kind: 'work' });
}
