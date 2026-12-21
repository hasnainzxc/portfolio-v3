import type { Project } from '@/lib/content';
import { isPlaceholder } from '@/lib/content';
import { techLabel } from '@/content/tech';

/** Serialisable project shape for client components (no MDX body). */
export type ProjectSummary = {
  slug: string;
  title: string;
  pitch: string;
  /** Hidden (null) when a placeholder. */
  year: string | null;
  role: string | null;
  kind: Project['kind'];
  status: Project['status'];
  cover: string | null;
  href: string;
  groups: string[];
  /** Flattened stack labels, in frontmatter order. */
  stack: string[];
  links: Project['links'];
};

export function toSummary(p: Project): ProjectSummary {
  return {
    slug: p.slug,
    title: p.title,
    pitch: p.pitch,
    year: isPlaceholder(p.year) ? null : p.year,
    role: isPlaceholder(p.role) ? null : p.role,
    kind: p.kind,
    status: p.status,
    cover: p.cover ?? null,
    href: p.permalink,
    groups: p.stack.filter((g) => g.items.length > 0).map((g) => g.group),
    stack: p.stack.flatMap((g) => g.items.map((id) => techLabel(id))),
    links: p.links,
  };
}

export const groupLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'AI / LLM',
  data: 'Data',
  infra: 'Infra',
  mobile: 'Mobile',
  cms: 'CMS / Commerce',
};

export const statusLabels: Record<Project['status'], string> = {
  live: 'Live',
  archived: 'Archived',
  'in-progress': 'In progress',
};
