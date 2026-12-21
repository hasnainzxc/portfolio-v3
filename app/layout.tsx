import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import { Instrument_Serif } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { PaperGrain } from '@/components/home/PaperGrain';
import { Backdrop } from '@/components/site/Backdrop';
import { CommandMenu } from '@/components/site/CommandMenu';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { ThemeProvider } from '@/components/site/ThemeProvider';
import { profile } from '@/content/profile';
import { getPosts, getProjects } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';

import './globals.css';

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const onVercel = Boolean(process.env.VERCEL);
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${profile.title}`,
    template: `%s · ${SITE_NAME}`,
  },
  description: profile.positioning,
  applicationName: SITE_NAME,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} — ${profile.title}`,
    description: profile.positioning,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', creator: `@${profile.handle}` },
};

export const viewport: Viewport = {
  themeColor: '#faf7f2',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const projects = getProjects().map(({ title, permalink }) => ({ title, permalink }));
  const posts = getPosts().map(({ title, permalink }) => ({ title, permalink }));
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://calendly.com" crossOrigin="" />
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
      </head>
      <body className="relative isolate flex min-h-dvh flex-col bg-bg text-fg">
        <Backdrop />
        <PaperGrain />
        <ThemeProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CommandMenu projects={projects} posts={posts} />
        </ThemeProvider>
        {/* Vercel injects /_vercel/* only on its platform; skip elsewhere (avoids 404s locally). */}
        {onVercel && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
