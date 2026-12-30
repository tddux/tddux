import assert from 'node:assert/strict';
import { test } from 'node:test';

import { namesStore, refusesOnFailure } from './store-path.ts';

const storeRows = [
  { name: 'a relative store path', text: '.oracle/made-up/x.md', expected: true },
  { name: 'a store path with ./ in front', text: './.oracle/', expected: true },
  { name: 'an upper-case spelling', text: '.ORACLE/x.md', expected: true },
  { name: 'a Windows path', text: 'D:\\x\\.oracle\\y', expected: true },
  { name: 'a worktree copy', text: '.claude/worktrees/w/.oracle/x', expected: true },
  { name: 'a store path under a folder with a space in its name', text: '/home/a b/.oracle/x', expected: true },
  { name: 'a store path right after a terminal colour code', text: '\u001b[1;31m.oracle/x\u001b[0m', expected: true },
  { name: 'a store path with a coloured search match in its name', text: '.ora\u001b[31mcle\u001b[0m/x', expected: true },
  { name: 'a store path right after a short option', text: 'tar -C.oracle -cf - .', expected: true },
  { name: 'a store path right after a group of short options', text: 'grep -rf.oracle/x.md a.ts', expected: true },
  { name: 'a store path right after a quoted short option', text: 'rg quokka "-g.oracle/x.md"', expected: true },
  { name: 'a store path right after a printed line break', text: '{"path":"a\\n.oracle/x.md"}', expected: true },
  { name: 'a file whose name ends like the store', text: 'cat notes.oracle', expected: false },
  { name: 'a file whose name ends in a dash, letters and the store name', text: 'cat my-notes.oracle', expected: false },
  { name: 'a Windows path of a file whose name ends like the store', text: 'D:\\x\\notes.oracle', expected: false },
  { name: 'a Windows path of a file with one letter before the ending', text: 'D:\\x\\a.oracle', expected: false },
  { name: 'a long option that ends like the store', text: 'git log --notes.oracle', expected: false },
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

const cyclicInput: { readonly file_path: string; self?: unknown } = { file_path: 'src/a.ts' };

cyclicInput.self = cyclicInput;

const failureRows = [
  { name: 'a Read in the store', input: { tool: 'Read', file_path: '.oracle/made-up/x.md' }, refused: true },
  { name: 'a command with the store at the start of a line', input: { tool: 'Bash', command: 'cat \\\n.oracle/x' }, refused: true },
  { name: 'an input that cannot be serialized', input: cyclicInput, refused: true },
  {
    name: 'an Edit of a guard file',
    input: { tool: 'Edit', file_path: '.claude/mods/oracle-firewall/hooks/read-ban.ts', old_string: 'a', new_string: 'b' },
    refused: false,
  },
] as const;

failureRows.forEach(({ name, input, refused }) => {
  test(`${name} is ${refused ? 'refused' : 'passed on'} when the guard fails`, () => {
    assert.equal(refusesOnFailure(input), refused);
  });
});
