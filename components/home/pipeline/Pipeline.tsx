'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

import s from './pipeline.module.css';

type Kind = 'raw' | 'extract' | 'llm' | 'app';

const NODES: { kind: Kind; name: string; sub: string }[] = [
  { kind: 'raw', name: 'raw', sub: 'html/pdf' },
  { kind: 'extract', name: 'extract', sub: 'scrape+parse' },
  { kind: 'llm', name: 'LLM', sub: 'reason' },
  { kind: 'app', name: 'app', sub: 'ship' },
];

const LABEL =
  'Pipeline diagram: raw HTML and PDF data flows into extraction (scrape and parse), then an LLM step that reasons over it, then a shipped app.';

/** Small glyph drawn at the centre (cx, cy) of each node. */
function Glyph({ kind, cx, cy }: { kind: Kind; cx: number; cy: number }) {
  switch (kind) {
    case 'raw':
      return (
        <g className={s.glyph} transform={`translate(${cx} ${cy})`}>
          <rect x={-15} y={-9} width={9} height={3} rx={1} opacity={0.9} />
          <rect x={-3} y={-11} width={12} height={3} rx={1} opacity={0.55} />
          <rect x={11} y={-7} width={5} height={3} rx={1} opacity={0.75} />
          <rect x={-12} y={-2} width={6} height={3} rx={1} opacity={0.6} />
          <rect x={-3} y={-1} width={10} height={3} rx={1} opacity={0.9} transform="rotate(-8)" />
          <rect x={-16} y={5} width={11} height={3} rx={1} opacity={0.5} />
          <rect x={-1} y={7} width={6} height={3} rx={1} opacity={0.8} />
          <rect x={8} y={4} width={8} height={3} rx={1} opacity={0.6} transform="rotate(10)" />
        </g>
      );
    case 'extract':
      return (
        <text className={s.braces} x={cx} y={cy + 6} textAnchor="middle">
          {'{ }'}
        </text>
      );
    case 'llm':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <path className={s.strokeAccent} d="M-10 6 L0 -8 L10 6 Z M0 -8 L0 1 M-10 6 L0 1 L10 6" />
          {[
            [-10, 6],
            [10, 6],
            [0, -8],
            [0, 1],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} className={s.glyphAccent} cx={x} cy={y} r={2.6} />
          ))}
        </g>
      );
    case 'app':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect className={s.stroke} x={-15} y={-11} width={30} height={22} rx={3.5} />
          <path className={s.stroke} d="M-15 -5 H15" />
          <circle className={s.glyph} cx={-11.5} cy={-8} r={1} />
          <circle className={s.glyph} cx={-8.5} cy={-8} r={1} />
          <circle className={s.glyph} cx={-5.5} cy={-8} r={1} />
          <rect className={s.glyphAccent} x={-11} y={-1} width={10} height={3} rx={1} />
          <rect className={s.glyph} x={-11} y={4} width={18} height={2} rx={1} opacity={0.6} />
        </g>
      );
  }
}

function Node({
  x,
  y,
  w,
  h,
  kind,
  grad,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: Kind;
  grad: string;
}) {
  return (
    <g>
      <rect className={s.node} x={x} y={y} width={w} height={h} rx={12} fill={`url(#${grad})`} />
      <path className={s.nodeHi} d={`M${x + 12} ${y + 1.5} H${x + w - 12}`} />
      <Glyph kind={kind} cx={x + w / 2} cy={y + h / 2} />
    </g>
  );
}

function Packets({
  cx,
  cy,
  travel,
  rests,
}: {
  cx: number;
  cy: number;
  travel: number;
  rests: number[];
}) {
  return (
    <>
      {rests.map((rest, i) => (
        <g
          key={rest}
          className={s.packet}
          style={
            {
              '--travel': `${travel}px`,
              '--rest': `${rest}px`,
              animationDelay: `${-i * 1.6}s`,
            } as CSSProperties
          }
        >
          <circle className={s.packetHalo} cx={cx} cy={cy} r={7} />
          <circle className={s.packetCore} cx={cx} cy={cy} r={3.25} />
        </g>
      ))}
    </>
  );
}

/** ≥640px: horizontal, 4 nodes left → right. */
function Horizontal({ grad }: { grad: string }) {
  const W = 76;
  const H = 60;
  const Y = 12;
  const xs = [8, 124, 240, 356];
  const mid = Y + H / 2;
  return (
    <svg
      viewBox="0 0 440 124"
      role="img"
      aria-label={LABEL}
      className={cn(s.h, 'hidden h-auto w-full sm:block')}
    >
      <Defs id={grad} vertical={false} />
      {xs.slice(0, -1).map((x) => (
        <g key={x}>
          <path className={s.wire} d={`M${x + W + 4} ${mid} H${x + 116 - 6}`} />
          <path
            className={s.arrow}
            d={`M${x + 116 - 9} ${mid - 3} L${x + 116 - 5} ${mid} L${x + 116 - 9} ${mid + 3}`}
          />
        </g>
      ))}
      <Packets cx={xs[0]! + W / 2} cy={mid} travel={348} rests={[58, 174, 290]} />
      {NODES.map((n, i) => (
        <g key={n.kind}>
          <Node x={xs[i]!} y={Y} w={W} h={H} kind={n.kind} grad={grad} />
          <text className={s.name} x={xs[i]! + W / 2} y={Y + H + 22} textAnchor="middle">
            {n.name}
          </text>
          <text className={s.sub} x={xs[i]! + W / 2} y={Y + H + 37} textAnchor="middle">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** <640px: vertical, top → bottom, ≤ 280px tall. */
function Vertical({ grad }: { grad: string }) {
  const W = 64;
  const H = 44;
  const X = 8;
  const ys = [6, 78, 150, 222];
  const mid = X + W / 2;
  return (
    <svg
      viewBox="0 0 260 272"
      role="img"
      aria-label={LABEL}
      className={cn(s.v, 'mx-auto block h-auto max-h-[272px] w-full max-w-[260px] sm:hidden')}
    >
      <Defs id={grad} vertical />
      {ys.slice(0, -1).map((y) => (
        <g key={y}>
          <path className={s.wire} d={`M${mid} ${y + H + 3} V${y + 72 - 5}`} />
          <path
            className={s.arrow}
            d={`M${mid - 3} ${y + 72 - 8} L${mid} ${y + 72 - 4} L${mid + 3} ${y + 72 - 8}`}
          />
        </g>
      ))}
      <Packets cx={mid} cy={ys[0]! + H / 2} travel={216} rests={[36, 108, 180]} />
      {NODES.map((n, i) => (
        <g key={n.kind}>
          <Node x={X} y={ys[i]!} w={W} h={H} kind={n.kind} grad={grad} />
          <text className={s.name} x={X + W + 18} y={ys[i]! + H / 2 - 2}>
            {n.name}
          </text>
          <text className={s.sub} x={X + W + 18} y={ys[i]! + H / 2 + 13}>
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Defs({ id, vertical }: { id: string; vertical: boolean }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2={vertical ? '1' : '0'} y2="1">
        <stop offset="0" style={{ stopColor: 'var(--surface)' }} />
        <stop offset="1" style={{ stopColor: 'var(--surface-2)' }} />
      </linearGradient>
    </defs>
  );
}

/**
 * Animated `raw → extract → LLM → app` diagram. Packets travel the wires via CSS transforms;
 * paused offscreen (IntersectionObserver) and static under reduced motion.
 */
export function Pipeline({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setPaused(!e?.isIntersecting), {
      rootMargin: '64px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn(s.root, className)} data-paused={paused}>
      <Horizontal grad={`pl-h-${uid}`} />
      <Vertical grad={`pl-v-${uid}`} />
    </div>
  );
}
