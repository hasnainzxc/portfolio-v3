import Link from 'next/link';

import { ProjectRows } from '@/components/work/ProjectRows';
import { toSummary } from '@/components/work/summary';
import { Section } from '@/components/ui/Section';
import { getProjects } from '@/lib/content';

export function SelectedWork() {
  const projects = getProjects({ featured: true }).map(toSummary);
  if (projects.length === 0) return null;
  return (
    <Section
      id="work"
      label="selected work · 2023 → now"
      action={<MoreLink href="/work">All work</MoreLink>}
    >
      <ProjectRows projects={projects} />
    </Section>
  );
}

export function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-accent"
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
