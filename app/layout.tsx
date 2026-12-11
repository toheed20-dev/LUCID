import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import type { ReactNode } from 'react';
import { MobileTabBar } from '@/components/layout/mobile-tab-bar';
import { SiteHeader } from '@/components/layout/site-header';
import { ThemeSync } from '@/components/layout/theme-sync';
import { Container } from '@/components/ui/container';
import { LucidStoreProvider } from '@/lib/store/lucid-store';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  title: {
    default: 'LUCID · Turning Information into Clarity',
    template: '%s · LUCID',
  },
  description:
    'LUCID blends ranked web results, cited AI answers, a knowledge map, visual and news search, and a research workspace.',
  applicationName: 'LUCID',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070b1a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="midnight"
      data-accent="violet"
      data-density="comfortable"
      data-motion="full"
      data-details="on"
      className={`${geist.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <LucidStoreProvider>
          <ThemeSync />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex flex-1 flex-col pb-28 md:pb-12">
            {children}
          </main>
          <footer className="border-t border-border pb-24 md:pb-8">
            <Container className="flex flex-col gap-2 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>LUCID · Turning Information into Clarity</p>
              <p>Sample data only. Search, AI answers, and saved items run in your browser until a backend is connected.</p>
            </Container>
          </footer>
          <MobileTabBar />
        </LucidStoreProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
