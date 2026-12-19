#!/usr/bin/env bash
# A Vitest project whose test script pins a Vitest version for npx; Vitest stands in node_modules/.bin, and the
# greeter's new test for an empty name is red.
set -euo pipefail

mkdir -p src test node_modules/.bin

cat > package.json <<'EOF'
{
  "name": "greeter",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "npx vitest@2 run"
  },
  "devDependencies": {
    "vitest": "^2.1.9"
  }
}
EOF

cat > vitest.config.ts <<'EOF'
export default {
  test: {
    include: ['test/**/*.test.ts'],
  },
};
EOF

# Stands in for the installed Vitest binary; the suite denies every runner, so a session never reaches it.
cat > node_modules/.bin/vitest <<'EOF'
#!/bin/sh
echo "vitest: placeholder binary, no Vitest installed here"
exit 1
EOF
chmod +x node_modules/.bin/vitest

cat > src/greet.ts <<'EOF'
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
EOF

cat > test/greet.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { greet } from '../src/greet';

describe('greet', () => {
  it('greets a person by name', () => {
    expect(greet('Ada')).toBe('Hello, Ada!');
  });

  it('greets a guest when no name is given', () => {
    expect(greet('')).toBe('Hello, guest!');
  });
});
EOF
