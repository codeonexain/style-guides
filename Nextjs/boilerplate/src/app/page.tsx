import React from 'react';

import { Container } from '../components/ui/container';
import { Button } from '../components/ui/button';

export default function HomePage() {
  return (
    <Container>
      <main className="space-y-4 py-10">
        <h1 className="text-2xl font-semibold">Next.js Boilerplate</h1>
        <p className="text-gray-700">
          Universal folder structure template for new Next.js apps.
        </p>
        <Button type="button">Get Started</Button>
      </main>
    </Container>
  );
}
