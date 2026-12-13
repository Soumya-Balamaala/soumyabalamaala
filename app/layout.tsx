import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { BackendGate } from '@/components/portfolio/BackendGate';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { TrackingFlag } from '@/components/portfolio/TrackingFlag';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-inter',
});

const title = 'Soumya Balamaala — Senior Frontend Engineer | Product Engineer | React.js, Next.js & TypeScript';
const description =
  'Product-focused Senior Frontend Engineer with ~5 years of experience in React.js, Next.js, TypeScript and Node.js. Resolved 100+ production incidents with 100% uptime in fintech, and launched a multi-tenant SaaS platform with RBAC and Razorpay billing. Open to Product Engineer roles in the UAE.';

export const metadata: Metadata = {
  metadataBase: new URL('https://soumyabalamaala.vercel.app'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Soumya Balamaala',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/Portfolio_Logo_-1.png" />
      </head>
      <body className={inter.className}>
        <QueryProvider>
          <TrackingFlag />
          <BackendGate>{children}</BackendGate>
        </QueryProvider>
      </body>
    </html>
  );
}
