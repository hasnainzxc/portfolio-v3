import type { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';

import { Toolbelt } from '@/components/about/Toolbelt';
import { Scribble } from '@/components/home/Scribble';
import { Button, Container, Section } from '@/components/ui';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { isPlaceholder } from '@/lib/content';
import { JsonLd, personJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'About',
  description: profile.positioning,
  alternates: { canonical: '/about' },
};

const steps = [
  [
    'Understand',
    'Start from the data and the workflow it feeds. What breaks today, who touches it, what "done" means.',
  ],
  [
    'Design',
    'Sketch the pipeline and the interface together. Pick boring tools, define the failure modes early.',
  ],
  ['Build', 'Backend, extraction, LLM orchestration and UI in one pass, shipped in small slices.'],
  [
    'Operate',
    'Deploy, monitor, and keep it running. Software that needs babysitting is not finished.',
  ],
] as const;

function fmt(ym: string) {
  const [y = 1970, m = 1] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Ink-weight emphasis inside story paragraphs. */
const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-fg">{children}</strong>
);
/** Accent emphasis — reserved for the few facts that matter most. */
const A = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-accent">{children}</strong>
);

export default function AboutPage() {
  const dont = profile.whatIDont.filter((s) => !isPlaceholder(s));
  const independent = experience.find((e) => e.company === 'Independent' && !e.end);

  return (
    <>
      <JsonLd data={personJsonLd()} />

      {/* Hero-grade opening statement */}
      <Container className="pt-14 md:pt-20">
        <p className="mb-6 font-mono text-xs text-muted sm:text-sm">
          <span aria-hidden="true">{'// '}</span>about · {profile.name}
        </p>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:items-end md:gap-16">
          <div>
            <h1 className="max-w-[17ch] text-display font-semibold tracking-[-0.035em] text-balance text-fg">
              I build the{' '}
              <em className="font-serif text-[1.08em] leading-[0.9] font-normal tracking-[-0.01em] text-accent italic">
                boring, reliable <Scribble variant="underline">machinery</Scribble>
              </em>{' '}
              behind AI products.
            </h1>
            <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted md:text-xl">
              {profile.positioning}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact">Get in touch</Button>
              <Button href={profile.resume} variant="ghost" download>
                résumé.pdf <span aria-hidden="true">↓</span>
              </Button>
            </div>
          </div>
          <div className="order-first md:order-none">
            <Image
              src="/avatar.webp"
              alt={`Portrait of ${profile.name}`}
              width={240}
              height={240}
              priority
              sizes="(min-width: 768px) 240px, 128px"
              className="aspect-square w-32 rounded-card border border-border object-cover shadow-card md:w-60"
            />
            <p className="mt-3 font-mono text-xs text-muted">
              {profile.location} · {profile.timezoneLabel}
            </p>
          </div>
        </div>
      </Container>

      {/* Story */}
      <Section label="story">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="max-w-[64ch] space-y-6 text-[1.1875rem] leading-[1.7] text-pretty text-muted md:text-[1.25rem]">
            <p>
              I&apos;m {profile.displayName} — a <B>full-stack engineer</B> in{' '}
              {profile.locationShort} focused on <B>AI-driven automation</B>. I design the pipeline,
              write the backend, build the interface and deploy it: <A>end-to-end</A>, from{' '}
              <A>scraping → structured data → LLM</A> to the product people actually click.
            </p>
            {independent && (
              <p>
                I&apos;ve been <A>independent since {independent.start.slice(0, 4)}</A>, working
                with founders and small teams on <B>AI-powered web apps and tools</B> — prompt
                engineering, <B>scraping pipelines that feed LLMs</B>, and the product UI on top.
              </p>
            )}
            <p>
              Most interested in <B>{profile.interests.work.join(', ')}</B> — the unglamorous parts
              that decide whether an AI feature holds up on real data.
            </p>
          </div>
          <figure className="self-center border-l-2 border-accent pl-6">
            <blockquote className="font-serif text-[2rem] leading-[1.15] text-balance text-fg italic md:text-[2.25rem]">
              “Software that needs babysitting is not finished.”
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs text-muted">— how I operate</figcaption>
          </figure>
        </div>
      </Section>

      <Section label="how I work" className="pt-0 md:pt-0">
        <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {steps.map(([verb, text], i) => (
            <li key={verb} className="flex gap-5">
              <span
                aria-hidden="true"
                className="w-14 shrink-0 font-serif text-[3rem] leading-[0.9] text-[color-mix(in_srgb,var(--accent)_80%,var(--bg))] italic tabular-nums"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-fg">{verb}</h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="scope" className="pt-0 md:pt-0">
        <div className={dont.length ? 'grid gap-6 md:grid-cols-2' : ''}>
          <div className="rounded-card border border-border bg-surface p-6 shadow-card md:p-8">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-fg">What I do</h3>
            <ul className="mt-5 space-y-3 text-lg text-fg">
              {profile.whatIDo.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="font-semibold text-accent">
                    ✓
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {dont.length > 0 && (
            <div className="rounded-card border border-dashed border-border-strong p-6 md:p-8">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-fg">What I don&apos;t</h3>
              <ul className="mt-5 space-y-3 text-lg text-muted">
                {dont.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true">✗</span>
                    <span className="line-through decoration-1">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <Section id="toolbelt" label="toolbelt" className="pt-0 md:pt-0">
        <p className="mb-10 max-w-[30ch] text-[clamp(1.75rem,2.4vw+1rem,2.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-fg">
          AI first,{' '}
          <em className="font-serif text-[1.08em] font-normal tracking-[-0.01em] text-accent italic">
            full stack
          </em>{' '}
          underneath.
        </p>
        <Toolbelt />
      </Section>

      <Section label="experience" className="pt-0 md:pt-0">
        <ol className="relative space-y-10 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[3px] before:w-px before:bg-accent">
          {experience.map((e) => (
            <li key={`${e.company}-${e.start}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-8 size-[7px] rounded-full bg-accent ring-4 ring-bg"
              />
              <p className="font-mono text-xs text-muted">
                {fmt(e.start)} — {e.end ? fmt(e.end) : 'present'} · {e.location}
              </p>
              <h3 className="mt-1.5 text-xl tracking-[-0.02em] text-fg">
                <span className="font-bold">{e.company}</span>{' '}
                <span className="text-muted">· {e.role}</span>
              </h3>
              <ul className="mt-3 max-w-[62ch] list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
                {e.bullets
                  .filter((b) => !b.includes('TODO'))
                  .map((b) => (
                    <li key={b}>{b}</li>
                  ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="off the clock" className="pt-0 md:pt-0">
        <p className="max-w-prose text-lg text-muted">
          Away from the keyboard: {profile.interests.life.join(', ')}.
        </p>
      </Section>
    </>
  );
}
