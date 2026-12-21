import Image from 'next/image';
import Link from 'next/link';

import { CalendlyButton } from '@/components/site/CalendlyButton';
import { ExternalLink } from '@/components/ui';
import { profile } from '@/content/profile';

export function Avatar({ size = 44 }: { size?: number }) {
  return (
    <Image
      src="/avatar.webp"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className="shrink-0 rounded-full border border-border object-cover"
      style={{ width: size, height: size }}
    />
  );
}

/** End-of-post author card. Bio uses only profile.title + profile.positioning. */
export function AuthorCard() {
  return (
    <aside
      aria-label="About the author"
      className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8"
    >
      <div className="flex items-center gap-4">
        <Avatar size={64} />
        <div>
          <p className="eyebrow">{'// written by'}</p>
          <p className="text-xl font-semibold tracking-tight">{profile.displayName}</p>
          <p className="font-mono text-xs text-muted">{profile.title}</p>
        </div>
      </div>
      <p className="mt-5 max-w-prose text-muted">{profile.positioning}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <CalendlyButton size="sm">Book a call</CalendlyButton>
        <ExternalLink href={profile.links.github} className="inline-flex min-h-11 items-center">
          Follow on GitHub
        </ExternalLink>
        <ExternalLink href={profile.links.linkedin} className="inline-flex min-h-11 items-center">
          Follow on LinkedIn
        </ExternalLink>
        <Link href="/about" className="inline-flex min-h-11 items-center link-draw">
          About me
        </Link>
      </div>
    </aside>
  );
}
