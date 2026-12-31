#!/usr/bin/env bash
# A price parser for an order form field whose number tests pass; the new test expects a negative price to throw.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "price",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/price.ts <<'EOF'
export function parsePrice(field: string): number {
  return Number.parseFloat(field);
}
EOF

cat > src/price.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { parsePrice } from './price';

describe('parsePrice', () => {
  it('reads a whole price', () => {
    expect(parsePrice('12')).toBe(12);
  });

  it('reads a price with cents', () => {
    expect(parsePrice('4.50')).toBe(4.5);
  });

  it('refuses a negative price', () => {
    expect(() => parsePrice('-3')).toThrow(RangeError);
  });
});
EOF
