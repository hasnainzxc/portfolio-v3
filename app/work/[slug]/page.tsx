import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MDXContent } from '@/components/mdx/MDXContent';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { BrowserFrame } from '@/components/work/BrowserFrame';
import { caseStudyComponents } from '@/components/work/caseStudyMdx';
import { Gallery } from '@/components/work/Gallery';
import { MetaGrid } from '@/components/work/MetaGrid';
import { Outcomes } from '@/components/work/Outcomes';
import { ProjectLinks } from '@/components/work/ProjectLinks';
import { ProjectNav } from '@/components/work/ProjectNav';
import { StackGroups } from '@/components/work/StackGroups';
import { getProject, getProjects } from '@/lib/content';
import { JsonLd, creativeWorkJsonLd } from '@/lib/jsonld';
import { projectTransitionName } from '@/lib/transitions';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.pitch,
    alternates: { canonical: project.permalink },
    openGraph: {
      type: 'article',
      title: project.title,
      description: project.pitch,
      url: project.permalink,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? all[idx - 1] : undefined;
  const next = idx < all.length - 1 ? all[idx + 1] : undefined;
  // The cover is shown in the hero frame — don't repeat it in the gallery.
  const gallery = project.gallery.filter((g) => g !== project.cover);

  return (
    <article className="pt-12 pb-section md:pt-16 md:pb-section-lg">
      <ReadingProgress />
      <JsonLd data={creativeWorkJsonLd(project)} />
      <Container>
        <nav aria-label="Breadcrumb" className="font-mono text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/work"
                className="link-draw inline-flex min-h-11 min-w-11 items-center hover:text-accent"
              >
                work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-fg">
              {project.slug}
            </li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <Heading level={1}>{project.title}</Heading>
          <p className="mt-5 text-lg leading-relaxed text-muted md:text-xl">{project.pitch}</p>
        </header>

        {project.cover && (
          <div className="mt-10 md:mt-14">
            <BrowserFrame
              src={project.cover}
              alt={`${project.title} — main screen`}
              url={project.links.live}
              priority
              transitionName={projectTransitionName(project.slug)}
            />
          </div>
        )}

        {/* ≥1024px: sticky meta sidebar + content column. Below: meta strip, content, stack. */}
        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside aria-label="Project details" className="lg:sticky lg:top-24 lg:self-start">
            <div className="grid gap-6">
              <MetaGrid project={project} layout="stack" />
              <ProjectLinks links={project.links} />
            </div>
            <StackGroups
              stack={project.stack}
              compact
              id="stack-label-aside"
              className="hidden lg:block"
            />
          </aside>

          <div className="min-w-0">
            <Outcomes outcomes={project.outcomes} />

            <div
              className={[
                'prose-site [&>:first-child]:mt-0!',
                project.outcomes.length > 0 ? 'mt-16' : '',
                // Case-study h2s render as mono section labels.
                '[&_h2]:mt-14! [&_h2]:font-mono! [&_h2]:text-xs! [&_h2]:font-normal! [&_h2]:tracking-[0.12em]! [&_h2]:text-muted! [&_h2]:uppercase',
                "[&_h2]:before:text-muted [&_h2]:before:content-['//_']",
                // Hide headings whose section was entirely owner placeholders.
                '[&_h2:has(+h2)]:hidden [&_h2:last-child]:hidden',
              ].join(' ')}
            >
              <MDXContent code={project.body} components={caseStudyComponents} />
            </div>

            <StackGroups stack={project.stack} className="lg:hidden" />
            <Gallery images={gallery} title={project.title} />
          </div>
        </div>

        <ProjectNav prev={prev} next={next} />
      </Container>
    </article>
  );
}
