import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode, { type Options as PrettyCodeOptions } from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import { defineCollection, defineConfig, s } from 'velite';

import { techIds } from './content/tech';

/** Local public image path, e.g. "/images/projects/autoapply/cover.webp". */
const image = () =>
  s.string().regex(/^\/images\/[^\s]+$/, 'Image must be a local path starting with "/images/"');

const slugFromPath = (path: string) => path.split('/').pop() ?? path;

const stackGroup = s.enum(['frontend', 'backend', 'ai', 'data', 'infra', 'mobile', 'cms']);

const projects = defineCollection({
  name: 'Project',
  pattern: 'projects/*.mdx',
  schema: s
    .object({
      slug: s
        .string()
        .regex(/^[a-z0-9-]+$/)
        .optional(),
      title: s.string().max(60),
      pitch: s.string().max(110),
      year: s.string(),
      role: s.string(),
      team: s.string(),
      status: s.enum(['live', 'archived', 'in-progress']),
      kind: s.enum(['case-study', 'client', 'lab']),
      featured: s.boolean().default(false),
      order: s.number().default(999),
      published: s.boolean().default(true),
      outcomes: s.array(s.object({ from: s.string(), to: s.string() })).default([]),
      stack: s.array(s.object({ group: stackGroup, items: s.array(s.enum(techIds)) })).default([]),
      links: s
        .object({
          live: s.string().url().optional(),
          repo: s.string().url().optional(),
          docs: s.string().url().optional(),
          store: s.string().url().optional(),
        })
        .default({}),
      cover: image().optional(),
      gallery: s.array(image()).default([]),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => {
      const slug = data.slug ?? slugFromPath(path);
      return { ...data, slug, permalink: `/work/${slug}` };
    }),
});

const writing = defineCollection({
  name: 'Post',
  pattern: 'writing/*.mdx',
  schema: s
    .object({
      slug: s
        .string()
        .regex(/^[a-z0-9-]+$/)
        .optional(),
      title: s.string().max(120),
      date: s.isodate(),
      updated: s.isodate().optional(),
      summary: s.string(),
      tags: s.array(s.string()).default([]),
      draft: s.boolean().default(false),
      canonicalUrl: s.string().url().optional(),
      cover: image().optional(),
      path: s.path(),
      metadata: s.metadata(),
      toc: s.toc(),
      body: s.mdx(),
    })
    .transform(({ path, metadata, ...data }) => {
      const slug = data.slug ?? slugFromPath(path);
      return {
        ...data,
        slug,
        permalink: `/writing/${slug}`,
        readingTime: metadata.readingTime,
        wordCount: metadata.wordCount,
      };
    }),
});

const prettyCode: PrettyCodeOptions = {
  theme: { dark: 'github-dark-dimmed', light: 'github-light' },
  keepBackground: false,
  defaultLang: { block: 'plaintext', inline: 'plaintext' },
};

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/_velite',
    base: '/_velite/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { projects, writing },
  mdx: {
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, prettyCode],
      [rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: ['heading-anchor'] } }],
    ],
  },
});
