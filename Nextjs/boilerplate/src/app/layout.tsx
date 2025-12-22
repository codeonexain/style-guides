import type { Metadata } from 'next';
import React from 'react';

import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Next.js Boilerplate',
  description: 'Universal Next.js app folder structure boilerplate',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
