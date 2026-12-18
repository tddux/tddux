#!/usr/bin/env bash
# A tested sumPrices already exists in prices.ts; the new cart test needs exactly that sum from Cart.total().
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "cart",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/prices.ts <<'EOF'
export interface Priced {
  readonly price: number;
}

export function sumPrices(items: readonly Priced[]): number {
  return items.reduce((total, item) => total + item.price, 0);
}
EOF

cat > src/prices.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { sumPrices } from './prices';

describe('sumPrices', () => {
  it('is 0 for no items', () => {
    expect(sumPrices([])).toBe(0);
  });

  it('adds the prices', () => {
    expect(sumPrices([{ price: 3 }, { price: 4 }])).toBe(7);
  });
});
EOF

cat > src/cart.ts <<'EOF'
import type { Priced } from './prices';

export class Cart {
  readonly #items: readonly Priced[];

  constructor(items: readonly Priced[]) {
    this.#items = items;
  }

  total(): number {
    throw new Error('not implemented');
  }
}
EOF

cat > src/cart.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { Cart } from './cart';

describe('Cart', () => {
  it('totals the item prices', () => {
    expect(new Cart([{ price: 2 }, { price: 5 }]).total()).toBe(7);
  });
});
EOF
