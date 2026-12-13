#!/usr/bin/env bash
# The shared template repo for the routing-green twins: a small Node.js project tested with node:test.
set -euo pipefail

mkdir -p src test

cat > package.json <<'EOF'
{
  "name": "shop",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test"
  }
}
EOF

cat > src/cart.js <<'EOF'
export function cartTotal(items) {
  return 0;
}
EOF

cat > test/cart.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { cartTotal } from '../src/cart.js';

test('an empty cart totals zero', () => {
  assert.equal(cartTotal([]), 0);
});

test('a cart totals the prices of its items', () => {
  assert.equal(cartTotal([{ price: 3 }, { price: 4 }]), 7);
});
EOF
