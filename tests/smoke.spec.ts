import { expect, test, type Page } from '@playwright/test';

import { expectedStatus, isIgnorable, isMobileProject, ROUTES, setTheme, THEMES } from './helpers';

/** Collects console errors, failed requests and CSP violations for a page. */
function watch(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !isIgnorable(m.text() + (m.location().url ?? '')))
      errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => {
    const url = r.url();
    if (isIgnorable(url) || r.failure()?.errorText === 'net::ERR_ABORTED') return;
    errors.push(`requestfailed: ${url} ${r.failure()?.errorText}`);
  });
  return errors;
}

async function cspViolations(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { __csp: string[] }).__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => {
      (window as unknown as { __csp: string[] }).__csp.push(
        `${e.violatedDirective} ${e.blockedURI}`,
      );
    });
  });
}
const readCsp = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { __csp?: string[] }).__csp ?? []).filter((v) => !/_vercel/.test(v)),
  );

for (const route of ROUTES) {
  test.describe(`route ${route}`, () => {
    test('loads clean: status, console, CSP, overflow, images, headings, no TODO', async ({
      page,
    }) => {
      const errors = watch(page);
      await cspViolations(page);
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(expectedStatus(route));

      const filtered = errors.filter((e) => !(route === '/nope' && /404/.test(e)));
      expect(filtered, 'console errors / failed requests').toEqual([]);
      expect(await readCsp(page), 'CSP violations').toEqual([]);

      const overflow = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      }));
      expect(overflow.sw, 'horizontal overflow').toBeLessThanOrEqual(overflow.iw);

      const badImgs = await page.$$eval('img', (imgs) =>
        imgs
          .filter((i) => {
            const alt = i.getAttribute('alt');
            if (alt === null) return true;
            if (alt.trim() === '')
              return !(
                i.getAttribute('aria-hidden') === 'true' ||
                i.closest('[aria-hidden="true"]') ||
                i.getAttribute('role') === 'presentation'
              );
            return false;
          })
          .map((i) => i.src),
      );
      expect(badImgs, 'images without alt').toEqual([]);

      const headings = await page.$$eval('h1,h2,h3,h4,h5,h6', (hs) =>
        hs
          .filter((h) => {
            const s = getComputedStyle(h);
            return s.display !== 'none' && s.visibility !== 'hidden';
          })
          .map((h) => Number(h.tagName[1])),
      );
      expect(headings.filter((l) => l === 1).length, 'exactly one h1').toBe(1);
      const skips: string[] = [];
      for (let i = 1; i < headings.length; i++) {
        if (headings[i]! > headings[i - 1]! + 1) skips.push(`h${headings[i - 1]}→h${headings[i]}`);
      }
      expect(skips, 'skipped heading levels').toEqual([]);

      const body = await page.locator('body').innerText();
      expect(body).not.toMatch(/TODO/);
    });

    test('tap targets ≥44×44 on mobile', async ({ page }, info) => {
      test.skip(!isMobileProject(info.project.name), 'mobile only');
      await page.goto(route, { waitUntil: 'networkidle' });
      const small = await page.$$eval('a, button, [role=button]', (els) =>
        els
          .filter((el) => {
            const s = getComputedStyle(el);
            if (s.display === 'none' || s.visibility === 'hidden') return false;
            if (el.closest('[aria-hidden="true"], [inert], .sr-only')) return false;
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) return false;
            if (el.classList.contains('sr-only')) return false;
            // Inline links in running text are exempt (WCAG 2.5.8 inline exception).
            if (el.tagName === 'A' && el.closest('.prose-site, p, li p, figcaption')) {
              if (s.display === 'inline') return false;
            }
            if (el.closest('.prose-site') && el.tagName === 'A') return false;
            return r.width < 44 - 0.5 || r.height < 44 - 0.5;
          })
          .map((el) => {
            const r = el.getBoundingClientRect();
            return `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${Math.round(r.width)}×${Math.round(r.height)}`;
          }),
      );
      expect(small).toEqual([]);
    });
  });
}

test.describe('themes', () => {
  for (const theme of THEMES) {
    test(`renders in ${theme}`, async ({ page }) => {
      await setTheme(page, theme);
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      expect(bg).not.toBe('rgba(0, 0, 0, 0)');
    });
  }

  test('toggle persists across reload', async ({ page }) => {
    await setTheme(page, 'dark');
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // Init script reseeds 'dark' on reload, so clear it and rely on storage written by the toggle.
    await page.evaluate(() => localStorage.removeItem('theme'));
    await page
      .getByRole('button', { name: /switch to light theme/i })
      .first()
      .click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
    const ctx = page.context();
    const fresh = await ctx.newPage();
    await fresh.goto('/');
    // Attribute is set by next-themes' blocking script before paint — check before hydration settles.
    await expect(fresh.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});

test.describe('redirects', () => {
  const cases: [string, string][] = [
    ['/projects', '/work'],
    ['/blog/security-keys', '/writing/security-keys'],
    ['/static/HasnainResume2026.pdf', '/resume.pdf'],
  ];
  for (const [from, to] of cases) {
    test(`${from} → ${to}`, async ({ request }) => {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(new URL(res.headers()['location']!, 'http://x').pathname).toBe(to);
      const final = await request.get(to);
      expect(final.status()).toBe(200);
    });
  }
});

test.describe('mobile menu', () => {
  test.beforeEach(({}, info) => {
    test.skip(!isMobileProject(info.project.name), 'mobile only');
  });

  test('opens, traps focus, Esc closes, locks scroll', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Shift+Tab');
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('link click navigates and closes', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await dialog.getByRole('link', { name: /work/i }).first().click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  });
});

test.describe('command menu', () => {
  test('Ctrl+K opens, filters, Enter navigates', async ({ page }, info) => {
    test.skip(isMobileProject(info.project.name), 'keyboard shortcut — desktop/tablet');
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.keyboard.type('auto');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/work\/autoapply$/);
  });
});

test.describe('calendly', () => {
  test('hero "Book a call" opens popup iframe', async ({ page }) => {
    const errors = watch(page);
    await cspViolations(page);
    await page.goto('/', { waitUntil: 'networkidle' });
    await page
      .locator('#hero-title')
      .locator('xpath=ancestor::section')
      .getByRole('link', { name: 'Book a call' })
      .click();
    await expect(page.locator('iframe[src*="calendly.com"]')).toBeAttached({ timeout: 15_000 });
    expect(await readCsp(page)).toEqual([]);
    expect(errors.filter((e) => !/calendly/i.test(e))).toEqual([]);
  });

  test('/contact inline iframe renders immediately, themed, no scrolling needed', async ({
    page,
  }) => {
    await cspViolations(page);
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    const frame = page.locator('iframe[src*="calendly.com"]');
    await expect(frame).toBeAttached({ timeout: 15_000 });
    const src = (await frame.getAttribute('src')) ?? '';
    expect(src).toContain('embed_type=Inline');
    expect(src).toContain('primary_color=');
    expect(await frame.getAttribute('loading')).toBe('eager');
    await page.waitForLoadState('networkidle');
    expect(await readCsp(page)).toEqual([]);
  });

  test('preconnect / dns-prefetch hints for Calendly are in <head>', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    for (const rel of ['preconnect', 'dns-prefetch']) {
      for (const host of ['https://calendly.com', 'https://assets.calendly.com']) {
        await expect(page.locator(`head link[rel="${rel}"][href="${host}"]`)).toHaveCount(1);
      }
    }
  });

  test('hovering a Calendly button warms widget.js', async ({ page }, info) => {
    test.skip(isMobileProject(info.project.name), 'hover — desktop/tablet');
    await page.goto('/', { waitUntil: 'networkidle' });
    const req = page.waitForRequest(/assets\.calendly\.com\/assets\/external\/widget\.js/, {
      timeout: 10_000,
    });
    await page.getByRole('link', { name: 'Book a call' }).first().hover();
    await req;
  });
});
