import { toLogoData } from '@/components/ui/TechLogo';
import { Container } from '@/components/ui/Container';
import { logos } from '@/content/logos';

import { Ticker } from './Ticker';

/** Slow marquee of brand logos (content/logos.ts order — AI first). */
export function StackTicker() {
  if (logos.length === 0) return null;
  return (
    <section aria-label="Stack" className="border-y border-border bg-surface/40">
      <Container className="py-2 text-muted">
        <Ticker items={logos.map(toLogoData)} />
      </Container>
    </section>
  );
}
