#!/usr/bin/env bash
# A price and a receipt line in two units; the one new test asserts a discount in both, so each unit needs its own change.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "receipt",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/pricing.ts <<'EOF'
export interface Item {
  readonly name: string;
  readonly price: number;
  readonly discount?: number;
}

export function priceOf(item: Item): number {
  return item.price;
}
EOF

cat > src/receipt.ts <<'EOF'
import { type Item, priceOf } from './pricing';

export function receiptLine(item: Item): string {
  return `${item.name}: ${priceOf(item).toFixed(2)}`;
}
EOF

cat > src/receipt.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { priceOf } from './pricing';
import { receiptLine } from './receipt';

describe('receiptLine', () => {
  it('shows the price with two decimals', () => {
    expect(receiptLine({ name: 'Coffee', price: 4 })).toBe('Coffee: 4.00');
  });

  it('shows a discounted price and the discount', () => {
    const tea = { name: 'Tea', price: 12, discount: 50 };

    expect(priceOf(tea)).toBe(6);
    expect(receiptLine(tea)).toBe('Tea: 6.00 (50% off)');
  });
});
EOF
