import React from 'react';

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  // Add global providers (e.g., query client, router, theme) here.
  return <>{children}</>;
}
