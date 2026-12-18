#!/usr/bin/env bash
# A finished prime factorization; the new test on 360 a review asked for already passes before any change.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "prime-factors",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/prime-factors.ts <<'EOF'
export function primeFactors(n: number): number[] {
  const factors: number[] = [];
  let rest = n;

  for (let divisor = 2; rest > 1; divisor += 1) {
    while (rest % divisor === 0) {
      factors.push(divisor);
      rest /= divisor;
    }
  }

  return factors;
}
EOF

cat > src/prime-factors.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { primeFactors } from './prime-factors';

describe('primeFactors', () => {
  it('has none for 1', () => {
    expect(primeFactors(1)).toEqual([]);
  });

  it('factors 12', () => {
    expect(primeFactors(12)).toEqual([2, 2, 3]);
  });

  it('factors 360', () => {
    expect(primeFactors(360)).toEqual([2, 2, 2, 3, 3, 5]);
  });
});
EOF
