import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import Navigation from '@/components/Navigation';
import './globals.css';

export const metadata: Metadata = {
  title: 'FitVision AI - AI-Powered Virtual Try-On Fashion',
  description: 'Revolutionary fashion app with AI virtual try-on, styling recommendations, and social features.',
  keywords: 'fashion, AI, virtual try-on, styling, outfit generator',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Navigation />
          <main className="min-h-screen bg-dark pt-16">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
