import { expect, test } from '@playwright/test';

import { isMobileProject } from './helpers';

test.describe('writing index', () => {
  test('featured latest card + rows with right-hand cover thumbnails', async ({ page }) => {
    await page.goto('/writing', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('featured-post')).toBeVisible();
    const rows = page.locator('main ul.divide-y > li');
    expect(await rows.count()).toBeGreaterThanOrEqual(3);
    const first = rows.first();
    const text = await first.locator('div.min-w-0').boundingBox();
    const thumb = await first.locator('img').boundingBox();
    expect(thumb && text && thumb.x > text.x + text.width - 1, 'thumbnail on the right').toBe(true);
  });

  test('tag filter still works', async ({ page }) => {
    await page.goto('/writing?tag=security', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('featured-post')).toContainText(/security|keys|checkm8/i);
  });
});

test.describe('writing post', () => {
  test('Medium-style structure: byline, share, reading serif, author card, more posts', async ({
    page,
  }, info) => {
    await page.goto('/writing/security-keys', { waitUntil: 'networkidle' });
    const byline = page.getByTestId('byline');
    await expect(byline).toBeVisible();
    await expect(byline.getByText('Hasnain', { exact: true })).toBeVisible();
    await expect(byline.getByRole('link', { name: 'Follow' })).toHaveAttribute('href', '/about');
    await expect(byline.getByRole('button', { name: /copy link/i })).toBeVisible();
    await expect(byline.locator('time')).toBeVisible();

    const h1 = await page.locator('h1').evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    expect(h1).toBeGreaterThanOrEqual(isMobileProject(info.project.name) ? 32 : 44);

    const body = page.locator('article.prose-reading');
    const bodyFont = await body.evaluate((e) => {
      const cs = getComputedStyle(e);
      return { size: parseFloat(cs.fontSize), family: cs.fontFamily };
    });
    expect(bodyFont.family).toMatch(/newsreader/i);
    expect(bodyFont.size).toBe(isMobileProject(info.project.name) ? 18 : 20);

    const w = (await body.boundingBox())!.width;
    expect(w).toBeLessThanOrEqual(681);

    const card = page.getByRole('complementary', { name: 'About the author' });
    await expect(card).toBeVisible();
    await expect(card.getByRole('link', { name: 'Book a call' })).toBeVisible();
    await expect(card.getByRole('link', { name: /github/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /more from hasnain/i })).toBeVisible();
    expect(await page.locator('section[aria-labelledby="more-posts"] li').count()).toBeGreaterThan(
      1,
    );
  });

  test('copy link announces in the live region', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/writing/security-keys', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /copy link/i }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Link copied' })).toHaveCount(1);
  });

  test('TOC rail on wide screens, collapsed details otherwise', async ({ page }, info) => {
    await page.goto('/writing/security-keys', { waitUntil: 'networkidle' });
    const wide = (page.viewportSize()?.width ?? 0) >= 1280;
    const toc = page.getByRole('navigation', { name: 'Table of contents' });
    if (wide) expect(await toc.filter({ visible: true }).count()).toBe(1);
    else await expect(page.locator('details summary')).toBeVisible();
    void info;
  });
});
