import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Relationship Reset Toolkit - Build deeper connection in 7 simple steps',
  description: 'Transform your relationship with our comprehensive toolkit. Learn proven strategies to build deeper connections, improve communication, and create lasting intimacy.',
  keywords: 'relationship advice, couples therapy, communication skills, intimacy, love, relationship guide',
  authors: [{ name: 'Relationship Reset Toolkit' }],
  creator: 'Relationship Reset Toolkit',
  publisher: 'Relationship Reset Toolkit',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.APP_URL || 'https://your-domain.com',
    siteName: 'Relationship Reset Toolkit',
    title: 'Relationship Reset Toolkit - Build deeper connection in 7 simple steps',
    description: 'Transform your relationship with our comprehensive toolkit. Learn proven strategies to build deeper connections, improve communication, and create lasting intimacy.',
    images: [
      {
        url: '/ebook-cover.png',
        width: 1200,
        height: 630,
        alt: 'Relationship Reset Toolkit Cover',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Relationship Reset Toolkit - Build deeper connection in 7 simple steps',
    description: 'Transform your relationship with our comprehensive toolkit. Learn proven strategies to build deeper connections, improve communication, and create lasting intimacy.',
    images: ['/ebook-cover.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#e35770" />
      </head>
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}