'use client';

import { Command } from 'cmdk';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useState, type ReactNode } from 'react';

import { Kbd } from '@/components/ui/Kbd';
import { profile } from '@/content/profile';
import { openCalendly } from '@/lib/calendly';
import { nav } from '@/lib/site';

import { OPEN_COMMAND_MENU_EVENT } from './CommandMenuButton';

export type CommandMenuItem = { title: string; permalink: string };

const itemClass =
  'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-sm text-fg data-[selected=true]:bg-accent-soft data-[selected=true]:text-accent';
const headingClass =
  '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted';

function Item({
  value,
  onSelect,
  children,
  hint,
}: {
  value: string;
  onSelect: () => void;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <Command.Item value={value} onSelect={onSelect} className={itemClass}>
      <span className="truncate">{children}</span>
      {hint ? <span className="shrink-0 font-mono text-xs text-muted">{hint}</span> : null}
    </Command.Item>
  );
}

export function CommandMenu({
  projects,
  posts,
}: {
  projects: CommandMenuItem[];
  posts: CommandMenuItem[];
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    // let the dialog close (restores focus / scroll lock) before acting
    window.setTimeout(fn, 0);
  }, []);

  const go = (href: string) => run(() => router.push(href));
  const ext = (href: string) => run(() => window.open(href, '_blank', 'noopener,noreferrer'));

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      overlayClassName="fixed inset-0 z-[60] bg-bg/60"
      contentClassName="glass fixed! inset-x-2 bottom-2 z-[61] mx-auto w-auto max-w-xl overflow-hidden rounded-3xl outline-none sm:inset-x-4 sm:top-[14vh] sm:bottom-auto motion-safe:animate-fade-up"
    >
      <div className="flex items-center gap-2 border-b border-border px-4">
        <Command.Input
          placeholder="Search pages, projects, actions…"
          aria-label="Search commands"
          className="h-14 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-muted"
        />
        <Kbd aria-hidden="true">esc</Kbd>
      </div>
      <Command.List
        className={`max-h-[min(60dvh,28rem)] overflow-y-auto overscroll-contain p-2 ${headingClass}`}
      >
        <Command.Empty className="px-3 py-8 text-center text-sm text-muted">
          No results.
        </Command.Empty>

        <Command.Group heading="Navigate">
          <Item value="Home" onSelect={() => go('/')}>
            Home
          </Item>
          {nav.map((n) => (
            <Item key={n.href} value={n.label} onSelect={() => go(n.href)} hint={n.href}>
              {n.label}
            </Item>
          ))}
        </Command.Group>

        {projects.length > 0 && (
          <Command.Group heading="Projects">
            {projects.map((p) => (
              <Item key={p.permalink} value={`project ${p.title}`} onSelect={() => go(p.permalink)}>
                {p.title}
              </Item>
            ))}
          </Command.Group>
        )}

        {posts.length > 0 && (
          <Command.Group heading="Writing">
            {posts.map((p) => (
              <Item key={p.permalink} value={`post ${p.title}`} onSelect={() => go(p.permalink)}>
                {p.title}
              </Item>
            ))}
          </Command.Group>
        )}

        <Command.Group heading="Actions">
          <Item value="Book a call Calendly" onSelect={() => run(openCalendly)}>
            Book a call
          </Item>
          <Item
            value="Copy email"
            hint={profile.email}
            onSelect={() =>
              run(() => {
                void navigator.clipboard?.writeText(profile.email).catch(() => {});
              })
            }
          >
            Copy email
          </Item>
          <Item
            value="Download résumé resume pdf"
            onSelect={() =>
              run(() => {
                const a = document.createElement('a');
                a.href = profile.resume;
                a.download = '';
                a.click();
              })
            }
          >
            Download résumé
          </Item>
          <Item
            value="Toggle theme dark light"
            onSelect={() => run(() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light'))}
          >
            Toggle theme
          </Item>
          <Item value="GitHub" onSelect={() => ext(profile.links.github)}>
            Open GitHub
          </Item>
          <Item value="LinkedIn" onSelect={() => ext(profile.links.linkedin)}>
            Open LinkedIn
          </Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
