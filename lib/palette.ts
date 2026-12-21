/**
 * Single source of truth for brand colours used OUTSIDE CSS (Calendly params, OG images).
 * Mirrors the tokens in app/globals.css (Revision 2: terracotta on warm paper;
 * Revision 3: "warm night paper" dark).
 */
export const palette = {
  light: {
    bg: '#faf7f2',
    surface: '#ffffff',
    fg: '#1c1917',
    muted: '#6b625a',
    accent: '#a8481f',
    /** Soft background tints for OG images. */
    tintA: 'rgba(244,176,138,0.35)',
    tintB: 'rgba(233,216,190,0.5)',
  },
  dark: {
    bg: '#100e0d',
    surface: '#191614',
    fg: '#efe8df',
    muted: '#a89e93',
    accent: '#e8845a',
  },
} as const;

/** Hex without '#', for query-string colour params. */
export const bare = (hex: string) => hex.replace(/^#/, '');
