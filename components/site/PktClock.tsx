'use client';

import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/** Live clock in Asia/Karachi. Renders a placeholder until mounted (no hydration mismatch). */
export function PktClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 15_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <time className={className} dateTime={now?.toISOString()} suppressHydrationWarning>
      {now ? fmt.format(now) : '--:--'} PKT
    </time>
  );
}
