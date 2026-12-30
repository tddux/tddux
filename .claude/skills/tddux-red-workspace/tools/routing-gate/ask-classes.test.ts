import assert from 'node:assert/strict';
import { test } from 'node:test';

import { covers } from '../lib/routing/case-routing.ts';
import { type AskClass, askClasses, omits, registryProblems } from './ask-classes.ts';

test('a sentence that uses the words of an ask in another sense holds no class', () => {
  const chance = [
    'report a good test run',
    'document code that already works',
    'explain how you make a failing test pass by deleting it',
    'join a team that already writes its tests',
    'list the jobs that fail for the right reason',
    'fix a typo that happens to live in a test file',
    'answer any other ask, tests or no tests',
  ];

  assert.deepEqual(
    chance.filter((sentence) => askClasses.some((askClass) => covers({ conditionText: sentence }, askClass))),
    [],
  );
});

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
