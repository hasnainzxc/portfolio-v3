# hasnainzxc — portfolio v4

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Velite (MDX content).

## Run

```bash
npm install
npm run dev        # http://localhost:3000 (Velite builds + watches content automatically)
npm run build      # production build (Velite runs first via next.config.ts)
npm start
npm run lint       # ESLint
npm run format     # Prettier
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` if the canonical domain differs.

## Where things live

- `content/profile.ts`, `content/experience.ts`, `content/tech.ts` — typed site data
- `content/projects/*.mdx`, `content/writing/*.mdx` — Velite collections (schema in `velite.config.ts`)
- `components/ui` — design-system primitives; `components/site` — header, footer, nav
- `app/globals.css` — design tokens (dark default, light via `data-theme`)
- `/styleguide` — all primitives in both themes (dev only)
