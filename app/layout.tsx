import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/layout/header';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Footer } from '@/components/layout/footer';
import { Toaster } from 'sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mangaverse.com'),
  title: {
    default: 'MangaVerse — Read Manga, Manhwa & Manhua Online Free',
    template: '%s | MangaVerse'
  },
  description: 'Read the latest manga, manhwa, and manhua online for free. High quality, fast updates, mobile-friendly reader.',
  keywords: ['manga', 'manhwa', 'manhua', 'read manga online', 'free manga', 'webtoon'],
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#F27D26',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-bg-primary text-text-primary font-sans antialiased pb-16 sm:pb-0">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Header />
          <main className="min-h-[calc(100vh-4rem)]">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <Toaster position="bottom-right" theme="system" />
        </ThemeProvider>
      </body>
    </html>
  );
}
