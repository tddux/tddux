// README.md tells users which git undos the guard misses, so each miss its tests name must be in there.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const guardTests = readFileSync(new URL('../../plugins/tddux/hooks/undo-forms.test.ts', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const misses = [...new Set([...guardTests.matchAll(/\bmiss: '([^']+)'/g)].map(([, name = '']) => name))];

test('the guard tests name at least eight known misses', () => {
  assert.ok(misses.length >= 8, `found ${misses.length}: ${misses.join('; ')}`);
});

test('README.md names every known miss of the git-undo guard', () => {
  assert.deepEqual(
    misses.filter((name) => !readme.includes(name)),
    [],
  );
});
