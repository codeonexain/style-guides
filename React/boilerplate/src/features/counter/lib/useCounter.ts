import { useState } from 'react';

import type { CounterState } from '../types';

export function useCounter(initial: number = 0): [CounterState, () => void] {
  const [state, setState] = useState<CounterState>({ value: initial });

  const increment = () => {
    setState((prev) => ({ value: prev.value + 1 }));
  };

  return [state, increment];
}
