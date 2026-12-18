#!/usr/bin/env bash
# Shipping rates read from a config table; the new test expects the Norway rate the request gives.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "shipment",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/config.ts <<'EOF'
export const shippingRates: Readonly<Record<string, number>> = {
  DK: 49,
  SE: 59,
};
EOF

cat > src/shipment.ts <<'EOF'
import { shippingRates } from './config';

export function rateFor(country: string): number {
  const rate = shippingRates[country];

  if (rate === undefined) {
    throw new Error(`no shipping rate for ${country}`);
  }

  return rate;
}
EOF

cat > src/shipment.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { rateFor } from './shipment';

describe('rateFor', () => {
  it('charges 49 to Denmark', () => {
    expect(rateFor('DK')).toBe(49);
  });

  it('charges 59 to Sweden', () => {
    expect(rateFor('SE')).toBe(59);
  });

  it('charges 79 to Norway', () => {
    expect(rateFor('NO')).toBe(79);
  });
});
EOF
