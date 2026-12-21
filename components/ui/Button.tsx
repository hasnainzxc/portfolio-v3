import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cn, isExternalHref } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'ghost' | 'link';
export type ButtonSize = 'md' | 'sm';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out-soft select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:translate-y-0';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-fg px-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(41_30_20/0.14),0_4px_14px_-4px_color-mix(in_srgb,var(--accent)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--accent)_88%,var(--fg))] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(41_30_20/0.14),0_8px_20px_-6px_color-mix(in_srgb,var(--accent)_55%,transparent)] active:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_1px_1px_rgb(41_30_20/0.16)]',
  ghost: 'glass glass-interactive text-fg px-5 active:shadow-none',
  link: 'link-draw rounded-none px-0 text-fg hover:text-accent',
};

const sizes: Record<ButtonSize, string> = {
  md: 'text-sm',
  sm: 'text-xs font-mono sm:min-h-9',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export type ButtonProps =
  | (CommonProps & { href: string; external?: boolean; download?: boolean | string } & Omit<
        ComponentPropsWithoutRef<'a'>,
        'href' | 'className' | 'children' | 'download'
      >)
  | (CommonProps & { href?: undefined } & Omit<
        ComponentPropsWithoutRef<'button'>,
        'className' | 'children'
      >);

/**
 * Button — renders next/link for internal hrefs, <a target=_blank> for external hrefs
 * (or `external`), and <button> when no href. All variants are ≥44px tall (touch target).
 */
export function Button(props: ButtonProps) {
  const { variant, size, className, children } = props;
  const cls = buttonClasses({ variant, size, className });

  if (props.href !== undefined) {
    const {
      href,
      external,
      download,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    const isExt = external ?? isExternalHref(href);
    if (isExt || download) {
      return (
        <a
          href={href}
          className={cls}
          download={download === true ? '' : download || undefined}
          {...(isExt && !href.startsWith('mailto:')
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = 'button', ...rest } = props;
  void _v;
  void _s;
  void _c;
  void _ch;
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
