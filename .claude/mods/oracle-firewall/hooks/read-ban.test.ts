import assert from 'node:assert/strict';
import { test } from 'node:test';

import { decideReadBan } from './read-ban.ts';

test('the main loop is refused a Read in the store', () => {
  assert.equal(decideReadBan('Read', { file_path: '.oracle/made-up/x.md' }, undefined).kind, 'refuse');
});

test('the oracle agent passes with a Read in the store', () => {
  assert.equal(decideReadBan('Read', { file_path: '.oracle/made-up/x.md' }, 'oracle').kind, 'pass');
});

test('the main loop passes with a Read outside the store', () => {
  assert.equal(decideReadBan('Read', { file_path: 'docs/oracle.md' }, undefined).kind, 'pass');
});
