import type { Metadata } from 'next';

import { Button, Container, Kbd } from '@/components/ui';

export const metadata: Metadata = { title: 'Not found', robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-section md:py-section-lg">
      <p className="font-mono text-sm text-accent">404 · route not found</p>
      <h1 className="mt-4 text-display font-semibold tracking-tight">Nothing lives here.</h1>
      <p className="mt-4 max-w-prose text-muted">The page moved, or never existed.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Home</Button>
        <Button href="/work" variant="ghost">
          Work
        </Button>
        <Button href="/writing" variant="ghost">
          Writing
        </Button>
      </div>
      <p className="mt-8 font-mono text-xs text-muted">
        Or press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.
      </p>
    </Container>
  );
}
