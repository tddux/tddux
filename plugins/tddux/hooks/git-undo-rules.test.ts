import assert from 'node:assert/strict';
import { test } from 'node:test';

import { gitUndo } from './git-undo-rules.ts';

const rows = [
  { args: ['reset', '--hard'], form: 'git reset' },
  { args: ['-C', 'repo', 'stash'], form: 'git stash' },
  { args: ['checkout', '--', 'a.txt'], form: 'git checkout' },
  { args: ['clean', '-fd'], form: 'git clean' },
  { args: ['restore', '--staged', '--worktree', 'a.txt'], form: 'git restore' },
  { args: ['status'], form: undefined },
  { args: ['reset', '--soft', 'HEAD~1'], form: undefined },
  { args: ['stash', 'list'], form: undefined },
  { args: ['clean', '-n'], form: undefined },
  { args: ['constructor'], form: undefined },
  { args: ['-C', 'stash'], form: undefined },
  { args: [], form: undefined },
] as const;

rows.forEach(({ args, form }) => {
  test(`${JSON.stringify(args)} is ${form ?? 'not an undo'}`, () => {
    assert.equal(gitUndo(args), form);
  });
});
