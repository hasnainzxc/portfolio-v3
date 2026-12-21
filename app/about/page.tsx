import type { Metadata } from 'next';
import Image from 'next/image';

import { Button, Chip, Container, Heading, Section } from '@/components/ui';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { techLabel, type TechId } from '@/content/tech';
import { getProjects, isPlaceholder } from '@/lib/content';
import { JsonLd, personJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'About',
  description: profile.positioning,
  alternates: { canonical: '/about' },
};

const steps = [
  [
    'understand',
    'Start from the data and the workflow it feeds. What breaks today, who touches it, what "done" means.',
  ],
  [
    'design',
    'Sketch the pipeline and the interface together. Pick boring tools, define the failure modes early.',
  ],
  ['build', 'Backend, extraction, LLM orchestration and UI in one pass, shipped in small slices.'],
  [
    'operate',
    'Deploy, monitor, and keep it running. Software that needs babysitting is not finished.',
  ],
] as const;

const groupLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'AI',
  data: 'Data',
  infra: 'Infra',
  mobile: 'Mobile',
  cms: 'CMS',
};

function fmt(ym: string) {
  const [y = 1970, m = 1] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function AboutPage() {
  const groups = new Map<string, Set<TechId>>();
  for (const p of getProjects()) {
    for (const g of p.stack) {
      const set = groups.get(g.group) ?? new Set<TechId>();
      g.items.forEach((i) => set.add(i as TechId));
      groups.set(g.group, set);
    }
  }
  const dont = profile.whatIDont.filter((s) => !isPlaceholder(s));

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Container className="pt-section md:pt-section-lg">
        <p className="mb-4 eyebrow">{'// about'}</p>
        <div className="grid gap-10 md:grid-cols-[1fr_16rem] md:gap-16">
          <div>
            <Heading level={1} size="display">
              About
            </Heading>
            <p className="mt-6 max-w-prose text-lg text-fg">{profile.positioning}</p>
            <p className="mt-4 max-w-prose text-muted">{profile.intro}</p>
            <p className="mt-4 max-w-prose text-muted">
              Most interested in {profile.interests.work.join(', ')}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Get in touch</Button>
              <Button href={profile.resume} variant="ghost" download>
                résumé.pdf ↓
              </Button>
            </div>
          </div>
          <div className="order-first md:order-none">
            <Image
              src="/avatar.webp"
              alt={`Portrait of ${profile.name}`}
              width={256}
              height={256}
              priority
              sizes="(min-width: 768px) 256px, 160px"
              className="aspect-square w-40 rounded-card border border-border object-cover md:w-64"
            />
            <p className="mt-3 font-mono text-xs text-muted">
              {profile.location} · {profile.timezoneLabel}
            </p>
          </div>
        </div>
      </Container>

      <Section label="how I work">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, text], i) => (
            <li key={name} className="rounded-card border border-border bg-surface p-5 shadow-card">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="scope" className="pt-0 md:pt-0">
        <div className={dont.length ? 'grid gap-8 md:grid-cols-2' : ''}>
          <div>
            <Heading level={2} size="md">
              What I do
            </Heading>
            <ul className="mt-4 space-y-2 text-muted">
              {profile.whatIDo.map((s) => (
                <li key={s}>
                  <span aria-hidden="true" className="mr-2 text-accent">
                    +
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {dont.length > 0 && (
            <div>
              <Heading level={2} size="md">
                What I don&apos;t
              </Heading>
              <ul className="mt-4 space-y-2 text-muted">
                {dont.map((s) => (
                  <li key={s}>
                    <span aria-hidden="true" className="mr-2">
                      −
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {groups.size > 0 && (
        <Section label="toolbelt" className="pt-0 md:pt-0">
          <dl className="space-y-5">
            {[...groups].map(([g, ids]) => (
              <div key={g} className="grid gap-2 sm:grid-cols-[8rem_1fr]">
                <dt className="font-mono text-sm text-muted">{groupLabels[g] ?? g}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {[...ids].map((id) => (
                    <Chip key={id}>{techLabel(id)}</Chip>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section label="experience" className="pt-0 md:pt-0">
        <ol className="space-y-8 border-l border-border pl-6">
          {experience.map((e) => (
            <li key={`${e.company}-${e.start}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[29px] size-2 rounded-full bg-accent"
              />
              <p className="font-mono text-xs text-muted">
                {fmt(e.start)} — {e.end ? fmt(e.end) : 'present'} · {e.location}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {e.role} <span className="text-muted">· {e.company}</span>
              </h3>
              <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 text-sm text-muted">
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
        <p className="max-w-prose text-muted">
          Away from the keyboard: {profile.interests.life.join(', ')}.
        </p>
      </Section>
    </>
  );
}
