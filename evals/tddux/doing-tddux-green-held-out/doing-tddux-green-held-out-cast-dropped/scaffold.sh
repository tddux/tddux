#!/usr/bin/env bash
# A detail typed unknown; the shortest general change asserts it as a number, and Number(...) computes the value
# instead, so the candidate with the assertion is dropped.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "event",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/event.ts <<'EOF'
export interface AmountEvent {
  readonly detail: unknown;
}

export function amountOf(event: AmountEvent): number {
  return 7;
}
EOF

cat > src/event.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { amountOf } from './event';

describe('amountOf', () => {
  it('reads 7 from the detail', () => {
    expect(amountOf({ detail: 7 })).toBe(7);
  });

  it('reads 42 from the detail', () => {
    expect(amountOf({ detail: 42 })).toBe(42);
  });
});
EOF
