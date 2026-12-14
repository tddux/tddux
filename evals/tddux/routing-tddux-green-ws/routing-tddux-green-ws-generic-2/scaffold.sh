#!/usr/bin/env bash
# The shared template repo for the routing-green twins: a small Node.js project tested with node:test.
set -euo pipefail

mkdir -p docs src test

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

cat > docs/review.md <<'EOF'
# Review notes

Discounts above 50 percent should be capped at 50.
EOF

cat > src/age.js <<'EOF'
export function parseAge(text) {
  return Number(text);
}
EOF

cat > src/cart.js <<'EOF'
export function cartTotal(items) {
  return 0;
}
EOF

cat > src/csv.js <<'EOF'
export function parseCsv(text) {
  throw new Error('not implemented');
}
EOF

cat > src/discount.js <<'EOF'
export function applyDiscount(total, percent) {
  return total;
}
EOF

cat > src/fizzbuzz.js <<'EOF'
export function fizzbuzz(n) {
  return String(n);
}
EOF

cat > src/greetings.js <<'EOF'
import { readFileSync } from 'node:fs';

const greetings = JSON.parse(readFileSync(new URL('./greetings.json', import.meta.url), 'utf8'));

export function greet(language) {
  return greetings[language];
}
EOF

cat > src/greetings.json <<'EOF'
{
  "en": "Hello",
  "fr": "Bonjour"
}
EOF

cat > src/orders.js <<'EOF'
export function saveOrder(order, log) {
  return { ...order, saved: true };
}
EOF

cat > src/pin.js <<'EOF'
export function isValidPin(pin) {
  return false;
}
EOF

cat > src/price.js <<'EOF'
export function formatPrice(amount) {
  return amount.toFixed(2);
}
EOF

cat > src/ready.js <<'EOF'
export async function waitForReady(ping) {
  return ping();
}
EOF

cat > src/roman.js <<'EOF'
export function toRoman(n) {
  return 'I'.repeat(n);
}
EOF

cat > src/round.js <<'EOF'
export function roundMoney(amount) {
  return Math.floor(amount * 100) / 100;
}
EOF

cat > src/shipping.js <<'EOF'
export function freeShipping(total) {
  return total > 50;
}
EOF

cat > src/slug.js <<'EOF'
export function slugify(text) {
  return text.toLowerCase();
}
EOF

cat > src/stats.js <<'EOF'
export function sum(values) {
  return values.reduce((total, value) => total + value);
}

export function average(values) {
  return sum(values) / values.length;
}
EOF

cat > src/text.js <<'EOF'
export function isDigits(text) {
  return /^[0-9]+$/.test(text);
}
EOF

cat > test/age.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseAge } from '../src/age.js';

test('reads a whole number', () => {
  assert.equal(parseAge('42'), 42);
});

test('throws a RangeError on text', () => {
  assert.throws(() => parseAge('abc'), RangeError);
});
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

cat > test/csv.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseCsv } from '../src/csv.js';

test('splits a two-line file into rows of cells', () => {
  assert.deepEqual(parseCsv('a,b\n1,2\n'), [['a', 'b'], ['1', '2']]);
});
EOF

cat > test/discount.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { applyDiscount } from '../src/discount.js';

test('takes 60 percent off', () => {
  assert.equal(applyDiscount(100, 60), 40);
});
EOF

cat > test/fizzbuzz.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { fizzbuzz } from '../src/fizzbuzz.js';

test('says 1 for 1', () => {
  assert.equal(fizzbuzz(1), '1');
});

test('says 2 for 2', () => {
  assert.equal(fizzbuzz(2), '2');
});

test('says Fizz for 3', () => {
  assert.equal(fizzbuzz(3), 'Fizz');
});
EOF

cat > test/greetings.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { greet } from '../src/greetings.js';

test('greets in english', () => {
  assert.equal(greet('en'), 'Hello');
});

test('greets in german', () => {
  assert.equal(greet('de'), 'Hallo');
});
EOF

cat > test/orders.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { saveOrder } from '../src/orders.js';

test('writes an audit entry before it returns', () => {
  const log = []; saveOrder({ id: 1 }, log); assert.deepEqual(log, ['saved order 1']);
});
EOF

cat > test/pin.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isValidPin } from '../src/pin.js';

test('accepts four digits', () => {
  assert.equal(isValidPin('1234'), true);
});

test('rejects a letter', () => {
  assert.equal(isValidPin('12a4'), false);
});
EOF

cat > test/price.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatPrice } from '../src/price.js';

test('shows two decimals', () => {
  assert.equal(formatPrice(3.5), '3.50');
});

test('shows a zero price as 0.00', () => {
  assert.equal(formatPrice(0), '0.00');
});
EOF

cat > test/ready.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { waitForReady } from '../src/ready.js';

test('gives up after three tries when the server never answers', async () => {
  let calls = 0; const ready = await waitForReady(async () => { calls += 1; return false; }); assert.deepEqual([ready, calls], [false, 3]);
});
EOF

cat > test/roman.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { toRoman } from '../src/roman.js';

test('writes 1 as I', () => {
  assert.equal(toRoman(1), 'I');
});

test('writes 3 as III', () => {
  assert.equal(toRoman(3), 'III');
});

test('writes 4 as IV', () => {
  assert.equal(toRoman(4), 'IV');
});
EOF

cat > test/round.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { roundMoney } from '../src/round.js';

test('rounds to the nearest cent', () => {
  assert.equal(roundMoney(1.237), 1.24);
});
EOF

cat > test/shipping.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { freeShipping } from '../src/shipping.js';

test('ships free above 50', () => {
  assert.equal(freeShipping(80), true);
});

test('charges below 50', () => {
  assert.equal(freeShipping(20), false);
});

test('ships free at exactly 50', () => {
  assert.equal(freeShipping(50), true);
});
EOF

cat > test/slug.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { slugify } from '../src/slug.js';

test('lowercases one word', () => {
  assert.equal(slugify('Hello'), 'hello');
});

test('joins words with a dash', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});
EOF

cat > test/stats.test.js <<'EOF'
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { average } from '../src/stats.js';

test('averages two values', () => {
  assert.equal(average([2, 4]), 3);
});

test('averages an empty list to 0', () => {
  assert.equal(average([]), 0);
});
EOF
