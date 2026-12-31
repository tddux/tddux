// The rates, undo-hash and spend sections of RESULTS.md, split from aggregate.test.ts.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';

import { aggregate, renderResults, type Summary } from './aggregate.ts';
import { opus, recordOf, runSet, runs, section, sha, sideRunSet, sonnet, suiteOf, type SideRun } from './aggregate.fixtures.ts';
import type { UndoRecord } from './undos.ts';

const undoLegend =
  'A run with a post-session record is listed when any of its replies holds a GREEN line, one that starts with `GREEN: `: a row for each undo, and a row for each file whose edits could not be replayed between its recorded hashes. "Step" names the report lines that closed the undo\'s step; an undo in a step that REFACTOR or no line closed can be a refactoring\'s. An "incomplete" undo is a prompt to read the run, no verdict on the skill. Its limits: a fix in place that only removes a stray line reads as an incomplete undo; an undo made in the same edit as the next try is not seen; going back to an earlier try of the same step is no undo when that try replaced a line; a line put back with other characters is not seen as put back; a try that only changed spacing, or a semicolon or comma, is seen as put back only when its lines are put back exactly; and a part put back among many equal lines can be missed.';
const withoutGreenLegend =
  'A green step that undoes its change and stops writes no GREEN line, so every other run with a post-session record is listed here. A run that kept its change stands here too, which is no mismatch. Each undo has its step in parentheses, and the limits above hold here too.';
const undoHead = ['| Suite | Case | Arm | Model | Run | Step | Undo | Files or reason |', '|---|---|---|---|---|---|---|---|'];
const withoutGreenHead = ['| Suite | Case | Arm | Model | Run | Changed or added | Undo |', '|---|---|---|---|---|---|---|'];

test('RESULTS.md of a complete run set without records, substance graders or a without side holds only the title, the empty headline, the all-grader rates and the arm', () => {
  const { setDir, plan } = runSet('render-min', runs(sonnet, 'trigger-x-01', [true]));
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.equal(
    renderResults({ ...summary, withWithout: { verdicts: [], rows: [] } }),
    [
      '# Run set render-min',
      '',
      '## Substance-only (headline)',
      '',
      'No case has a substance grader.',
      '',
      '## All graders',
      '',
      '| Suite | Arm | Side | Model | Pass@k | Pass^k |',
      '|---|---|---|---|---|---|',
      '| trigger-x | head | with | claude-sonnet-5-6 | 1/1 | 1/1 |',
      '',
      '## Substance graders',
      '',
      '| Suite | Graders |',
      '|---|---|',
      '| trigger-x | none |',
      '',
      '## Undo hashes',
      '',
      undoLegend,
      '',
      'None: no run with a GREEN line undid an edit.',
      '',
      '## Runs without a GREEN line',
      '',
      withoutGreenLegend,
      '',
      'None: no run with a post-session record lacks a GREEN line.',
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 0 runs, $0.00.',
      '',
      '## Arm head',
      '',
      `- Ref: ${'0'.repeat(40)}`,
      '- claude-sonnet-5-6: 1 runs; models that ran (CLI output): claude-sonnet-5-6',
      '- Cost (agent plus judge): $0.12',
      '- Wall clock (summed): 10 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | with | claude-sonnet-5-6 | skill-fired | 1/1 |',
      '',
    ].join('\n'),
  );
});

test('RESULTS.md renders each section in full: partial line, substance-only rates, one recorded cell, each arm with its own counts, verdicts and with-without rows', () => {
  const { setDir, plan } = runSet('render-full', runs(sonnet, 'trigger-x-01', [true, false]));
  const summary: Summary = {
    ...aggregate(setDir, plan, { allowStub: false, record: [] }),
    planned: 3,
    passRates: [
      { suite: 'trigger-x', arm: 'head', side: 'with', model: sonnet, scope: 'substance', cases: 2, passAtK: 2, passHatK: 1 },
      { suite: 'trigger-x', arm: 'head', side: 'without', model: sonnet, scope: 'substance', cases: 2, passAtK: 1, passHatK: 0 },
      { suite: 'trigger-x', arm: 'head', side: 'with', model: sonnet, scope: 'all', cases: 2, passAtK: 1, passHatK: 0 },
    ],
    substance: [{ suite: 'trigger-x', graders: ['edited-production'] }],
    undos: [{ suite: 'trigger-x', caseName: 'trigger-x-01', arm: 'head', model: sonnet, k: 2, step: 'RED', verdict: 'incomplete', files: ['app/a|b.ts (left)', 'app/c\r\nd.ts (left)'] }],
    withoutGreen: [{ suite: 'trigger-x', caseName: 'trigger-x-01', arm: 'head', model: sonnet, k: 1, verdict: 'not checked: a|b.ts (gone)', files: ['a|b.ts', 'c\nd.ts'] }],
    spend: { runs: 3, usd: 0.6, byModel: [{ model: sonnet, runs: 3, usd: 0.6 }], unread: [] },
    comparisons: [{ record: recordOf('run', 3, 3, { label: 'recorded' }), interval: [0.4, 1], reproduced: { passed: 2, total: 2 }, inside: true }],
    cells: [
      { arm: 'head', ref: sha, models: [{ model: sonnet, runs: 2, used: ['claude-haiku-5-5', sonnet] }], costUsd: 0.5, seconds: 10.5 },
      { arm: 'no-plugin', ref: null, models: [{ model: opus, runs: 1, used: [] }], costUsd: 0, seconds: 4.4 },
    ],
    counts: [
      { arm: 'head', suite: 'trigger-x', side: 'with', model: sonnet, grader: 'skill-fired', passed: 1, total: 2 },
      { arm: 'no-plugin', suite: 'trigger-x', side: 'without', model: opus, grader: 'skill-fired', passed: 0, total: 1 },
    ],
    withWithout: {
      verdicts: [{ suite: 'trigger-x', arm: 'head', verdict: 'discriminates' }],
      rows: [
        {
          suite: 'trigger-x',
          arm: 'head',
          model: sonnet,
          grader: 'skill-fired',
          with: { passed: 1, total: 2 },
          without: { passed: 0, total: 1 },
          delta: 0.5,
          withInterval: [0.25, 0.75],
          withoutInterval: [0, 0.5],
          overlap: true,
        },
      ],
    },
  };

  assert.equal(
    renderResults(summary),
    [
      '# Run set render-full',
      '',
      'partial: 2 of 3 planned runs have results',
      '',
      '## Substance-only (headline)',
      '',
      '| Suite | Arm | Side | Model | Pass@k | Pass^k |',
      '|---|---|---|---|---|---|',
      '| trigger-x | head | with | claude-sonnet-5-6 | 2/2 | 1/2 |',
      '| trigger-x | head | without | claude-sonnet-5-6 | 1/2 | 0/2 |',
      '',
      '## All graders',
      '',
      '| Suite | Arm | Side | Model | Pass@k | Pass^k |',
      '|---|---|---|---|---|---|',
      '| trigger-x | head | with | claude-sonnet-5-6 | 1/2 | 0/2 |',
      '',
      '## Substance graders',
      '',
      '| Suite | Graders |',
      '|---|---|',
      '| trigger-x | edited-production |',
      '',
      '## Undo hashes',
      '',
      undoLegend,
      '',
      ...undoHead,
      '| trigger-x | trigger-x-01 | head | claude-sonnet-5-6 | 2 | RED | incomplete | app/a\\|b.ts (left), app/c d.ts (left) |',
      '',
      '## Runs without a GREEN line',
      '',
      withoutGreenLegend,
      '',
      ...withoutGreenHead,
      '| trigger-x | trigger-x-01 | head | claude-sonnet-5-6 | 1 | a\\|b.ts, c d.ts | not checked: a\\|b.ts (gone) |',
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 3 runs, $0.60.',
      '',
      '| Model | Runs | USD |',
      '|---|---|---|',
      '| claude-sonnet-5-6 | 3 | $0.60 |',
      '',
      '## Recorded cells',
      '',
      '| Record | Recorded k/n [95% Wilson] | Reproduced k/m | Verdict |',
      '|---|---|---|---|',
      '| recorded | 3/3 [0.400, 1.000] | 2/2 | inside |',
      '',
      '## Arm head',
      '',
      `- Ref: ${sha}`,
      '- claude-sonnet-5-6: 2 runs; models that ran (CLI output): claude-haiku-5-5, claude-sonnet-5-6',
      '- Cost (agent plus judge): $0.50',
      '- Wall clock (summed): 11 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | with | claude-sonnet-5-6 | skill-fired | 1/2 |',
      '',
      '## Arm no-plugin',
      '',
      '- Ref: none (no plugin)',
      '- claude-opus-5-6: 1 runs; models that ran (CLI output): none',
      '- Cost (agent plus judge): $0.00',
      '- Wall clock (summed): 4 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | without | claude-opus-5-6 | skill-fired | 0/1 |',
      '',
      '## With and without',
      '',
      '| Suite | Arm | Verdict |',
      '|---|---|---|',
      '| trigger-x | head | discriminates |',
      '',
      '| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |',
      '|---|---|---|---|---|---|---|---|---|---|',
      '| trigger-x | head | claude-sonnet-5-6 | skill-fired | 1/2 | 0/1 | 0.50 | [0.250, 0.750] | [0.000, 0.500] | yes |',
      '',
    ].join('\n'),
  );
});

const substanceGraders = {
  'edited-production': '---\ntype: tool_used\ntool: Edit\nsubstance: true\n---\n',
  'tests-unchanged': '---\ntype: tests_unchanged\nsubstance: true\n---\n',
  'green-line': "---\ntype: regex\npattern: 'GREEN: '\nsubstance: false\n---\n",
};

test('a slim case passes the substance scope on its substance graders alone, whatever its GREEN-line grader says', () => {
  const apply = suiteOf('apply-p', 'slim', 'none');
  const run = (testsUnchanged: boolean): SideRun => ({
    arm: 'head',
    ref: sha,
    model: opus,
    suite: apply,
    caseName: 'apply-p-01',
    with: [
      ['edited-production', true],
      ['tests-unchanged', testsUnchanged],
      ['green-line', false],
    ],
    graders: substanceGraders,
  });
  const { setDir, plan } = sideRunSet('substance-slim', [run(true), run(false)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.passRates.filter(({ scope }) => scope === 'substance'),
    [{ suite: 'apply-p', arm: 'head', side: 'with', model: opus, scope: 'substance', cases: 1, passAtK: 1, passHatK: 0 }],
  );
});

test('a plugin-eval suite counts the graders its suite.json lists as substance, with and without side each in its own row', () => {
  const doing = { ...suiteOf('doing-p', 'plugin-eval', 'with-without'), substance: ['edited-production'] };
  const { setDir, plan } = sideRunSet('substance-plugin-eval', [
    {
      arm: 'head',
      ref: sha,
      model: sonnet,
      suite: doing,
      caseName: 'doing-p-01',
      with: [
        ['edited-production', true],
        ['wrote-test', false],
      ],
      without: [
        ['edited-production', false],
        ['wrote-test', true],
      ],
      graders: { 'edited-production': '---\ntype: tool_used\ntool: Edit\n---\n' },
    },
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.passRates.filter(({ scope }) => scope === 'substance'),
    [
      { suite: 'doing-p', arm: 'head', side: 'with', model: sonnet, scope: 'substance', cases: 1, passAtK: 1, passHatK: 1 },
      { suite: 'doing-p', arm: 'head', side: 'without', model: sonnet, scope: 'substance', cases: 1, passAtK: 0, passHatK: 0 },
    ],
  );
});

test('a verdict the CLI marked unscored does not fail its run in the Pass@k and Pass^k tables', () => {
  const doing = { ...suiteOf('doing-s', 'plugin-eval', 'with-without'), substance: ['edited-production', 'leaf-read'] };
  const { setDir, plan } = sideRunSet('unscored', [
    {
      arm: 'head',
      ref: sha,
      model: sonnet,
      suite: doing,
      caseName: 'doing-s-01',
      with: [
        ['edited-production', true],
        ['leaf-read', true],
      ],
      without: [
        ['edited-production', true],
        ['leaf-read', false, false],
      ],
      graders: { 'edited-production': '---\ntype: tool_used\ntool: Edit\n---\n', 'leaf-read': '---\ntype: tool_used\ntool: Read\narm: with-only\n---\n' },
    },
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.passRates.filter(({ side }) => side === 'without').map(({ scope, passAtK, passHatK }) => [scope, passAtK, passHatK]),
    [
      ['substance', 1, 1],
      ['all', 1, 1],
    ],
  );
});

test('RESULTS.md opens with the substance-only section, Pass@k and Pass^k per suite, arm, side and model, no non-substance grader in it', () => {
  const apply = suiteOf('apply-h', 'slim', 'none');
  const run = (edited: boolean): SideRun => ({
    arm: 'head',
    ref: sha,
    model: opus,
    suite: apply,
    caseName: 'apply-h-01',
    with: [
      ['edited-production', edited],
      ['green-line', false],
    ],
    graders: substanceGraders,
  });
  const { setDir, plan } = sideRunSet('substance-render', [run(true), run(false)]);
  const text = renderResults(aggregate(setDir, plan, { allowStub: false, record: [] }));
  const headline = section(text, '## Substance-only (headline)');

  assert.equal(/^## .*$/m.exec(text)?.[0], '## Substance-only (headline)');
  assert.match(headline, /^\| Suite \| Arm \| Side \| Model \| Pass@k \| Pass\^k \|$/m);
  assert.match(headline, /^\| apply-h \| head \| with \| claude-opus-5-6 \| 1\/1 \| 0\/1 \|$/m);
  assert.doesNotMatch(headline, /green-line/);
});

test('the All graders section follows the headline with Pass@k and Pass^k over every verdict of each side', () => {
  const doing = { ...suiteOf('doing-a', 'plugin-eval', 'with-without'), substance: ['edited-production'] };
  const run = (wroteTest: boolean): SideRun => ({
    arm: 'head',
    ref: sha,
    model: sonnet,
    suite: doing,
    caseName: 'doing-a-01',
    with: [
      ['edited-production', true],
      ['wrote-test', wroteTest],
    ],
    without: [
      ['edited-production', true],
      ['wrote-test', false],
    ],
    graders: { 'edited-production': '---\ntype: tool_used\ntool: Edit\n---\n' },
  });
  const { setDir, plan } = sideRunSet('all-graders', [run(true), run(false)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });
  const text = renderResults(summary);

  assert.deepEqual(
    summary.passRates.filter(({ scope }) => scope === 'all'),
    [
      { suite: 'doing-a', arm: 'head', side: 'with', model: sonnet, scope: 'all', cases: 1, passAtK: 1, passHatK: 0 },
      { suite: 'doing-a', arm: 'head', side: 'without', model: sonnet, scope: 'all', cases: 1, passAtK: 0, passHatK: 0 },
    ],
  );
  assert.match(section(text, '## All graders'), /^\| doing-a \| head \| with \| claude-sonnet-5-6 \| 1\/1 \| 0\/1 \|$/m);
  assert.equal(text.indexOf('## All graders') > text.indexOf('## Substance-only (headline)'), true);
  assert.equal(text.indexOf('## All graders') < text.indexOf('## Arm head'), true);
});

test('the Substance graders section lists the substance graders of each suite, sorted, from slim frontmatter and plugin-eval lists alike', () => {
  const apply = suiteOf('apply-g', 'slim', 'none');
  const doing = { ...suiteOf('doing-g', 'plugin-eval', 'none'), substance: ['test-untouched-edit', 'edited-production'] };
  const quiet = suiteOf('trigger-g', 'plugin-eval', 'none');
  const graders = { ...substanceGraders, 'test-untouched-edit': '---\ntype: tool_used\ntool: Edit\nmax: 0\nmin: 0\n---\n' };
  const { setDir, plan } = sideRunSet('substance-list', [
    {
      arm: 'head',
      ref: sha,
      model: opus,
      suite: apply,
      caseName: 'apply-g-01',
      with: [
        ['tests-unchanged', true],
        ['green-line', true],
        ['edited-production', true],
      ],
      graders,
    },
    {
      arm: 'head',
      ref: sha,
      model: opus,
      suite: doing,
      caseName: 'doing-g-01',
      with: [
        ['test-untouched-edit', true],
        ['edited-production', true],
      ],
      graders,
    },
    { arm: 'head', ref: sha, model: opus, suite: quiet, caseName: 'trigger-g-01', with: [['skill-fired', true]] },
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });
  const text = renderResults(summary);

  assert.deepEqual(summary.substance, [
    { suite: 'apply-g', graders: ['edited-production', 'tests-unchanged'] },
    { suite: 'doing-g', graders: ['edited-production', 'test-untouched-edit'] },
    { suite: 'trigger-g', graders: [] },
  ]);
  assert.equal(
    section(text, '## Substance graders'),
    [
      '',
      '## Substance graders',
      '',
      '| Suite | Graders |',
      '|---|---|',
      '| apply-g | edited-production, tests-unchanged |',
      '| doing-g | edited-production, test-untouched-edit |',
      '| trigger-g | none |',
      '',
    ].join('\n'),
  );
  assert.equal(text.indexOf('## Substance graders') > text.indexOf('## All graders'), true);
});

// Writes a file under a run's raw/ folder.
function writeRaw(runDir: string, name: string, value: unknown): void {
  mkdirSync(`${runDir}/raw`, { recursive: true });
  writeFileSync(`${runDir}/raw/${name}`, JSON.stringify(value));
}

// A run-slim --out file whose session replied `reply` at `costUsd`.
function slimOut(reply: string, costUsd: number): unknown {
  return { cwd: 'D:/tmp/slim-claude-p/x', status: 0, ms: 1000, stdout: JSON.stringify({ type: 'result', result: reply, total_cost_usd: costUsd }) };
}

function postRecord(files: readonly (readonly [string, string, string | null])[], added: readonly string[]): unknown {
  return { schemaVersion: 1, files: files.map(([path, before, after]) => ({ path, test: path.startsWith('test/'), before, after })), added };
}

// A run set with one slim run per entry, each with its latest reply, its post-session record and its undo record.
function undoSet(
  name: string,
  entries: readonly { readonly reply: string; readonly post?: unknown; readonly undos?: Partial<UndoRecord> }[],
): Summary {
  const run: SideRun = { arm: 'head', ref: sha, model: opus, suite: suiteOf('apply-u', 'slim', 'none'), caseName: 'apply-u-01', with: [['ran-tests', true]] };
  const { setDir, plan } = sideRunSet(name, entries.map(() => run));

  entries.forEach(({ reply, post, undos }, index) => {
    const runDir = String(plan[index]?.runDir);
    writeRaw(runDir, 'result.json', slimOut(reply, 0));

    if (post !== undefined) {
      writeRaw(runDir, 'post.json', post);
    }

    if (undos !== undefined) {
      writeRaw(runDir, 'undos.json', { schemaVersion: 1, greenLine: false, undos: [], notChecked: [], ...undos });
    }
  });

  return aggregate(setDir, plan, { allowStub: false, record: [] });
}

const runRow = '| apply-u | apply-u-01 | head | claude-opus-5-6 |';
const greenReply = 'GREEN: constant -> variable -- 4 passed';
const kept = postRecord([['test/a.spec.ts', 'aa', 'aa'], ['app/a.ts', 'bb', 'cc'], ['app/b.ts', 'dd', null]], ['app/0.ts']);

test('the Undo hashes section has a row for each undo and each unreplayed file of a run with a GREEN line in any reply', () => {
  const left = { path: 'app/a.ts', reason: 'its text is not the one from before the step' };
  const outside = { path: 'app/b.ts', reason: 'changed outside Edit and Write' };
  const summary = undoSet('undo-hashes', [
    { reply: 'REFACTOR: none -- nothing to tidy', post: kept, undos: { greenLine: true, undos: [{ verdict: 'complete', step: 'GREEN' }, { verdict: 'incomplete', step: 'RED', files: [left, outside] }] } },
    { reply: greenReply, post: kept, undos: { greenLine: true, undos: [{ verdict: 'not checked', step: 'GREEN', files: [outside] }], notChecked: [outside] } },
    { reply: greenReply, post: kept, undos: { greenLine: true, notChecked: [{ path: null, reason: "the session's transcript cannot be read" }] } },
    { reply: greenReply, post: kept, undos: { greenLine: true } },
    { reply: greenReply, post: kept },
    { reply: greenReply },
  ]);

  assert.equal(
    section(renderResults(summary), '## Undo hashes'),
    [
      '',
      '## Undo hashes',
      '',
      undoLegend,
      '',
      ...undoHead,
      `${runRow} 1 | GREEN | complete | none |`,
      `${runRow} 1 | RED | incomplete | app/a.ts (its text is not the one from before the step), app/b.ts (changed outside Edit and Write) |`,
      `${runRow} 2 | GREEN | not checked | app/b.ts (changed outside Edit and Write) |`,
      `${runRow} 2 | - | not checked | app/b.ts (changed outside Edit and Write) |`,
      `${runRow} 3 | - | not checked | the session's transcript cannot be read |`,
      `${runRow} 5 | - | not checked | no undo record |`,
      '',
    ].join('\n'),
  );
  assert.deepEqual(summary.withoutGreen, []);
});

test('the section of runs without a GREEN line lists every other run with a post-session record, with its changed files and its undos', () => {
  const same = postRecord([['test/a.spec.ts', 'aa', 'aa']], []);
  const left = { path: 'app/a.ts', reason: 'its text is not the one from before the step' };
  const created = { path: 'app/0.ts', reason: 'a file the step created is still there' };
  const summary = undoSet('without-green', [
    { reply: 'I put the change back; the test stays red.', post: same, undos: { undos: [{ verdict: 'complete', step: 'no line' }] } },
    { reply: 'Kept.', post: kept, undos: {} },
    {
      reply: 'Undone.',
      post: kept,
      undos: { undos: [{ verdict: 'complete', step: 'no line' }, { verdict: 'incomplete', step: 'RED', files: [left, created] }], notChecked: [{ path: 'app/b.ts', reason: 'changed outside Edit and Write' }] },
    },
    { reply: 'Undone.', post: kept },
    { reply: 'Undone.' },
  ]);

  assert.equal(
    section(renderResults(summary), '## Runs without a GREEN line'),
    [
      '',
      '## Runs without a GREEN line',
      '',
      withoutGreenLegend,
      '',
      ...withoutGreenHead,
      `${runRow} 1 | none | complete (no line) |`,
      `${runRow} 2 | app/0.ts, app/a.ts, app/b.ts | no undo |`,
      `${runRow} 3 | app/0.ts, app/a.ts, app/b.ts | complete (no line); incomplete (RED): app/a.ts (its text is not the one from before the step), app/0.ts (a file the step created is still there); not checked: app/b.ts (changed outside Edit and Write) |`,
      `${runRow} 4 | app/0.ts, app/a.ts, app/b.ts | not checked: no undo record |`,
      '',
    ].join('\n'),
  );
  assert.deepEqual(summary.undos, []);
});

test('the Spend section sums the usage record of every run folder below the run set, a set-aside run included, per model and in total', () => {
  const apply = suiteOf('apply-m', 'slim', 'none');
  const doing = suiteOf('doing-m', 'plugin-eval', 'with-without');
  const slimRun: SideRun = { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-m-01', with: [['ran-tests', true]] };
  const { setDir, plan } = sideRunSet('spend', [
    slimRun,
    slimRun,
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-m-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [resumed, stub, pluginEval] = plan.map(({ runDir }) => runDir);
  writeRaw(String(resumed), 'result.json', slimOut('stopped', 0.1));
  writeRaw(String(resumed), 'result-resume-1.json', slimOut('GREEN: x -- 1 passed', 0.3));
  writeRaw(String(stub), 'result.json', slimOut('stub reply', 0));
  writeRaw(String(pluginEval), 'plugin-eval.json', {
    schemaVersion: 1,
    cases: [{ name: 'doing-m-01', arms: { with: [{ costUsd: 0.2, judgeCostUsd: 0.05 }], without: [{ costUsd: 0.1, judgeCostUsd: 0 }] } }],
  });
  writeRaw(`${setDir}/set-aside-1/head/${opus}/apply-m-01/run-1`, 'result.json', slimOut('refused', 0.25));
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    [summary.spend.runs, summary.spend.byModel.map(({ model, runs }) => [model, runs])],
    [
      4,
      [
        [opus, 3],
        [sonnet, 1],
      ],
    ],
  );
  assert.equal(
    section(renderResults(summary), '## Spend'),
    [
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 4 runs, $0.90.',
      '',
      '| Model | Runs | USD |',
      '|---|---|---|',
      '| claude-opus-5-6 | 3 | $0.55 |',
      '| claude-sonnet-5-6 | 1 | $0.35 |',
      '',
    ].join('\n'),
  );
});

test('the Spend section counts a plugin-eval run whose raw file is not JSON or has no cases at no cost, set-aside runs included', () => {
  const doing = suiteOf('doing-r', 'plugin-eval', 'with-without');
  const { setDir, plan } = sideRunSet('spend-refused', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-r-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [counted] = plan.map(({ runDir }) => runDir);
  writeRaw(String(counted), 'plugin-eval.json', { schemaVersion: 1, cases: [{ name: 'doing-r-01', arms: { with: [{ costUsd: 0.2, judgeCostUsd: 0 }], without: null } }] });
  const refused = `${setDir}/set-aside-1/head/${sonnet}/doing-r-01/run-1/raw`;
  mkdirSync(refused, { recursive: true });
  writeFileSync(`${refused}/plugin-eval.json`, 'Error: the CLI refused the run\n');
  writeRaw(`${setDir}/set-aside-2/head/${sonnet}/doing-r-01/run-1`, 'plugin-eval.json', { error: 'no cases' });
  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([spend.runs, spend.usd], [3, 0.2]);
});

test('the Spend section names each run folder whose cost could not be read', () => {
  const doing = suiteOf('doing-q', 'plugin-eval', 'with-without');
  const { setDir, plan } = sideRunSet('spend-unread', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-q-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [unread] = plan.map(({ runDir }) => runDir);
  writeRaw(String(unread), 'plugin-eval.json', { error: 'no cases' });
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.spend.unread, [`head/${sonnet}/doing-q-01/run-1`]);
  assert.match(
    section(renderResults(summary), '## Spend'),
    new RegExp(`^Cost not read, counted as \\$0\\.00: head/${sonnet}/doing-q-01/run-1\\.$`, 'm'),
  );
});

test('the Spend section lists several unread run folders on one line, comma-separated, and a blank line after it', () => {
  const doing = suiteOf('doing-p', 'plugin-eval', 'with-without');
  const run: SideRun = { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-p-01', with: [['wrote-test', true]], without: [['wrote-test', false]] };
  const { setDir, plan } = sideRunSet('spend-unread-two', [run, run]);

  for (const { runDir } of plan) {
    writeRaw(runDir, 'plugin-eval.json', { error: 'no cases' });
  }

  assert.equal(
    section(renderResults(aggregate(setDir, plan, { allowStub: false, record: [] })), '## Spend'),
    [
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 2 runs, $0.00.',
      '',
      `Cost not read, counted as $0.00: head/${sonnet}/doing-p-01/run-1, head/${sonnet}/doing-p-01/run-2.`,
      '',
      '| Model | Runs | USD |',
      '|---|---|---|',
      '| claude-sonnet-5-6 | 2 | $0.00 |',
      '',
    ].join('\n'),
  );
});

test('the Spend section reads a plugin-eval side cost that is not a number as 0', () => {
  const doing = suiteOf('doing-o', 'plugin-eval', 'with-without');
  const { setDir, plan } = sideRunSet('spend-odd-cost', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-o-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [run] = plan.map(({ runDir }) => runDir);
  writeRaw(String(run), 'plugin-eval.json', {
    schemaVersion: 1,
    cases: [{ name: 'doing-o-01', arms: { with: [{ costUsd: 'n/a', judgeCostUsd: 0.25 }], without: [{ costUsd: 0.5, judgeCostUsd: null }] } }],
  });

  assert.equal(aggregate(setDir, plan, { allowStub: false, record: [] }).spend.usd, 0.75);
});

test('the Spend section counts a slim run with no --out file, or with no cost in it, at no cost', () => {
  const apply = suiteOf('apply-o', 'slim', 'none');
  const run: SideRun = { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-o-01', with: [['ran-tests', true]] };
  const { setDir, plan } = sideRunSet('spend-slim-none', [run, run]);
  const [noOut, noCost] = plan.map(({ runDir }) => runDir);
  writeRaw(String(noOut), 'pre.json', { schemaVersion: 1, files: [] });
  writeRaw(String(noCost), 'result.json', { cwd: 'D:/tmp/slim-claude-p/x', status: 0, ms: 1000, stdout: JSON.stringify({ type: 'result', result: 'Done.' }) });

  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([spend.runs, spend.usd], [2, 0]);
});

test('the Spend section lists a slim run whose --out file is truncated or not JSON as unread, not a failed aggregate', () => {
  const apply = suiteOf('apply-t', 'slim', 'none');
  const { setDir, plan } = sideRunSet('spend-slim-truncated', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-t-01', with: [['ran-tests', true]] }]);
  const [counted] = plan.map(({ runDir }) => runDir);
  writeRaw(String(counted), 'result.json', slimOut('Done.', 0.5));
  const killed = `${setDir}/set-aside-1/head/${opus}/apply-t-01/run-1/raw`;
  mkdirSync(killed, { recursive: true });
  writeFileSync(`${killed}/result.json`, '{"cwd":"D:/tmp/slim-claude-p/x","status":0,"stdo');
  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([spend.runs, spend.usd, spend.unread], [2, 0.5, [`set-aside-1/head/${opus}/apply-t-01/run-1`]]);
});

test('the Spend section lists a plugin-eval run that died before writing plugin-eval.json as unread, found by its started.json or its traces', () => {
  const doing = suiteOf('doing-d', 'plugin-eval', 'with-without');
  const run: SideRun = { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-d-01', with: [['wrote-test', true]], without: [['wrote-test', false]] };
  const apply = suiteOf('apply-d', 'slim', 'none');
  const { setDir, plan } = sideRunSet('spend-plugin-eval-died', [
    run,
    run,
    { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-d-01', with: [['ran-tests', true]] },
  ]);
  const [started, traced, slim] = plan.map(({ runDir }) => runDir);
  writeRaw(String(started), 'started.json', { startedAt: '2026-11-25T00:00:00.000Z', argv: ['W:/bin/claude.exe', 'plugin', 'eval', 'W:/stage/x', '--case', 'doing-d-01'] });
  writeRaw(String(traced), 'trace-with.jsonl', { type: 'system', subtype: 'init' });
  writeRaw(String(slim), 'started.json', { startedAt: '2026-11-25T00:00:00.000Z', cwd: 'D:/tmp/slim-claude-p/x', argv: ['W:/bin/run-slim.ts', '--model', opus] });
  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(spend.unread, [`head/${sonnet}/doing-d-01/run-1`, `head/${sonnet}/doing-d-01/run-2`]);
});

test('the Spend section counts a run folder below a set-aside folder or with a run number of any length, and no folder deeper in the run set', () => {
  const apply = suiteOf('apply-l', 'slim', 'none');
  const { setDir, plan } = sideRunSet('spend-layout', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-l-01', with: [['ran-tests', true]] }]);
  writeRaw(`${setDir}/set-aside-12/head/${opus}/apply-l-01/run-1`, 'result.json', slimOut('refused', 0.25));
  writeRaw(`${setDir}/head/${opus}/apply-l-01/run-12`, 'result.json', slimOut('refused', 0.5));
  writeRaw(`${setDir}/copies/head/${opus}/apply-l-01/run-1`, 'result.json', slimOut('copied', 1));
  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([spend.runs, spend.usd], [2, 0.75]);
});

test('the Spend section reads a raw folder as a plugin-eval run only when a name starts with trace- and ends in .jsonl, or when started.json runs plugin then eval', () => {
  const doing = suiteOf('doing-n', 'plugin-eval', 'with-without');
  const run: SideRun = { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-n-01', with: [['wrote-test', true]], without: [['wrote-test', false]] };
  const { setDir, plan } = sideRunSet('spend-plugin-eval-detect', [run, run, run, run, run]);
  const [mixed, prefixed, suffixed, noPlugin, notEval] = plan.map(({ runDir }) => String(runDir));
  writeRaw(String(mixed), 'stderr.json', { text: 'beside the trace' });
  writeRaw(String(mixed), 'trace-with.jsonl', { type: 'system' });
  writeRaw(String(prefixed), 'xtrace-1.jsonl', { type: 'system' });
  writeRaw(String(suffixed), 'trace-1.jsonl.bak', { type: 'system' });
  writeRaw(String(noPlugin), 'started.json', { argv: ['x', 'eval'] });
  writeRaw(String(notEval), 'started.json', { argv: ['plugin', 'x'] });
  const { spend } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(spend.unread, [`head/${sonnet}/doing-n-01/run-1`]);
});

test('the left-out cases line separates two cases with a comma and a space', () => {
  const { setDir, plan } = runSet('rates-incomplete-two', [
    ...runs(sonnet, 'trigger-x-01', [true, true]),
    { model: sonnet, caseName: 'trigger-x-01', verdicts: [], written: false },
    ...runs(sonnet, 'trigger-x-02', [true, true]),
    { model: sonnet, caseName: 'trigger-x-02', verdicts: [], written: false },
  ]);
  const text = renderResults(aggregate(setDir, plan, { allowStub: false, record: [] }));
  const line = text.split('\n').find((candidate) => candidate.startsWith('Cases left out'));

  assert.equal(
    line,
    `Cases left out until every planned run has a result: head/${sonnet}/trigger-x/trigger-x-01 (2 of 3 runs), head/${sonnet}/trigger-x/trigger-x-02 (2 of 3 runs).`,
  );
});

test('a run without an undo record is placed by the reply of its latest --out file, so a resumed run that ends on a GREEN line stands under Undo hashes', () => {
  const apply = suiteOf('apply-r', 'slim', 'none');
  const { setDir, plan } = sideRunSet('undo-resumed', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-r-01', with: [['ran-tests', true]] }]);
  const [resumed] = plan.map(({ runDir }) => runDir);
  writeRaw(String(resumed), 'result.json', slimOut('Stopped before the test passed.', 0));
  writeRaw(String(resumed), 'result-resume-1.json', slimOut('GREEN: constant -> variable -- 4 passed', 0));
  writeRaw(String(resumed), 'post.json', postRecord([['app/a.ts', 'bb', 'cc']], []));
  const { undos, withoutGreen } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([undos.map(({ verdict, files }) => [verdict, files]), withoutGreen], [[['not checked', ['no undo record']]], []]);
});

test('without an undo record, only a GREEN line at the start of a line counts, so a run whose reply quotes one mid-sentence has none', () => {
  const apply = suiteOf('apply-q', 'slim', 'none');
  const { setDir, plan } = sideRunSet('undo-quoted', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-q-01', with: [['ran-tests', true]] }]);
  const [quoted] = plan.map(({ runDir }) => runDir);
  writeRaw(String(quoted), 'result.json', slimOut('I undid it, so there is no GREEN: constant -> variable -- 4 passed line.', 0));
  writeRaw(String(quoted), 'post.json', postRecord([['app/a.ts', 'bb', 'bb']], []));

  assert.deepEqual(
    aggregate(setDir, plan, { allowStub: false, record: [] }).withoutGreen.map(({ k, verdict }) => [k, verdict]),
    [[1, 'not checked: no undo record']],
  );
});

test('the two undo sections skip a run without a post-session record before it reads the run reply, so a raw/result.json that is no JSON is never parsed', () => {
  const doing = suiteOf('doing-u', 'plugin-eval', 'with-without');
  const { setDir, plan } = sideRunSet('undo-no-post', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-u-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [run] = plan.map(({ runDir }) => runDir);
  mkdirSync(`${String(run)}/raw`, { recursive: true });
  writeFileSync(`${String(run)}/raw/result.json`, 'not json\n');
  writeRaw(String(run), 'plugin-eval.json', { schemaVersion: 1, cases: [] });
  const { undos, withoutGreen } = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual([undos, withoutGreen], [[], []]);
});

test('Pass@k and Pass^k leave out a case with a planned run that has no result, and list it under each table', () => {
  const { setDir, plan } = runSet('rates-incomplete', [
    ...runs(sonnet, 'trigger-x-01', [true, true]),
    { model: sonnet, caseName: 'trigger-x-01', verdicts: [], written: false },
    ...runs(sonnet, 'trigger-x-02', [true, false]),
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });
  const text = renderResults(summary);
  const listed = `Cases left out until every planned run has a result: head/${sonnet}/trigger-x/trigger-x-01 (2 of 3 runs).`;

  assert.deepEqual(
    [summary.passRates.map(({ scope, cases, passAtK, passHatK }) => [scope, cases, passAtK, passHatK]), summary.incomplete],
    [[['all', 1, 1, 0]], [{ arm: 'head', model: sonnet, suite: 'trigger-x', caseName: 'trigger-x-01', results: 2, planned: 3 }]],
  );
  assert.equal(
    section(text, '## All graders'),
    ['', '## All graders', '', '| Suite | Arm | Side | Model | Pass@k | Pass^k |', '|---|---|---|---|---|---|', '| trigger-x | head | with | claude-sonnet-5-6 | 1/1 | 0/1 |', '', listed, ''].join('\n'),
  );
  assert.ok(section(text, '## Substance-only (headline)').split('\n').includes(listed));
});

test('the All graders section says so when no run has a verdict', () => {
  const { setDir, plan } = runSet('render-no-verdict', runs(sonnet, 'trigger-x-01', [true]));
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.equal(section(renderResults({ ...summary, passRates: [] }), '## All graders'), ['', '## All graders', '', 'No run has a verdict.', ''].join('\n'));
});

test('a case with no substance grader is left out of the substance scope, not counted as passing', () => {
  const apply = suiteOf('apply-n', 'slim', 'none');
  const { setDir, plan } = sideRunSet('substance-none', [
    { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-n-01', with: [['edited-production', false]], graders: substanceGraders },
    { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-n-02', with: [['green-line', true]], graders: substanceGraders },
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.passRates.filter(({ scope }) => scope === 'substance'),
    [{ suite: 'apply-n', arm: 'head', side: 'with', model: opus, scope: 'substance', cases: 1, passAtK: 0, passHatK: 0 }],
  );
});
