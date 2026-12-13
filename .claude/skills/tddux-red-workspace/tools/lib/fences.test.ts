import assert from 'node:assert/strict';
import { test } from 'node:test';

import { fences } from './fences.ts';

// The open and close line of each fence of the lines.
function spans(lines: readonly string[]): number[][] {
  return fences(lines.join('\n')).map(({ open, close }) => [open, close]);
}

test('fences gives each fence its info, language, delimiter lines and body, and marks one left open', () => {
  const markdown = ['```TS ignore', 'a', '```', 'prose', '~~~', 'b', 'c'].join('\n');

  assert.deepEqual(fences(markdown), [
    { info: 'TS ignore', language: 'ts', open: 0, close: 2, body: ['a'], terminated: true },
    { info: '', language: '', open: 4, close: 7, body: ['b', 'c'], terminated: false },
  ]);
});

test('a fence reads CRLF line ends', () => {
  assert.deepEqual(fences('```ts\r\na\r\n```\r\n'), [{ info: 'ts', language: 'ts', open: 0, close: 2, body: ['a'], terminated: true }]);
});

test('a closing run shorter than the opener, with an info string, or of the other character does not close the fence', () => {
  assert.deepEqual(spans(['````md', '```', '````']), [[0, 2]]);
  assert.deepEqual(spans(['```ts', '```ts', '```']), [[0, 2]]);
  assert.deepEqual(spans(['```', '~~~', '```']), [[0, 2]]);
});

test('a longer closing run, or one with trailing spaces, closes the fence', () => {
  assert.deepEqual(spans(['```', 'a', '`````', '```', 'b', '```  ']), [
    [0, 2],
    [3, 5],
  ]);
});

test('a run after other text, or before a lone carriage return or a line separator, opens no fence', () => {
  assert.deepEqual(spans(['x ```', '```\rx', `\`\`\`ts${String.fromCharCode(0x2028)}`]), []);
});

test('a fence indented by up to three spaces opens and closes, and its indent need not match its closer', () => {
  assert.deepEqual(spans(['   ```', 'a', '   ```', '  ~~~', 'b', '~~~']), [
    [0, 2],
    [3, 5],
  ]);
});

test('fences reads no fence from a four-space or tab indent, or from a backtick run whose info holds a backtick', () => {
  assert.deepEqual(fences(['    ```ts', 'a', '\t```ts', 'b', '``` `x`', 'c'].join('\n')), []);
});

test('a tilde fence may carry a backtick in its info string', () => {
  assert.deepEqual(fences(['~~~ `x`', 'a', '~~~'].join('\n')), [{ info: '`x`', language: '`x`', open: 0, close: 2, body: ['a'], terminated: true }]);
});
