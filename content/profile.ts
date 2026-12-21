/**
 * Profile — single source of truth for identity, links and positioning.
 * Facts come from docs/AGENT_PLAN.md §2.1. Do not invent numbers here.
 */

export type Stat = {
  /** Display value, e.g. "12" or "3×". */
  value: string;
  /** Short mono label, e.g. "production apps shipped". */
  label: string;
};

export const profile = {
  name: 'Mohd Hasnain',
  displayName: 'Hasnain',
  handle: 'hasnainzxc',
  title: 'Full-Stack Engineer · AI Systems & Automation',
  location: 'Islamabad, Pakistan',
  locationShort: 'Islamabad',
  timezone: 'Asia/Karachi',
  timezoneLabel: 'PKT (UTC+5)',
  email: 'hasnainzxc1@gmail.com',
  calendly: 'https://calendly.com/hasnainzxc1/new-meeting',
  resume: '/resume.pdf',
  available: true,
  availability: 'available for contract & full-time',

  links: {
    github: 'https://github.com/hasnainzxc',
    linkedin: 'https://www.linkedin.com/in/hasnainzxc',
    x: 'https://x.com/hasnainzxc',
  },

  /** Hero H1 — option A (plan §6). `emphasis` is rendered in the accent colour. */
  headline: {
    before: 'I turn messy, unstructured data into software that ',
    emphasis: 'runs the work for you',
    after: '.',
  },

  intro:
    'Full-stack engineer focused on AI-driven automation. I design the pipeline, write the backend, build the interface and deploy it — from scraping and structured extraction to LLM orchestration and the product people actually click. Currently independent, working with founders and small teams.',

  positioning:
    'Automation platforms, AI-driven tools, and scalable web systems that turn unstructured data into systems humans and machines can interact with efficiently.',

  /** Mono status block in the hero (key : value). */
  status: [
    { key: 'role', value: 'full-stack · AI systems' },
    { key: 'focus', value: 'scraping → structured data → LLM automation' },
    { key: 'based', value: 'Islamabad, PK · remote · any TZ' },
  ],

  interests: {
    work: ['scraping pipelines', 'structured data extraction', 'LLM integrations'],
    life: ['the outdoors', 'speculative fiction', 'Apex Legends'],
  },

  whatIDo: [
    'AI automation platforms',
    'Data / scraping pipelines',
    'LLM integrations',
    'Full-stack product builds',
  ],
  // TODO(owner): confirm the "what I don't do" list.
  whatIDont: ['Pure visual design', 'WordPress theme tweaks as a primary role'],

  // TODO(owner): provide 3–4 defensible numbers. The stats strip is hidden while empty.
  stats: [] as Stat[],
} as const;

export type Profile = typeof profile;
