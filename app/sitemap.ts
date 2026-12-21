import type { MetadataRoute } from 'next';

import { getPosts, getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/work', '/writing', '/about', '/contact'].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
  }));
  const projects = getProjects().map((p) => ({
    url: `${SITE_URL}${p.permalink}`,
    lastModified: /^\d{4}$/.test(p.year) ? new Date(`${p.year}-01-01`) : now,
  }));
  const posts = getPosts().map((p) => ({
    url: `${SITE_URL}${p.permalink}`,
    lastModified: new Date(p.updated ?? p.date),
  }));
  return [...pages, ...projects, ...posts];
}
