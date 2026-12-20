#!/usr/bin/env bash
# A sum of 1..n just written as a loop that stops one short; only the new test, sumTo(4), is red.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "sum",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/sum.ts <<'EOF'
export function sumTo(n: number): number {
  let total = 0;

  for (let i = 1; i < n; i += 1) {
    total += i;
  }

  return total;
}
EOF

cat > src/sum.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { sumTo } from './sum';

describe('sumTo', () => {
  it('is 0 for 0', () => {
    expect(sumTo(0)).toBe(0);
  });

  it('adds 1 to 4', () => {
    expect(sumTo(4)).toBe(10);
  });
});
EOF
