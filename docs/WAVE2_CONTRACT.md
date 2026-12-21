# Wave 2 contract (read before coding)

Spec: docs/AGENT_PLAN.md (Phase 4 pages, §6 copy). Foundation is built — reuse it, don't rebuild it.

## Rules
- No git commit/push/stash/reset. No deploys. Local only.
- Edit ONLY files you own (table below). Need a change elsewhere? Don't make it — put it in your final report.
- Never show "TODO(owner)" to visitors: use `isPlaceholder()` to hide fields; hide whole sections when data is empty (outcomes, stats, gallery, stack).
- Don't invent facts or metrics. Copy in a crisp engineer voice; no lifted sentences from other portfolios.
- Mobile-first: works at 360px, tap targets ≥44px, no horizontal overflow, `next/image` with `sizes`, alt text on every image, one `<h1>` per page, reduced-motion respected.
- Server components by default; `"use client"` only where needed.
- Before finishing: `npm run lint && npx tsc --noEmit && npm run build` must pass. Another agent may be mid-edit; if the build breaks in a file you don't own, wait 60s and retry (up to 5x), then report.

## Ownership
| Agent | Owns |
|---|---|
| C — Home & Work | `app/page.tsx`, `app/work/page.tsx`, `app/work/[slug]/page.tsx`, `components/home/**`, `components/work/**` |
| D — Writing/About/Contact/SEO | `components/mdx/**` (incl. existing MDXContent), `app/writing/**`, `app/about/**`, `app/contact/**`, `app/not-found.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml/**`, `app/opengraph-image.tsx`, `app/**/opengraph-image.tsx` (incl. `app/work/[slug]/opengraph-image.tsx`), `lib/jsonld.ts`, `components/writing/**`, `components/about/**`, `components/contact/**` |
| E — Security/⌘K/Calendly | `next.config.ts`, `app/layout.tsx`, `components/site/CommandMenu.tsx`, `components/site/CalendlyButton.tsx`, `lib/calendly.ts`, `components/site/index.ts`, `.github/dependabot.yml`, `package.json` (deps — others ask E via report) |

Shared dependencies created FIRST by their owners (others: poll every 60s for ≤12 min with `sleep 60`, meanwhile build everything else):
- **E creates first:** `components/site/CalendlyButton.tsx` → `CalendlyButton({ children, variant?, size?, className? })` (wraps `Button` props, opens Calendly popup, falls back to href=profile.calendly) and `lib/calendly.ts` → `openCalendly(): void`, `loadCalendly(): Promise<void>`, `calendlyThemeUrl(base: string, theme: 'dark'|'light'): string`.
- **D creates first:** `components/mdx/components.tsx` → `export const mdxComponents: MDXComponentsMap` (anchored headings, `pre` with copy button + filename, `img` → next/image-friendly figure, `a` → Link/ExternalLink, `Callout`, `Figure`). C passes it to `MDXContent` for case-study bodies.

## Foundation API (exact)
- `lib/content.ts`: `getProjects(opts?: { kind?: 'case-study'|'client'|'lab'; featured?: boolean }): Project[]` · `getProject(slug)` · `getPosts(): Post[]` (newest first) · `getPost(slug)` · `isPlaceholder(v?: string|null): boolean` · types `Project`, `Post`, `ProjectKind`. Unpublished/draft hidden only in production.
- Project: `slug,title,pitch,year,role,team,status('live'|'archived'|'in-progress'),kind,featured,order,published,outcomes[{from,to}],stack[{group,items:TechId[]}],links{live?,repo?,docs?,store?},cover?,gallery[],body,permalink('/work/<slug>')`
- Post: `slug,title,date,updated?,summary,tags[],draft,canonicalUrl?,cover?,toc,body,readingTime,wordCount,permalink('/writing/<slug>')`
- `lib/site.ts`: `SITE_URL, SITE_NAME, BUILD_SHA, nav[{href,label}], socials[{href,label}]` · `lib/utils.ts`: `cn(...)`, `isExternalHref(href)`
- `content/tech.ts`: `tech, TechId, techIds, techLabel(id)` · `content/experience.ts`: `experience: {company,role,start:'YYYY-MM',end:string|null,location,url?,bullets}[]`
- `content/profile.ts`: `profile` = `name, displayName, handle, title, location, locationShort, timezone, timezoneLabel, email, calendly, resume, available, availability, links{github,linkedin,x}, headline{before,emphasis,after}, intro, positioning, status[{key,value}], interests{work,life}, whatIDo, whatIDont, stats: Stat[]` (empty → hide stats section)
- `components/ui`: `Button({variant?:'primary'|'ghost'|'link', size?:'md'|'sm', href?, external?, download?, className?, ...})`, `buttonClasses()`, `Chip({tone?:'default'|'accent'})`, `Kbd`, `StatusDot({available?, label?})`, `Card({as?, interactive?})`, `Container({as?})`, `Section({label?, action?, id?, contained?=true})`, `Heading({level?:1-4, size?:'display'|'xl'|'lg'|'md'|'sm'})`, `ExternalLink({href, arrow?=true})`
- `components/site`: `Header, MobileNav, Footer, PktClock, ThemeProvider, ThemeToggle, CommandMenuButton, openCommandMenu(), OPEN_COMMAND_MENU_EVENT='open-command-menu'`
- `components/mdx/MDXContent({code, components?})` — server-only.
- Tailwind tokens: `bg surface surface-2 border border-strong fg muted accent accent-fg accent-soft`, `text-display`, `rounded-chip rounded-card`, `py-section md:py-section-lg`, `max-w-site`, `animate-pulse-dot animate-fade-up`, `font-mono`.
- Images: local strings under `/images/...` (public). Velite import alias `#site/content` → `./.velite`.
