'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Animates the leading number of `value` (e.g. "12", "3×", "40%") from 0 when scrolled into
 * view. Static under reduced motion or when there's no leading number.
 */
export function Counter({ value }: { value: string }) {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals = match?.[1]?.split('.')[1]?.length ?? 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (target === null || !el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1100;
        const tick = (t: number) => {
          const k = Math.min(1, (t - start) / dur);
          setN(target * (1 - Math.pow(1 - k, 3)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{n === null ? value : `${n.toFixed(decimals)}${suffix}`}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
