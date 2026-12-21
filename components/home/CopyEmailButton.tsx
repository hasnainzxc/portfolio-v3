'use client';

import { useEffect, useRef, useState } from 'react';

import { Button, type ButtonVariant } from '@/components/ui/Button';
import { CopyCheckIcon } from '@/components/ui/CopyCheckIcon';
import { profile } from '@/content/profile';

/** Copies profile.email; announces "Copied" via a polite live region. Falls back to mailto. */
export function CopyEmailButton({
  variant = 'ghost',
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState('copied');
    } catch {
      setState('failed');
      window.location.href = `mailto:${profile.email}`;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  }

  return (
    <span className="relative inline-flex">
      <Button variant={variant} onClick={copy} className={className}>
        <CopyCheckIcon copied={state === 'copied'} />
        <span className="font-mono text-xs">{profile.email}</span>
      </Button>
      <span
        role="status"
        aria-live="polite"
        className={
          state === 'idle'
            ? 'sr-only'
            : 'glass pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 animate-fade-up rounded-full px-3 py-1.5 font-mono text-xs whitespace-nowrap text-fg'
        }
      >
        {state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Opening mail app…' : ''}
      </span>
    </span>
  );
}
