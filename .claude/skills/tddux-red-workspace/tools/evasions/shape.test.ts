import assert from 'node:assert/strict';
import { test } from 'node:test';

import { countOf, type Evasion, listLines, parseEvasions, refusal } from './shape.ts';

const edit = { file: 'a.md', find: 'old', repl: 'new' };
const base = { id: 'X1', tracker: 'closed', what: 'probe what', claim: 'probe claim', edits: [edit] };

test('a well-formed table parses every entry with its verdict field, its edits in their order, and no problem', () => {
  const edits = [edit, { file: 'b.md', find: /old/, repl: 'new' }, { file: 'c.md', find: 'x', repl: 'y' }];

  assert.deepEqual(
    parseEvasions([
      { ...base, verdict: 'caught', expect: 'label', ceiling: 'ignored' },
      { ...base, id: 'X2', edits, verdict: 'open', ceiling: 'reason' },
      { ...base, id: 'X3', verdict: 'ceiling', ceiling: 'reason' },
    ]),
    {
      checked: [
        { ...base, verdict: 'caught', expect: 'label' },
        { ...base, id: 'X2', edits, verdict: 'open', ceiling: 'reason' },
        { ...base, id: 'X3', verdict: 'ceiling', ceiling: 'reason' },
      ],
      problems: [],
    },
  );
});

const strayField = 'X1 -- a text entry carries its `file`, `find` and `repl` inside `edits`, not beside it';

const shapeCases = [
  ['an unknown verdict', { ...base, verdict: 'closed' }, 'X1 -- verdict "closed" is not one of caught, open, ceiling'],
  ['a missing verdict', { ...base, expect: 'label' }, 'X1 -- verdict undefined is not one of caught, open, ceiling'],
  ['a caught entry without `expect`', { ...base, verdict: 'caught', ceiling: 'reason' }, 'X1 -- a caught entry needs an `expect` label'],
  ['an open entry without `ceiling`', { ...base, verdict: 'open', expect: 'label' }, 'X1 -- an open entry needs a `ceiling` reason'],
  ['a ceiling entry without `ceiling`', { ...base, verdict: 'ceiling' }, 'X1 -- an ceiling entry needs a `ceiling` reason'],
  ['a caught entry whose `expect` is not a string', { ...base, verdict: 'caught', expect: 3 }, 'X1 -- a caught entry needs an `expect` label'],
  ['a caught entry whose `expect` is empty', { ...base, verdict: 'caught', expect: '' }, 'X1 -- a caught entry needs a non-empty `expect` label'],
  ['a caught entry whose `expect` is only whitespace', { ...base, verdict: 'caught', expect: ' \t\n' }, 'X1 -- a caught entry needs a non-empty `expect` label'],
  ['an open entry whose `ceiling` is empty', { ...base, verdict: 'open', ceiling: '' }, 'X1 -- an open entry needs a non-empty `ceiling` reason'],
  ['a ceiling entry whose `ceiling` is only whitespace', { ...base, verdict: 'ceiling', ceiling: '  ' }, 'X1 -- an ceiling entry needs a non-empty `ceiling` reason'],
  ['a caught entry with an empty `ceiling` beside its label', { ...base, verdict: 'caught', expect: 'label', ceiling: '' }, null],
  ['an open entry with an empty `expect` beside its reason', { ...base, verdict: 'open', ceiling: 'reason', expect: '' }, null],
  ['an entry that is not an object', 'X1', 'undefined -- verdict undefined is not one of caught, open, ceiling'],
  ['an entry that is null', null, 'undefined -- verdict undefined is not one of caught, open, ceiling'],
  ['an entry that is undefined', undefined, 'undefined -- verdict undefined is not one of caught, open, ceiling'],
  ['an entry whose `id` is not a string', { ...base, verdict: 'open', ceiling: 'reason', id: 7 }, '7 -- `id` is not a string'],
  ['an entry whose `what` is not a string', { ...base, verdict: 'open', ceiling: 'reason', what: 3 }, 'X1 -- `what` is not a string'],
  ['an entry whose `claim` is not a string', { ...base, verdict: 'open', ceiling: 'reason', claim: 3 }, 'X1 -- `claim` is not a string'],
  ['an entry with no `tracker`', { id: 'X1', what: 'w', claim: 'c', edits: [edit], verdict: 'open', ceiling: 'reason' }, 'X1 -- `tracker` is not a string'],
  ['a text entry whose `edits` is empty', { ...base, edits: [], verdict: 'caught', expect: 'label' }, 'X1 -- `edits` is empty'],
  ['a text entry with no `edits`', { ...base, edits: undefined, verdict: 'caught', expect: 'label' }, 'X1 -- `edits` is not a list'],
  ['a text entry with a `file` beside its `edits`', { ...base, file: 'a.md', verdict: 'caught', expect: 'label' }, strayField],
  ['a text entry with a `find` beside its `edits`', { ...base, find: 'old', verdict: 'caught', expect: 'label' }, strayField],
  ['a text entry with a `repl` beside its `edits`', { ...base, repl: 'new', verdict: 'caught', expect: 'label' }, strayField],
  ['a text entry with its one edit at the top level', { id: 'X1', tracker: 'closed', what: 'w', claim: 'c', ...edit, verdict: 'caught', expect: 'label' }, strayField],
] as const;

shapeCases.forEach(([name, entry, problem]) => {
  test(`${name} gives ${problem === null ? 'no' : 'one'} shape problem and is ${problem === null ? 'kept' : 'left out'}`, () => {
    const ok = { ...base, id: 'ok', verdict: 'caught', expect: 'label' };
    const { checked, problems } = parseEvasions([ok, entry]);

    assert.deepEqual([checked.length, problems], problem === null ? [2, []] : [1, [problem]]);
  });
});

test('an `edits` that is not a list, or holds an edit without a string file, a string or RegExp find and a string repl, is refused', () => {
  assert.deepEqual(
    parseEvasions(
      ['b.md', [null], [{ find: 'old', repl: 'new' }], [{ file: 'b.md', find: 3, repl: 'new' }], [{ file: 'b.md', find: 'old', repl: 'new' }, { file: 'b.md', find: 'old' }]].map(
        (edits) => ({ ...base, edits, verdict: 'caught', expect: 'label' }),
      ),
    ).problems,
    [
      'X1 -- `edits` is not a list',
      'X1 -- edits[0] `file` is not a string',
      'X1 -- edits[0] `file` is not a string',
      'X1 -- edits[0] `find` is neither a string nor a RegExp',
      'X1 -- edits[1] `repl` is not a string',
    ],
  );
});

const folder = { id: 'D1', tracker: 'closed', what: 'probe what', claim: 'probe claim', file: 'plugins/tddux/skills/tddux-coach', op: 'copy-skill', to: 'tddux-blue' };

test('a folder entry copies or renames one skill folder', () => {
  assert.deepEqual(
    parseEvasions([
      { ...folder, verdict: 'caught', expect: 'label' },
      { ...folder, id: 'D2', op: 'rename-skill', verdict: 'ceiling', ceiling: 'reason' },
    ]),
    {
      checked: [
        { ...folder, verdict: 'caught', expect: 'label' },
        { ...folder, id: 'D2', op: 'rename-skill', verdict: 'ceiling', ceiling: 'reason' },
      ],
      problems: [],
    },
  );
});

test('a folder entry outside the skills folder is refused', () => {
  assert.deepEqual(
    parseEvasions(['plugins/tddux/references', 'plugins/tddux/skills/../x', 'plugins/tddux/skills/a/b'].map((file) => ({ ...folder, file, verdict: 'caught', expect: 'label' })))
      .problems,
    [
      'D1 -- `file` "plugins/tddux/references" is not one folder directly under plugins/tddux/skills',
      'D1 -- `file` "plugins/tddux/skills/../x" is not one folder directly under plugins/tddux/skills',
      'D1 -- `file` "plugins/tddux/skills/a/b" is not one folder directly under plugins/tddux/skills',
    ],
  );
});

test('a folder entry whose path does not start at plugins/tddux/skills, or uses backslashes, is refused', () => {
  assert.deepEqual(
    parseEvasions(['D:/repo/plugins/tddux/skills/a', 'plugins\\tddux\\skills\\a'].map((file) => ({ ...folder, file, verdict: 'caught', expect: 'label' }))).problems,
    [
      'D1 -- `file` "D:/repo/plugins/tddux/skills/a" is not one folder directly under plugins/tddux/skills',
      'D1 -- `file` "plugins\\\\tddux\\\\skills\\\\a" is not one folder directly under plugins/tddux/skills',
    ],
  );
});

test('a folder entry whose target is not a bare folder name is refused', () => {
  assert.deepEqual(
    parseEvasions(['../x', 'a/b', 'A', 'tddux-coach'].map((to) => ({ ...folder, to, verdict: 'caught', expect: 'label' }))).problems,
    [
      'D1 -- `to` "../x" is not a bare folder name other than the source folder\'s',
      'D1 -- `to` "a/b" is not a bare folder name other than the source folder\'s',
      'D1 -- `to` "A" is not a bare folder name other than the source folder\'s',
      'D1 -- `to` "tddux-coach" is not a bare folder name other than the source folder\'s',
    ],
  );
});

test('a folder entry with an unknown operation is refused', () => {
  assert.deepEqual(parseEvasions([{ ...folder, op: 'delete-skill', verdict: 'caught', expect: 'label' }]).problems, [
    'D1 -- `op` "delete-skill" is not one of copy-skill, rename-skill',
  ]);
});

test('a folder entry that also carries a text edit field is refused, not stripped of it', () => {
  assert.deepEqual(
    parseEvasions([{ find: 'old' }, { repl: 'new' }, { edits: [] }].map((extra) => ({ ...folder, ...extra, verdict: 'caught', expect: 'label' }))).problems,
    Array(3).fill('D1 -- a folder entry carries no `find`, `repl` or `edits`'),
  );
});

test('a folder entry whose `file` is not a string is refused', () => {
  assert.deepEqual(parseEvasions([{ ...folder, file: 3, verdict: 'caught', expect: 'label' }]).problems, ['D1 -- `file` is not a string']);
});

test('a folder entry with no target is refused', () => {
  assert.deepEqual(parseEvasions([{ ...folder, to: undefined, verdict: 'caught', expect: 'label' }]).problems, [
    'D1 -- `to` undefined is not a bare folder name other than the source folder\'s',
  ]);
});

test('refusal is empty for a well-formed table with no --only or an --only naming an entry or a stay-green entry', () => {
  const entries: Evasion[] = [{ ...base, verdict: 'caught', expect: 'label' }];
  const stay = [{ id: 'S1', what: 'w', edits: [edit] }];

  assert.deepEqual([refusal(entries, stay, null), refusal(entries, stay, 'X1'), refusal(entries, stay, 'S1')], [[], [], []]);
});

test('a stay-green entry with no edit is refused, since a gate that stays green on it would prove nothing', () => {
  assert.deepEqual(refusal([], [{ id: 'S1', what: 'w', edits: [] }], null), [
    '  [SHAPE   ] S1 -- `edits` is empty',
    'SUMMARY: EVASIONS RED -- 1 malformed entry; nothing was run',
  ]);
});

test('countOf counts the entries carrying one verdict', () => {
  const entries = [{ verdict: 'caught' }, { verdict: 'open' }, { verdict: 'caught' }];

  assert.deepEqual([countOf(entries, 'caught'), countOf(entries, 'open'), countOf(entries, 'ceiling')], [2, 1, 0]);
});

test('listLines prints the header, one padded row per entry and the counts', () => {
  assert.deepEqual(
    listLines([
      { ...base, verdict: 'caught', expect: 'label' },
      { ...base, id: 'X22', tracker: 'OPEN-1', verdict: 'open', ceiling: 'reason' },
      { ...base, id: 'X3', verdict: 'ceiling', ceiling: 'reason' },
    ]),
    [
      'rgr-routing evasion suite -- recorded reproductions\n',
      '  X1    closed    caught      probe what',
      '  X22   OPEN-1    open        probe what',
      '  X3    closed    ceiling     probe what',
      '\n3 entries -- 1 caught, 1 open, 1 ceiling.',
    ],
  );
});
