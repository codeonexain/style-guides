import React from 'react';

import { Button } from '../../../components/ui/Button';
import { useCounter } from '../lib/useCounter';

export function Counter() {
  const [state, increment] = useCounter();

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <p>Counter: {state.value}</p>
      <Button onClick={increment}>Increment</Button>
    </section>
  );
}
