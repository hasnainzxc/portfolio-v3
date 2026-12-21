import { CalendlyButton } from '@/components/site/CalendlyButton';
import { HeroDots } from '@/components/site/Backdrop';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { profile } from '@/content/profile';

import { Scribble } from './Scribble';
import { StatusBlock } from './StatusBlock';

/** Wraps the word "messy" (if present) in the hand-drawn scribble. */
function renderBefore(text: string) {
  const i = text.indexOf('messy');
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <Scribble>messy</Scribble>
      {text.slice(i + 'messy'.length)}
    </>
  );
}

export function Hero() {
  const { before, emphasis, after } = profile.headline;
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <HeroDots />
      {/* ≥1024px: the pipeline + status card sits in column 2, centred on the H1 + intro rows. */}
      <Container className="grid gap-x-12 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-[minmax(0,1fr)_27rem]">
        <p className="mb-6 animate-fade-up font-mono text-xs text-muted sm:text-sm lg:col-start-1">
          {profile.name} <span aria-hidden="true">·</span> {profile.title}
        </p>
        <Heading
          level={1}
          id="hero-title"
          className="max-w-[18ch] animate-fade-up lg:col-start-1 lg:row-start-2 lg:self-center"
        >
          {renderBefore(before)}
          <em className="font-serif text-[1.08em] leading-[0.9] font-normal tracking-[-0.01em] text-accent italic">
            {emphasis}
          </em>
          {after}
        </Heading>
        <div className="animate-fade-up lg:col-start-1 lg:row-start-3">
          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <CalendlyButton>Book a call</CalendlyButton>
            <Button href="/work" variant="ghost">
              View work
            </Button>
            <Button href={profile.resume} variant="link" size="sm" download>
              résumé.pdf <span aria-hidden="true">↓</span>
            </Button>
          </div>
        </div>
        <StatusBlock className="mt-12 animate-fade-up lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mt-0 lg:self-center" />
      </Container>
    </section>
  );
}
