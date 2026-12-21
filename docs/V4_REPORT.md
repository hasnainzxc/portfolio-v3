# Portfolio v4 — owner review report

Generated 2026-12-20 by the wave-3 QA/integration agent. Nothing is committed or deployed.

## 1. How to run

```bash
cd ../portfolio-v4
npm i
npm run build && npx next start -p 3001     # production build, http://localhost:3001
npm run dev                                 # dev server

npm test               # full Playwright suite (builds, serves on :3020, tears down)
npm run test:a11y      # axe only
npm run test:visual    # screenshots only -> test-results/screens/
npm run lhci           # build + Lighthouse CI (mobile preset, :3020)
npm run lint && npm run typecheck
npm audit --omit=dev --audit-level=high
```

Playwright uses system Chrome (`/usr/bin/google-chrome`); no `npx playwright install` needed.
To iterate against a server you already started on :3020: `PW_REUSE_SERVER=1 npx playwright test`.

## 2. Screenshot index

Full-page PNGs: `test-results/screens/<project>/<theme>/<route>.png`

- projects: `mobile-360` (360×740), `mobile-390` (390×844, iPhone UA), `tablet` (768×1024), `desktop` (1440×900)
- themes: `dark`, `light`
- routes: `home`, `work`, `work_autoapply`, `work_dadsagree`, `writing`, `writing_security-keys`, `about`, `contact`, `nope` (404), plus `menu-open` on mobile projects

76 files total. Start with these:

| What | Path |
|---|---|
| Home, phone, dark | `test-results/screens/mobile-390/dark/home.png` |
| Home, desktop, dark | `test-results/screens/desktop/dark/home.png` |
| Home, desktop, light | `test-results/screens/desktop/light/home.png` |
| Case study, phone | `test-results/screens/mobile-390/dark/work_autoapply.png` |
| Contact, desktop | `test-results/screens/desktop/dark/contact.png` |
| Mobile menu open | `test-results/screens/mobile-390/dark/menu-open.png` |

The Calendly embed is captured mid-load on `contact.png`, so it shows a white box. In a real browser it renders after you scroll to it.

## 3. Results

### Playwright (`npm test`): 240 passed, 0 failed, 28 skipped

Skips are expected: mobile-only tests (tap targets, mobile menu, menu screenshot) on tablet/desktop, and the ⌘K keyboard test on mobile.

- `tests/smoke.spec.ts`: for every route × viewport it checks
  - HTTP status (404 for `/nope`)
  - no console errors, failed requests or CSP violations (the `/_vercel/*` scripts are ignored on localhost)
  - no horizontal overflow
  - every `img` has `alt`
  - exactly one `h1` and no skipped heading levels
  - no visible "TODO"
  - tap targets ≥44×44 on mobile (inline prose links are exempt)
  - mobile menu: opens, focus trap (Tab/Shift+Tab), Esc closes and focus returns to the trigger, a link click navigates and closes, body scroll is locked
  - Ctrl+K: opens, typing "auto" + Enter goes to `/work/autoapply`
  - hero "Book a call" opens the Calendly popup iframe with no CSP violation
  - `/contact` inline Calendly iframe appears after scrolling
  - both themes render, and the theme toggle persists across reload
  - redirects: `/projects`→`/work`, `/blog/security-keys`→`/writing/security-keys`, `/static/HasnainResume2026.pdf`→`/resume.pdf`
- `tests/a11y.spec.ts`: axe (WCAG 2.0/2.1/2.2 A+AA + best-practice) on 9 routes × 2 themes × 4 viewports. It fails on serious/critical issues. **Exception:** `color-contrast` is temporarily non-blocking because the palette is being redesigned. Those findings are recorded as test annotations (see the HTML report `test-results/html`):
  - `text-muted/60` count spans in `/work` block headers (`#work-case-studies`, `#work-client-work`, `#work-lab`): dark + light
  - `text-muted/80` duration line in the home/about experience list: dark + light
  - `border-accent/40`, `border-accent/50` chip text (the accent-soft chips: active tag filter / case-study chips): light
- `tests/visual.spec.ts`: screenshots only, no assertions.

### Lighthouse CI (`lighthouserc.json`, mobile preset, 3 runs, median)

| URL | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | **96** | 100 | 100 | 0.76 s | 0 | ~50 ms |
| `/work/autoapply` | 100 | 100 | 100 | 100 | 0.98 s | 0 | ~50 ms |
| `/writing/security-keys` | 98 | 100 | 100 | 100 | **2.48 s** | 0 | ~50 ms |

- On `/`, A11y is 96 because of `color-contrast` (`text-muted/80` in the experience list). This was left for the palette redesign on purpose.
- On `/writing/security-keys`, LCP is 2.48 s against a 2.0 s *warn* budget. The LCP element is the 82 KB post cover, which is already `priority` and now `fetchPriority="high"`. A smaller or more compressed cover would fix it. Perf still scores 98.
- Best practices was 96 on every page until Vercel Analytics/Speed Insights were limited to Vercel builds (the `/_vercel/*` scripts 404 elsewhere).

### npm audit

`npm audit --omit=dev --audit-level=high` → **found 0 vulnerabilities**. Lint, `tsc --noEmit` and `next build` are clean.

## 4. TODO(owner) — every placeholder (hidden from visitors via `isPlaceholder()`)

| File | Lines | What |
|---|---|---|
| `lib/site.ts` | 3 | canonical production domain |
| `content/profile.ts` | 65 | confirm "what I don't do" list |
| `content/profile.ts` | 68 | 3–4 defensible numbers (stats strip hidden while empty) |
| `content/experience.ts` | 5 | conflicts to reconcile (see §5) |
| `content/experience.ts` | 39 | Dads Agree "content deployment time" — confirm % |
| `content/projects/autoapply.mdx` | 5, 6, 7, 47, 51, 55 | year, role, team; architecture diagram; trade-offs; what you built |
| `content/projects/dadsagree.mdx` | 7, 40, 44, 48 | team; build detail; decisions; role note |
| `content/projects/capsapparel.mdx` | 5, 6, 7, 37, 41, 45 | year, role, team; theme approach; body sections |
| `content/projects/yoopershirts.mdx` | 5, 6, 7, 39, 43, 47 | year, role, team; theme approach; body sections |
| `content/projects/darkblock.mdx` | 5, 6, 7, 47, 51, 55 | year, **honest role line (unpublished until set)**, team; architecture; what you built |
| `content/projects/shopsy.mdx` | 5, 6, 7, 44, 48, 52 | same as darkblock (unpublished until set) |
| `content/projects/spotify-yt-sync.mdx` | 5, 6, 7, 23, 27, 31, 35 | year, role, team; YouTube side of sync; stack; solo authorship/status |
| `content/projects/midjourney-bot.mdx` | 5, 6, 7, 27, 31, 35 | year, role, team; stack; solo authorship/status |
| `content/projects/altserver-automation.mdx` | 5, 6, 7, 27, 31, 35 | year, role, team; stack; solo authorship/status |

(`lib/content.ts:13` and `components/work/caseStudyMdx.tsx:6` mention the marker in comments only.) Total: 60 grep hits.

## 5. Content conflicts

- The legacy author page lists the company **"Darkblock"**, which is not on the 2026 résumé. The Darkblock case study stays unpublished until you confirm your role.
- The résumé summary says **"4+ years"**. The listed roles add up to about 4 yrs 8 mos (Mar 2022 → now), but only about 3 yrs 11 mos of that is engineering. The 2022 role was writer/editor. Decide which number you want to claim.
- The Dads Agree résumé bullet says "reduced content deployment time 20" with no unit. It is shown without the number until you confirm.
- The Contact sidebar renders the timezone twice ("22:49 PKT · PKT (UTC+5)"). This is a small copy fix in `profile.timezoneLabel` or `app/contact/page.tsx`.
- Images: all post covers and project images are local under `public/images/`. No hot-linked `miro.medium.com` URLs remain, and no 404'd images were seen in the test run (the failed-request check passes on every route).

## 6. Deviations from the plan

- **CSP is static with `'unsafe-inline'` for scripts/styles**, not nonce-based. A nonce would force every page to render dynamically and lose static prerendering and CDN caching. All other headers (HSTS, XCTO, Referrer-Policy, Permissions-Policy, COOP, frame-ancestors) are in place. Calendly popup + inline load with zero CSP violations (tested).
- **TypeScript pinned to 6.0.3** (exact pins via `.npmrc save-exact`).
- **Velite is wired through an async `next.config.ts`** (it builds content before Next starts) instead of a separate prebuild script.
- **Post headings promoted `###` → `##`** in all 6 `content/writing/*.mdx` files. No text was changed. Every post jumped h1→h3, which is a heading-order failure.
- **Section labels (`// selected work`, `// experience` …) are now `<h2>`**, styled the same as before. This gives every page a valid outline.
- **Vercel Analytics/Speed Insights render only when `VERCEL` is set at build time.** On other hosts their `/_vercel/*` scripts 404.
- `/styleguide` ships in the production build. Remove or `noindex` it before launch if you don't want it public.
- The `color-contrast` axe rule is non-blocking while the palette is redesigned. Remove `NON_BLOCKING` in `tests/a11y.spec.ts` once the new palette lands.
- Playwright `reuseExistingServer` defaults to false, with an opt-in `PW_REUSE_SERVER=1` for fast local iteration.

## 7. What each wave built

- **Wave 1 — foundation:** clean slate in this worktree (legacy moved to `_legacy/`, ~`.history` purged); Next 16 / React 19 / Tailwind 4 / Velite stack; design tokens + `components/ui`; site chrome (`Header`, `MobileNav`, `Footer`, `PktClock`, theme); content layer (`lib/content.ts`, `content/profile.ts`, `experience.ts`, `tech.ts`, projects + posts migrated to MDX with local images).
- **Wave 2 — pages (agents C, D, E):**
  - C: home sections, `/work` browser, case-study template.
  - D: writing index/post, about, contact (inline Calendly), 404, MDX components, sitemap/robots/RSS, OG images, JSON-LD helpers.
  - E: security headers/CSP and redirects in `next.config.ts`, layout, ⌘K command menu, Calendly popup button + loader, dependabot.
- **Wave 3 — QA/integration (this report):**
  - JSON-LD wired on home + case studies; typed `window.Calendly`; prettier pass.
  - Playwright smoke/a11y/visual suites and Lighthouse CI config with npm scripts.
  - Fixes found by tests:
    - heading outline (section-label h2, post headings)
    - React hydration error from `<figure>` inside `<p>` in MDX (new `p` override)
    - tap targets: footer/menu socials, breadcrumbs, tag chips, post tags, TOC, `/work` card titles and live/repo links
    - ⌘K button accessible name mismatch
    - `/` project-row grid misalignment when year/role/stack is empty
    - Vercel scripts gated
    - hero status block alignment
    - `fetchPriority` on post cover

## 8. Suggested commit grouping (do not commit — owner decides)

1. `chore: remove legacy site and history` — deletions, `_legacy/`, `.gitignore`, `.prettierignore`, `.env.example`
2. `build: next 16 + tailwind 4 + velite toolchain` — `package.json`, lockfile, `tsconfig.json`, `next-env.d.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `.prettierrc.json`, `velite.config.ts`, `.npmrc`
3. `feat(ui): design system and site chrome` — `app/globals.css`, `components/ui/**`, `components/site/**`, `app/layout.tsx`
4. `feat(content): profile, experience, projects and posts` — `content/**`, `lib/content.ts`, `lib/site.ts`, `lib/format.ts`, `public/images/**`, `public/avatar.webp`, `public/resume.pdf`
5. `feat: home and work pages` — `app/page.tsx`, `app/work/**`, `components/home/**`, `components/work/**`
6. `feat: writing, about, contact, SEO` — `app/writing/**`, `app/about/**`, `app/contact/**`, `app/not-found.tsx`, sitemap/robots/rss/OG, `lib/jsonld.ts`, `lib/og.tsx`, `components/mdx/**`, `components/writing/**`, `components/contact/**`
7. `feat(security): CSP, headers, redirects, calendly, ⌘K` — `next.config.ts`, `lib/calendly.ts`, `.github/dependabot.yml`
8. `test: playwright, axe, lighthouse ci` — `tests/**`, `playwright.config.ts`, `lighthouserc.json`
9. `docs: v4 plan and report` — `docs/**`, `README.md`, `AGENTS.md`

## 9. Open questions for the owner (AGENT_PLAN §7)

1. Darkblock and Shopsy/Prislo: what was your exact role on each, or should they be dropped? (Both are unpublished until answered.)
2. Canonical domain: `hasnainzxc.co` or the Vercel URL? (`lib/site.ts:3`)
3. 3–4 numbers you can defend for "By the numbers". (The stats strip is hidden while empty.)
4. AutoApply real outcomes: time saved, users, applications processed?
5. Accent: green or amber? Hero A / B / C? (The palette is being redesigned now: light-first, non-green, glass surfaces.)
6. Giscus comments on posts: keep them?
7. Are the 6 posts your Medium articles (for `canonicalUrl`)?
8. Publish the résumé with your phone number, or a redacted version?
9. Display name: "Hasnain" everywhere (drop "Heyzee")?

## Design v2 (light-first, terracotta, liquid-glass controls)

Spec: `docs/DESIGN_V2.md` incl. **Revision 2** (terracotta on warm paper, serif-italic hero, always-visible thumbnails). Not committed.

### What changed
- **Theme:** light is the default (`defaultTheme="light"`, `enableSystem={false}`); dark via toggle (persists). `color-scheme` set per theme in CSS; next-themes' blocking script → no flash. All green removed (tokens, Calendly params, OG images). Indigo was replaced by terracotta per Revision 2.
- **Tokens** (`app/globals.css`): Revision 2 palette. Light accent darkened from `#B4532A` to `#A8481F` so accent text reaches ≥5:1 on paper and on surface-2 (the original was 4.32:1 on surface-2). `--accent-soft` is derived from `--accent` with `color-mix`, so changing the accent means editing one value per theme plus `lib/palette.ts` (used by `lib/calendly.ts` and `lib/og.tsx`). Cards have a 16px radius; buttons and chips are rounded-full; display H1 tracking is -0.035em; section rhythm is tighter (72px / 96px between sections).
- **Glass** (`.glass` in `globals.css`): recipe from the spec, plus a `::before` specular ring (mask-composite) and fallbacks: `@supports` without backdrop-filter, `prefers-reduced-transparency`, and `prefers-contrast: more` / `forced-colors`. Glass is used for the floating desktop nav pill, the mobile top bar, the mobile menu sheet, the ⌘K dialog, the hero status card, ghost buttons and the copy-email toasts. Content stays solid (`bg-surface` + hairline + soft shadow): project rows, client and lab cards, experience, writing lists, CTA band, contact sidebar and footer.
- **Refraction:** the `#lg-refract` SVG filter (feTurbulence → feDisplacementMap, scale 24, R/G channels) is rendered once in `components/site/Backdrop.tsx`. `Header` adds `.glass-refract` to the nav pill only on Chromium (`navigator.userAgentData.brands`), at ≥768px, and only when reduced motion, reduced transparency and more contrast are all off. **Chromium-only.** Safari and Firefox get the standard blur glass.
- **Background:** `Backdrop` is a fixed, `aria-hidden` layer with three blurred blobs (apricot, sand, rose; ×0.5 in dark). They drift slowly over 50s only at ≥768px with no reduced-motion preference, and are scaled down on mobile. A 24px dot grid with a radial fade sits behind the hero (`HeroDots`). `body` is `relative isolate` so the layer paints above the body background.
- **Hero:** the emphasised phrase is set in Instrument Serif italic (`next/font/google`, `--font-serif`) in the accent colour. "messy" gets an `aria-hidden` SVG scribble strike-through that draws in over 700ms after a 400ms delay and is static under reduced motion. The status card is now glass: the availability dot sits inline on the first line, the rows no longer wrap at ≥1024px (27rem column), and the card is vertically centred on the H1 row. The CTA band phrase also uses the serif italic.
- **Work rows:** the cursor-follow preview is removed. Rows show the cover always: on the right at ≥768px, stacked on top on mobile, with an Instrument Serif initial as a placeholder when there's no cover (`components/work/ProjectThumb.tsx`). Client cards and lab rows have thumbnails too. Hover adds a 1.02 image scale, a stronger border and a 2px lift (mobile cards only; transform only, reduced-motion safe).
- **Other polish:** consistent `eyebrow` section labels (mono, uppercase, 0.12em tracking). Filter and tag chips are rounded-full and filled with the accent when active. Opacity-reduced muted text (`text-muted/60`, `/70`, `/80`) is gone. The contact sidebar shows the timezone once ("23:08 PKT (UTC+5)"). Post covers use `sizes="(min-width: 768px) 672px, calc(100vw - 40px)"` and AVIF/WebP (`next.config.ts images.formats`). `/styleguide` returns 404 in production (checked) and has `robots: { index: false, follow: false }`.
- **Tests:** axe `color-contrast` is **blocking** again (`tests/a11y.spec.ts`); only `color-contrast-enhanced` (AAA) is advisory. No test depended on the hover preview.

### Results
- `npm run lint` ✓ · `npx tsc --noEmit` ✓ · `npm run build` ✓ (locked).
- Playwright (full suite: smoke + a11y + visual, 4 viewports): **240 passed, 0 failed, 28 skipped** (mobile-only and desktop-only skips). axe WCAG 2.2 AA, including colour-contrast, passes on all 9 routes in **both themes** and all viewports. Visual screenshots were regenerated in `test-results/screens/<viewport>/<theme>/`.
- Lighthouse CI (mobile preset, median of 3): `/` 100/100/100/100, LCP 0.91s · `/work/autoapply` 100/100/100/100, LCP 1.06s · `/writing/security-keys` 99/100/100/100, **LCP 1.96s** (was 2.48s). CLS 0 everywhere.
- Design screenshots: `test-results/screens/design-v2/01-home-desktop-light.png` … `09-work-desktop-light.png`. Full-page captures crop the fixed blob layer at viewport height; this only happens in screenshots, not in the browser.

### Caveats
- Refraction works in Chromium only (progressive enhancement). WebKit and Firefox get blur + saturate glass. Under reduced transparency or more contrast, glass becomes opaque.
- `content/tech.ts` still holds Android's brand colour `#3DDC84` as data. No UI renders tech colours.
- Instrument Serif is fetched at build time by `next/font/google` and self-hosted afterwards (CSP unchanged).

## Revision 3 — Agent G (site-wide polish)

Spec: `docs/DESIGN_V2.md` → Revision 3, items 5–8. Not committed.

### What changed
- **Page transitions (5):** Next 16.5 removed `experimental.viewTransition` (it's on by default in the App Router), so `next.config.ts` is unchanged. A new `app/template.tsx` wraps each page in React `<ViewTransition enter="page-enter" exit="page-exit" default="none">`, which gives a 140ms fade-out and a 200ms fade-in; the header and footer stay put. `lib/transitions.ts` exports `projectTransitionName(slug)`. `ProjectThumb` (in ProjectRows on home and /work) and the case-study `BrowserFrame` image use the same name with `share="morph"`, so the thumbnail morphs into the hero over 320ms. Under reduced motion every `::view-transition-*` animation is set to `none`. Browsers without View Transitions swap pages instantly. Browser back/forward doesn't animate (React skips popstate).
- **Case-study upgrade (6):** the hero image now sits under the title. From 1024px the page has two columns: a sticky sidebar (meta in one column, live/repo links, compact stack groups) and a content column (outcomes, MDX, gallery). On smaller screens it's a meta strip, then the content, then the stack. A 2px accent reading-progress hairline (`components/ui/ReadingProgress`) uses `animation-timeline: scroll(root)`. It's hidden where that isn't supported and under reduced motion, and it's also on posts. New MDX `<Architecture nodes edges label frame />` (`components/mdx/Architecture.tsx`, styles in `prose.css`) is a single `role="img"`: vertical below 1024px, horizontal above. It's added to `content/projects/autoapply.mdx` under `## Architecture` and uses only facts from that file (Next.js → FastAPI → LLM pipeline (LangChain · LlamaIndex · Gemini · OpenRouter) → MongoDB, inside a Docker frame).
- **Micro-interactions (7):** a `link-draw` utility draws a terracotta underline in from the left. It's used on ExternalLink, the Button `link` variant, breadcrumbs and prose links (prose links keep a faint static underline so they're still distinguishable without colour). Buttons use `active:translate-y-px` and a smaller shadow when pressed; primary buttons get a stronger glow on hover. `CopyCheckIcon` (`components/ui`) morphs the copy icon into a check mark and is used on the contact copy-email button and code-block copy buttons. `.reveal` lifts list items as they scroll into view (`animation-timeline: view()` behind `@supports`; transform only, so contrast is never affected). It's on the client cards, gallery, outcomes and stack rows. Everything is ≤300ms; under reduced motion it's instant or static.
- **Dark "warm night paper" (8):** bg `#100E0D`, surface `#191614`, surface-2 `#201C19`, fg `#EFE8DF` (≥13.9:1), muted `#A89E93` (≥6.4:1), accent `#E8845A` (≥6.3:1; button text on accent 7.2:1). Warmer glass and highlight; ember, umber and dusk-rose blobs. The hero serif phrase gets a `--accent-glow` text-shadow in dark only. `lib/palette.ts` was updated (Calendly/OG).
- Edits outside G's own area: `components/work/ProjectRows.tsx` (passes `transitionName`, at F's request), `components/contact/CopyEmail.tsx` (check-mark icon).

### Results
- `npm run lint` ✓ · `npm run typecheck` ✓.
- Playwright (smoke + a11y + visual, 4 viewports × both themes): **240 passed, 0 failed, 28 skipped**. axe colour-contrast is blocking and passes on all 9 routes in both themes.
- Lighthouse CI (mobile, median of 3): `/` 100/100/100/100, LCP 1.06s · `/work/autoapply` 100/100/100/100, LCP 1.06s · `/writing/security-keys` 99/100/100/100, LCP 1.96s. CLS 0 everywhere. All assertions pass.
- Checked on the production build: navigating /work → /work/autoapply → /about starts a view transition each time, with no console errors.
- Screenshots: `test-results/screens/rev3/G-case-desktop-light.png`, `G-case-desktop-dark.png`, `G-case-mobile-light.png`, `G-home-desktop-dark.png`, `G-post-dark.png`.

### Caveats
- The view-transition morph runs in Chromium and recent Safari/Firefox. It only plays when the destination is prefetched, which `<Link>` does in production.
- Scroll-driven reading progress and reveal are Chromium/Safari 26+ only. Elsewhere there's no progress bar and items are simply visible.
- `CopyEmailButton` (components/home, used in the footer) still uses the text "copied ✓". To get the icon morph there too, swap in `<CopyCheckIcon copied={state === 'copied'} />`.

---
## Revision 4 (Agent I): Writing + Calendly speed + final QA

### Built
- **Post page, Medium-style:** Newsreader reading serif (`--font-reading`, loaded in `app/writing/layout.tsx` so it stays off other pages). Body is 20px/1.7 on desktop and 18px on mobile, in a 680px column. Header is tags, then a 44-56px Geist title, a serif subtitle and a byline (avatar, Hasnain, Follow link to /about, date, read time, copy-link button with live region). Also: a drop cap on desktop, 26px h2s, serif-italic blockquotes, wide figures, a 1040px cover, a TOC rail at 1280px and up (collapsed `<details>` below that), an author card (bio from `profile.positioning`), and "More from Hasnain" cards.
- **Writing index:** a featured latest card, then rows with the cover thumbnail on the right and hairline dividers.
- **Calendly:** preconnect and dns-prefetch hints in `app/layout.tsx`. A delegated warm-up on hover, focus or touch of any Calendly button or the /contact link loads widget.js and the css early. /contact renders Calendly's own iframe immediately (themed, `loading=eager`, no IntersectionObserver, no widget.js wait), with a skeleton that mimics Calendly's layout and the 8s fallback link kept. widget.js is warmed on idle for the popup buttons.

### Results
- Lint and typecheck pass. `npm run typecheck` showed errors only in the stale `.next/dev/types/validator.ts`, and none after a rebuild.
- Playwright: **266 passed, 0 failed, 30 skipped** (4 viewports, both themes, axe colour-contrast blocking). 9 new tests: writing structure, Calendly hints, hover warm-up, eager iframe.
- Lighthouse CI (median of 3), all assertions pass:

| URL | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 | 1.21s | 0 | 49ms |
| /work/autoapply | 100 | 100 | 100 | 100 | 1.06s | 0 | 53ms |
| /writing/security-keys | 100 | 100 | 100 | 100 | 1.06s | 0 | 48ms |

- **Calendly time to iframe loaded on /contact** (cold context, local prod server, 3 runs): after 3.87 / 3.52 / 3.66s (avg 3.7s). Before, approximated by the old flow of page load, then widget.js, then `initInlineWidget`: 4.01 / 4.03 / 5.59s (avg 4.5s). That is roughly 0.8s faster and more consistent. The "before" figure is a reconstruction of the old flow, not the old build. The iframe's own content can't be cached by us, so most of the remaining time is Calendly's server.
- Fixes in other agents' files: `components/work/LabList.tsx` (title link `min-h-11` on mobile, a tap-target failure on /work).
- Screenshots: `test-results/screens/rev4/I-post-desktop-light.png`, `I-post-desktop-light-full.png`, `I-post-desktop-dark.png`, `I-post-mobile-light.png`, `I-writing-index-desktop-light.png`, `I-contact-desktop-light.png`.
