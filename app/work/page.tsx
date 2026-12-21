import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { toSummary } from '@/components/work/summary';
import { WorkBrowser, WorkBrowserStatic } from '@/components/work/WorkBrowser';
import { getProjects } from '@/lib/content';

const description =
  'Case studies, client builds and side projects — AI automation, scraping pipelines, LLM integrations and full-stack web.';

export const metadata: Metadata = {
  title: 'Work',
  description,
  alternates: { canonical: '/work' },
  openGraph: { title: 'Work', description, url: '/work' },
};

export default function WorkPage() {
  const projects = getProjects().map(toSummary);
  return (
    <div className="pt-12 pb-section md:pt-16 md:pb-section-lg">
      <Container>
        <header className="max-w-3xl">
          <p className="eyebrow">
            <span aria-hidden="true">{'// '}</span>work · {projects.length} projects
          </p>
          <Heading level={1} className="mt-4">
            Things I&apos;ve built.
          </Heading>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{description}</p>
        </header>
        <div className="mt-10">
          <Suspense fallback={<WorkBrowserStatic projects={projects} />}>
            <WorkBrowser projects={projects} />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
