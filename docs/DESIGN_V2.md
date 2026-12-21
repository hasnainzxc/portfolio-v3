# Design v2 — light-first, indigo, liquid-glass controls

Owner decisions (2026-12-20): **light theme default** (dark optional), **electric indigo accent**, **glass on the controls layer only** (Apple HIG: glass belongs to navigation/controls, never content).

## Tokens
| Token | Light (default) | Dark |
|---|---|---|
| bg | `#FAFAF9` | `#0B0C10` |
| surface (cards, solid) | `#FFFFFF` | `#121318` |
| surface-2 | `#F4F4F5` | `#181A20` |
| border (hairline) | `#E5E7EB` | `rgba(255,255,255,.08)` |
| border-strong | `#D4D4D8` | `rgba(255,255,255,.16)` |
| fg | `#0B0D12` | `#E6E8EE` |
| muted | `#5B6170` (≥4.5:1 on bg) | `#9AA0AE` |
| accent | `#2F45E0` | `#8AA0FF` |
| accent-fg (text on accent) | `#FFFFFF` | `#0B0C10` |
| accent-soft | `rgba(47,69,224,.08)` | `rgba(138,160,255,.12)` |
| focus ring | 2px solid accent, 2px offset (solid, never glass) | same |
Status dot: accent (pulsing) — no green anywhere. Verify every pair with a contrast check, including text on glass over the blobs.

## Glass recipe (globals.css)
```css
:root{--glass-bg:rgba(255,255,255,.62);--glass-border:rgba(255,255,255,.7);--glass-ring:rgba(15,23,42,.08);
 --glass-hi:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(15,23,42,.04);
 --glass-shadow:0 8px 30px rgba(15,23,42,.08),0 1px 2px rgba(15,23,42,.06)}
[data-theme=dark]{--glass-bg:rgba(24,26,32,.55);--glass-border:rgba(255,255,255,.12);--glass-ring:rgba(0,0,0,.4);
 --glass-hi:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -1px 0 rgba(0,0,0,.3);
 --glass-shadow:0 10px 40px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.4)}
.glass{background:var(--glass-bg);border:1px solid var(--glass-border);
 box-shadow:var(--glass-hi),var(--glass-shadow),0 0 0 .5px var(--glass-ring);
 -webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);isolation:isolate}
/* specular edge: .glass::before — linear-gradient(135deg,rgba(255,255,255,.55),transparent 35%,transparent 65%,rgba(255,255,255,.25)),
   masked to a 1px ring (mask-composite: exclude), pointer-events:none, border-radius:inherit */
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
 .glass{background:rgba(255,255,255,.94)} [data-theme=dark] .glass{background:rgba(24,26,32,.94)}}
@media (prefers-reduced-transparency:reduce){.glass{backdrop-filter:none;-webkit-backdrop-filter:none;background:#fff}
 [data-theme=dark] .glass{background:#14161b}}
@media (prefers-contrast:more), (forced-colors:active){.glass{backdrop-filter:none;background:Canvas;border-color:CanvasText}}
```
**Refraction (Chromium only, progressive enhancement):** inline SVG filter `#lg-refract` (feTurbulence/feImage → feDisplacementMap scale 20–30, xChannelSelector R, yChannelSelector G) applied via a `.glass-refract` class added from JS only when Chromium (`navigator.userAgentData?.brands` includes Chromium) AND viewport ≥ 768px AND not reduced-motion/transparency. Only on the nav pill. Never on mobile.

## Where glass goes (max 3 glass elements visible at once, never nested)
Yes: floating nav pill (desktop) / top bar (mobile), ⌘K dialog, mobile menu sheet, hero status card, theme toggle + ⌘K button inside the pill, secondary ("ghost") buttons, toasts (copy-email).
No: project rows/cards, experience, blog body, code blocks, case-study content, Calendly embed, footer → flat `surface` with hairline borders.

## Header
Desktop: floating, centered pill (`max-w-fit`, rounded-full, top 16px, sticky) containing wordmark · nav · ⌘K · theme toggle. Active link = accent-soft pill. Mobile: full-width glass bar (rounded-2xl, 8px inset) with wordmark, theme toggle, menu button.

## Background (fixed, behind everything, `pointer-events:none`, `aria-hidden`)
Base = bg token. 3 radial blobs, 560–700px, `filter: blur(80px)`: indigo `rgba(47,69,224,.12)` top-left, cyan `#7dd3fc` @ .18 top-right, peach `#fed7aa` @ .15 mid-left; opacity ×.6 in dark. Optional 24px dot grid `rgba(15,23,42,.04)` with radial mask fade on the hero only. Grain optional (3%, multiply). Blobs static by default; slow 50s drift only when `prefers-reduced-motion: no-preference`, and disabled < 768px.

## Typography & polish
- Geist Sans for display/body, Geist Mono for meta/labels/numbers (tabular-nums).
- Hero H1: tighter tracking (-0.035em), the emphasised phrase in accent (optionally a subtle indigo→violet `#6D5BFF` gradient text in light only — keep AA).
- Section labels `// selected work` stay mono, muted, small caps-like tracking.
- Cards: white surface, 1px hairline, radius 16px, hover → border-strong + 2px lift (transform only, reduced-motion safe).
- Buttons: primary = solid accent, rounded-full, 44px; ghost = glass, rounded-full.
- Chips: rounded-full, surface-2, mono 12px.
- Spacing: keep generous rhythm; avoid the large empty top-right area on desktop hero — status card vertically centered with the H1.

## Theme behaviour
`next-themes`: `defaultTheme="light"`, `enableSystem={false}` (owner wants light first; manual toggle persists). `color-scheme` set per theme. No flash.

## Performance / a11y guardrails
Blur ≤ 20px; no animated size on glass elements; no glass on glass; Safari `-webkit-` prefix; body text never on glass; focus rings solid; axe colour-contrast must pass in both themes; Lighthouse a11y 100.

---
## Revision 2 (owner feedback, 2026-12-20) — SUPERSEDES the indigo accent and hero type above

### Palette: Terracotta on warm paper (no blue, no green anywhere)
| Token | Light (default) | Dark |
|---|---|---|
| bg (paper) | `#FAF7F2` | `#121110` |
| surface | `#FFFFFF` | `#1A1817` |
| surface-2 | `#F3EEE6` | `#211F1D` |
| border | `#E8E1D6` | `rgba(255,240,225,.08)` |
| border-strong | `#D6CCBD` | `rgba(255,240,225,.16)` |
| fg (ink) | `#1C1917` | `#EDE8E1` |
| muted | `#6B625A` (verify ≥4.5:1 on paper) | `#A39A90` |
| accent | `#B4532A` (verify ≥4.5:1 on paper & white; darken to `#A8481F` if needed) | `#E07A4F` |
| accent-fg | `#FFFFFF` | `#121110` |
| accent-soft | `rgba(180,83,42,.09)` | `rgba(224,122,79,.14)` |
Blobs: apricot `#F4B08A` @ .22, sand `#E9D8BE` @ .30, soft rose `#EFB7A8` @ .16 (×.5 in dark). Glass light bg tint: `rgba(255,252,247,.62)`; dark `rgba(30,27,25,.55)`. Calendly: light primary b4532a bg ffffff text 1c1917; dark primary e07a4f bg 1a1817 text ede8e1. OG images: paper bg, ink text, terracotta accent bar.

### Hero headline: serif italic + hand-drawn scribble
- Add **Instrument Serif** (regular + italic) via `next/font/google`, exposed as `--font-serif` / Tailwind `font-serif`. Display only — never body.
- H1 stays Geist Sans for the plain words; the emphasised phrase ("runs the work for you") renders in **Instrument Serif italic**, accent colour, slightly larger optical size (≈1.08em), letter-spacing -0.01em, no gradient.
- The word **"messy"** gets a **hand-drawn SVG scribble strike-through** in accent colour: an absolutely-positioned inline SVG (one or two wobbly overlapping paths, stroke-linecap round, stroke ≈ 0.08em) that draws in via `stroke-dashoffset` animation (~700ms, 400ms delay) on load. Under reduced motion it's shown statically. It's decorative: `aria-hidden`, word remains readable text for screen readers. Must scale with font size (use viewBox + width 100%).
- Optionally reuse Instrument Serif italic for 1–2 other display moments (e.g., CTA band phrase, 404 headline) — sparingly.

### Work rows: thumbnail always visible on the right
- Remove the cursor-following hover preview entirely.
- Home "Selected work" and /work case-study rows: each row is a two-column layout on ≥768px — left: number, title, pitch, meta, chips; right: **cover thumbnail always visible** (16:10, rounded 12px, hairline border, `next/image` with sizes ≈ 320px, object-cover, top-aligned). Hover: subtle 1.02 scale on the image + border-strong (reduced-motion safe).
- <768px: cover stacked on top of the text (full-width, 16:10).
- Rows without a cover: right column shows a quiet placeholder (surface-2 with the project's initial in Instrument Serif italic) so the grid never jumps.
- Client-work grid and lab cards: also show their cover as a small thumbnail.

---
## Revision 3 — enhancements (owner approved all 8, 2026-12-20)
Builds on Revision 2 (terracotta, Instrument Serif italic, always-visible thumbnails). Everything respects `prefers-reduced-motion` (static fallback), keeps axe colour-contrast passing in both themes, no new heavy deps (no framer-page-transition libs, no GSAP).

### Agent F — Home & footer (owns: components/home/**, app/page.tsx, components/site/Footer.tsx, components/work/ProjectRows* (numbers only), content/now.ts, new components/home/pipeline/**)
1. **Live pipeline diagram** (hero right column, replaces status card position; status card moves just below it or merges as a compact strip): inline SVG, 4 nodes `raw → extract → LLM → app` with mono sub-labels `html/pdf · scrape+parse · reason · ship`. Nodes are small glass-like rounded rects (SVG fills from CSS vars, no backdrop-filter in SVG). Terracotta connector paths with 2–3 "packets" (small circles) travelling via CSS `offset-path` or SMIL-free JS-less CSS animation, staggered. Raw node shows scattered tiny glyph blocks; extract node shows `{ }`; app node shows a mini window. Pause animation when offscreen (IntersectionObserver toggling a class) and under reduced motion. `role="img"` + `aria-label` describing the pipeline. Mobile: vertical orientation, ≤ 280px tall.
2. **Editorial numbers + marginalia**: project numbers `01 02 …` in large Instrument Serif italic (≈ 3rem desktop, accent at 70% → must still pass 3:1 as large text, else use fg). Small mono margin notes beside section labels on ≥1280px (e.g. `fig. 1 — selected work`, `est. 2022`) — purely decorative, `aria-hidden`. Subtle paper grain over the whole page: inline SVG feTurbulence as a fixed, `pointer-events:none` pseudo-layer at 3–4% opacity, `mix-blend-mode: multiply` (light) / `screen` at 2% (dark) — implement as a component, not in globals.css.
3. **Stack ticker + Now**: slow marquee (≈ 40s loop) of tech labels from techLabel() for ids used in published projects, mono, muted, separated by `·`, edge-fade mask, pauses on hover/focus, duplicated list `aria-hidden` for the loop, static wrapped list under reduced motion. **Now** block from new `content/now.ts`: `{ updated: '2026-12', items: [{ key: 'building', value }, { key: 'focus', value }, { key: 'learning', value }] }` — use only facts we have (building: "AutoApply — AI job-application automation"; focus: "scraping pipelines → structured extraction → LLM automation"; learning: `TODO(owner)` → hidden via isPlaceholder). Mono key : value like the status card, label `// now · dec 2026`.
4. **Big serif sign-off footer**: above the mono status bar on every page — large Instrument Serif italic line "Let's build something useful." (fg, with "useful" in accent), then CalendlyButton + copy-email button (reuse CopyEmailButton). Hide the home CtaBand if it now duplicates this (keep one strong closing, not two).

### Agent G — Site-wide polish (owns: app/globals.css, app/layout.tsx, components/ui/**, components/site/** except Footer.tsx, app/work/[slug]/**, components/work/** except ProjectRows numbers, components/mdx/**, app/writing/[slug]/**, lib/palette.ts, tests/**)
5. **Page transitions**: View Transitions API — enable Next's `experimental.viewTransition` if available in Next 16 and use React `<ViewTransition>`; otherwise CSS `@view-transition { navigation: auto; }` + `view-transition-name`. Root cross-fade 200ms; project thumbnail (`view-transition-name: project-<slug>`) morphs into the case-study hero image. Graceful no-op in unsupported browsers; disabled under reduced motion.
6. **Case-study upgrade**: ≥1024px two-column — sticky meta sidebar (year/role/team/status/links/stack groups) + content column; reading-progress hairline (2px accent, top of viewport, CSS scroll-driven animation `animation-timeline: scroll()` with no-JS fallback = hidden). New MDX component `<Architecture />` (boxes + arrows in site style, accepts `nodes`/`edges` props, responsive, `role="img"` + label) — register in mdxComponents and add one to `content/projects/autoapply.mdx` under `## Architecture` using ONLY the facts already in that file (Next.js frontend → FastAPI backend → LLM pipeline (LangChain/LlamaIndex · Gemini/OpenRouter) → MongoDB; Docker).
7. **Micro-interactions**: links get a terracotta underline that draws in from left on hover/focus (background-size trick), buttons `active:translate-y-px` + slight shadow change, copy-email shows a check-mark morph (SVG path swap) with the live-region text, list items stagger-reveal on scroll (CSS `animation-timeline: view()` with `@supports` guard; otherwise visible immediately). All ≤ 300ms, reduced-motion → none.
8. **Dark mode refinement — "warm night paper"**: bg `#100E0D`, surface `#191614`, surface-2 `#201C19`, fg `#EFE8DF`, muted `#A89E93`, accent `#E8845A` (glowing: add `text-shadow: 0 0 24px rgba(232,132,90,.25)` only on the hero serif phrase), glass `rgba(28,24,22,.55)` with warmer highlight `rgba(255,236,220,.10)`, blobs ember `#C2410C` @ .10, umber `#7C4A2D` @ .14, dusk rose `#9F5A5A` @ .08. Verify contrast.

### Shared rules
- Coordinate builds with `flock /tmp/claude-1000/s/404493864838/scratchpad/build.lock`. Owner's `next dev` on 3001 must not be killed.
- No git commit/push/stash/reset. No invented facts.
- G owns tests: after both are done, G runs the full suite (smoke + a11y blocking incl. colour-contrast, both themes) and Lighthouse; F runs lint/tsc/build only.

---
## Revision 4 — owner feedback (2026-12-21)

### Agent H — Home ticker logos, Work lab thumbnails, About + Toolbelt
Owns: components/home/StackTicker.tsx, Ticker.tsx, ticker.module.css, components/work/LabList.tsx (+ the LabTile usage in ProjectRows), app/about/**, components/about/**, new components/ui/TechLogo.tsx, new content/logos.ts, package.json (adds `simple-icons`, pinned 16.x).
1. **Ticker = real logos, AI-first.** Replace text labels with brand logos (monochrome by default in `currentColor` = muted ink; on hover each logo shows its brand colour + a small mono tooltip label; accessible name via `aria-label`/visually-hidden label, decorative duplicates `aria-hidden`). Logos from `simple-icons` v16 (import individual icons, tree-shaken; render `<svg viewBox="0 0 24 24"><path d={icon.path}/></svg>`), ~28px tall desktop / 22px mobile, generous gap.
   **Order (AI engineer first):** OpenAI*, Google Gemini, LangChain, LlamaIndex*, Hugging Face, PyTorch, OpenRouter, FastAPI, Python → then Next.js, React, TypeScript, Node.js, Tailwind, MongoDB, PostgreSQL, Docker, AWS*, Vercel, Firebase, Expo, Kotlin, Java (use `openjdk` icon), Android, Swift, GitHub Actions.
   Only include techs the owner actually uses (content/tech.ts, résumé, project stacks). Claude/Anthropic and Ollama are EXCLUDED until the owner confirms (TODO(owner) comment in content/logos.ts). Skip Redis.
   *Missing from simple-icons (OpenAI, LlamaIndex, AWS, Vertex AI): render a **monogram tile** in the same size/style (rounded-md, hairline border, mono 10px bold text: `OpenAI`, `LlamaIndex`, `AWS`) — do NOT download trademark files from the web.
   Put the mapping in `content/logos.ts`: `{ id: TechId|string, label, icon?: SimpleIcon, mono?: string }[]` in display order. Keep: 40s loop, edge fade, pause on hover/focus, pause button, reduced-motion → static wrapped grid.
2. **Work → Lab: bring back the GitHub preview thumbnails** (owner prefers them over the initial tiles). Use the existing `cover` (`/images/projects/<slug>/cover.webp`, GitHub OG card) as a real image thumbnail again — make it readable: 16:9-ish tile ≥ 240px wide on desktop, object-cover top, rounded 12px, hairline border, hover scale 1.02. Use the same on the home featured row for lab projects. Remove the initial-tile placeholder for lab items (keep it only as the no-cover fallback).
3. **About = hero-grade typography, "10x engineer" confidence.**
   - Big opening statement in the hero style: Geist Sans display + Instrument Serif italic accent phrase + one hand-drawn scribble/underline moment (reuse the hero scribble component; e.g. underline under the serif phrase). Draft (facts only, owner can edit): "I build the *boring, reliable machinery* behind AI products." — subline: positioning text.
   - Story paragraphs at 19–20px with **bold key phrases** (`<strong>` in ink weight 600) and occasional accent-colour emphasis for the 3–4 most important facts (e.g. **end-to-end**, **scraping → structured data → LLM**, **independent since 2024**). Pull quote in Instrument Serif italic, large, with a terracotta rule.
   - "How I work" → numbered steps with large serif italic numerals (like work rows), one bold verb each.
   - "What I do / What I don't" → two columns, do = ✓ ink, don't = ✗ muted with strike.
   - Experience timeline: vertical terracotta hairline with dots, company in bold, dates mono.
   - **Toolbelt must catch attention:** a grouped **logo grid** (AI & LLM · Backend · Frontend · Data · Infra · Mobile), each item a card tile (surface, hairline, 56px logo in brand colour on hover / ink at rest, label below in mono), group headers as `// ai & llm` labels with count; AI group first and visually larger (span 2 cols / bigger tiles). Subtle stagger reveal on scroll (reduced-motion safe). Reuse `TechLogo` + `content/logos.ts`.

### Agent I — Writing (Medium-grade) + Calendly speed
Owns: app/writing/**, components/writing/**, components/mdx/** (prose), app/contact/**, components/contact/**, lib/calendly.ts, components/site/CalendlyButton.tsx, app/layout.tsx (only for preconnect hints), tests/**.
4. **Post page reads like Medium:**
   - Add a reading serif for body: **Newsreader** (or Source Serif 4) via next/font, `--font-reading`. Body 20px/1.7 desktop, 18px mobile, measure ~680px centered, paragraph spacing 1.4em, ink colour, `text-wrap: pretty`, hanging punctuation where supported.
   - Header: tags row (mono chips) → huge title (Geist Sans 700, tight tracking, 44–56px) → summary as subtitle (reading serif, muted, 22px) → **author byline row**: avatar (/avatar.webp, 44px round), "Hasnain", "· Follow" style link to /about, date · reading time, share/copy-link button (clipboard, live region).
   - Cover full-width up to 1040px with rounded 16px + caption; inline images can break out wider than text (figure `wide` class).
   - Drop cap on first paragraph (Instrument Serif, 3 lines, accent) — desktop only.
   - Headings h2 in Geist Sans 700 26px with generous top space; blockquotes as Medium-style left rule + serif italic 24px; code blocks stay mono with existing theme; lists with good spacing; links ink with terracotta underline.
   - TOC: keep sticky on ≥1280px as a quiet left-rail; collapse elsewhere.
   - End of post: author card (avatar, one-line bio, Book a call + Follow on GitHub/LinkedIn), then "More from Hasnain" 2–3 post cards with covers.
   - Writing index: Medium-like list — each post row = title (bold 22px), summary (2 lines, reading serif), meta (date · min read · tag), **cover thumbnail on the right** (like work rows), divider hairlines; featured latest post as a large card on top.
5. **Calendly loads faster:**
   - `<link rel="preconnect">` + `dns-prefetch` to `https://calendly.com` and `https://assets.calendly.com` (crossOrigin) in layout `<head>`.
   - Warm-up: on pointerenter/focus/touchstart of any CalendlyButton or the Contact nav link, call `loadCalendly()` (script+css) ahead of the click; also on idle (`requestIdleCallback`, 2s timeout) on /contact.
   - /contact inline embed: start loading immediately on mount (not IntersectionObserver), render the iframe directly with `loading="eager"` and the themed URL, show a skeleton that matches Calendly's layout; keep the 8s fallback link.
   - Note in report: third-party iframe content can't be cached by us; these hints remove the connection + script latency (expected: noticeably faster first paint of the widget).
6. **Final QA (after H finishes — poll for `test-results/screens/rev4/H-*.png`):** update tests (ticker now logos; writing structure; about headings), run full Playwright suite + axe (blocking, both themes, 4 viewports) + `npm run lhci`, fix failures (may touch H's files minimally), screenshots to `test-results/screens/rev4/I-*.png` (post desktop light + dark, post mobile, writing index desktop, contact desktop). Append "Revision 4" to docs/V4_REPORT.md.

Shared rules as before: flock for builds/tests; never kill `next dev` on 3001; no commits; no invented facts; reduced-motion + contrast in both themes.

### Agent H — addition: "Now" becomes a featured section
`content/now.ts` changed shape (orchestrator-edited): `now.projects: NowProject[]` (`name, blurb, status: 'building'|'submitted'|'shipping'|'researching', href?, tags?`) + `now.items` (focus/learning). AutoApply is no longer listed there. Update `components/home/NowBlock.tsx` (you own it now) and fix any type errors from the shape change.
Make it **stand out**, not a footnote:
- Place it high on home: directly after the hero/ticker, before Selected work.
- Section label `// now · dec 2026` + a heading in hero style: "What I'm *working on* right now." (serif italic accent on "working on").
- Each project = a large featured card (2 columns ≥768px, stacked on mobile): glass-tinted top edge or terracotta 2px top rule, a **live status pill** (pulsing dot + mono label: `building` = accent pulse, `submitted` = steady ink dot with "submitted · awaiting review"), project name in 28–32px Geist Sans 700, blurb (hide if placeholder), tags as chips, optional link button. Subtle hover lift. Reduced-motion: no pulse.
- `items` (focus/learning) render as a compact mono key : value strip under the cards (hide placeholders).
- Must look good when blurbs are hidden (cards still feel intentional: name + status + a muted "details soon" is NOT allowed — instead let the card shrink gracefully).
