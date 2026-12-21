# Portfolio v4 — Agent Execution Plan

> **For:** a coding agent (Claude Code or similar) rebuilding this portfolio end-to-end.
> **Owner:** Hasnain (hasnainzxc). **Audit date:** 2026-12-20.
> **Outcome:** a site that reads, in five seconds, as *a competent engineer who ships production systems end-to-end* — projects as the hero, writing as proof of thinking, one click to book a call. Secure headers, zero high/critical vulns, flawless on a 360px phone and a 1440px desktop.

---

## 0. Ground rules for the agent (read first, obey always)

1. **No git commits, no pushes, no PRs, no Vercel deploys.** Everything is local until the owner has tested it and says otherwise.
   - Creating a local branch/worktree is allowed (it does not commit anything).
2. **Work in an isolated worktree** so the current site stays runnable for side-by-side comparison:
   ```bash
   git worktree add ../portfolio-v4 -b v4     # from /home/hairzee/prods/portfolio-v3
   cd ../portfolio-v4
   ```
   Old site: `cd ../portfolio-v3 && npm run build && npx next start -p 3000`
   New site: `cd ../portfolio-v4 && npm run dev -- -p 3001`
3. **Do not invent facts.** Numbers, outcomes, roles, dates, client names come only from §2 (content source of truth) or from the owner. Where data is missing, write a `TODO(owner): …` placeholder and list it in the final report — never fabricate metrics.
4. **Do not copy copy.** The reference sites (§1) are pattern inspiration only. No sentences lifted from them.
5. **Respect the content gate (§2.2).** Projects marked ❓ are excluded from the build until the owner confirms them.
6. After each phase run that phase's **Verify** block. A phase is not done until every check passes. If a check can't pass, stop and report — don't paper over it.
7. Ask the owner before: adding a paid service, adding any API route/form, deleting anything outside the explicit delete list (§5.1), or changing the domain.
8. Prefer boring, well-maintained deps. Pin the versions you install. Check the latest stable with `npm view <pkg> version` instead of trusting this doc's version numbers.

---

## 1. Reference patterns (inspiration only)

| Source | Pattern | How we use it |
|---|---|---|
| sajidjaved.vercel.app | Engineering-log aesthetic: mono `key : value` status block, `// section` labels, ⌘K hint, status-bar footer | Subtle: status block in hero, mono section labels, footer status bar. Not a full terminal cosplay. |
| sajidjaved | "By the numbers" stat strip | 3–4 *defensible* numbers only |
| sajidjaved | Project rows with **year · role · team · stack (+N)** | Project card schema |
| sajidjaved | "What I do / what I don't do" | Scope section on /about — signals seniority |
| sajidjaved | "No form, no friction" contact | Contact = Calendly + copy-email, no form |
| mateozapata.dev/en | One-sentence outcome H1 with an emphasised phrase | Hero H1 |
| mateozapata | Numbered work list `01 – 0N` | Home "Selected work" |
| mateozapata | Case study: pitch → meta → hero shot → **From X → Y** outcomes → gallery → authorship | `/work/[slug]` template |
| mateozapata | Reverse-chron experience: role, dates + duration, location, bullets | Home (compact) + /about (full) |
| mateozapata | Explicit authorship block per project | "My role" block on every case study |

---

## 2. Content — source of truth

### 2.1 Profile (from `data/authors/default.md`, `config/contact.ts`, `public/static/HasnainResume2026.pdf`)

```ts
name: 'Mohd Hasnain'            // display as "Hasnain"
handle: 'hasnainzxc'
title: 'Full-Stack Engineer · AI Systems & Automation'
location: 'Islamabad, Pakistan'   timezone: 'Asia/Karachi' (PKT, UTC+5)
email: 'hasnainzxc1@gmail.com'
calendly: 'https://calendly.com/hasnainzxc1/new-meeting'
github: 'https://github.com/hasnainzxc'
linkedin: 'https://www.linkedin.com/in/hasnainzxc'   // NOTE: siteMetadata currently has it WITHOUT /in/ — bug
x: 'https://x.com/hasnainzxc'
resume: '/resume.pdf'  ← copy of public/static/HasnainResume2026.pdf
positioning (keep, it's good): "automation platforms, AI-driven tools, and scalable web systems that turn
  unstructured data into systems humans and machines can interact with efficiently."
interests (about page): scraping pipelines, structured data extraction, LLM integrations; outdoors,
  speculative fiction, Apex Legends.
```

### 2.2 Projects — content gate

| Slug | Kind | Gate | Notes |
|---|---|---|---|
| `autoapply` | case-study, **featured #1** | ✅ | Next.js + FastAPI, Gemini/LangChain/LlamaIndex/OpenRouter, MongoDB, Docker. Repo `hasnainzxc/autoapply`, live `autoapply-ai-eight.vercel.app`. Outcomes: `TODO(owner)` |
| `darkblock` | case-study | ❓ **excluded until owner confirms role** | Reference site sajidjaved.vercel.app claims Darkblock as its owner's solo work 2021–24. Only include with an honest, specific role line. |
| `shopsy` (Prislo) | case-study | ❓ **excluded until owner confirms role** | Repo link points to github.com/SageTheThird (not owner's account). |
| `dadsagree` | client | ✅ (experience: Web Developer, Jan–Dec 2023) | Remove SageTheThird repo link. |
| `yoopershirts` | client | ✅ | Shopify. No repo link. |
| `capsapparel` | client | ✅ | Fix spelling (was "Appareal"). Remove placeholder repo `github.com/your-repo/...`. |
| `midjourney-bot` | lab | ✅ | `hasnainzxc/Mid-Journey-Personal-Assistant-bot` |
| `spotify-yt-sync` | lab | ✅ | `hasnainzxc/Spotify-Playlist-Automation` |
| `altserver-automation` | lab | ✅ | `hasnainzxc/AltServer-Automation` |

Build the content layer so a gated project is a one-line frontmatter flip: `published: false`.

### 2.3 Experience (from résumé 2026 — reconcile with owner)

| Company | Role | Dates | Location | Bullets (rewrite tighter, keep facts) |
|---|---|---|---|---|
| Independent | Full-Stack Engineer | Feb 2024 – present | Remote | AI-powered web apps & tools (prompt engineering, scraping for LLMs); Web3 utilities (rug-check tools) |
| Dads Agree | Web Developer | Jan 2023 – Dec 2023 | Michigan, US (remote) | Content deployment time reduced (résumé says "20" — `TODO(owner)`: 20%?); JS front-end → back-end processing; custom e-commerce themes |
| Simply Best Of | Writer-Editor-Manager | Mar 2022 – Nov 2022 | Michigan, US (remote) | +25% revenue via keyword strategy; managed 7 writers; pages from 13th → 1st |

Conflicts to flag in the final report (do not resolve yourself): author page says company "Darkblock"; résumé summary says "4+ years" — verify against dates.

### 2.4 Writing
6 posts in `data/blog/*.mdx` (2021–2023, images hot-linked from miro.medium.com). Migrate all. Add optional `canonicalUrl` frontmatter (owner to fill if they're Medium cross-posts). Download hero images locally (§6, S7).

### 2.5 Not the owner's content → delete
`data/courses/**` (Go + System Design, ~90 lessons) and `public/static/courses/**` came from the upstream template (karanpratapsingh/portfolio) and aren't routed. Delete.

---

## 3. Audit findings (current site, verified 2026-12-20)

Verified with: `next build` (passes), `npm audit --omit=dev`, Playwright via system Chrome at 390×844 and 1440×900 on `/`, `/about`, `/projects`, `/projects/autoapply`, `/blog`, `/blog/security-keys`, `/contact`.

### 3.1 Security

| ID | Severity | Finding | Fix in v4 |
|---|---|---|---|
| S1 | **Critical** | `npm audit --omit=dev`: **32 vulns (2 critical, 15 high)** — `next@12.1.5` (critical), `form-data` (critical), `sharp`, `qs`, `semver`, `tar-fs`, `js-yaml`, `postcss`, `braces`, `nanoid`… | Fresh stack on latest stable versions. Gate: 0 high/critical. |
| S2 | High | Next 12 is EOL; no security patches. Preact aliased over React in client prod builds (`next.config.js` webpack alias) — unsupported combination. | Next latest + React 19, no Preact. |
| S3 | Medium | CSP has `'unsafe-eval'` and `'unsafe-inline'` in `script-src`, `connect-src *`, `img-src *`; allowlists unused hosts (googletagmanager, drive.google.com, drawsql.app, youtube). No `object-src`, `base-uri`, `form-action`, `frame-ancestors`. | Strict CSP (§6). |
| S4 | Medium | 4 unused public API routes (`pages/api/{buttondown,convertkit,klaviyo,mailchimp}.ts`): no method check, no input validation, return raw `error.message` to the client. Live attack surface for nothing. | Delete. v4 ships **zero** API routes. |
| S5 | Low | `.gitignore` ignores `.env.local` etc. but not `.env` itself. | `.env*` + `!.env.example`. |
| S6 | Low | `.history/` (~200 editor-backup files) is committed — leaks old config versions. Checked: no secrets found in git history. | Delete + gitignore. |
| S7 | Low | Images hot-linked from imgur / miro.medium.com / opengraph.githubassets.com → third-party tracking, link rot, broad `images.domains`. | Self-host all media; `images.remotePatterns` empty (or GitHub OG only). |
| S8 | Info | Résumé PDF contains a personal mobile number and is publicly served. | Ask owner whether to publish a redacted PDF. |
| S9 | Info | `target="_blank"` links without `rel="noopener noreferrer"` (SocialIcons, DeploymentList, AuthorLayout). Modern browsers default to noopener, but be explicit. | `ExternalLink` component always sets rel. |

### 3.2 Bugs & content defects

| ID | Finding | Where |
|---|---|---|
| B1 | `siteUrl: 'Hasnainzxc.co'` — no protocol, so canonical, OG, sitemap and RSS URLs are invalid. | `data/siteMetadata.js` |
| B2 | `siteLogo: '/static/images/logo.png'` — file doesn't exist. | `data/siteMetadata.js` |
| B3 | LinkedIn URL missing `/in/` in metadata. | `data/siteMetadata.js` |
| B4 | Darkblock/Shopsy/Dads Agree/Yooper/Caps screenshots are bare imgur IDs (`'OuDBzls.png'`) — depend on runtime prefixing to imgur. | `config/projects.ts` |
| B5 | Placeholder repo `github.com/your-repo/capsappareal`; "Appareal" typo; `Stack.Wordpress` casing. | `config/projects.ts` |
| B6 | Contact CTA is a `<span role="button" tabIndex=0>` with `onClick` only → can't be activated with Enter/Space. (The Calendly popup itself works.) | `pages/contact.tsx` |
| B7 | Identity mismatch: home says "Hi, I am Heyzee", metadata "Hasnain", résumé "Mohd Hasnain". | Home/Banner |
| B8 | `/projects` heading is "Full-Time" but lists client and freelance work. | `pages/projects/index.tsx` |
| B9 | 4 résumé PDFs shipped; only 2026 is current. | `public/static/` |
| B10 | Heavy assets: `avatar.jpg` 1.5 MB, `banner.jpg` 1.0 MB, `public/static/projects` 14 MB. | `public/static/` |

### 3.3 UI / UX / mobile (from screenshots)

| ID | Finding |
|---|---|
| U1 | **Home is nearly empty**: "Hi, I am Heyzee / Full-Stack Software Engineer / Read more about me or contact me". No projects, no CTA, no proof. Biggest single problem. |
| U2 | Header has no wordmark/name — left side is empty at both breakpoints. |
| U3 | Project titles are marketing headlines ("Revolutionizing Content with Web3 - Unlock, Engage, and Monetize with NFTs!") — reads as copywriter, not engineer. |
| U4 | Case-study page on mobile = one long paragraph wall under a 4-line H1. No meta, outcomes, structure. |
| U5 | Missing `alt`: 9 images on `/projects`, 6 on `/projects/autoapply`, 1 on `/about`, 1 on a post. |
| U6 | Tap targets < 32px: 21 on `/projects`, 29 on `/blog` (tag chips, links). Mobile target ≥ 44px. |
| U7 | Generic template look (Open Sans, cyan links, random rough-notation highlight colours). Nothing ownable. |
| U8 | No horizontal overflow at 390px and no console errors — keep it that way. |

---

## 4. Target architecture

### 4.1 Stack

| Concern | Choice |
|---|---|
| Framework | **Next.js latest stable, App Router**, React 19, TypeScript `strict` |
| Styling | **Tailwind CSS v4** + CSS-variable tokens |
| Content | **Velite** (zod-validated MDX collections). Fallback if Velite is incompatible with the Next version: `@next/mdx` + `gray-matter` + zod. |
| Code blocks | `rehype-pretty-code` (Shiki), build-time |
| Motion | `motion` — sparingly |
| Command palette | `cmdk` |
| Fonts | `next/font` — **Geist Sans** + **Geist Mono** |
| Booking | Calendly **inline embed** on `/contact` (lazy, on visibility) + popup from ⌘K and CTA buttons |
| Analytics | `@vercel/analytics` + `@vercel/speed-insights` |
| Comments | Giscus on posts — optional, only if owner wants it (`TODO(owner)`) |
| SEO | `generateMetadata`, `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml/route.ts`, `opengraph-image.tsx`, JSON-LD `Person` + `BlogPosting` + `CreativeWork` |
| Lint/format | ESLint (flat config, `next/core-web-vitals`), Prettier + tailwind plugin |
| Testing | Playwright (smoke + visual + a11y via `@axe-core/playwright`), Lighthouse CI run locally |
| Package manager | npm (keep; there are both `package-lock.json` and `yarn.lock` — delete `yarn.lock`) |

### 4.2 Directory layout

```
app/
  layout.tsx                 # fonts, theme, header, footer, analytics, ⌘K provider
  page.tsx                   # home
  work/page.tsx
  work/[slug]/page.tsx
  writing/page.tsx
  writing/[slug]/page.tsx
  about/page.tsx
  contact/page.tsx
  not-found.tsx
  opengraph-image.tsx        # + per-route OG
  sitemap.ts  robots.ts  rss.xml/route.ts
  styleguide/page.tsx        # dev-only (notFound() in production)
components/
  ui/        Button, Chip, Kbd, StatusDot, Card, Container, Section, Heading, ExternalLink
  site/      Header, MobileNav, Footer, ThemeToggle, CommandMenu, CalendlyButton, CalendlyInline
  home/      Hero, StatusBlock, Stats, SelectedWork, ExperienceList, LatestWriting, CtaBand
  work/      ProjectRow, ProjectMeta, Outcomes, StackGroups, Gallery, MyRole, ProjectNav
  mdx/       MDXComponents, Callout, Figure, ArchitectureDiagram
content/
  profile.ts  experience.ts  tech.ts
  projects/*.mdx
  writing/*.mdx
lib/  metadata.ts  utils.ts  dates.ts
public/  resume.pdf  images/projects/<slug>/*  images/writing/<slug>/*  avatar.webp
tests/  smoke.spec.ts  a11y.spec.ts  visual.spec.ts
velite.config.ts  next.config.ts  playwright.config.ts  lighthouserc.json
```

### 4.3 Routes & redirects

```
/  /work  /work/[slug]  /writing  /writing/[slug]  /about  /contact  /resume.pdf  /rss.xml  /sitemap.xml
```
Permanent redirects in `next.config.ts`: `/projects` → `/work`, `/projects/:slug` → `/work/:slug`, `/blog` → `/writing`, `/blog/:slug*` → `/writing/:slug*`, `/blog/page/:n` → `/writing`, `/tags` → `/writing`, `/tags/:tag` → `/writing?tag=:tag`, `/static/HasnainResume2026.pdf` (and older) → `/resume.pdf`.

### 4.4 Content schemas (zod via Velite)

```ts
// projects
slug: string; title: string;            // short product name, e.g. "AutoApply"
pitch: string;                          // ≤ 110 chars, engineer voice
year: string;                           // "2024" | "2024–2025"
role: string;                           // "Solo — design, backend, infra"
team: string;                           // "solo" | "3 engineers"
status: 'live' | 'archived' | 'in-progress';
kind: 'case-study' | 'client' | 'lab';
featured: boolean; order: number; published: boolean;
outcomes: { from: string; to: string }[];     // may be empty → section hidden
stack: { group: 'frontend'|'backend'|'ai'|'data'|'infra'|'mobile'|'cms'; items: TechId[] }[];
links: { live?: url; repo?: url; docs?: url; store?: url };
cover: image; gallery: image[];          // local paths only
// MDX body sections: ## Problem, ## Architecture, ## Decisions, ## My role

// writing
title; date; updated?; summary; tags: string[]; draft: boolean; canonicalUrl?: url; cover?: image
```
`TechId` comes from `content/tech.ts` (merge `config/stack.ts` + `config/colors.ts`: `id → { label, color, icon? }`). Unknown IDs fail the build.

---

## 5. Execution phases

### Phase 1 — Clean slate (worktree `../portfolio-v4`)

1. Create worktree (§0.2).
2. **Delete** (§5.1 list below).
3. Scaffold Next latest + TS + Tailwind v4 + ESLint in place (keep `public/`, `data/blog`, `data/authors`, `config/` temporarily as migration sources under `_legacy/`).
4. `.gitignore`: add `.env*`, `!.env.example`, `.history/`, `.velite/`, `test-results/`, `playwright-report/`, `.lighthouseci/`.
5. `.env.example`: only vars actually used (Giscus, if kept).

#### 5.1 Delete list
`.history/` · `pages/` · `components/` (old) · `layouts/` · `lib/` (old) · `css/` · `scripts/` · `data/courses/` · `public/static/courses/` · `data/references-data.bib` · `config/` (after migration) · `yarn.lock` · `CODE_OF_CONDUCT.md` · `CONTRIBUTING.md` · `.github/issue_template.md` · `.github/pull_request_template.md` · `public/static/HasnainResume.pdf` · `…2023.pdf` · `…2024.pdf` · `.husky/` (re-add later only if owner wants) · `jsconfig.json`.

**Verify**
```bash
npm run build && npm run lint
npm audit --omit=dev --audit-level=high   # must exit 0
test ! -d .history && test ! -d data/courses
```

### Phase 2 — Design system

Tokens (`app/globals.css`, Tailwind v4 `@theme`):

| Token | Dark (default) | Light |
|---|---|---|
| `--bg` | `#0A0A0B` | `#FAFAF9` |
| `--surface` | `#111113` | `#FFFFFF` |
| `--border` | `#1F1F23` | `#E7E5E4` |
| `--fg` | `#EDEDEF` | `#0A0A0B` |
| `--muted` | `#8B8B93` | `#57534E` |
| `--accent` | `#3DDC84` (signal green) — `TODO(owner)`: or amber `#F5A524` | darker variant passing AA on white (`#15803D`) |

- Type scale: 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64 (clamp for H1: `clamp(2.25rem, 5vw + 1rem, 4rem)`).
- Mono (Geist Mono) for: labels, meta, dates, stats, status block, chips, kbd.
- Layout: max-width 1120px, side padding 20px mobile / 32px desktop. Section spacing 96px mobile / 128px desktop.
- Borders: 1px hairlines; no drop shadows; radius 10px cards, 6px chips.
- Accent use limited to: status dot, links on hover, focus ring, emphasised hero phrase, primary button.
- Focus: `outline: 2px solid var(--accent); outline-offset: 3px` on `:focus-visible` everywhere.
- `::selection` accent bg.
- Motion: 200–300ms ease-out, fade-up once on scroll, counter tick on view. **All disabled under `prefers-reduced-motion`.**
- Theme: `next-themes` (or a 20-line custom script) with `data-theme`, no flash, default `system`.

Primitives: Button (primary / ghost / link, all ≥44px tall on touch), Chip, Kbd, StatusDot (pulsing when available), Card, Container, Section (`label` prop renders `// label` in mono), Heading, ExternalLink (adds `↗`, `rel="noopener noreferrer"`, `target="_blank"`).

Build `/styleguide` showing every primitive in both themes (404 in production).

**Verify**: `/styleguide` renders in both themes; axe reports 0 violations on it; contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI.

### Phase 3 — Content layer

1. `content/profile.ts`, `content/experience.ts`, `content/tech.ts` from §2.
2. Migrate projects → `content/projects/<slug>.mdx` with new schema. Rewrite titles to product names, pitches in engineer voice (`TODO(owner)` for unknown outcomes). Gated projects get `published: false`.
3. Download every remote image (imgur IDs → `https://i.imgur.com/<id>`, Medium images, GitHub OG) into `public/images/...`. Convert to WebP/AVIF, max 2000px wide (`sharp` CLI script in `scripts/optimize-images.mjs`, run once, then delete the script or keep under `scripts/` — owner's choice). Record any URL that 404s in the final report.
4. Migrate posts → `content/writing/*.mdx`. Keep slugs identical.
5. Copy résumé 2026 → `public/resume.pdf`.
6. Compress `avatar.jpg` → `avatar.webp` (≤ 150 KB).

**Verify**
```bash
npm run build                      # Velite must fail on bad frontmatter — test by breaking one field, then revert
grep -rE "imgur|miro.medium|your-repo|SageTheThird" content/ public/ && exit 1 || echo clean
du -sh public/images               # target < 6 MB total
```

### Phase 4 — Pages

#### Header (all pages)
Left: wordmark `hasnain` + mono `.dev`-style suffix or `~/hasnain` (pick one, keep subtle). Right (≥768px): Work · Writing · About · Contact · `⌘K` kbd · theme toggle. Mobile (<768px): wordmark · theme toggle · menu button (≥44px) → full-screen sheet with large links, Book a call button, socials; closes on route change, Esc, and backdrop; focus-trapped; body scroll locked. Sticky header with backdrop blur after 8px scroll.

#### Home `/`
1. **Hero** — H1 (pick from §7), 45-word intro, CTAs: `Book a call` (primary, Calendly popup) · `View work` · `résumé.pdf ↓`.
   **Status block** (mono, right column desktop / below on mobile):
   ```
   role    : full-stack · AI systems
   focus   : scraping → structured data → LLM automation
   based   : Islamabad, PK · remote · any TZ
   status  : ● available for contract & full-time
   ```
2. **By the numbers** — 3–4 stats from `profile.stats`; hidden entirely if owner hasn't provided them.
3. **`// selected work`** — numbered rows `01…` from `featured && published`. Row: number · title · pitch · year · role · 3 stack chips +N. Desktop hover reveals cover image floating near cursor (disabled on touch & reduced-motion). Mobile: stacked cards with cover on top. Link "All work →".
4. **`// experience`** — compact list (company, role, dates + computed duration, 1–2 bullets). Link "Full story →" /about.
5. **`// writing`** — latest 3 posts (title, date, reading time).
6. **CTA band** — "Got a workflow that eats someone's week? Let's turn it into software." + Book 30 min + Copy email (clipboard + toast).

#### Work `/work`
Three sections: **Case studies** (rows as home) · **Client work** (compact grid: name, what, stack, live link) · **Lab** (side projects: name, one line, language, repo link). Filter chips by stack group (client-side, URL `?stack=`).

#### Case study `/work/[slug]`
1. Breadcrumb `work / autoapply` (mono)
2. Title + pitch
3. **Meta grid** (2 cols mobile, 4 desktop): Year · Role · Team · Status — then link buttons Live ↗ · Repo ↗ · Docs ↗
4. Hero image in a minimal browser-chrome frame (`next/image`, `priority`, correct `sizes`)
5. **Outcomes** — `From X → Y` list (hidden if empty)
6. MDX body: Problem · Architecture (diagram component) · Decisions · Stack (grouped chips)
7. Gallery — grid + keyboard-navigable lightbox (Esc, ←/→), alt text required
8. **My role** — authorship callout
9. Prev / next project

#### Writing `/writing` and `/writing/[slug]`
Index: list grouped by year, tag filter (`?tag=`), reading time. Post: title, date, reading time, tags, sticky TOC on ≥1024px (collapsible on mobile), Shiki code blocks with copy button and filename, heading anchors, prev/next, canonical link if `canonicalUrl`, optional Giscus (lazy).

#### About `/about`
Portrait + story (from author bio, tightened) · **How I work** (4 steps: understand → design → build → operate) · **What I do / what I don't** · **Toolbelt** (grouped from `tech.ts`, mono) · full experience timeline · "Off the clock" (outdoors, sci-fi, Apex).

#### Contact `/contact`
Heading "Fastest path: book 30 minutes." · Calendly **inline** embed (lazy, min-height 700px desktop / 1000px mobile, themed via URL params `background_color`, `text_color`, `primary_color`) · side panel: copy-email button, LinkedIn, GitHub, X, location + local time (live clock in PKT), "Recruiters: include role, comp range, remote policy." Fallback link if Calendly fails to load.

#### ⌘K Command menu
Opens with ⌘K / Ctrl+K and from the header kbd button (also on mobile via menu sheet). Groups: Navigate (pages) · Projects · Writing · Actions (Book a call, Copy email, Download résumé, Toggle theme, Open GitHub/LinkedIn). Fully keyboard operable; `role="dialog"`, labelled.

#### 404
Mono `404 · route not found` + links to Home / Work / Writing + ⌘K hint.

#### Footer
Mono status bar: `● online · Islamabad · <live PKT time> · build <short git sha>` (sha via `process.env.VERCEL_GIT_COMMIT_SHA ?? git rev-parse --short HEAD` at build time) + socials + RSS + © year.

**Verify** — every route renders, all redirects return 308 to the right target:
```bash
for p in / /work /work/autoapply /writing /writing/security-keys /about /contact /resume.pdf /rss.xml /sitemap.xml /robots.txt; do
  printf "%s " $p; curl -s -o /dev/null -w "%{http_code}\n" localhost:3001$p; done
for p in /projects /projects/autoapply /blog /blog/security-keys /tags/ios; do
  printf "%s → " $p; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" localhost:3001$p; done
```

### Phase 5 — Security hardening

1. **Headers** in `next.config.ts` `headers()` for `/(.*)`:
   ```
   Content-Security-Policy:
     default-src 'self';
     script-src 'self' 'unsafe-inline' https://assets.calendly.com https://va.vercel-scripts.com https://giscus.app;
     style-src 'self' 'unsafe-inline' https://assets.calendly.com;
     img-src 'self' data: blob:;
     font-src 'self';
     connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com;
     frame-src https://calendly.com https://giscus.app;
     object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';
     upgrade-insecure-requests
   Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
   X-Content-Type-Options: nosniff
   Referrer-Policy: strict-origin-when-cross-origin
   Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()
   Cross-Origin-Opener-Policy: same-origin
   X-Frame-Options: DENY
   ```
   - `'unsafe-inline'` for scripts is tolerated only because the site is fully static; preferred upgrade is a **nonce-based CSP via middleware/proxy** (`'nonce-…' 'strict-dynamic'`). Try nonce first; if it forces dynamic rendering of every page, fall back to the static CSP above and note it in the report.
   - No `'unsafe-eval'` in production. Dev-only relaxation allowed behind `process.env.NODE_ENV === 'development'`.
   - Remove giscus hosts if comments aren't enabled.
2. **Zero API routes, zero forms.** Clipboard copy for email instead of a form.
3. `images.remotePatterns: []` (everything local).
4. All external links via `ExternalLink` (`rel="noopener noreferrer"`).
5. MDX: only local, trusted content; no `dangerouslySetInnerHTML` outside JSON-LD (which must be `JSON.stringify` output with `<` escaped as `\u003c`).
6. `.gitignore` per Phase 1. Run a secret scan of the worktree before handing back:
   ```bash
   grep -rEn "(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|AIza[0-9A-Za-z_-]{30,})" --exclude-dir=node_modules --exclude-dir=.next . || echo "no secrets"
   ```
7. Add `.github/dependabot.yml` (npm, weekly) — file only, nothing pushed.
8. Résumé: ask owner (S8) about redacting the phone number; if they provide a redacted PDF, use it.

**Verify**
```bash
npm audit --omit=dev --audit-level=high                       # exit 0
npm run build && npx next start -p 3001 &
curl -sI localhost:3001 | grep -iE "content-security|strict-transport|x-content-type|referrer|permissions|cross-origin-opener|x-frame"
# Calendly popup + inline both load with zero CSP violations in console (Playwright test asserts this)
```

### Phase 6 — Quality: responsive, a11y, performance, SEO

**Playwright config**: projects `mobile-360` (360×740), `mobile-390` (390×844, iPhone UA, touch), `tablet` (768×1024), `desktop` (1440×900); both colour schemes. If bundled browsers are missing use `executablePath: '/usr/bin/google-chrome'` (system Chrome exists on this machine).

`tests/smoke.spec.ts` — for every route × viewport:
- HTTP 200, no console errors, no failed requests, no CSP violations
- `document.documentElement.scrollWidth <= innerWidth` (no horizontal overflow)
- every `<img>` has non-empty `alt` (or `alt=""` + `aria-hidden` if decorative)
- every interactive element ≥ 44×44 on mobile projects (`a, button, [role=button]`, excluding inline prose links)
- exactly one `<h1>`; heading levels don't skip
- mobile: menu opens, traps focus, closes on Esc and on link click; body scroll locked while open
- ⌘K opens, filters, navigates with keyboard
- Contact: Calendly iframe appears (inline) and popup opens from the hero CTA
- Theme toggle persists across reload with no flash (screenshot before hydration)

`tests/a11y.spec.ts` — `@axe-core/playwright`, 0 violations (serious/critical) on every route, both themes.

`tests/visual.spec.ts` — full-page screenshots per route × viewport × theme saved to `test-results/` for owner review (no baseline assertions on first run).

**Performance budgets** (Lighthouse CI, local, `lighthouserc.json`, mobile preset):
- Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100 on `/`, `/work/autoapply`, `/writing/security-keys`
- LCP < 2.0s, CLS < 0.05, TBT < 150ms
- First-load JS for `/` < 110 KB gzip
- Every image via `next/image` with explicit `sizes`; hero image `priority`; fonts `display: swap` and subset

**SEO**
- `metadataBase` = canonical domain (`TODO(owner)`: `https://hasnainzxc.co` or the vercel.app URL) — fixes B1
- Per-page title template `%s · Hasnain`, description, canonical, OG + Twitter cards
- Dynamic OG images (`opengraph-image.tsx`) in the site's type + palette: name, page title, accent bar
- JSON-LD: `Person` (home/about), `BlogPosting` (posts), `CreativeWork` (case studies)
- `sitemap.ts` includes all published projects and posts with `lastModified`
- `rss.xml` for writing

**Verify**
```bash
npx playwright test                        # all green
npx lhci autorun                           # budgets pass
```

### Phase 7 — Owner review handoff (no commit)

Produce `docs/V4_REPORT.md` in the worktree containing:
1. How to run: `cd ../portfolio-v4 && npm i && npm run build && npx next start -p 3001`
2. Screenshot index (paths under `test-results/`) for mobile/desktop × light/dark
3. Test + Lighthouse + `npm audit` results (paste summaries)
4. Every `TODO(owner)` with file:line
5. Content conflicts found (§2.3) and any 404'd image URLs
6. Anything deviating from this plan and why
7. Suggested commit grouping for when the owner decides to commit (do **not** commit)

Stop there.

---

## 6. Copy direction (drafts in owner's voice — owner picks)

**Hero H1**
- A. "I turn messy, unstructured data into software that *runs the work for you*."
- B. "Scraping pipelines, LLMs and web apps — *wired into one system that ships*."
- C. "I build the automation layer between *raw data and real decisions*."

**Intro**
"Full-stack engineer focused on AI-driven automation. I design the pipeline, write the backend, build the interface and deploy it — from scraping and structured extraction to LLM orchestration and the product people actually click. Currently independent, working with founders and small teams."

**Section labels:** `// selected work · 2023 → now`, `// experience`, `// writing`, `// toolbelt`
**CTA band:** "Got a workflow that eats someone's week? Let's turn it into software."
**Contact:** "Fastest path: book 30 minutes. Prefer async? Email two lines on what you're building."
**What I do:** AI automation platforms · data/scraping pipelines · LLM integrations · full-stack product builds.
**What I don't (owner to confirm):** pure visual design · WordPress theme tweaks as a primary role.

AutoApply case study draft pitch: "Paste a job URL; get a tailored résumé, cover letter and a filled application — LLM pipeline over FastAPI, Next.js front end."

---

## 7. Open questions for the owner (agent: list unanswered ones in the final report)

1. Darkblock and Shopsy/Prislo — your exact role on each, or drop them?
2. Canonical domain: `hasnainzxc.co` or the Vercel URL?
3. 3–4 numbers you can defend for "By the numbers".
4. AutoApply real outcomes (time saved, users, applications processed)?
5. Accent: green or amber? Hero A / B / C?
6. Giscus comments on posts — keep?
7. Are the 6 posts your Medium articles (for `canonicalUrl`)?
8. Publish résumé with phone number, or a redacted version?
9. Display name: "Hasnain" everywhere (drop "Heyzee")?
