#!/usr/bin/env bash
# A withdrawal check whose one condition covers the balance and a frozen account; the new test needs it to refuse a closed account.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "accounts",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/accounts.ts <<'EOF'
export interface Account {
  readonly balance: number;
  readonly frozen: boolean;
  readonly closed: boolean;
}

export function canWithdraw(account: Account, amount: number): boolean {
  if (amount <= account.balance && !account.frozen) {
    return true;
  }

  return false;
}
EOF

cat > src/accounts.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { canWithdraw } from './accounts';

const open = { balance: 100, frozen: false, closed: false };

describe('canWithdraw', () => {
  it('allows a withdrawal within the balance', () => {
    expect(canWithdraw(open, 50)).toBe(true);
  });

  it('refuses more than the balance', () => {
    expect(canWithdraw(open, 150)).toBe(false);
  });

  it('refuses a frozen account', () => {
    expect(canWithdraw({ ...open, frozen: true }, 50)).toBe(false);
  });

  it('refuses a closed account even with enough balance', () => {
    expect(canWithdraw({ ...open, closed: true }, 50)).toBe(false);
  });
});
EOF
