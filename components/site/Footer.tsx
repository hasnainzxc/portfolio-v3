import { CopyEmailButton } from '@/components/home/CopyEmailButton';
import { Container } from '@/components/ui/Container';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { StatusDot } from '@/components/ui/StatusDot';
import { profile } from '@/content/profile';
import { BUILD_SHA, socials } from '@/lib/site';

import { CalendlyButton } from './CalendlyButton';
import { PktClock } from './PktClock';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16">
      <section aria-labelledby="signoff-title" className="border-t border-border">
        <Container className="py-16 md:py-24">
          <p className="eyebrow">
            <span aria-hidden="true">{'// '}</span>next step
          </p>
          <h2
            id="signoff-title"
            className="mt-5 max-w-[14ch] font-serif text-[clamp(2.75rem,6vw+1rem,5.75rem)] leading-[0.95] font-normal tracking-[-0.02em] text-balance text-fg italic"
          >
            Let&apos;s build something <span className="text-accent">useful.</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-muted">
            Book 30 minutes, or email two lines on what you&apos;re building. Based in{' '}
            {profile.locationShort}, {profile.timezoneLabel} — working remote, any timezone.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CalendlyButton>Book 30 min</CalendlyButton>
            <CopyEmailButton />
          </div>
        </Container>
      </section>
      <div className="border-t border-border bg-surface">
        <Container className="flex flex-col gap-6 py-8 font-mono text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <StatusDot available={profile.available} />
              <span className="text-fg">{profile.available ? 'online' : 'away'}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile.locationShort}</span>
            <span aria-hidden="true">·</span>
            <PktClock />
            <span aria-hidden="true">·</span>
            <span>
              build <span className="text-fg">{BUILD_SHA}</span>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <ul className="flex flex-wrap items-center gap-x-4">
              {socials.map((s) => (
                <li key={s.label}>
                  {s.href.startsWith('mailto:') ? (
                    <a
                      href={s.href}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-accent md:min-h-0 md:min-w-0"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <ExternalLink
                      href={s.href}
                      className="min-h-11 min-w-11 justify-center md:min-h-0 md:min-w-0"
                    >
                      {s.label}
                    </ExternalLink>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="/rss.xml"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-accent md:min-h-0 md:min-w-0"
                >
                  RSS
                </a>
              </li>
            </ul>
            <span>
              © {year} {profile.displayName}
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
