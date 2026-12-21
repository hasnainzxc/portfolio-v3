import type { Page } from '@playwright/test';

export const ROUTES = [
  '/',
  '/work',
  '/work/autoapply',
  '/work/dadsagree',
  '/writing',
  '/writing/security-keys',
  '/about',
  '/contact',
  '/nope',
] as const;

export const THEMES = ['dark', 'light'] as const;
export type Theme = (typeof THEMES)[number];

export const expectedStatus = (route: string) => (route === '/nope' ? 404 : 200);

export const isMobileProject = (name: string) => name.startsWith('mobile');

/** Seeds next-themes' storage + colour scheme before any script runs. */
export async function setTheme(page: Page, theme: Theme) {
  await page.emulateMedia({ colorScheme: theme });
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('theme', t);
    } catch {}
  }, theme);
}

/** Vercel insights scripts 404 / wrong MIME on a local `next start`; ignore those. */
export const isIgnorable = (text: string) => /_vercel\/|vercel-scripts|vercel-insights/i.test(text);
