import { profile } from '@/content/profile';
import { bare, palette } from '@/lib/palette';

const WIDGET_JS = 'https://assets.calendly.com/assets/external/widget.js';
const WIDGET_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const TIMEOUT_MS = 8000;

type CalendlyGlobal = {
  initPopupWidget: (opts: { url: string }) => void;
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};
declare global {
  interface Window {
    Calendly?: CalendlyGlobal;
  }
}

const COLORS = {
  dark: {
    background_color: bare(palette.dark.surface),
    text_color: bare(palette.dark.fg),
    primary_color: bare(palette.dark.accent),
  },
  light: {
    background_color: bare(palette.light.surface),
    text_color: bare(palette.light.fg),
    primary_color: bare(palette.light.accent),
  },
} as const;

/** Appends GDPR-banner hiding and theme colours (no '#') matching the site tokens. */
export function calendlyThemeUrl(base: string, theme: 'dark' | 'light'): string {
  try {
    const url = new URL(base);
    url.searchParams.set('hide_gdpr_banner', '1');
    for (const [k, v] of Object.entries(COLORS[theme])) url.searchParams.set(k, v);
    return url.toString();
  } catch {
    return base;
  }
}

let loading: Promise<void> | null = null;

/** Injects Calendly widget script + css once. Rejects on error or after 8s. */
export function loadCalendly(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;

  loading = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${WIDGET_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = WIDGET_CSS;
      document.head.appendChild(link);
    }
    const script = document.createElement('script');
    script.src = WIDGET_JS;
    script.async = true;
    const fail = (err: Error) => {
      window.clearTimeout(timer);
      script.remove();
      loading = null;
      reject(err);
    };
    const timer = window.setTimeout(() => fail(new Error('Calendly timeout')), TIMEOUT_MS);
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.Calendly) resolve();
      else fail(new Error('Calendly missing after load'));
    };
    script.onerror = () => fail(new Error('Calendly failed to load'));
    document.head.appendChild(script);
  });
  return loading;
}

export function currentTheme(): 'dark' | 'light' {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

/** Opens the Calendly popup; falls back to a new tab if the widget can't load. */
export function openCalendly(): void {
  loadCalendly()
    .then(() => {
      window.Calendly!.initPopupWidget({ url: calendlyThemeUrl(profile.calendly, currentTheme()) });
    })
    .catch(() => {
      window.open(profile.calendly, '_blank', 'noopener,noreferrer');
    });
}

/** Fire-and-forget: pulls widget.js + css into cache ahead of a click. Never throws. */
export function warmCalendly(): void {
  loadCalendly().catch(() => {});
}

let warmupBound = false;

/**
 * Delegated warm-up: the first pointerenter/focus/touchstart on a Calendly trigger or the
 * Contact nav link starts the script + css download before the click.
 */
export function bindCalendlyWarmup(): void {
  if (warmupBound || typeof document === 'undefined') return;
  warmupBound = true;
  const sel = `a[href="${profile.calendly}"], a[href="/contact"]`;
  const handler = (e: Event) => {
    const t = e.target;
    if (t instanceof Element && t.closest(sel)) warmCalendly();
  };
  for (const type of ['pointerover', 'focusin', 'touchstart'] as const) {
    document.addEventListener(type, handler, { passive: true, capture: true });
  }
}
