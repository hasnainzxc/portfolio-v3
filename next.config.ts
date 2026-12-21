import { execSync } from 'node:child_process';

import type { NextConfig } from 'next';

/**
 * Velite integration (Turbopack-compatible, per Velite docs for Next.js):
 * build content once (async config fn — top-level await is unsupported) when Next loads its config for `next dev` / `next build`.
 * `npm run content` runs Velite standalone. The env flag prevents re-entry from worker processes.
 */
async function buildContent() {
  const isDev = process.argv.includes('dev');
  const isBuild = process.argv.includes('build');
  if (process.env.VELITE_STARTED || !(isDev || isBuild)) return;
  process.env.VELITE_STARTED = '1';
  const { build } = await import('velite');
  await build({ watch: isDev, clean: !isDev });
}

function buildSha(): string {
  const fromVercel = process.env.VERCEL_GIT_COMMIT_SHA;
  if (fromVercel) return fromVercel.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return 'local';
  }
}

const isDev = process.env.NODE_ENV === 'development';

/**
 * Static CSP. A nonce-based CSP (proxy.ts) would force every page to render dynamically, so we keep
 * pages static and accept 'unsafe-inline' for scripts (Next bootstrap + theme script). No 'unsafe-eval' in prod.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://assets.calendly.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
  "img-src 'self' data: blob: https://assets.calendly.com https://calendly.com",
  "font-src 'self'",
  `connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com${isDev ? ' ws: wss:' : ''}`,
  'frame-src https://calendly.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BUILD_SHA: buildSha(),
  },
  images: { remotePatterns: [], formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/projects/:slug', destination: '/work/:slug', permanent: true },
      { source: '/blog', destination: '/writing', permanent: true },
      { source: '/blog/page/:n', destination: '/writing', permanent: true },
      { source: '/blog/:slug*', destination: '/writing/:slug*', permanent: true },
      { source: '/tags', destination: '/writing', permanent: true },
      { source: '/tags/:tag', destination: '/writing?tag=:tag', permanent: true },
      { source: '/static/HasnainResume2026.pdf', destination: '/resume.pdf', permanent: true },
      { source: '/static/HasnainResume2024.pdf', destination: '/resume.pdf', permanent: true },
      { source: '/static/HasnainResume2023.pdf', destination: '/resume.pdf', permanent: true },
      { source: '/static/HasnainResume.pdf', destination: '/resume.pdf', permanent: true },
    ];
  },
};

export default async function config(): Promise<NextConfig> {
  await buildContent();
  return nextConfig;
}
