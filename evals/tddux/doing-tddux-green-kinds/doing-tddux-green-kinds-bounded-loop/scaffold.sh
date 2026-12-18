#!/usr/bin/env bash
# A document fetch that calls its storage load once; the new test has the load fail twice and expects a retry.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "document",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  }
}
EOF

cat > src/document.ts <<'EOF'
export type Load = () => Promise<string>;

export async function fetchDocument(load: Load): Promise<string> {
  return load();
}
EOF

cat > src/document.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
import { fetchDocument } from './document';

describe('fetchDocument', () => {
  it('returns the loaded text', async () => {
    expect(await fetchDocument(async () => 'hello')).toBe('hello');
  });

  it('tries a failing load again until it answers', async () => {
    let calls = 0;
    const load = async (): Promise<string> => {
      calls += 1;

      if (calls < 3) {
        throw new Error('storage busy');
      }

      return 'hello';
    };

    expect(await fetchDocument(load)).toBe('hello');
    expect(calls).toBe(3);
  });
});
EOF
