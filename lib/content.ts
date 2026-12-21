import {
  projects as allProjects,
  writing as allPosts,
  type Post,
  type Project,
} from '#site/content';

export type { Post, Project };
export type ProjectKind = Project['kind'];

const isProd = process.env.NODE_ENV === 'production';

/** True for empty/undefined values or owner placeholders ("TODO(owner)…"). Use to hide fields. */
export function isPlaceholder(v?: string | null): boolean {
  return !v || v.trim() === '' || v.trim().startsWith('TODO');
}

/** Projects sorted by `order` asc, then year desc. `published: false` hidden in production only. */
export function getProjects(opts: { kind?: ProjectKind; featured?: boolean } = {}): Project[] {
  return allProjects
    .filter((p) => !isProd || p.published)
    .filter((p) => (opts.kind ? p.kind === opts.kind : true))
    .filter((p) => (opts.featured === undefined ? true : p.featured === opts.featured))
    .sort((a, b) => a.order - b.order || b.year.localeCompare(a.year));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Posts newest first. `draft: true` hidden in production only. */
export function getPosts(): Post[] {
  return allPosts.filter((p) => !isProd || !p.draft).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}
