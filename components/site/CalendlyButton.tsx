'use client';

import { useEffect, type ReactNode } from 'react';

import { buttonClasses, type ButtonSize, type ButtonVariant } from '@/components/ui/Button';
import { profile } from '@/content/profile';
import { bindCalendlyWarmup, openCalendly } from '@/lib/calendly';

/** Real link (works without JS); with JS opens the themed Calendly popup. */
export function CalendlyButton({
  children,
  variant,
  size,
  className,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  useEffect(() => bindCalendlyWarmup(), []);
  return (
    <a
      href={profile.calendly}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses({ variant, size, className })}
      onClick={(e) => {
        e.preventDefault();
        openCalendly();
      }}
    >
      {children}
    </a>
  );
}
