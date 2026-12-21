/**
 * Experience — reverse-chronological. Source: résumé 2026 (docs/AGENT_PLAN.md §2.3).
 * Dates are ISO "YYYY-MM"; `end: null` means present.
 *
 * TODO(owner): conflicts to reconcile —
 *  - legacy author page lists company "Darkblock" (not on résumé);
 *  - résumé summary says "4+ years" — check against the dates below.
 */

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | null;
  location: string;
  url?: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: 'Independent',
    role: 'Full-Stack Engineer',
    start: '2024-02',
    end: null,
    location: 'Remote',
    bullets: [
      'Build AI-powered web apps and tools end-to-end — prompt engineering, scraping pipelines that feed LLMs, and the product UI.',
      'Ship Web3 utilities, including token rug-check tools.',
    ],
  },
  {
    company: 'Dads Agree',
    role: 'Web Developer',
    start: '2023-01',
    end: '2023-12',
    location: 'Michigan, US (remote)',
    bullets: [
      'Cut average content deployment time (TODO(owner): confirm %).',
      'Moved JavaScript work from the front end to back-end processing.',
      'Built custom e-commerce themes.',
    ],
  },
  {
    company: 'Simply Best Of',
    role: 'Writer-Editor-Manager',
    start: '2022-03',
    end: '2022-11',
    location: 'Michigan, US (remote)',
    bullets: [
      'Grew revenue 25% with a keyword strategy.',
      'Managed a team of 7 writers.',
      'Moved key pages from 13th to 1st in search rankings.',
    ],
  },
];
