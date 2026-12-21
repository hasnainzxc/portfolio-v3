'use client';

import { useState } from 'react';

import { CopyCheckIcon } from '@/components/ui/CopyCheckIcon';

/** Copies the current post URL; announces through a polite live region. */
export function ShareButton({ url }: { url: string }) {
  const [msg, setMsg] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMsg('Link copied to clipboard');
    } catch {
      setMsg('Copy failed. Copy the address from the browser bar.');
    }
    window.setTimeout(() => setMsg(''), 2500);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 font-mono text-xs text-fg transition-colors hover:border-border-strong hover:bg-surface-2 active:translate-y-px"
      >
        <CopyCheckIcon copied={msg === 'Link copied to clipboard'} />
        Copy link
      </button>
      <p role="status" aria-live="polite" className="sr-only">
        {msg}
      </p>
    </div>
  );
}
