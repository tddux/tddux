import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { expansionKeys, firstSkill, readRuns, renderReport, runOutcome, skillCalls, summarize, type Outcome, type Row } from './first-skill.ts';
import { planRuns, readRunSet } from './run-set.ts';
import { git } from './stage.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-first-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

// A run set of one cell over a suite of one case, its cases under <base>/evals/tddux.
function runSet(base: string, prompt = 'make it pass\n', runs = 1): { readonly dir: string; readonly roots: string[]; readonly runDir: string } {
  put(`${base}/evals/tddux/s/suite.json`, '{ "backend": "plugin-eval" }\n');
  put(`${base}/evals/tddux/s/s-a/prompt.md`, prompt);
  put(`${base}/set/run-set.json`, JSON.stringify({ cells: [{ arm: 'baseline', ref: null, models: { 'claude-sonnet-5-5': runs }, suites: [{ suite: 's' }] }] }));

  return { dir: `${base}/set`, roots: [`${base}/evals/tddux`, `${base}/evals/tddux-apply`], runDir: `${base}/set/baseline/claude-sonnet-5-5/s-a/run-1` };
}

const ownerGreen = '---\ntags: [generic, owner-tddux-green]\n---\n\nmake it pass\n';

test('a planned run without a result is unfinished: new before it starts, died after, limit when its refusal names a usage limit', () => {
  const { dir, roots } = runSet(`${root}/unfinished`, ownerGreen, 4);
  const run = (k: number): string => `${dir}/baseline/claude-sonnet-5-5/s-a/run-${String(k)}`;
  mkdirSync(`${run(2)}/raw`, { recursive: true });
  put(`${run(3)}/raw/refused.txt`, "exit 1: You've hit your session limit, resets 6pm\n");
  put(`${run(4)}/raw/refused.txt`, 'exit 1: the CLI printed no result\n');

  assert.deepEqual(
    readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }).map((row) => [row.k, row.status]),
    [[1, 'new'], [2, 'died'], [3, 'limit'], [4, 'died']],
  );
});

function toolUse(id: string, name: string, input: unknown): string {
  return JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } });
}

test('a trace with no Skill call gives no skills', () => {
  assert.deepEqual(skillCalls([toolUse('t1', 'Read', { file_path: 'a.js' })].join('\n')), []);
});

test('Skill calls come back in trace order, without the plugin prefix', () => {
  const trace = [
    toolUse('t1', 'Skill', { skill: 'tddux:tddux-red', args: 'next test' }),
    toolUse('t2', 'Read', { file_path: 'a.js' }),
    toolUse('t3', 'Skill', { skill: 'tddux:tddux-tpp' }),
  ];

  assert.deepEqual(skillCalls(trace.join('\n')), ['tddux-red', 'tddux-tpp']);
});

test('a Skill call whose input has no string skill field is skipped, not thrown', () => {
  const trace = [toolUse('t1', 'Skill', { skill: 7 }), toolUse('t2', 'Skill', null), toolUse('t3', 'Skill', { skill: 'tddux-tpp' })];

  assert.deepEqual(skillCalls(trace.join('\n')), ['tddux-tpp']);
});

function finish(runDir: string, binary: string, trace: readonly string[], casesTree: string | null = null): void {
  const result = {
    schemaVersion: 1,
    backend: 'plugin-eval',
    runSet: 'set',
    arm: 'baseline',
    ref: null,
    pluginTree: null,
    casesTree,
    suite: 's',
    case: 's-a',
    k: 1,
    requestedModel: 'claude-sonnet-5-5',
    initModel: 'claude-sonnet-5-5-20261101',
    modelsUsed: ['claude-sonnet-5-5-20261101'],
    claudeCodeVersion: null,
    binary,
    startedAt: '2026-12-13T00:00:00Z',
    seconds: 1,
    turns: 1,
    costUsd: 0.125,
    judgeCostUsd: 0.125,
    tokens: { input: 0, output: 0, cacheRead: 0, cacheCreation: 0 },
    maxTurns: false,
    graded: true,
    arms: { with: [], without: null },
  };
  put(`${runDir}/result.json`, JSON.stringify(result));
  put(`${runDir}/raw/trace-with.jsonl`, trace.join('\n'));
}

test('a run passes when its first Skill call is the expected owner, fails on another first skill, and is none without a call', () => {
  assert.deepEqual(
    [
      runOutcome(['tddux-green', 'tddux-tpp'], 'tddux-green', 'green-consults-tpp', 'generic'),
      runOutcome(['tddux-red', 'tddux-green'], 'tddux-green', 'green-consults-tpp', 'generic'),
      runOutcome([], 'tddux-green', 'green-consults-tpp', 'generic'),
    ],
    ['pass', 'fail', 'none'],
  );
});

test('under tpp-consult-only a TPP-named run that loads tddux-green and then tddux-tpp is via-green; elsewhere the same calls fail', () => {
  const calls = ['tddux-green', 'tddux-tpp'];

  assert.deepEqual(
    [
      runOutcome(calls, 'tddux-tpp', 'tpp-consult-only', 'tpp-named'),
      runOutcome(calls, 'tddux-tpp', 'green-consults-tpp', 'tpp-named'),
      runOutcome(calls, 'tddux-tpp', 'tpp-consult-only', 'generic'),
      runOutcome(['tddux-green'], 'tddux-tpp', 'tpp-consult-only', 'tpp-named'),
    ],
    ['via-green', 'fail', 'fail', 'fail'],
  );
});

test('a finished run records every Skill call in order, its case group, kind and twin tags, its model and cost, and the first call decides', () => {
  const { dir, roots, runDir } = runSet(`${root}/row`, '---\ntags: [kind, owner-tddux-green, gk-12, twin]\n---\n\nmake it pass\n');
  finish(runDir, 'C:/claude.exe', [toolUse('t1', 'Skill', { skill: 'tddux:tddux-red' }), toolUse('t2', 'Skill', { skill: 'tddux:tddux-green' })]);
  const [row] = readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false });

  assert.deepEqual(row, {
    arm: 'baseline',
    model: 'claude-sonnet-5-5',
    caseName: 's-a',
    k: 1,
    runs: 1,
    baseRuns: 1,
    group: 'kind',
    kind: 'gk-12',
    twin: true,
    status: 'done',
    stale: false,
    stub: false,
    initModel: 'claude-sonnet-5-5-20261101',
    modelsUsed: ['claude-sonnet-5-5-20261101'],
    costUsd: 0.25,
    calls: ['tddux-red', 'tddux-green'],
    outcome: 'fail',
    avoid: null,
  });
});

// Review R19: a near-miss case tagged with its sibling owner and the green owner to avoid reports both outcomes; a case
// with only the avoid tag takes the avoid outcome as its headline.
test('a near-miss run reports the owner outcome and, separately, whether the green owner stayed off first', () => {
  const read = (base: string, tags: string, calls: readonly string[]): [string | null, string | null] => {
    const { dir, roots, runDir } = runSet(`${root}/${base}`, `---\ntags: [${tags}]\n---\n\nask\n`);
    finish(runDir, 'C:/claude.exe', calls.map((skill, index) => toolUse(`t${String(index)}`, 'Skill', { skill })));
    const row = readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false })[0];

    return [row?.outcome ?? null, row?.avoid ?? null];
  };

  assert.deepEqual(
    [
      read('near-steal', 'near-miss, owner-tddux-red, avoid-tddux-green', ['tddux-green', 'tddux-red']),
      read('near-quiet', 'near-miss, owner-tddux-red, avoid-tddux-green', []),
      read('near-only', 'near-miss, avoid-tddux-green', []),
      read('near-only-steal', 'near-miss, avoid-tddux-green', ['tddux-green']),
    ],
    [['fail', 'fail'], ['none', 'pass'], ['pass', 'pass'], ['fail', 'fail']],
  );
});

test("a result whose ref differs from its cell's ref is stale", () => {
  const { dir, roots, runDir } = runSet(`${root}/stale`, ownerGreen);
  put(`${dir}/run-set.json`, JSON.stringify({ cells: [{ arm: 'baseline', ref: 'a'.repeat(40), models: { 'claude-sonnet-5-5': 1 }, suites: [{ suite: 's' }] }] }));
  finish(runDir, 'C:/claude.exe', []);

  assert.equal(readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false })[0]?.stale, true);
});

test('the run reader refuses a dry-run stub result, naming the run, and marks it as a stub when stubs are allowed', () => {
  const { dir, roots, runDir } = runSet(`${root}/stub-rows`, ownerGreen);
  finish(runDir, 'D:/repo/tools/evals/stubs.ts', []);
  const plan = planRuns(readRunSet(dir), roots);

  assert.throws(() => readRuns(dir, plan, { allowStub: false }), { message: 'baseline/claude-sonnet-5-5/s-a/run-1 is a dry-run stub result; pass --allow-stub to read it' });
  assert.equal(readRuns(dir, plan, { allowStub: true })[0]?.stub, true);
});

test('the run reader refuses a recorded result the plan does not name, as aggregate does', () => {
  const { dir, roots, runDir } = runSet(`${root}/outside-plan`, ownerGreen);
  finish(runDir, 'C:/claude.exe', []);
  finish(`${dir}/baseline/claude-sonnet-5-5/s-a/run-2`, 'C:/claude.exe', []);

  assert.throws(() => readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }), {
    message:
      "recorded results the plan no longer names, since the cases' tags or names, or the run set's cells, models, run counts or recheck.json changed after they ran: baseline/claude-sonnet-5-5/s-a/run-2/result.json; aggregating would leave them out of every figure",
  });
});

test('the run reader refuses a case whose runs saw two versions of it, and reads an unchanged case under two cases trees', () => {
  const casesTree = (base: string): string => {
    git(base, ['add', '.']);

    return `${git(base, ['write-tree', '--prefix=evals/tddux/'])}+none`;
  };
  const twoTrees = (base: string, changed: string): string[] => {
    const { dir, roots } = runSet(base, ownerGreen, 2);
    git(base, ['init', '-q']);
    const before = casesTree(base);
    put(`${base}/evals/tddux/${changed}`, 'changed\n');
    const after = casesTree(base);
    [before, after].forEach((tree, index) => finish(`${dir}/baseline/claude-sonnet-5-5/s-a/run-${String(index + 1)}`, 'C:/claude.exe', [], tree));

    return readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }).map((one) => one.status);
  };

  assert.deepEqual(twoTrees(`${root}/two-trees-unchanged`, 'other/other-a/prompt.md'), ['done', 'done']);
  assert.throws(() => twoTrees(`${root}/two-trees-reworded`, 's/s-a/prompt.md'), {
    message: 'arm baseline case s/s-a has results from 2 versions of the case; rerun the stale runs',
  });
});

test('the run reader refuses a run of a suite whose backend copies no trace, finished or not, naming the run and the suite', () => {
  const { dir, roots, runDir } = runSet(`${root}/slim`, ownerGreen);
  put(`${dir}/../evals/tddux/s/suite.json`, '{ "backend": "slim" }\n');
  const refusal = { message: 'baseline/claude-sonnet-5-5/s-a/run-1: first-skill reads plugin-eval traces only; suite s is slim' };

  assert.throws(() => readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }), refusal);
  finish(runDir, 'C:/claude.exe', []);
  rmSync(`${runDir}/raw/trace-with.jsonl`);
  assert.throws(() => readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }), refusal);
});

// A finished generic run of arm a on Sonnet, overridable field by field.
function row(fields: Partial<Row>): Row {
  return {
    arm: 'a',
    model: 'claude-sonnet-5-5',
    caseName: 'c',
    k: 1,
    runs: 3,
    baseRuns: 3,
    group: 'generic',
    kind: null,
    twin: false,
    status: 'done',
    stale: false,
    stub: false,
    initModel: 'claude-sonnet-5-5-20261101',
    modelsUsed: ['claude-sonnet-5-5-20261101'],
    costUsd: 0,
    calls: [],
    outcome: 'pass',
    avoid: null,
    ...fields,
  };
}

function runsOf(caseName: string, outcomes: readonly (Outcome | null)[], fields: Partial<Row> = {}): Row[] {
  return outcomes.map((outcome, index) =>
    row({ caseName, k: index + 1, runs: outcomes.length, outcome, status: outcome === null ? 'new' : 'done', ...fields }),
  );
}

test('a case counts for Pass@k when one of its k runs passes and for Pass^k when all pass; a case with an unfinished run is left out and listed', () => {
  const summary = summarize([...runsOf('c1', ['pass', 'fail', 'pass']), ...runsOf('c2', ['pass', 'pass', 'pass']), ...runsOf('c3', ['pass', 'pass', null])]);

  assert.deepEqual(
    summary.armModels.map(({ arm, model, rates, incomplete }) => [arm, model, rates.find(({ group }) => group === 'all'), incomplete]),
    [['a', 'claude-sonnet-5-5', { group: 'all', passAtK: 2, passHatK: 1, cases: 2 }, ['c3']]],
  );
});

test('rates come per group: generic, TPP-named, kind and near-miss over base cases, twin over every twin, and the near-miss avoid result', () => {
  const summary = summarize([
    ...runsOf('generic', ['pass']),
    ...runsOf('tpp', ['fail'], { group: 'tpp-named' }),
    ...runsOf('kind', ['pass'], { group: 'kind', kind: 'gk-01' }),
    ...runsOf('kind-ws', ['pass'], { group: 'kind', kind: 'gk-01', twin: true }),
    ...runsOf('generic-ws', ['fail'], { twin: true }),
    ...runsOf('near', ['fail'], { group: 'near-miss', avoid: 'pass' }),
  ]);

  assert.deepEqual(summary.armModels[0]?.rates, [
    { group: 'all', passAtK: 3, passHatK: 3, cases: 6 },
    { group: 'generic', passAtK: 1, passHatK: 1, cases: 1 },
    { group: 'tpp-named', passAtK: 0, passHatK: 0, cases: 1 },
    { group: 'kind', passAtK: 1, passHatK: 1, cases: 1 },
    { group: 'near-miss', passAtK: 0, passHatK: 0, cases: 1 },
    { group: 'twin', passAtK: 1, passHatK: 1, cases: 2 },
    { group: 'near-miss avoid', passAtK: 1, passHatK: 1, cases: 1 },
  ]);
});

test('shuffling the runs, the cells included, gives the same summary', () => {
  const rows = [
    ...runsOf('c1', ['pass', 'fail', 'pass']),
    ...runsOf('c2', ['fail', 'fail', 'fail'], { arm: 'b' }),
    ...runsOf('c1', ['pass', 'pass', 'pass'], { model: 'claude-opus-5-5' }),
  ];
  const shuffled = [rows[7], rows[3], rows[0], rows[5], rows[8], rows[1], rows[4], rows[6], rows[2]].flatMap((one) => (one === undefined ? [] : [one]));

  assert.deepEqual(summarize(shuffled), summarize(rows));
});

test('an expanded case is judged over all five of its runs', () => {
  const summary = summarize(runsOf('c1', ['fail', 'fail', 'pass', 'fail', 'fail']));

  assert.deepEqual(summary.armModels[0]?.rates[0], { group: 'all', passAtK: 1, passHatK: 0, cases: 1 });
});

test('the summary counts planned, finished, unfinished, stale and stub runs, and the spend per model of every run with a result', () => {
  const summary = summarize([
    row({ k: 1, costUsd: 0.5 }),
    row({ k: 2, costUsd: 0.25, stale: true }),
    row({ k: 3, status: 'limit', outcome: null }),
    row({ k: 1, model: 'claude-opus-5-5', costUsd: 1, stub: true }),
  ]);

  assert.deepEqual(
    { planned: summary.planned, finished: summary.finished, unfinished: summary.unfinished, stale: summary.stale, stub: summary.stub, spend: summary.spend },
    { planned: 4, finished: 2, unfinished: 1, stale: 1, stub: 1, spend: { 'claude-opus-5-5': 1, 'claude-sonnet-5-5': 0.75 } },
  );
});

test('each arm x model counts its finished runs by outcome and by avoid result, stale and unfinished runs left out', () => {
  const summary = summarize([
    ...runsOf('c1', ['pass', 'via-green', 'fail', 'none', null]),
    row({ caseName: 'c2', outcome: 'pass', stale: true }),
    row({ caseName: 'near', group: 'near-miss', outcome: 'fail', avoid: 'fail' }),
  ]);

  assert.deepEqual([summary.armModels[0]?.outcomes, summary.armModels[0]?.avoid], [
    { pass: 1, 'via-green': 1, fail: 2, none: 1 },
    { pass: 0, fail: 1 },
  ]);
});

test('A1 counts the tpp-consult-only TPP-named runs that reach tddux-tpp first or through tddux-green, per model', () => {
  const consult = { arm: 'tpp-consult-only', group: 'tpp-named' };
  const summary = summarize([
    ...runsOf('tpp', ['pass', 'via-green', 'fail'], consult),
    ...runsOf('tpp-ws', ['via-green', 'none', null], { ...consult, twin: true }),
    ...runsOf('generic', ['pass'], { arm: 'tpp-consult-only' }),
    ...runsOf('tpp', ['pass'], { group: 'tpp-named' }),
  ]);

  assert.deepEqual(summary.a1, [{ model: 'claude-sonnet-5-5', reached: 3, runs: 5 }]);
});

test('GK-12 and GK-16 cases are shown on their own, per case, with passes out of finished runs and the planned k', () => {
  const summary = summarize([
    ...runsOf('gk12', ['pass', 'fail', null], { group: 'kind', kind: 'gk-12' }),
    ...runsOf('gk16-ws', ['pass', 'pass', 'pass'], { group: 'kind', kind: 'gk-16', twin: true }),
    ...runsOf('gk01', ['fail', 'fail', 'fail'], { group: 'kind', kind: 'gk-01' }),
  ]);

  assert.deepEqual(summary.kinds, [
    { arm: 'a', model: 'claude-sonnet-5-5', caseName: 'gk12', kind: 'gk-12', passed: 1, finished: 2, runs: 3 },
    { arm: 'a', model: 'claude-sonnet-5-5', caseName: 'gk16-ws', kind: 'gk-16', passed: 3, finished: 3, runs: 3 },
  ]);
});

test('a Sonnet case whose three base runs are finished and not all pass is expanded to 5; other models and unfinished cases are not', () => {
  const rows = [
    ...runsOf('steady', ['pass', 'pass', 'pass']),
    ...runsOf('shaky', ['pass', 'none', 'pass']),
    ...runsOf('waiting', ['fail', 'fail', null]),
    ...runsOf('stale', ['fail', 'fail', 'fail']).map((one) => (one.k === 3 ? { ...one, stale: true } : one)),
    ...runsOf('opus', ['fail', 'fail', 'fail'], { model: 'claude-opus-5-5' }),
  ];

  assert.deepEqual(
    [expansionKeys(rows, 'claude-sonnet-5-5'), expansionKeys(rows, 'claude-opus-5-5')],
    [{ 'a/claude-sonnet-5-5/shaky': 5 }, {}],
  );
});

test('the report is ASCII Markdown naming arms, models, cases and numbers, with the rates as fractions and no path', () => {
  const { dir, roots, runDir } = runSet(`${root}/report`, ownerGreen, 5);
  finish(runDir, 'C:/claude.exe', [toolUse('t1', 'Skill', { skill: 'tddux:tddux-red' }), toolUse('t2', 'Skill', { skill: 'tddux:tddux-green' })]);
  const rows = readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: false }).map((one) => ({ ...one, baseRuns: 3 }));
  const report = renderReport(summarize(rows));
  const lines = report.split('\n');

  assert.deepEqual(
    {
      ascii: /^[\x00-\x7f]*$/.test(report),
      path: report.includes(root) || report.includes('raw') || /[A-Za-z]:[\\/]/.test(report),
      found: [
        'Planned runs 5: finished 1, unfinished 4, stale 0, stub results 0.',
        '## baseline on claude-sonnet-5-5',
        'Finished runs 1: pass 0, via-green 0, fail 1, none 0. Avoid results: pass 0, fail 0.',
        '| all | 0/0 | 0/0 |',
        'Cases left out until every run finishes: s-a.',
        '- baseline claude-sonnet-5-5 s-a: 5 runs',
        '- baseline claude-sonnet-5-5 s-a run-2: new',
        '| baseline | claude-sonnet-5-5 | s-a | 1 | claude-sonnet-5-5-20261101 | tddux-red, tddux-green | fail | - |',
      ].filter((line) => !lines.includes(line)),
    },
    { ascii: true, path: false, found: [] },
  );
});

test('the command prints the planned, unfinished and stale counts and the spend per model before the report', () => {
  const { dir, roots, runDir } = runSet(`${root}/cli`, ownerGreen, 5);
  finish(runDir, 'C:/claude.exe', []);

  assert.deepEqual(firstSkill([dir], roots).slice(0, 5), ['planned runs: 5', 'unfinished: 4', 'stale: 0', 'spend: claude-sonnet-5-5 0.25 USD, total 0.25 USD', '# First Skill call per run']);
});

test('--write writes the report to FIRST-SKILL.md in the run set', () => {
  const { dir, roots } = runSet(`${root}/write`, ownerGreen);
  firstSkill([dir, '--write'], roots);

  assert.equal(readFileSync(`${dir}/FIRST-SKILL.md`, 'utf8').split('\n')[0], '# First Skill call per run');
});

test('--expand claude-sonnet-5-5 merges the expansion keys into recheck.json, keeping the keys it held, and prints the count', () => {
  const { dir, roots } = runSet(`${root}/expand`, ownerGreen, 3);
  [1, 2, 3].forEach((k) => finish(`${dir}/baseline/claude-sonnet-5-5/s-a/run-${String(k)}`, 'C:/claude.exe', []));
  put(`${dir}/recheck.json`, JSON.stringify({ 'old/claude-opus-5-5/x': 5 }));
  const lines = firstSkill([dir, '--expand', 'claude-sonnet-5-5'], roots);

  assert.deepEqual(
    [lines.at(-1), JSON.parse(readFileSync(`${dir}/recheck.json`, 'utf8'))],
    ['expanded: 1 cases', { 'old/claude-opus-5-5/x': 5, 'baseline/claude-sonnet-5-5/s-a': 5 }],
  );
});

test('--expand refuses any model but claude-sonnet-5-5 and writes no recheck.json', () => {
  const { dir, roots } = runSet(`${root}/expand-opus`, ownerGreen);

  assert.throws(() => firstSkill([dir, '--expand', 'claude-opus-5-5'], roots), {
    message: 'only claude-sonnet-5-5 runs expand to 5 (Lars, 2026-12-13); --expand claude-opus-5-5 is refused',
  });
  assert.equal(existsSync(`${dir}/recheck.json`), false);
});

test('the command refuses a dry-run stub result unless --allow-stub is passed', () => {
  const { dir, roots, runDir } = runSet(`${root}/stub`, ownerGreen);
  finish(runDir, 'D:/repo/tools/evals/stubs.ts', []);

  assert.throws(() => firstSkill([dir], roots), { message: 'baseline/claude-sonnet-5-5/s-a/run-1 is a dry-run stub result; pass --allow-stub to read it' });
  assert.equal(firstSkill([dir, '--allow-stub'], roots)[0], 'planned runs: 1');
});
