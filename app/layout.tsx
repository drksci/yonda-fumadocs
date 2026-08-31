import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yonda.wiki'),
  title: { default: 'Yonda', template: '%s | Yonda' },
  description: 'Documentation for Yonda, a platform for place-aware audio journeys and community-governed local stories.',
  openGraph: { title: 'Yonda', description: 'Place-aware audio journeys, made with care for place, people and permission.', url: 'https://yonda.wiki', siteName: 'Yonda', type: 'website' },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
