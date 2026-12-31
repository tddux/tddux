import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isTypedCommand, isTypedOutput, rowNamesStore, withheldTypedText, withOutput } from './typed-shell.ts';

function rowOf(...texts: readonly string[]) {
  return { type: 'user', content: texts.map((text) => ({ type: 'text', text })) } as const;
}

const kindRows = [
  { name: 'a command', text: '<bash-input>ls</bash-input>', isCommand: true, isOutput: false },
  { name: 'a command after white space', text: '\n  <bash-input>ls</bash-input>', isCommand: true, isOutput: false },
  { name: 'an output', text: '<bash-stdout>a</bash-stdout>', isCommand: false, isOutput: true },
  { name: 'an error output after white space', text: '\n  <bash-stderr>a</bash-stderr>', isCommand: false, isOutput: true },
  { name: 'a command with its output', text: ' <bash-input>a\nb</bash-input>\n<bash-stdout>', isCommand: true, isOutput: true },
  { name: 'a command right before its output', text: '<bash-input>a</bash-input><bash-stderr>', isCommand: true, isOutput: true },
  { name: 'a prompt that quotes both', text: 'x <bash-input>a</bash-input><bash-stdout>', isCommand: false, isOutput: false },
] as const;

kindRows.forEach(({ name, text, isCommand, isOutput }) => {
  test(`${name} is told from other rows by how a text of it starts`, () => {
    assert.equal(isTypedCommand(rowOf(text)), isCommand);
    assert.equal(isTypedOutput(rowOf(text)), isOutput);
  });
});

test('one text among several is enough, and a block without text is passed over', () => {
  const { content } = rowOf('a reminder', '<bash-input>ls</bash-input>');

  assert.equal(isTypedCommand({ content: [{ type: 'image' }, ...content] }), true);
  assert.equal(isTypedCommand({ content: [{ type: 'image' }] }), false);
});

test('a block whose text is no string is neither kind', () => {
  assert.equal(isTypedCommand({ content: [{ type: 'odd', text: ['<bash-input>'] }] }), false);
});

test('a row names the store when any of its texts does', () => {
  assert.equal(rowNamesStore(rowOf('a', '<bash-input>cat .oracle/x</bash-input>')), true);
  assert.equal(rowNamesStore(rowOf('a', 'b')), false);
});

test('a row keeps its other fields and gets the given text as its only output', () => {
  assert.deepEqual(withOutput(rowOf('<bash-stdout>a</bash-stdout>', 'b'), 'gone'), {
    type: 'user',
    content: [{ type: 'text', text: '<bash-stdout>gone</bash-stdout><bash-stderr></bash-stderr>' }],
  });
});

test('the notice says that the command ran and that its output is not to be asked for', () => {
  assert.match(withheldTypedText, /was withheld.*The command ran\. Do not ask for its output\./);
});
