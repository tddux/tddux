import assert from 'node:assert/strict';
import { test } from 'node:test';

import { namesStore } from './store-path.ts';

const storeRows = [
  { name: 'a relative store path', text: '.oracle/made-up/x.md', expected: true },
  { name: 'a store path with ./ in front', text: './.oracle/', expected: true },
  { name: 'an upper-case spelling', text: '.ORACLE/x.md', expected: true },
  { name: 'a Windows path', text: 'D:\\x\\.oracle\\y', expected: true },
  { name: 'a worktree copy', text: '.claude/worktrees/w/.oracle/x', expected: true },
  { name: 'an agent file named after the oracle', text: 'oracle.md', expected: false },
  { name: 'a folder whose name goes on with -notes', text: '.oracle-notes/x', expected: false },
  { name: 'a folder whose name goes on with _x', text: '.oracle_x', expected: false },
  { name: 'the domain of a database vendor', text: 'https://docs.oracle.com', expected: false },
  { name: 'the empty string', text: '', expected: false },
] as const;

storeRows.forEach(({ name, text, expected }) => {
  test(`${name} ${expected ? 'names' : 'does not name'} the store`, () => {
    assert.equal(namesStore(text), expected);
  });
});
