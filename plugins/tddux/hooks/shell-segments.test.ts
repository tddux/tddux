import assert from 'node:assert/strict';
import { test } from 'node:test';

import { shellSegments } from './shell-segments.ts';
import type { Dialect } from './shell-segments.ts';

const rows: readonly { readonly command: string; readonly dialect: Dialect; readonly segments: readonly (readonly string[])[] }[] = [
  { command: 'git status', dialect: 'bash', segments: [['git', 'status']] },
  { command: 'a b; c d', dialect: 'bash', segments: [['a', 'b'], ['c', 'd']] },
  { command: 'git commit -m "a; b"', dialect: 'bash', segments: [['git', 'commit', '-m', 'a; b']] },
  { command: "echo 'it is' x", dialect: 'bash', segments: [['echo', 'it is', 'x']] },
  { command: 'git stash 2>&1', dialect: 'bash', segments: [['git', 'stash']] },
  { command: 'git stash > out.txt', dialect: 'bash', segments: [['git', 'stash']] },
  { command: 'a # note', dialect: 'bash', segments: [['a']] },
  { command: 'echo $(git stash)', dialect: 'bash', segments: [['git', 'stash'], ['echo', '$']] },
  { command: 'a \\\nb', dialect: 'bash', segments: [['a', 'b']] },
  { command: 'if ($x) { git stash }', dialect: 'powershell', segments: [['$x'], ['if', ''], ['git', 'stash'], []] },
  { command: "a @'\nit's\n'@ b", dialect: 'powershell', segments: [['a', "@\nit's\n@", 'b']] },
  { command: 'git show stash@{0}', dialect: 'powershell', segments: [['git', 'show', 'stash@{0}']] },
  { command: 'C:\\tools\\git.exe stash', dialect: 'powershell', segments: [['C:\\tools\\git.exe', 'stash']] },
];

rows.forEach(({ command, dialect, segments }) => {
  test(`${dialect}: ${JSON.stringify(command)} splits into its commands`, () => {
    assert.deepEqual(shellSegments(command, dialect), segments);
  });
});
