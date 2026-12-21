/**
 * "Now" block on the home page — a featured, prominent section.
 * Only owner-confirmed facts. `TODO(owner)` values are hidden via isPlaceholder();
 * a project with a placeholder blurb still shows its name + status.
 */
export type NowStatus = 'building' | 'submitted' | 'shipping' | 'researching';

export type NowProject = {
  name: string;
  /** one-line description, engineer voice */
  blurb: string;
  status: NowStatus;
  /** optional public link */
  href?: string;
  /** optional short tags, e.g. ['gateway', 'llm'] */
  tags?: string[];
};

export type NowItem = { key: string; value: string };

export const now: {
  updated: string;
  projects: NowProject[];
  items: NowItem[];
} = {
  /** "YYYY-MM" */
  updated: '2026-12',
  projects: [
    {
      name: 'Flux Gateway',
      blurb: 'TODO(owner): one-line description of Flux Gateway',
      status: 'building',
    },
    {
      // TODO(owner): exact name of the RFC / what it was submitted to
      name: 'RFC submission',
      blurb: 'TODO(owner): what the RFC proposes and where it was submitted',
      status: 'submitted',
    },
  ],
  items: [
    { key: 'focus', value: 'scraping pipelines → structured extraction → LLM automation' },
    { key: 'learning', value: 'TODO(owner)' },
  ],
};
