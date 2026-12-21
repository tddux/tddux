import assert from 'node:assert/strict';
import { test } from 'node:test';

import { findUndo } from './undo-forms.ts';

const undoRows = [
  { command: 'git checkout -- a.txt', dialect: 'bash', form: 'git checkout' },
] as const;

const passRows = [
  { command: 'git status', dialect: 'bash' },
  { command: '', dialect: 'bash' },
  { command: '   ', dialect: 'bash' },
] as const;

undoRows.forEach(({ command, dialect, form }) => {
  test(`${dialect}: ${JSON.stringify(command)} is found as ${form}`, () => {
    assert.equal(findUndo(command, dialect), form);
  });
});

passRows.forEach(({ command, dialect }) => {
  test(`${dialect}: ${JSON.stringify(command)} is not an undo`, () => {
    assert.equal(findUndo(command, dialect), undefined);
  });
});
