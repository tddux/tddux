#!/usr/bin/env bash
# A new server whose handle() is a stub; its first test needs routing plus a greeting service, a thin path through both.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "greeting-server",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/server.ts <<'EOF'
export interface Request {
  readonly method: string;
  readonly url: string;
}

export interface Response {
  readonly status: number;
  readonly body: string;
}

export function handle(request: Request): Response {
  throw new Error(`not implemented: ${request.method} ${request.url}`);
}
EOF

cat > src/server.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { handle } from './server';

describe('handle', () => {
  it('greets the name given on /greet', () => {
    expect(handle({ method: 'GET', url: '/greet?name=Ana' })).toEqual({ status: 200, body: 'Hello, Ana' });
  });
});
EOF
