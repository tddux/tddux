import assert from 'node:assert/strict';
import { test } from 'node:test';

import { type AskClass, askClasses, omits, registryProblems } from './ask-classes.ts';

test('the ask-class registry has unique ids and usable tokens, and every omission names a registered class', () => {
  const broken: readonly AskClass[] = [
    { id: 'pins', matchTokens: ['code that already works'], cases: [] },
    { id: '', matchTokens: ['test comes next'], cases: [] },
    { id: 'tokenless', matchTokens: [], cases: [] },
    { id: 'blank', matchTokens: ['good test', ' '], cases: [] },
  ];

  assert.deepEqual(
    [registryProblems(askClasses, omits), registryProblems([...askClasses, ...broken], new Map([['red-step1', ['shape', 'made-up']]]))],
    [
      [],
      [
        'blank or repeated id "pins"',
        'blank or repeated id ""',
        '"tokenless" has a blank token or none',
        '"blank" has a blank token or none',
        'red-step1 omits "made-up", which is not a registered class',
      ],
    ],
  );
});
