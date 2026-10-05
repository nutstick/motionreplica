import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { GalleryNavigation } from './_components/gallery-navigation';
import { PreviewCanvasProvider } from './_components/preview-canvas';

export const metadata: Metadata = {
  title: 'MotionReplica | Cool motion, replicated',
  description:
    'Cool motion from the internet, replicated so you don’t have to. Explore interactive demos, motion breakdowns, and implementation code.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141417',
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const themeBootstrap = `(() => {
    let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    try {
      const saved = localStorage.getItem('motion-blueprint-theme');
      if (saved === 'light' || saved === 'dark') theme = saved;
    } catch {}
    document.documentElement.dataset.theme = theme;
  })();`;

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body><PreviewCanvasProvider><GalleryNavigation>{children}</GalleryNavigation></PreviewCanvasProvider></body>
    </html>
  );
}
