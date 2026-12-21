import { profile } from '@/content/profile';

// TODO(owner): confirm the canonical production domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hasnainzxc.co').replace(
  /\/$/,
  '',
);

export const SITE_NAME = profile.displayName;

export const BUILD_SHA = process.env.NEXT_PUBLIC_BUILD_SHA ?? 'local';

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const socials = [
  { href: profile.links.github, label: 'GitHub' },
  { href: profile.links.linkedin, label: 'LinkedIn' },
  { href: profile.links.x, label: 'X' },
  { href: `mailto:${profile.email}`, label: 'Email' },
] as const;
