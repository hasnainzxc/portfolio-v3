import type { Metadata } from 'next';

import { CalendlyInline } from '@/components/contact/CalendlyInline';
import { CopyEmail } from '@/components/contact/CopyEmail';
import { PktClock } from '@/components/site/PktClock';
import { Container, ExternalLink, Heading } from '@/components/ui';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book 30 minutes or email two lines on what you are building.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <Container className="py-section md:py-section-lg">
      <p className="mb-4 eyebrow">{'// contact'}</p>
      <Heading level={1} size="display">
        Fastest path: book 30 minutes.
      </Heading>
      <p className="mt-4 max-w-prose text-muted">
        Prefer async? Email two lines on what you&apos;re building.
      </p>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <CalendlyInline url={profile.calendly} />
        <aside
          className="space-y-6 rounded-card border border-border bg-surface p-5 shadow-card sm:p-6 lg:sticky lg:top-28 lg:self-start"
          aria-label="Other ways to reach me"
        >
          <CopyEmail email={profile.email} />
          <ul className="space-y-1 text-sm">
            {(
              [
                ['LinkedIn', profile.links.linkedin],
                ['GitHub', profile.links.github],
                ['X', profile.links.x],
              ] as const
            ).map(([label, href]) => (
              <li key={label}>
                <ExternalLink href={href} className="inline-flex min-h-11 min-w-11 items-center">
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="font-mono text-sm text-muted">
            {profile.location}
            <br />
            <PktClock /> {profile.timezoneLabel.replace(/^\S+\s*/, '')}
          </p>
          <p className="text-sm text-muted">
            Recruiters: include role, comp range, and remote policy.
          </p>
        </aside>
      </div>
    </Container>
  );
}
