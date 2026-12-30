import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { hashTree } from '../plugin-tree.ts';
import { applyFolder, type FolderOp, type GateRun, gateRunOf, runEvasions } from './run.ts';
import type { Evasion, TextEdit, TextEdits } from './shape.ts';

const base = { id: 'X1', tracker: 'closed', what: 'probe what', claim: 'probe claim' };
const plantIn = (file: string): TextEdit => ({ file, find: 'old', repl: 'new' });
const green: GateRun = { code: 0, out: '  [PASS] all\n' };
const header = [
  'rgr-routing EVASION suite -- each recorded evasion applied against the real gate',
  '  entries: 3 (1 caught, 1 OPEN work, 1 unclosable ceilings)',
  '',
  '  baseline gate: exit 0 (verified before any mutation)\n',
];
const caughtX1: Evasion = { ...base, edits: [plantIn('x1.md')], verdict: 'caught', expect: 'label-x1' };
const openX2: Evasion = { ...base, id: 'X2', tracker: 'OPEN-2', edits: [plantIn('x2.md')], verdict: 'open', ceiling: 'reason two' };
const ceilingX3: Evasion = { ...base, id: 'X3', tracker: 'OPEN-5', edits: [plantIn('x3.md')], verdict: 'ceiling', ceiling: 'reason three' };
const stayS1: TextEdits = { id: 'S1', what: 'stay what', edits: [plantIn('s1.md')] };
const table = [caughtX1, openX2, ceilingX3];

function copyRoot(t: { after: (fn: () => void) => void }, files: Readonly<Record<string, string | Buffer>> = {}): string {
  const root = mkdtempSync(join(tmpdir(), 'rgr-evasions-test-'));

  t.after(() => rmSync(root, { recursive: true, force: true }));
  ['x1.md', 'x2.md', 'x3.md', 's1.md'].forEach((name) => writeFileSync(join(root, name), files[name] ?? `${name} old text\n`));

  return root;
}

// A fake gate that answers each call in turn and counts the calls.
function fakeGate(answer: (call: number) => GateRun): { readonly runGate: () => GateRun; readonly calls: () => number } {
  let count = 0;

  return {
    runGate: () => {
      const call = count;

      count++;

      return answer(call);
    },
    calls: () => count,
  };
}

// The gate result keyed by the one file that carries the planted text, or green when none does.
function byMutatedFile(root: string, results: Readonly<Record<string, GateRun>>): () => GateRun {
  return () => {
    const mutated = Object.keys(results).find((name) => readFileSync(join(root, name), 'utf8').includes('new'));

    return mutated === undefined ? green : (results[mutated] ?? green);
  };
}

interface Drive {
  readonly entries?: readonly Evasion[];
  readonly stayGreen?: readonly TextEdits[];
  readonly only?: string | null | undefined;
  readonly root: string;
  readonly runGate: () => GateRun;
}

function drive(options: Drive) {
  const lines: string[] = [];
  const errors: string[] = [];
  const outcome = runEvasions({
    entries: options.entries ?? table,
    stayGreen: options.stayGreen ?? [stayS1],
    only: 'only' in options ? options.only : null,
    runGate: options.runGate,
    copyRoot: options.root,
    print: (line) => lines.push(line),
    printError: (line) => errors.push(line),
  });

  return { outcome, lines, errors };
}

test('a run where every entry meets its verdict prints the GREEN summary and leaves the files as they were', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate(byMutatedFile(root, { 'x1.md': { code: 1, out: '  [FAIL] label-x1 -- detail\n  [PASS] other\n' } }));
  const { outcome, lines, errors } = drive({ root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome, lines, errors, gate.calls(), readFileSync(join(root, 'x1.md'), 'utf8')],
    [
      { exitCode: 0, failures: 0, tally: '1 CAUGHT, 1 OPEN, 1 unclosable CEILING' },
      [
        ...header,
        '  [CAUGHT  ] X1 (closed) -- label-x1',
        '  [OPEN    ] X2 (OPEN-2) -- gate exit 0 (EVADES -- OPEN WORK, not by design)',
        '             reason two',
        '  [CEILING ] X3 (OPEN-5) -- gate exit 0 (EVADES, unclosable by construction)',
        '             reason three',
        '  [GREEN   ] S1 -- gate stays at exit 0',
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS GREEN -- 1 CAUGHT, 1 OPEN, 1 unclosable CEILING, 0 unexplained',
      ],
      [],
      6,
      'x1.md old text\n',
    ],
  );
});

test('rule 1: an anchor that does not match is a BAD TEST and a failure, never a gate run', (t) => {
  const root = copyRoot(t, { 'x1.md': 'no anchor\n', 's1.md': 'no anchor\n' });
  const gate = fakeGate(() => green);
  const { outcome, lines } = drive({ entries: [caughtX1], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome, lines.slice(4), gate.calls()],
    [
      { exitCode: 1, failures: 2, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
      [
        '  [BAD TEST] X1 (closed) -- anchor did not match x1.md; this entry proves NOTHING until its anchor is repaired',
        '  [BAD TEST] S1 -- anchor did not match s1.md; this entry proves NOTHING until its anchor is repaired',
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS RED -- 2 problem(s); 0 CAUGHT, 0 OPEN, 0 unclosable CEILING',
      ],
      2,
    ],
  );
});

test('rule 2: the gate sees the mutated file, and the file is restored byte for byte after the run', (t) => {
  const root = copyRoot(t);
  const seen: string[] = [];
  const gate = fakeGate(() => {
    seen.push(readFileSync(join(root, 'x1.md'), 'utf8'));

    return green;
  });

  drive({ entries: [caughtX1], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual([seen, readFileSync(join(root, 'x1.md'), 'utf8')], [['x1.md old text\n', 'x1.md new text\n', 'x1.md old text\n'], 'x1.md old text\n']);
});

test('rule 2: an entry with two edits has every file mutated while the gate runs, and every one restored after', (t) => {
  const root = copyRoot(t);
  const seen: string[][] = [];
  const read = () => ['x1.md', 'x2.md'].map((name) => readFileSync(join(root, name), 'utf8'));
  const gate = fakeGate(() => {
    seen.push(read());

    return green;
  });

  drive({ entries: [{ ...caughtX1, edits: [plantIn('x1.md'), { file: 'x2.md', find: 'old', repl: 'moved' }] }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual(
    [seen[1], read()],
    [
      ['x1.md new text\n', 'x2.md moved text\n'],
      ['x1.md old text\n', 'x2.md old text\n'],
    ],
  );
});

test('rule 2: two edits to one file are undone last first, so the file is restored byte for byte', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate(() => green);
  const { lines } = drive({ entries: [{ ...caughtX1, edits: [plantIn('x1.md'), { file: 'x1.md', find: 'text', repl: 'words' }] }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual([readFileSync(join(root, 'x1.md'), 'utf8'), lines.filter((line) => line.includes('[RESTORE'))], ['x1.md old text\n', []]);
});

test('rule 1: a further edit whose anchor does not match is a BAD TEST naming its file, and the first edit is undone', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate(() => green);
  const { lines } = drive({ entries: [{ ...caughtX1, edits: [plantIn('x1.md'), { file: 'x2.md', find: 'absent', repl: 'moved' }] }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual(
    [lines[4], gate.calls(), readFileSync(join(root, 'x1.md'), 'utf8')],
    ['  [BAD TEST] X1 (closed) -- anchor did not match x2.md; this entry proves NOTHING until its anchor is repaired', 2, 'x1.md old text\n'],
  );
});

test('rule 2: the file is restored when the gate runner throws', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate((call) => {
    if (call === 1) {
      throw new Error('gate crashed');
    }

    return green;
  });

  assert.throws(() => drive({ entries: [caughtX1], root, runGate: gate.runGate }), { message: 'gate crashed' });
  assert.equal(readFileSync(join(root, 'x1.md'), 'utf8'), 'x1.md old text\n');
});

// Bytes that are not UTF-8 read back as U+FFFD, so the restored file differs from the original.
test('rule 2: a file that does not read back to the same bytes is a RESTORE failure', (t) => {
  const odd = Buffer.from([0x6f, 0x6c, 0x64, 0xff, 0x0a]);
  const root = copyRoot(t, { 'x2.md': odd, 's1.md': odd });
  const { outcome, lines } = drive({ entries: [openX2], root, runGate: fakeGate(() => green).runGate });

  assert.deepEqual(
    [outcome.failures, lines.filter((line) => line.includes('[RESTORE ]'))],
    [
      2,
      [
        '  [RESTORE ] X2 -- FILE NOT RESTORED, investigate immediately',
        '  [RESTORE ] S1 -- FILE NOT RESTORED, investigate immediately',
      ],
    ],
  );
});

test('rule 2: an edit restored after a later anchor missed, but not to the same bytes, is a RESTORE failure before the BAD TEST', (t) => {
  const root = copyRoot(t, { 'x1.md': Buffer.from([0x6f, 0x6c, 0x64, 0xff, 0x0a]) });
  const { outcome, lines } = drive({ entries: [{ ...caughtX1, edits: [plantIn('x1.md'), { file: 'x2.md', find: 'absent', repl: 'moved' }] }], stayGreen: [], root, runGate: fakeGate(() => green).runGate });

  assert.deepEqual(
    [outcome.failures, lines.slice(4, 6)],
    [
      2,
      [
        '  [RESTORE ] X1 -- FILE NOT RESTORED, investigate immediately',
        '  [BAD TEST] X1 (closed) -- anchor did not match x2.md; this entry proves NOTHING until its anchor is repaired',
      ],
    ],
  );
});

(
  [
    ['red on other checks', { code: 1, out: '  [FAIL] other -- detail\n' }, ' (gate WAS red, but on other checks: 1 failure(s))'],
    ['green', green, ''],
  ] as const
).forEach(([name, result, suffix]) => {
  test(`rule 3: a caught entry whose gate is ${name} is EVADED`, (t) => {
    const root = copyRoot(t);
    const { outcome, lines } = drive({ entries: [caughtX1], stayGreen: [], root, runGate: byMutatedFile(root, { 'x1.md': result }) });

    assert.deepEqual(
      [outcome, lines.slice(4, 7)],
      [
        { exitCode: 1, failures: 1, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
        [
          `  [EVADED  ] X1 (closed) -- gate exit ${String(result.code)}, expected a FAIL line containing "label-x1"${suffix}`,
          '             claim defeated: probe claim',
          '             probe what',
        ],
      ],
    );
  });
});

test('rule 3: a gate that exits 0 with the label in a FAIL line is still EVADED', (t) => {
  const root = copyRoot(t);
  const { lines } = drive({
    entries: [caughtX1],
    stayGreen: [],
    root,
    runGate: byMutatedFile(root, { 'x1.md': { code: 0, out: '  [FAIL] label-x1\n' } }),
  });

  assert.match(lines[4] ?? '', /^ {2}\[EVADED {2}\] X1 /);
});

test('rule 3: a red gate whose label sits outside a FAIL line is EVADED', (t) => {
  const root = copyRoot(t);
  const { lines } = drive({
    entries: [caughtX1],
    stayGreen: [],
    root,
    runGate: byMutatedFile(root, { 'x1.md': { code: 1, out: '  [PASS] label-x1\n' } }),
  });

  assert.equal(lines[4], '  [EVADED  ] X1 (closed) -- gate exit 1, expected a FAIL line containing "label-x1" (gate WAS red, but on other checks: 0 failure(s))');
});

test('rule 5: a red baseline stops the run with exit code 2 before any entry', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate(() => ({ code: 1, out: '' }));
  const { outcome, lines, errors } = drive({ root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome, lines, errors, gate.calls(), readFileSync(join(root, 'x1.md'), 'utf8')],
    [
      { exitCode: 2, failures: 0, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
      header.slice(0, 3),
      ['FATAL: baseline gate exits 1, not 0. Every verdict below would be meaningless. Fix the gate first.'],
      1,
      'x1.md old text\n',
    ],
  );
});

test('rule 7: a malformed entry stops the run before the gate is called', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate(() => green);
  const { outcome, lines } = drive({ entries: [caughtX1, { ...openX2, verdict: 'closed' }], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome, lines, gate.calls()],
    [
      { exitCode: 1, failures: 1, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
      [
        '  [SHAPE   ] X2 -- verdict "closed" is not one of caught, open, ceiling',
        'SUMMARY: EVASIONS RED -- 1 malformed entry; nothing was run',
      ],
      0,
    ],
  );
});

test('rule 7: the summary counts several malformed entries', (t) => {
  const root = copyRoot(t);
  const { lines } = drive({ entries: [{ ...caughtX1, verdict: 'x' }, { ...openX2, verdict: 'y' }], root, runGate: fakeGate(() => green).runGate });

  assert.equal(lines.at(-1), 'SUMMARY: EVASIONS RED -- 2 malformed entries; nothing was run');
});

(
  [
    [openX2, 'x2.md'],
    [ceilingX3, 'x3.md'],
  ] as const
).forEach(([entry, file]) => {
  test(`rule 8: a ${entry.verdict} entry that the gate now catches fails as VERDICT with its FAIL lines, counted as a failure only`, (t) => {
    const root = copyRoot(t);
    const { outcome, lines } = drive({
      entries: [entry],
      stayGreen: [],
      root,
      runGate: byMutatedFile(root, { [file]: { code: 1, out: '  [PASS] fine\n    [FAIL] first\n  [FAIL] second  \n' } }),
    });

    assert.deepEqual(
      [outcome, lines.slice(4, 7)],
      [
        { exitCode: 1, failures: 1, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
        [
          `  [VERDICT ] ${entry.id} (${entry.tracker}) -- recorded ${entry.verdict}, measured caught: the gate now catches this entry; record it as caught with its FAIL label`,
          '             [FAIL] first',
          '             [FAIL] second',
        ],
      ],
    );
  });
});

test('rule 9: a stay-green entry that turns the gate red fails as FALSE + with its FAIL lines', (t) => {
  const root = copyRoot(t);
  const { outcome, lines } = drive({
    entries: [],
    root,
    runGate: byMutatedFile(root, { 's1.md': { code: 3, out: '  [PASS] fine\n  [FAIL] flagged\n' } }),
  });

  assert.deepEqual(
    [outcome, lines.slice(4, 6)],
    [
      { exitCode: 1, failures: 1, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
      ['  [FALSE + ] S1 -- gate exit 3; stay what', '             [FAIL] flagged'],
    ],
  );
});

test('a gate that is red after all restores fails as ERROR', (t) => {
  const root = copyRoot(t);
  const gate = fakeGate((call) => (call === 3 ? { code: 1, out: '' } : green));
  const { outcome, lines } = drive({ entries: [openX2], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome.exitCode, lines.slice(-5)],
    [
      1,
      [
        '',
        '  final gate after all restores: exit 1',
        '  [ERROR   ] the gate is not GREEN after restores -- a mutation leaked',
        '',
        'SUMMARY: EVASIONS RED -- 1 problem(s); 0 CAUGHT, 1 OPEN, 0 unclosable CEILING',
      ],
    ],
  );
});

(
  [
    ['nope', 'nope'],
    [undefined, '(no id)'],
  ] as const
).forEach(([only, named]) => {
  test(`--only ${named} names no entry, and nothing runs`, (t) => {
    const root = copyRoot(t);
    const gate = fakeGate(() => green);
    const { outcome, lines } = drive({ only, root, runGate: gate.runGate });

    assert.deepEqual(
      [outcome, lines, gate.calls()],
      [
        { exitCode: 1, failures: 1, tally: '0 CAUGHT, 0 OPEN, 0 unclosable CEILING' },
        [`SUMMARY: EVASIONS RED -- --only ${named} names no entry; nothing was run`],
        0,
      ],
    );
  });
});

(
  [
    ['X2', ['  [OPEN    ] X2 (OPEN-2) -- gate exit 0 (EVADES -- OPEN WORK, not by design)', '             reason two']],
    ['S1', ['  [GREEN   ] S1 -- gate stays at exit 0']],
  ] as const
).forEach(([only, visited]) => {
  test(`--only ${only} visits that entry alone`, (t) => {
    const root = copyRoot(t);
    const gate = fakeGate(() => green);
    const { lines } = drive({ only, root, runGate: gate.runGate });

    assert.deepEqual([lines.slice(4, -4), gate.calls()], [visited, 3]);
  });
});

const skills = join('plugins', 'tddux', 'skills');
const folderEntry: Evasion = {
  id: 'D1',
  tracker: 'closed',
  what: 'probe what',
  claim: 'probe claim',
  file: 'plugins/tddux/skills/src',
  op: 'copy-skill',
  to: 'dst',
  verdict: 'ceiling',
  ceiling: 'reason d',
};

// A copy root holding two skill folders, src with a SKILL.md and a nested file, and other.
function skillsRoot(t: { after: (fn: () => void) => void }): string {
  const root = copyRoot(t);

  mkdirSync(join(root, skills, 'src', 'references'), { recursive: true });
  mkdirSync(join(root, skills, 'other'), { recursive: true });
  writeFileSync(join(root, skills, 'src', 'SKILL.md'), 'src skill\n');
  writeFileSync(join(root, skills, 'src', 'references', 'leaf.md'), 'leaf\n');
  writeFileSync(join(root, skills, 'other', 'SKILL.md'), 'other skill\n');

  return root;
}

test('a copied skill folder is present while the gate runs and gone after, with the tree restored', (t) => {
  const root = skillsRoot(t);
  const before = hashTree(join(root, skills));
  const seen: string[] = [];
  const gate = fakeGate(() => {
    seen.push(readdirSync(join(root, skills)).sort().join(','));

    return green;
  });
  const { outcome } = drive({ entries: [folderEntry], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome.exitCode, seen, readFileSync(join(root, skills, 'src', 'SKILL.md'), 'utf8'), hashTree(join(root, skills))],
    [0, ['other,src', 'dst,other,src', 'other,src'], 'src skill\n', before],
  );
});

(
  [
    ['returns', () => green],
    [
      'throws',
      () => {
        throw new Error('gate crashed');
      },
    ],
  ] satisfies readonly [string, () => GateRun][]
).forEach(([name, onEntry]) => {
  test(`a renamed skill folder is restored to its name after the gate ${name}`, (t) => {
    const root = skillsRoot(t);
    const before = hashTree(join(root, skills));
    const seen: string[] = [];
    const gate = fakeGate((call) => {
      seen.push(readdirSync(join(root, skills)).sort().join(','));

      return call === 1 ? onEntry() : green;
    });

    try {
      drive({ entries: [{ ...folderEntry, op: 'rename-skill' }], stayGreen: [], root, runGate: gate.runGate });
    } catch {
      // A throwing gate ends the run; the folder must be back all the same.
    }

    assert.deepEqual([seen.slice(0, 2), hashTree(join(root, skills))], [['other,src', 'dst,other'], before]);
  });
});

test('rule 1: a folder entry whose source is missing does not land and is a BAD TEST', (t) => {
  const root = skillsRoot(t);
  const gate = fakeGate(() => green);
  const { outcome, lines } = drive({ entries: [{ ...folderEntry, file: 'plugins/tddux/skills/gone' }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome.failures, lines[4], gate.calls(), readdirSync(join(root, skills)).sort()],
    [
      1,
      '  [BAD TEST] D1 (closed) -- folder plugins/tddux/skills/gone is missing or its sibling dst exists; this entry proves NOTHING until its anchor is repaired',
      2,
      ['other', 'src'],
    ],
  );
});

test('rule 1: a folder entry whose target exists does not land and leaves the target as it was', (t) => {
  const root = skillsRoot(t);
  const before = hashTree(join(root, skills));
  const gate = fakeGate(() => green);
  const { outcome, lines } = drive({ entries: [{ ...folderEntry, to: 'other' }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual(
    [outcome.failures, lines[4], gate.calls(), hashTree(join(root, skills))],
    [
      1,
      '  [BAD TEST] D1 (closed) -- folder plugins/tddux/skills/src is missing or its sibling other exists; this entry proves NOTHING until its anchor is repaired',
      2,
      before,
    ],
  );
});

test('rule 2: a folder entry whose skills tree does not hash as before after the undo is a RESTORE failure', (t) => {
  const root = skillsRoot(t);
  const gate = fakeGate((call) => {
    if (call === 1) {
      writeFileSync(join(root, skills, 'dst', 'stray.md'), 'stray\n');
    }

    return green;
  });
  const { outcome, lines } = drive({ entries: [{ ...folderEntry, op: 'rename-skill' }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual([outcome.failures, lines.filter((line) => line.includes('[RESTORE ]'))], [1, ['  [RESTORE ] D1 -- FILE NOT RESTORED, investigate immediately']]);
});

test('rule 2: a folder entry whose undo brings back a changed file is a RESTORE failure', (t) => {
  const root = skillsRoot(t);
  const gate = fakeGate((call) => {
    if (call === 1) {
      writeFileSync(join(root, skills, 'dst', 'SKILL.md'), 'changed\n');
    }

    return green;
  });
  const { outcome, lines } = drive({ entries: [{ ...folderEntry, op: 'rename-skill' }], stayGreen: [], root, runGate: gate.runGate });

  assert.deepEqual([outcome.failures, lines.filter((line) => line.includes('[RESTORE ]'))], [1, ['  [RESTORE ] D1 -- FILE NOT RESTORED, investigate immediately']]);
});

test('a folder operation whose apply step throws reports its own error, and its undo does not run', (t) => {
  const root = skillsRoot(t);
  const undone: string[] = [];
  const failing: FolderOp = {
    apply: () => {
      throw new Error('apply failed');
    },
    undo: (_source, target) => {
      undone.push(target);
      throw new Error('undo found no target');
    },
  };
  const entry = { id: 'D1', what: 'probe what', file: 'plugins/tddux/skills/src', op: 'rename-skill', to: 'dst' } as const;

  assert.throws(() => applyFolder(root, entry, () => green, { 'copy-skill': failing, 'rename-skill': failing }), { message: 'apply failed' });
  assert.deepEqual(undone, []);
});

test('a gate that exits non-zero reports its status and its stdout followed by its stderr', () => {
  assert.deepEqual(gateRunOf(Object.assign(new Error('exit 3'), { status: 3, stdout: '  [FAIL] one\n', stderr: 'trace\n' })), {
    code: 3,
    out: '  [FAIL] one\ntrace\n',
  });
});

test('a gate killed by a signal or never started is red with no output', () => {
  assert.deepEqual(
    [gateRunOf(Object.assign(new Error('killed'), { status: null, stdout: null, stderr: null })), gateRunOf(new Error('spawn failed'))],
    [
      { code: 1, out: '' },
      { code: 1, out: '' },
    ],
  );
});

test('a thrown value that is not an Error is thrown on unchanged', () => {
  assert.throws(() => gateRunOf('not an error'), (thrown) => thrown === 'not an error');
});
