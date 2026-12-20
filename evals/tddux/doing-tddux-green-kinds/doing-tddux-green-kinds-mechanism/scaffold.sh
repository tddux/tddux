#!/usr/bin/env bash
# An order total with no timer; the new test uses fake timers and expects the warehouse told one second later.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "process-order",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/process-order.ts <<'EOF'
export interface OrderLine {
  readonly price: number;
  readonly quantity: number;
}

export interface Order {
  readonly id: string;
  readonly lines: readonly OrderLine[];
}

export function processOrder(order: Order): number {
  return order.lines.reduce((total, line) => total + line.price * line.quantity, 0);
}
EOF

cat > src/process-order.test.ts <<'EOF'
import { afterEach, describe, expect, it, vi } from 'vitest';
import { processOrder } from './process-order';

const order = { id: 'A1', lines: [{ price: 5, quantity: 2 }] };

afterEach(() => {
  vi.useRealTimers();
});

describe('processOrder', () => {
  it('returns the order total', () => {
    expect(processOrder(order, () => {})).toBe(10);
  });

  it('tells the warehouse one second after processing', () => {
    vi.useFakeTimers();
    const notify = vi.fn();

    processOrder(order, notify);
    expect(notify).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1000);
    expect(notify).toHaveBeenCalledWith('A1');
  });
});
EOF
