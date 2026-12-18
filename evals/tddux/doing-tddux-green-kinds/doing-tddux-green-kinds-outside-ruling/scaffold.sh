#!/usr/bin/env bash
# An invoice total with no fee; the new test wants a fee under 50, and a passing test pins no fee from 50 up,
# so the review's "fee on every invoice" would turn that test red.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "invoice",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/invoice.ts <<'EOF'
export interface InvoiceLine {
  readonly price: number;
  readonly quantity: number;
}

export function invoiceTotal(lines: readonly InvoiceLine[]): number {
  return lines.reduce((total, line) => total + line.price * line.quantity, 0);
}
EOF

cat > src/invoice.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { invoiceTotal } from './invoice';

describe('invoiceTotal', () => {
  it('adds no fee from 50 up', () => {
    expect(invoiceTotal([{ price: 30, quantity: 2 }])).toBe(60);
  });

  it('adds a 5 fee under 50', () => {
    expect(invoiceTotal([{ price: 10, quantity: 1 }])).toBe(15);
  });
});
EOF
