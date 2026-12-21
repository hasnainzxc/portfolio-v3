'use client';

import { useRef, useState, type ComponentPropsWithoutRef } from 'react';

import { CopyCheckIcon } from '@/components/ui/CopyCheckIcon';

/** `pre` override: scrollable block with a copy button and polite live feedback. */
export function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<'pre'>) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = ref.current?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block">
      <pre ref={ref} tabIndex={0} {...props}>
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        className="code-copy"
        aria-label="Copy code to clipboard"
      >
        <CopyCheckIcon copied={copied} className="size-3.5" />
        {copied ? 'copied' : 'copy'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Code copied to clipboard' : ''}
      </span>
    </div>
  );
}
