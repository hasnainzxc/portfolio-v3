import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { ROUTES, setTheme, THEMES } from './helpers';

/** AAA contrast is advisory only; AA `color-contrast` is blocking in both themes. */
const NON_BLOCKING = new Set(['color-contrast-enhanced']);

for (const theme of THEMES) {
  for (const route of ROUTES) {
    test(`axe ${route} [${theme}]`, async ({ page }) => {
      await setTheme(page, theme);
      await page.goto(route, { waitUntil: 'networkidle' });
      // Let fade-up animations finish so contrast is measured on final colours.
      await page.waitForTimeout(800);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .exclude('iframe')
        .analyze();
      const blocking = results.violations.filter(
        (v) => (v.impact === 'serious' || v.impact === 'critical') && !NON_BLOCKING.has(v.id),
      );
      const deferred = results.violations.filter((v) => NON_BLOCKING.has(v.id));
      // Record AAA (enhanced) contrast misses as annotations.
      for (const v of deferred) {
        test.info().annotations.push({
          type: `non-blocking: ${v.id}`,
          description: v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 5)
            .join(' | '),
        });
      }
      const serious = blocking.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 5)
            .join(' | ')}`,
      );
      expect(serious).toEqual([]);
    });
  }
}
