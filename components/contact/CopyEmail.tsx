'use client';

import { useState } from 'react';

import { buttonClasses } from '@/components/ui/Button';
import { CopyCheckIcon } from '@/components/ui/CopyCheckIcon';

export function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMsg('Email copied to clipboard');
    } catch {
      setMsg('Copy failed. Select the address manually.');
    }
    window.setTimeout(() => setMsg(''), 2500);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className={buttonClasses({ variant: 'ghost', className: 'w-full font-mono text-sm' })}
      >
        {email} <CopyCheckIcon copied={msg === 'Email copied to clipboard'} />
        <span className="sr-only">Copy email address</span>
      </button>
      <p
        role="status"
        aria-live="polite"
        className="pointer-events-none absolute inset-x-0 top-full z-10 mt-2 flex justify-center"
      >
        {msg && (
          <span className="glass animate-fade-up rounded-full px-3 py-1.5 font-mono text-xs text-fg">
            {msg}
          </span>
        )}
      </p>
    </div>
  );
}
