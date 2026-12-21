import { createElement } from 'react';

import { profile } from '@/content/profile';
import type { Post, Project } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';

type Json = Record<string, unknown>;

export function personJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.handle,
    jobTitle: profile.title,
    description: profile.positioning,
    url: SITE_URL,
    image: `${SITE_URL}/avatar.webp`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.locationShort,
      addressCountry: 'PK',
    },
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.x],
  };
}

export function blogPostingJsonLd(post: Post): Json {
  const url = `${SITE_URL}${post.permalink}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: post.canonicalUrl ?? url,
    url,
    wordCount: post.wordCount,
    keywords: post.tags.join(', '),
    ...(post.cover ? { image: `${SITE_URL}${post.cover}` } : {}),
    author: { '@type': 'Person', name: profile.name, url: SITE_URL },
    publisher: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
  };
}

export function creativeWorkJsonLd(project: Project): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.pitch,
    url: `${SITE_URL}${project.permalink}`,
    author: { '@type': 'Person', name: profile.name, url: SITE_URL },
    ...(project.cover ? { image: `${SITE_URL}${project.cover}` } : {}),
  };
}

/** Serialises JSON-LD safely for a <script> tag (escapes `<`). */
export function serializeJsonLd(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function JsonLd({ data }: { data: Json }) {
  return createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: serializeJsonLd(data) },
  });
}
