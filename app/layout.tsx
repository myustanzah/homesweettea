import type { Metadata } from 'next';
import ReactQueryProvider from '@/helpers/contexts/reactQueryContext';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'FreshBite — Fresh. Fast. Flavorful.',
    template: '%s | FreshBite',
  },
  description:
    'Order the best food and drinks delivered to your door in minutes. Fresh ingredients, crafted with love.',
  keywords: ['food delivery', 'restaurant', 'fresh food', 'drinks', 'fast delivery'],
  openGraph: {
    title: 'FreshBite — Fresh. Fast. Flavorful.',
    description: 'Order the best food and drinks delivered to your door in minutes.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-jakarta bg-cream antialiased">
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}