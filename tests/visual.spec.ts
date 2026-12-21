import { test } from '@playwright/test';

import { ROUTES, setTheme, THEMES } from './helpers';

const slug = (r: string) => (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_'));

for (const theme of THEMES) {
  for (const route of ROUTES) {
    test(`screenshot ${route} [${theme}]`, async ({ page }, info) => {
      await setTheme(page, theme);
      await page.goto(route, { waitUntil: 'networkidle' });
      // Scroll through once so lazy images load before the full-page capture.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(900);
      await page.screenshot({
        path: `test-results/screens/${info.project.name}/${theme}/${slug(route)}.png`,
        fullPage: true,
        animations: 'disabled',
      });
    });
  }

  test(`screenshot mobile menu open [${theme}]`, async ({ page }, info) => {
    test.skip(!info.project.name.startsWith('mobile'), 'mobile only');
    await setTheme(page, theme);
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: `test-results/screens/${info.project.name}/${theme}/menu-open.png`,
      animations: 'disabled',
    });
  });
}
