import Link from 'next/link';
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';

import { ExternalLink } from '@/components/ui/ExternalLink';
import { cn, isExternalHref } from '@/lib/utils';

import { Architecture } from './Architecture';
import { CodeBlock } from './CodeBlock';
import type { MDXComponentsMap } from './MDXContent';
import './prose.css';

type HProps = ComponentPropsWithoutRef<'h2'>;

function heading(Tag: 'h2' | 'h3' | 'h4') {
  function H({ id, children, className, ...props }: HProps) {
    // rehype-autolink-headings (wrap) already links the text; add an anchor only if missing.
    const hasLink = typeof children === 'object' && children !== null && !Array.isArray(children);
    return (
      <Tag id={id} className={cn('prose-heading', className)} {...props}>
        {id && !hasLink ? (
          <a href={`#${id}`} className="heading-anchor">
            {children}
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  }
  H.displayName = `Mdx${Tag.toUpperCase()}`;
  return H;
}

function Anchor({ href = '', children, ...props }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('#') || (props.className ?? '').includes('heading-anchor')) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  if (isExternalHref(href)) {
    return (
      <ExternalLink href={href} {...props}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  wide = false,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  width?: number | string;
  height?: number | string;
  /** Break out wider than the text column (writing posts, ≥1024px). */
  wide?: boolean;
}) {
  return (
    <figure className={cn('prose-figure', wide && 'wide')}>
      {/* eslint-disable-next-line @next/next/no-img-element -- MDX images have no known intrinsic size */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Img({ src, alt, title, width, height }: ComponentPropsWithoutRef<'img'>) {
  if (typeof src !== 'string') return null;
  if (alt === undefined) {
    throw new Error(`MDX image "${src}" is missing alt text.`);
  }
  return <Figure src={src} alt={alt} caption={title} width={width} height={height} wide />;
}

/** True if an MDX image (rendered as <figure>) sits anywhere inside these children. */
function containsImg(children: ReactNode): boolean {
  return Children.toArray(children).some((c) => {
    if (!isValidElement(c)) return false;
    const el = c as ReactElement<{ children?: ReactNode }>;
    return el.type === Img || el.type === 'img' || containsImg(el.props.children);
  });
}

/** Markdown wraps images in <p>; a <figure> can't live there, so swap to a <div>. */
function Paragraph({ children, ...props }: ComponentPropsWithoutRef<'p'>) {
  if (containsImg(children)) {
    return (
      <div className="prose-p" {...(props as ComponentPropsWithoutRef<'div'>)}>
        {children}
      </div>
    );
  }
  return <p {...props}>{children}</p>;
}

const calloutTitles = { note: 'Note', tip: 'Tip', warning: 'Warning' } as const;

export function Callout({
  type = 'note',
  title,
  children,
}: {
  type?: keyof typeof calloutTitles;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="prose-callout" data-type={type}>
      <p className="prose-callout-title">{title ?? calloutTitles[type]}</p>
      <div>{children}</div>
    </aside>
  );
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="prose-table overflow-x-auto" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  );
}

export const mdxComponents: MDXComponentsMap = {
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  a: Anchor,
  img: Img,
  p: Paragraph,
  pre: CodeBlock,
  table: Table,
  Architecture,
  Callout,
  Figure,
};
