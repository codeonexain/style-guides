import React from 'react';

import { Container } from '../components/layout/Container';
import { Counter } from '../features/counter/components/Counter';

export function AppRouter() {
  // Replace with react-router or other router in real apps.
  return (
    <Container>
      <main style={{ padding: '2rem 0' }}>
        <h1>React Boilerplate</h1>
        <p>Universal folder structure starter.</p>
        <Counter />
      </main>
    </Container>
  );
}
