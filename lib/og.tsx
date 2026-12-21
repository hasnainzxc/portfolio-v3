import { ImageResponse } from 'next/og';

import { profile } from '@/content/profile';
import { palette } from '@/lib/palette';

const c = palette.light;

export const OG_SIZE = { width: 1200, height: 630 } as const;

export function renderOg({ title, kind }: { title: string; kind?: string }) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: c.bg,
        backgroundImage: `radial-gradient(circle at 0% 0%, ${c.tintA}, transparent 45%), radial-gradient(circle at 100% 0%, ${c.tintB}, transparent 45%)`,
        color: c.fg,
        padding: 72,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: c.muted }}>
        {kind ? `${profile.handle} / ${kind}` : profile.handle}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            width: 120,
            height: 8,
            background: c.accent,
            borderRadius: 4,
            marginBottom: 32,
          }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 60 ? 56 : 76,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        {!kind && (
          <div style={{ display: 'flex', fontSize: 32, color: c.muted, marginTop: 24 }}>
            {profile.title}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', fontSize: 24, color: c.accent }}>{profile.handle}</div>
    </div>,
    { ...OG_SIZE },
  );
}
