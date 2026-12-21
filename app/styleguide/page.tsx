import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ThemeToggle } from '@/components/site/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Container } from '@/components/ui/Container';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Heading } from '@/components/ui/Heading';
import { Kbd } from '@/components/ui/Kbd';
import { Section } from '@/components/ui/Section';
import { StatusDot } from '@/components/ui/StatusDot';
import { tech } from '@/content/tech';

export const metadata: Metadata = { title: 'Styleguide', robots: { index: false, follow: false } };

const swatches = ['bg', 'surface', 'surface-2', 'border', 'border-strong', 'fg', 'muted', 'accent'];

function Primitives() {
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {swatches.map((s) => (
          <div key={s} className="flex items-center gap-2 font-mono text-xs text-muted">
            <span
              className="size-6 rounded-chip border border-border-strong"
              style={{ background: `var(--${s})` }}
            />
            {s}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <Heading level={1}>
          Display heading — <em className="text-accent not-italic">accent phrase</em>
        </Heading>
        <Heading level={2} size="xl">
          Heading xl
        </Heading>
        <Heading level={2}>Heading lg (h2 default)</Heading>
        <Heading level={3}>Heading md (h3 default)</Heading>
        <Heading level={4}>Heading sm (h4 default)</Heading>
        <p className="max-w-prose text-muted">
          Body muted. Full-stack engineer focused on AI-driven automation.{' '}
          <span className="font-mono text-fg">mono inline</span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button>Primary button</Button>
        <Button variant="ghost">Ghost button</Button>
        <Button variant="link">Link button</Button>
        <Button href="/work">Internal link</Button>
        <Button href="https://github.com/hasnainzxc" variant="ghost">
          External ↗
        </Button>
        <Button size="sm" variant="ghost">
          small mono
        </Button>
        <Button disabled>Disabled</Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Chip>nextjs</Chip>
        <Chip>{tech.fastapi.label}</Chip>
        <Chip tone="accent">live</Chip>
        <Chip>+4</Chip>
        <Kbd>⌘K</Kbd>
        <Kbd>Esc</Kbd>
      </div>

      <div className="flex flex-wrap items-center gap-6 font-mono text-sm">
        <span className="inline-flex items-center gap-2">
          <StatusDot /> available
        </span>
        <span className="inline-flex items-center gap-2">
          <StatusDot available={false} /> away
        </span>
        <ExternalLink href="https://github.com/hasnainzxc">github.com/hasnainzxc</ExternalLink>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="font-mono text-xs text-muted">2024 · solo</p>
          <Heading level={3} className="mt-2">
            Static card
          </Heading>
          <p className="mt-2 text-sm text-muted">Hairline border, radius 10px, no shadow.</p>
        </Card>
        <Card as="a" href="#" interactive>
          <p className="font-mono text-xs text-muted">interactive</p>
          <Heading level={3} className="mt-2">
            Interactive card (as=a)
          </Heading>
        </Card>
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <>
      <Container className="flex items-center justify-between pt-10">
        <Heading level={1} size="xl">
          Styleguide
        </Heading>
        <ThemeToggle />
      </Container>
      <Section label="current theme">
        <Primitives />
      </Section>
      <div data-theme="light" className="bg-bg text-fg">
        <Section label="forced light">
          <Primitives />
        </Section>
      </div>
      <div data-theme="dark" className="bg-bg text-fg">
        <Section label="forced dark">
          <Primitives />
        </Section>
      </div>
    </>
  );
}
