import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Web App',
  description: 'Next.js 15 with Turborepo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

