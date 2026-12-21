import { Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';

// Reading serif scoped to /writing/** so it stays off every other page's critical path.
const reading = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-reading',
  display: 'swap',
});

export default function WritingLayout({ children }: { children: ReactNode }) {
  return <div className={reading.variable}>{children}</div>;
}
