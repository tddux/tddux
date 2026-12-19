import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { aggregate, mergeRecheck, overlaps, passCounts, readResultFacts, recheckCases, renderResults, wilson, type GraderCount, type Summary } from './aggregate.ts';
import { type Suite } from './cases.ts';
import { writeResult, type GraderVerdict, type PlannedRun, type RecordedCell } from './run-set.ts';
import { git } from './stage.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-aggregate-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

const sonnet = 'claude-sonnet-5-5';
const opus = 'claude-opus-5-5';

interface RunSpec {
  readonly model: string;
  readonly caseName: string;
  readonly verdicts: readonly (readonly [string, boolean])[];
  readonly tags?: readonly string[];
  readonly casesTree?: string | null;
  readonly binary?: string;
  readonly written?: boolean;
  readonly repo?: string;
}

// Writes one result.json per spec (k counts up per model and case) and gives back the plan that names them.
function runSet(name: string, specs: readonly RunSpec[]): { setDir: string; plan: PlannedRun[] } {
  const setDir = `${root}/${name}`;
  const counter = new Map<string, number>();
  const plan = specs.map((spec): PlannedRun => {
    const key = `${spec.model}/${spec.caseName}`;
    const k = (counter.get(key) ?? 0) + 1;
    counter.set(key, k);
    const runDir = `${setDir}/head/${spec.model}/${spec.caseName}/run-${String(k)}`;
    const run: PlannedRun = {
      runDir,
      runSetName: name,
      arm: 'head',
      ref: '0'.repeat(40),
      model: spec.model,
      suite: {
        name: 'trigger-x',
        dir: 'W:/repo/evals/tddux/trigger-x',
        backend: 'plugin-eval',
        ablation: 'none',
        allowTools: [],
        scaffold: false,
        heavy: false,
        allow: null,
        timeoutMinutes: 15,
        invokeTwin: null,
        target: null,
        skill: null,
        testPaths: [],
        testCommand: null,
        deny: null,
        substance: [],
      },
      caseInfo: { name: spec.caseName, dir: `${spec.repo ?? 'W:/repo'}/evals/tddux/trigger-x/${spec.caseName}`, tags: spec.tags ?? [], body: '' },
      recorded: { suite: 'trigger-x', case: spec.caseName },
      k,
    };

    if (spec.written !== false) {
      mkdirSync(runDir, { recursive: true });
      writeResult(runDir, {
        schemaVersion: 1,
        backend: 'plugin-eval',
        runSet: name,
        arm: 'head',
        ref: run.ref,
        pluginTree: null,
        casesTree: spec.casesTree ?? null,
        suite: 'trigger-x',
        case: spec.caseName,
        k,
        requestedModel: spec.model,
        initModel: spec.model,
        modelsUsed: [spec.model],
        claudeCodeVersion: '2.1.327',
        binary: spec.binary ?? 'W:/bin/claude.exe',
        startedAt: '2026-11-25T00:00:00.000Z',
        seconds: 10,
        turns: 2,
        costUsd: 0.1,
        judgeCostUsd: 0.02,
        tokens: { input: 0, output: 0, cacheRead: 0, cacheCreation: 0 },
        maxTurns: false,
        graded: true,
        arms: { with: spec.verdicts.map(([grader, passed]) => ({ name: grader, passed, scored: true })), without: null },
      });
    }

    return run;
  });

  return { setDir, plan };
}

function runs(model: string, caseName: string, outcomes: readonly boolean[], tags: readonly string[] = []): RunSpec[] {
  return outcomes.map((passed) => ({ model, caseName, tags, verdicts: [['skill-fired', passed]] }));
}

const round = (value: number): number => Math.round(value * 1000) / 1000;

test('wilson gives the 95% interval of a pass rate', () => {
  assert.deepEqual(
    [wilson(13, 13), wilson(0, 0), wilson(3, 3), wilson(0, 5)].map(([low, high]) => [round(low), round(high)]),
    [
      [0.772, 1],
      [0, 1],
      [0.439, 1],
      [0, 0.434],
    ],
  );
});

test('passCounts counts the cases with some passing run as Pass@k and the cases whose every run passed as Pass^k', () => {
  const passed = (run: boolean): boolean => run;

  assert.deepEqual(
    [
      passCounts(
        [
          [true, true, true],
          [true, false, true],
          [false, false, false],
        ],
        passed,
      ),
      passCounts([], passed),
    ],
    [
      { passAtK: 2, passHatK: 1 },
      { passAtK: 0, passHatK: 0 },
    ],
  );
});

test('overlaps counts intervals that touch at either end as overlapping, and apart ones on either side as not', () => {
  assert.deepEqual(
    [
      overlaps([0, 0.5], [0.5, 1]),
      overlaps([0.5, 1], [0, 0.5]),
      overlaps([0, 0.4], [0.5, 1]),
      overlaps([0.5, 1], [0, 0.4]),
    ],
    [true, true, false, false],
  );
});

// The general formula gives 0.9999999999999999 at 10/10 and 3.5e-18 at 0/69.
muirTestEach([1, 3, 5, 6, 10, 15, 25, 40, 69])('wilson reaches exactly 1 at n/n and exactly 0 at 0/n for n = %i', (n) => {
  assert.equal(wilson(n, n)[1], 1, `wilson(${String(n)}, ${String(n)}) upper`);
  assert.equal(wilson(0, n)[0], 0, `wilson(0, ${String(n)}) lower`);
});

test('a 10/10 or 0/10 reproduction of a 10/10 or 0/10 record reads inside', () => {
  const recorded = (passed: number): RecordedCell => ({
    label: `recorded ${String(passed)}/10`,
    cell: 'head',
    model: sonnet,
    suite: 'trigger-x',
    tags: [passed === 10 ? 'all' : 'none'],
    grader: 'skill-fired',
    unit: 'run',
    passed,
    total: 10,
  });
  const { setDir, plan } = runSet('record-ends', [
    ...runs(sonnet, 'trigger-x-01', Array.from({ length: 10 }, () => true), ['all']),
    ...runs(sonnet, 'trigger-x-02', Array.from({ length: 10 }, () => false), ['none']),
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [recorded(10), recorded(0)] });

  assert.deepEqual(
    summary.comparisons.map(({ interval, reproduced, inside }) => [interval[0] === 0, interval[1] === 1, reproduced.passed, reproduced.total, inside]),
    [
      [false, true, 10, 10, true],
      [true, false, 0, 10, true],
    ],
  );
});

test('recheckCases lists a case that passes on Sonnet and fails on Opus with fewer than 5 Opus runs', () => {
  const { setDir, plan } = runSet('recheck', [
    ...runs(sonnet, 'trigger-x-01', [true, true, true, false, true]),
    ...runs(opus, 'trigger-x-01', [false, true, false]),
    ...runs(sonnet, 'trigger-x-02', [true, true, true]),
    ...runs(opus, 'trigger-x-02', [true, true, false]),
    ...runs(sonnet, 'trigger-x-03', [false, false, true]),
    ...runs(opus, 'trigger-x-03', [false, false, false]),
    ...runs(sonnet, 'trigger-x-04', [true, true]),
    ...runs(opus, 'trigger-x-04', [false, false, false, false, true]),
  ]);

  assert.deepEqual(recheckCases(aggregate(setDir, plan, { allowStub: false, record: [] })), {
    [`head/${opus}/trigger-x-01`]: 5,
  });
});

test('mergeRecheck never lowers a count recheck.json already holds and adds every newly listed case', () => {
  const before = { [`head/${opus}/trigger-x-01`]: 7, [`head/${opus}/trigger-x-02`]: 3, [`head/${opus}/trigger-x-03`]: 5 };
  const listed = { [`head/${opus}/trigger-x-01`]: 5, [`head/${opus}/trigger-x-02`]: 5, [`head/${opus}/trigger-x-04`]: 5 };

  assert.deepEqual(mergeRecheck(before, listed), {
    [`head/${opus}/trigger-x-01`]: 7,
    [`head/${opus}/trigger-x-02`]: 5,
    [`head/${opus}/trigger-x-03`]: 5,
    [`head/${opus}/trigger-x-04`]: 5,
  });
});

test('a recorded cell reports the reproduced k/m and whether it lies inside the recorded Wilson interval', () => {
  const { setDir, plan } = runSet('record', [
    ...runs(sonnet, 'trigger-x-01', [true, true, false], ['b']),
    ...runs(sonnet, 'trigger-x-02', [true, false], ['b']),
    ...runs(sonnet, 'trigger-x-03', [false, false], []),
  ]);
  const recorded = (unit: RecordedCell['unit'], passed: number, total: number, tags?: RecordedCell['tags']): RecordedCell => ({
    label: `recorded ${unit}`,
    cell: 'head',
    model: sonnet,
    suite: 'trigger-x',
    ...(tags === undefined ? {} : { tags }),
    grader: 'skill-fired',
    unit,
    passed,
    total,
  });
  const summary = aggregate(setDir, plan, {
    allowStub: false,
    record: [
      recorded('case-fired', 13, 13, ['b']),
      recorded('case-quiet', 1, 2, ['b']),
      recorded('run', 13, 13),
      recorded('case-fired', 2, 3),
    ],
  });

  assert.deepEqual(
    summary.comparisons.map(({ reproduced, inside }) => [reproduced.passed, reproduced.total, inside]),
    [
      [2, 2, true],
      [1, 2, true],
      [3, 7, false],
      [2, 3, true],
    ],
  );

  const text = renderResults(summary);
  assert.match(text, /\| recorded case-fired \| 13\/13 \[0\.772, 1\.000\] \| 2\/2 \| inside \|/);
  assert.match(text, /\| recorded run \| 13\/13 \[0\.772, 1\.000\] \| 3\/7 \| outside \|/);
});

test('RESULTS.md names the ref, the models that ran, runs, cost and wall clock, and a partial line when runs are missing', () => {
  const { setDir, plan } = runSet('render', [
    ...runs(sonnet, 'trigger-x-01', [true, false]),
    { model: sonnet, caseName: 'trigger-x-01', verdicts: [], written: false },
  ]);
  const text = renderResults(aggregate(setDir, plan, { allowStub: false, record: [] }));

  assert.match(text, /- Ref: 0{40}/);
  assert.match(text, /- claude-sonnet-5-5: 2 runs; models that ran \(CLI output\): claude-sonnet-5-5/);
  assert.match(text, /- Cost \(agent plus judge\): \$0\.24/);
  assert.match(text, /- Wall clock \(summed\): 20 s/);
  assert.match(text, /\| trigger-x \| with \| claude-sonnet-5-5 \| skill-fired \| 1\/2 \|/);
  assert.match(text, /partial: 2 of 3 planned runs have results/);
  assert.doesNotMatch(text, /W:|[/\\]head[/\\]/);
});

type Verdict = readonly [string, boolean] | readonly [string, boolean, boolean];

interface SideRun {
  readonly arm: string;
  readonly ref: string | null;
  readonly model: string;
  readonly suite: Suite;
  readonly caseName: string;
  // [grader, passed] or [grader, passed, scored]; a verdict is scored unless it says otherwise.
  readonly with: readonly Verdict[];
  readonly without?: readonly Verdict[];
  // Grader file texts for this run's case, by name, in place of graderText's.
  readonly graders?: Readonly<Record<string, string>>;
  readonly casesTree?: string;
  readonly used?: readonly string[];
}

const graderText: Record<string, string> = {
  'skill-fired': '---\ntype: tool_used\ntool: Skill\n---\n',
  'wrote-test': '---\ntype: tool_used\ntool: Write\n---\n',
  'ran-tests': '---\ntype: tool_used\ntool: Bash\n---\n',
  quiet: "---\ntype: regex\npattern: '^'\n---\n",
};

function suiteOf(name: string, backend: Suite['backend'], ablation: Suite['ablation'], invokeTwin: string | null = null): Suite {
  return {
    name,
    dir: `${root}/cases/${name}`,
    backend,
    ablation,
    allowTools: [],
    scaffold: false,
    heavy: false,
    allow: null,
    timeoutMinutes: 15,
    invokeTwin,
    target: null,
    skill: null,
    testPaths: [],
    testCommand: null,
    deny: null,
    substance: [],
  };
}

// Writes each run's result.json and its case's grader files, and gives back the plan that names them.
function sideRunSet(name: string, specs: readonly SideRun[]): { setDir: string; plan: PlannedRun[] } {
  const setDir = `${root}/${name}`;
  const counter = new Map<string, number>();
  const plan = specs.map((spec): PlannedRun => {
    const key = `${spec.arm}/${spec.model}/${spec.caseName}`;
    const k = (counter.get(key) ?? 0) + 1;
    counter.set(key, k);
    const runDir = `${setDir}/${key}/run-${String(k)}`;
    const caseDir = `${spec.suite.dir}/${spec.caseName}`;
    mkdirSync(`${caseDir}/graders`, { recursive: true });

    for (const [grader] of [...spec.with, ...(spec.without ?? [])]) {
      writeFileSync(`${caseDir}/graders/${grader}.md`, spec.graders?.[grader] ?? graderText[grader] ?? '');
    }

    const verdicts = (list: readonly Verdict[]): GraderVerdict[] =>
      list.map(([grader, passed, scored = true]) => ({ name: grader, passed, scored }));
    mkdirSync(runDir, { recursive: true });
    writeResult(runDir, {
      schemaVersion: 1,
      backend: spec.suite.backend,
      runSet: name,
      arm: spec.arm,
      ref: spec.ref,
      pluginTree: null,
      casesTree: spec.casesTree ?? null,
      suite: spec.suite.name,
      case: spec.caseName,
      k,
      requestedModel: spec.model,
      initModel: spec.model,
      modelsUsed: spec.used ?? [spec.model],
      claudeCodeVersion: null,
      binary: 'W:/bin/claude.exe',
      startedAt: '2026-11-25T00:00:00.000Z',
      seconds: 10,
      turns: 2,
      costUsd: 0.1,
      judgeCostUsd: 0,
      tokens: { input: 0, output: 0, cacheRead: 0, cacheCreation: 0 },
      maxTurns: false,
      graded: true,
      arms: { with: verdicts(spec.with), without: spec.without === undefined ? null : verdicts(spec.without) },
    });

    return {
      runDir,
      runSetName: name,
      arm: spec.arm,
      ref: spec.ref,
      model: spec.model,
      suite: spec.suite,
      caseInfo: { name: spec.caseName, dir: caseDir, tags: [], body: '' },
      recorded: { suite: spec.suite.name, case: spec.caseName },
      k,
    };
  });

  return { setDir, plan };
}

const sha = '1'.repeat(40);

function times(count: number, make: (index: number) => SideRun): SideRun[] {
  return Array.from({ length: count }, (_, index) => make(index));
}

test('a with-without suite and its invoke twin get with and without rows, Wilson intervals and a verdict; Skill graders are left out', () => {
  const doing = suiteOf('doing-x', 'plugin-eval', 'with-without', 'doing-x-invoke');
  const twin = suiteOf('doing-x-invoke', 'plugin-eval', 'none');
  const trigger = suiteOf('trigger-x', 'plugin-eval', 'none');
  const { setDir, plan } = sideRunSet('with-without', [
    ...times(5, () => ({
      arm: 'head',
      ref: sha,
      model: sonnet,
      suite: doing,
      caseName: 'doing-x-01',
      with: [
        ['skill-fired', true],
        ['wrote-test', true],
      ],
      without: [['wrote-test', false]],
    })),
    ...times(5, (index) => ({ arm: 'head', ref: sha, model: sonnet, suite: twin, caseName: 'doing-x-invoke-01', with: [['wrote-test', index < 3]] })),
    ...times(2, () => ({ arm: 'head', ref: sha, model: sonnet, suite: trigger, caseName: 'trigger-x-01', with: [['skill-fired', true]] })),
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.withWithout.verdicts, [
    { suite: 'doing-x', arm: 'head', verdict: 'discriminates' },
    { suite: 'doing-x-invoke', arm: 'head', verdict: 'does not discriminate' },
    { suite: 'trigger-x', arm: 'head', verdict: 'no without arm' },
  ]);
  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.grader, row.with.passed, row.with.total, row.without.passed, row.without.total, row.overlap]),
    [
      ['doing-x', 'wrote-test', 5, 5, 0, 5, false],
      ['doing-x-invoke', 'wrote-test', 3, 5, 0, 5, true],
    ],
  );

  const text = renderResults(summary);
  const section = text.slice(text.indexOf('## With and without'));
  assert.match(section, /^\| doing-x \| head \| discriminates \|$/m);
  assert.match(section, /^\| doing-x-invoke \| head \| does not discriminate \|$/m);
  assert.match(section, /^\| trigger-x \| head \| no without arm \|$/m);
  assert.match(section, /^\| doing-x \| head \| claude-sonnet-5-5 \| wrote-test \| 5\/5 \| 0\/5 \| 1\.00 \| \[0\.566, 1\.000\] \| \[0\.000, 0\.434\] \| no \|$/m);
  assert.match(section, /^\| doing-x-invoke \| head \| claude-sonnet-5-5 \| wrote-test \| 3\/5 \| 0\/5 \| 0\.60 \| \[0\.231, 0\.882\] \| \[0\.000, 0\.434\] \| yes \|$/m);
  assert.doesNotMatch(section, /skill-fired/);
  assert.equal(text.indexOf('## With and without') > text.lastIndexOf('## Arm head'), true);
});

test('an invoke twin with a single run still takes its without side from its natural suite', () => {
  const doing = suiteOf('doing-y', 'plugin-eval', 'with-without', 'doing-y-invoke');
  const twin = suiteOf('doing-y-invoke', 'plugin-eval', 'none');
  const { setDir, plan } = sideRunSet('single-twin', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-y-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
    { arm: 'head', ref: sha, model: sonnet, suite: twin, caseName: 'doing-y-invoke-01', with: [['wrote-test', true]] },
  ]);

  assert.deepEqual(aggregate(setDir, plan, { allowStub: false, record: [] }).withWithout.verdicts, [
    { suite: 'doing-y', arm: 'head', verdict: 'does not discriminate' },
    { suite: 'doing-y-invoke', arm: 'head', verdict: 'does not discriminate' },
  ]);
});

test('a slim suite takes its without side from the cell without a ref', () => {
  const apply = suiteOf('apply-x', 'slim', 'none');
  const { setDir, plan } = sideRunSet('slim-sides', [
    ...times(5, () => ({
      arm: 'head',
      ref: sha,
      model: opus,
      suite: apply,
      caseName: 'apply-x-01',
      with: [
        ['skill-fired', true],
        ['ran-tests', true],
      ],
    })),
    ...times(5, () => ({
      arm: 'no-plugin',
      ref: null,
      model: opus,
      suite: apply,
      caseName: 'apply-x-01',
      with: [
        ['skill-fired', false],
        ['ran-tests', true],
      ],
    })),
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.withWithout.verdicts, [{ suite: 'apply-x', arm: 'head', verdict: 'does not discriminate' }]);
  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.model, row.grader, row.with.passed, row.without.passed, row.delta]),
    [['apply-x', opus, 'ran-tests', 5, 5, 0]],
  );
});

test('two plugin arms on one suite are compared with the without side apart, never pooled', () => {
  const apply = suiteOf('apply-y', 'slim', 'none');
  const arm = (name: string, ref: string | null, passed: boolean): SideRun[] =>
    times(5, () => ({ arm: name, ref, model: opus, suite: apply, caseName: 'apply-y-01', with: [['ran-tests', passed]] }));
  const { setDir, plan } = sideRunSet('two-arms', [...arm('head', sha, true), ...arm('base', '2'.repeat(40), false), ...arm('no-plugin', null, false)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.withWithout.verdicts, [
    { suite: 'apply-y', arm: 'head', verdict: 'discriminates' },
    { suite: 'apply-y', arm: 'base', verdict: 'does not discriminate' },
  ]);
  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.arm, row.grader, row.with.passed, row.with.total, row.without.passed, row.without.total]),
    [
      ['apply-y', 'head', 'ran-tests', 5, 5, 0, 5],
      ['apply-y', 'base', 'ran-tests', 0, 5, 0, 5],
    ],
  );
});

test('a Skill grader leaves the with-without table only in its own case, not as a same-named grader of another case', () => {
  const apply = suiteOf('apply-q', 'slim', 'none');
  const trigger = suiteOf('trigger-q', 'plugin-eval', 'none');
  const bash = { checked: '---\ntype: tool_used\ntool: Bash\n---\n' };
  const skill = { checked: '---\ntype: tool_used\ntool: Skill\n---\n' };
  const { setDir, plan } = sideRunSet('skill-per-case', [
    ...times(5, () => ({ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-q-01', with: [['checked', true]], graders: bash })),
    ...times(5, () => ({ arm: 'no-plugin', ref: null, model: opus, suite: apply, caseName: 'apply-q-01', with: [['checked', false]], graders: bash })),
    ...times(2, () => ({ arm: 'head', ref: sha, model: opus, suite: trigger, caseName: 'trigger-q-01', with: [['checked', true]], graders: skill })),
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.arm, row.grader, row.with.passed, row.without.passed]),
    [['apply-q', 'head', 'checked', 5, 0]],
  );
});

test('a grader that names Skill among several tools leaves the with-without table too', () => {
  const apply = suiteOf('apply-r', 'slim', 'none');
  const graders = { 'loaded-or-read': "---\ntype: tool_used\ntool: 'Read|Skill'\n---\n" };
  const arm = (name: string, ref: string | null, passed: boolean): SideRun[] =>
    times(5, () => ({
      arm: name,
      ref,
      model: opus,
      suite: apply,
      caseName: 'apply-r-01',
      with: [
        ['loaded-or-read', passed],
        ['ran-tests', true],
      ],
      graders,
    }));
  const { setDir, plan } = sideRunSet('skill-among-tools', [...arm('head', sha, true), ...arm('no-plugin', null, false)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.grader]),
    [['apply-r', 'ran-tests']],
  );
});

test('the Skill graders come from the cases tree the results record, not from the working tree', () => {
  const repo = `${root}/tree-repo`;
  const graders = `${repo}/evals/tddux-apply/apply-s/apply-s-01/graders`;
  mkdirSync(graders, { recursive: true });
  writeFileSync(`${graders}/checked.md`, '---\ntype: tool_used\ntool: Skill\n---\n');
  git(repo, ['init', '-q']);
  git(repo, ['add', '.']);
  const casesTree = `none+${git(repo, ['write-tree', '--prefix=evals/tddux-apply/'])}`;
  const apply = { ...suiteOf('apply-s', 'slim', 'none'), dir: `${repo}/evals/tddux-apply/apply-s` };
  const arm = (name: string, ref: string | null, passed: boolean): SideRun[] =>
    times(5, () => ({
      arm: name,
      ref,
      model: opus,
      suite: apply,
      caseName: 'apply-s-01',
      with: [
        ['checked', passed],
        ['ran-tests', true],
      ],
      graders: { checked: '---\ntype: tool_used\ntool: Bash\n---\n' },
      casesTree,
    }));
  const { setDir, plan } = sideRunSet('recorded-tree', [...arm('head', sha, true), ...arm('no-plugin', null, false)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.grader]),
    [['apply-s', 'ran-tests']],
  );
});

test('a with-without suite in two plugin arms compares each arm with the without arm of its own runs', () => {
  const doing = suiteOf('doing-z', 'plugin-eval', 'with-without');
  const arm = (name: string, ref: string, without: boolean): SideRun[] =>
    times(5, () => ({ arm: name, ref, model: opus, suite: doing, caseName: 'doing-z-01', with: [['wrote-test', true]], without: [['wrote-test', without]] }));
  const { setDir, plan } = sideRunSet('two-ablated-arms', [...arm('head', sha, false), ...arm('base', '2'.repeat(40), true)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.arm, row.with.passed, row.without.passed, row.without.total, row.overlap]),
    [
      ['head', 5, 0, 5, false],
      ['base', 5, 5, 5, true],
    ],
  );
});

test('aggregate refuses stub results without allowStub', () => {
  const stubbed = runSet('stubbed', [{ model: sonnet, caseName: 'trigger-x-01', verdicts: [], binary: 'W:/tools/evals/stubs.ts' }]);
  assert.throws(() => aggregate(stubbed.setDir, stubbed.plan, { allowStub: false, record: [] }), /dry-run stub/);
  assert.equal(aggregate(stubbed.setDir, stubbed.plan, { allowStub: true, record: [] }).rows.length, 1);
});

// A cases tree covers every suite, so a reworded case gives every later run a new tree; only the case's own files and
// its suite's suite.json, which sets the CLI's --ablation and --scaffold, decide.
test('aggregate refuses a case whose runs saw two versions of it or of its suite.json, and accepts runs of an unchanged case under two cases trees', () => {
  const repo = `${root}/two-trees-repo`;
  const suiteDir = `${repo}/evals/tddux/trigger-x`;
  const writeCase = (caseName: string, prompt: string): void => {
    mkdirSync(`${suiteDir}/${caseName}`, { recursive: true });
    writeFileSync(`${suiteDir}/${caseName}/prompt.md`, prompt);
  };
  const treeNow = (): string => {
    git(repo, ['add', '.']);

    return `${git(repo, ['write-tree', '--prefix=evals/tddux/'])}+none`;
  };
  writeCase('trigger-x-01', 'unchanged\n');
  writeCase('trigger-x-02', 'first wording\n');
  writeFileSync(`${suiteDir}/suite.json`, '{ "backend": "plugin-eval", "ablation": "none" }\n');
  git(repo, ['init', '-q']);
  const before = treeNow();
  writeCase('trigger-x-02', 'second wording\n');
  const after = treeNow();
  writeFileSync(`${suiteDir}/suite.json`, '{ "backend": "plugin-eval", "ablation": "with-without" }\n');
  const ablated = treeNow();
  const spec = (caseName: string, casesTree: string): RunSpec => ({ model: sonnet, caseName, verdicts: [], casesTree, repo });

  const unchanged = runSet('two-trees-unchanged', [spec('trigger-x-01', before), spec('trigger-x-01', after), spec('trigger-x-02', after)]);
  assert.equal(aggregate(unchanged.setDir, unchanged.plan, { allowStub: false, record: [] }).rows.length, 3);

  const reworded = runSet('two-trees-reworded', [spec('trigger-x-01', before), spec('trigger-x-02', before), spec('trigger-x-02', after)]);
  assert.throws(
    () => aggregate(reworded.setDir, reworded.plan, { allowStub: false, record: [] }),
    /arm head case trigger-x\/trigger-x-02 has results from 2 versions of the case; rerun the stale runs/,
  );

  const suiteChanged = runSet('two-trees-suite-changed', [spec('trigger-x-01', after), spec('trigger-x-01', ablated)]);
  assert.throws(
    () => aggregate(suiteChanged.setDir, suiteChanged.plan, { allowStub: false, record: [] }),
    /arm head case trigger-x\/trigger-x-01 has results from 2 versions of the case; rerun the stale runs/,
  );
});

// Ten results, so directory order (hash order on ext4) all but never matches the sorted order by chance, and one run
// number has two digits.
test('aggregate refuses the recorded results its plan leaves out and names them in order, but not a died run, a set-aside run or a file beside a result', () => {
  const outsideRuns = Array.from({ length: 10 }, () => true);
  const { setDir, plan } = runSet('outside-plan', [...runs(sonnet, 'trigger-x-01', [true]), ...runs(sonnet, 'trigger-x-02', outsideRuns)]);
  const died = `${setDir}/head/${sonnet}/trigger-x-03/run-1`;
  mkdirSync(`${died}/raw`, { recursive: true });
  writeFileSync(`${died}/started.json`, '{}');
  writeFileSync(`${died}/raw/result.json`, '{}');
  writeFileSync(`${died}/result.json.tmp`, '{}');
  mkdirSync(`${setDir}/head/${sonnet}/trigger-x-03/raw`, { recursive: true });
  writeFileSync(`${setDir}/head/${sonnet}/trigger-x-03/raw/result.json`, '{}');
  mkdirSync(`${setDir}/set-aside-1/head/${sonnet}/trigger-x-03/run-1`, { recursive: true });
  writeFileSync(`${setDir}/set-aside-1/head/${sonnet}/trigger-x-03/run-1/result.json`, '{}');
  const planned = plan.filter(({ caseInfo }) => caseInfo.name === 'trigger-x-01');
  const resultOf = (k: number): string => `head/${sonnet}/trigger-x-02/run-${String(k)}/result.json`;
  const refusal = (names: readonly string[]): string =>
    `recorded results the plan no longer names, since the cases' tags or names, or the run set's cells, models, run counts or recheck.json changed after they ran: ${names.join(', ')}; aggregating would leave them out of every figure`;

  assert.throws(() => aggregate(setDir, planned, { allowStub: false, record: [] }), {
    message: refusal(outsideRuns.map((_, index) => resultOf(index + 1)).toSorted()),
  });
  assert.throws(() => aggregate(setDir, plan.slice(0, -1), { allowStub: false, record: [] }), { message: refusal([resultOf(10)]) });
  assert.equal(aggregate(setDir, plan, { allowStub: false, record: [] }).rows.length, 11);
});

test('a stub binary named with backslashes is refused too', () => {
  const stubbed = runSet('stubbed-windows', [{ model: sonnet, caseName: 'trigger-x-01', verdicts: [], binary: 'W:\\tools\\evals\\stubs.ts' }]);

  assert.throws(() => aggregate(stubbed.setDir, stubbed.plan, { allowStub: false, record: [] }), /dry-run stub/);
});

const validResult = {
  schemaVersion: 1,
  backend: 'slim',
  runSet: 'set',
  arm: 'head',
  ref: null,
  pluginTree: null,
  casesTree: 'none+none',
  suite: 'trigger-x',
  case: 'trigger-x-01',
  k: 1,
  requestedModel: sonnet,
  initModel: sonnet,
  modelsUsed: [sonnet],
  claudeCodeVersion: null,
  binary: 'W:/bin/claude.exe',
  startedAt: '',
  seconds: 10,
  turns: 1,
  costUsd: 0.1,
  judgeCostUsd: 0.02,
  tokens: { input: 0, output: 0, cacheRead: 0, cacheCreation: 0 },
  maxTurns: false,
  graded: true,
  arms: {
    with: [
      { name: 'a', passed: true, scored: false },
      { name: 'b', passed: false },
    ],
    without: [{ name: 'a', passed: false, scored: true }],
  },
};

let factsFiles = 0;

function factsFile(value: unknown): string {
  factsFiles += 1;
  const file = `${root}/facts/result-${String(factsFiles)}.json`;
  mkdirSync(`${root}/facts`, { recursive: true });
  writeFileSync(file, JSON.stringify(value));

  return file;
}

test('readResultFacts reads every fact, a verdict without scored as scored', () => {
  assert.deepEqual(readResultFacts(factsFile(validResult)), {
    binary: 'W:/bin/claude.exe',
    casesTree: 'none+none',
    modelsUsed: [sonnet],
    costUsd: 0.1,
    judgeCostUsd: 0.02,
    seconds: 10,
    with: [
      { name: 'a', passed: true, scored: false },
      { name: 'b', passed: false, scored: true },
    ],
    without: [{ name: 'a', passed: false, scored: true }],
  });
});

muirTestEach([
  ['null', null, 'Invalid input: expected object, received null'],
  ['schema version 2', { ...validResult, schemaVersion: 2 }, 'schemaVersion Invalid input: expected 1'],
  ['a numeric cases tree', { ...validResult, casesTree: 5 }, 'casesTree Invalid input: expected string, received number'],
  ['a without side that is no list', { ...validResult, arms: { ...validResult.arms, without: 'x' } }, 'arms.without Invalid input: expected array, received string'],
  ['a null verdict', { ...validResult, arms: { ...validResult.arms, with: [null] } }, 'arms.with.0 Invalid input: expected object, received null'],
  ['a verdict whose name is no string', { ...validResult, arms: { ...validResult.arms, with: [{ name: 1, passed: true }] } }, 'arms.with.0.name Invalid input: expected string, received number'],
  ['a verdict whose passed is no boolean', { ...validResult, arms: { ...validResult.arms, with: [{ name: 'a', passed: 'yes' }] } }, 'arms.with.0.passed Invalid input: expected boolean, received string'],
  ['a verdict whose scored is no boolean', { ...validResult, arms: { ...validResult.arms, with: [{ name: 'a', passed: true, scored: 'yes' }] } }, 'arms.with.0.scored Invalid input: expected boolean, received string'],
])('readResultFacts refuses %s, naming the field', (_label, value, message) => {
  const file = factsFile(value);

  assert.throws(() => readResultFacts(file), { message: `${file}: ${message}` });
});

test('recheckCases holds Sonnet at half as passing, Opus at half as not failing, every verdict to a run, and lists only Opus', () => {
  const { setDir, plan } = runSet('recheck-edges', [
    ...runs(sonnet, 'trigger-x-05', [true, false]),
    ...runs(opus, 'trigger-x-05', [false, false]),
    ...runs(sonnet, 'trigger-x-06', [true]),
    ...runs(opus, 'trigger-x-06', [true, false]),
    ...runs(sonnet, 'trigger-x-07', [true]),
    ...runs('claude-haiku-5-5', 'trigger-x-07', [false]),
    ...runs(sonnet, 'trigger-x-08', [true]),
    ...Array.from({ length: 2 }, (): RunSpec => ({
      model: opus,
      caseName: 'trigger-x-08',
      verdicts: [
        ['skill-fired', true],
        ['wrote-test', false],
      ],
    })),
  ]);

  assert.deepEqual(recheckCases(aggregate(setDir, plan, { allowStub: false, record: [] })), {
    [`head/${opus}/trigger-x-05`]: 5,
    [`head/${opus}/trigger-x-08`]: 5,
  });
});

function recordOf(unit: RecordedCell['unit'], passed: number, total: number, fields: Partial<RecordedCell> = {}): RecordedCell {
  return { label: unit, cell: 'head', model: sonnet, suite: 'trigger-x', grader: 'skill-fired', unit, passed, total, ...fields };
}

test('a recorded cell counts only the runs that carry its grader, by that grader verdict', () => {
  const { setDir, plan } = runSet('record-grader', [
    {
      model: sonnet,
      caseName: 'trigger-x-01',
      verdicts: [
        ['wrote-test', false],
        ['skill-fired', true],
      ],
    },
    { model: sonnet, caseName: 'trigger-x-01', verdicts: [['wrote-test', true]] },
  ]);
  const [comparison] = aggregate(setDir, plan, { allowStub: false, record: [recordOf('run', 1, 1)] }).comparisons;

  assert.deepEqual(comparison?.reproduced, { passed: 1, total: 1 });
});

test('a case counts as fired from half its runs and as quiet above half; a share above the interval or nothing reproduced reads outside', () => {
  const { setDir, plan } = runSet('record-units', [
    ...runs(sonnet, 'trigger-x-01', [true, false, false]),
    ...runs(sonnet, 'trigger-x-02', [true, false]),
    ...runs(sonnet, 'trigger-x-03', [true]),
  ]);
  const summary = aggregate(setDir, plan, {
    allowStub: false,
    record: [recordOf('case-fired', 2, 3), recordOf('case-quiet', 1, 3), recordOf('run', 0, 10), recordOf('run', 0, 10, { model: opus })],
  });

  assert.deepEqual(
    summary.comparisons.map(({ reproduced, inside }) => [reproduced.passed, reproduced.total, inside]),
    [
      [2, 3, true],
      [1, 3, true],
      [3, 6, false],
      [0, 0, false],
    ],
  );
});

test('a recorded cell compares only the runs of its arm, model and suite', () => {
  const trigger = suiteOf('trigger-c', 'plugin-eval', 'none');
  const other = suiteOf('trigger-d', 'plugin-eval', 'none');
  const run = (arm: string, model: string, suite: Suite, passed: boolean): SideRun => ({
    arm,
    ref: sha,
    model,
    suite,
    caseName: `${suite.name}-01`,
    with: [['skill-fired', passed]],
  });
  const { setDir, plan } = sideRunSet('record-filter', [
    run('head', sonnet, trigger, true),
    run('head', sonnet, trigger, true),
    run('base', sonnet, trigger, false),
    run('head', opus, trigger, false),
    run('head', sonnet, other, false),
  ]);
  const [comparison] = aggregate(setDir, plan, { allowStub: false, record: [recordOf('run', 2, 2, { suite: 'trigger-c' })] }).comparisons;

  assert.deepEqual(comparison?.reproduced, { passed: 2, total: 2 });
});

test('each arm lists its ref, its models with their runs and sorted models used, its cost and time, and its grader counts by side', () => {
  const doing = { ...suiteOf('doing-c', 'plugin-eval', 'with-without'), dir: `${root}/evals/tddux/doing-c` };
  const base = { arm: 'head', ref: sha, suite: doing, caseName: 'doing-c-01', casesTree: 'none+none' };
  const { setDir, plan } = sideRunSet('cells', [
    {
      ...base,
      model: sonnet,
      used: [sonnet, 'claude-haiku-5-5'],
      with: [
        ['wrote-test', true],
        ['ran-tests', false],
      ],
      without: [['wrote-test', false]],
    },
    { ...base, model: opus, with: [['wrote-test', false]], without: [['wrote-test', true]] },
    { ...base, arm: 'base', ref: '2'.repeat(40), model: sonnet, with: [['wrote-test', true]], casesTree: `none+${'a'.repeat(40)}` },
  ]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });
  const count = (arm: string, side: 'with' | 'without', model: string, grader: string, passed: number): GraderCount => ({
    arm,
    suite: 'doing-c',
    side,
    model,
    grader,
    passed,
    total: 1,
  });

  assert.deepEqual(summary.cells, [
    {
      arm: 'head',
      ref: sha,
      models: [
        { model: sonnet, runs: 1, used: ['claude-haiku-5-5', sonnet] },
        { model: opus, runs: 1, used: [opus] },
      ],
      costUsd: 0.2,
      seconds: 20,
    },
    { arm: 'base', ref: '2'.repeat(40), models: [{ model: sonnet, runs: 1, used: [sonnet] }], costUsd: 0.1, seconds: 10 },
  ]);
  assert.deepEqual(summary.counts, [
    count('head', 'with', sonnet, 'wrote-test', 1),
    count('head', 'with', sonnet, 'ran-tests', 0),
    count('head', 'without', sonnet, 'wrote-test', 0),
    count('head', 'with', opus, 'wrote-test', 0),
    count('head', 'without', opus, 'wrote-test', 1),
    count('base', 'with', sonnet, 'wrote-test', 1),
  ]);
});

test('one grader apart and one overlapping make an arm discriminate; intervals overlap when either side lies inside the other or they cross', () => {
  const apply = suiteOf('apply-o', 'slim', 'none');
  const arm = (name: string, ref: string | null, ranTests: number, wroteTest: boolean): SideRun[] =>
    times(5, (index) => ({
      arm: name,
      ref,
      model: opus,
      suite: apply,
      caseName: 'apply-o-01',
      with: [
        ['ran-tests', index < ranTests],
        ['wrote-test', wroteTest],
      ],
    }));
  const { setDir, plan } = sideRunSet('overlap', [...arm('head', sha, 1, false), ...arm('no-plugin', null, 3, true)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.withWithout.verdicts, [{ suite: 'apply-o', arm: 'head', verdict: 'discriminates' }]);
  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.grader, row.overlap]),
    [
      ['ran-tests', true],
      ['wrote-test', false],
    ],
  );
});

test('a Skill grader read for one case is not taken for another case of the same grader name', () => {
  const bash = { checked: '---\ntype: tool_used\ntool: Bash\n---\n' };
  const skill = { checked: '---\ntype: tool_used\ntool: Skill\n---\n' };
  const arms = (suite: Suite, graders: Readonly<Record<string, string>>): SideRun[] => [
    ...times(5, () => ({ arm: 'head', ref: sha, model: opus, suite, caseName: `${suite.name}-01`, with: [['checked', true]], graders })),
    ...times(5, () => ({ arm: 'no-plugin', ref: null, model: opus, suite, caseName: `${suite.name}-01`, with: [['checked', false]], graders })),
  ];
  const { setDir, plan } = sideRunSet('skill-cache', [...arms(suiteOf('apply-b', 'slim', 'none'), bash), ...arms(suiteOf('apply-a', 'slim', 'none'), skill)]);
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(
    summary.withWithout.rows.map((row) => [row.suite, row.grader]),
    [['apply-b', 'checked']],
  );
});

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
      '| trigger-x | head | with | claude-sonnet-5-5 | 1/1 | 1/1 |',
      '',
      '## Substance graders',
      '',
      '| Suite | Graders |',
      '|---|---|',
      '| trigger-x | none |',
      '',
      '## Undo hashes',
      '',
      'None: no run ended without a GREEN line and with a post-session record.',
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 0 runs, $0.00.',
      '',
      '## Arm head',
      '',
      `- Ref: ${'0'.repeat(40)}`,
      '- claude-sonnet-5-5: 1 runs; models that ran (CLI output): claude-sonnet-5-5',
      '- Cost (agent plus judge): $0.12',
      '- Wall clock (summed): 10 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | with | claude-sonnet-5-5 | skill-fired | 1/1 |',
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
    undos: [{ suite: 'trigger-x', caseName: 'trigger-x-01', arm: 'head', model: sonnet, k: 2, verdict: 'mismatch', changed: ['app/a.ts'] }],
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
      '| trigger-x | head | with | claude-sonnet-5-5 | 2/2 | 1/2 |',
      '| trigger-x | head | without | claude-sonnet-5-5 | 1/2 | 0/2 |',
      '',
      '## All graders',
      '',
      '| Suite | Arm | Side | Model | Pass@k | Pass^k |',
      '|---|---|---|---|---|---|',
      '| trigger-x | head | with | claude-sonnet-5-5 | 1/2 | 0/2 |',
      '',
      '## Substance graders',
      '',
      '| Suite | Graders |',
      '|---|---|',
      '| trigger-x | edited-production |',
      '',
      '## Undo hashes',
      '',
      '| Suite | Case | Arm | Model | Run | Hashes | Changed or added |',
      '|---|---|---|---|---|---|---|',
      '| trigger-x | trigger-x-01 | head | claude-sonnet-5-5 | 2 | mismatch | app/a.ts |',
      '',
      '## Spend',
      '',
      'Every run folder below the run set, set-aside runs included, from its own usage record: 3 runs, $0.60.',
      '',
      '| Model | Runs | USD |',
      '|---|---|---|',
      '| claude-sonnet-5-5 | 3 | $0.60 |',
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
      '- claude-sonnet-5-5: 2 runs; models that ran (CLI output): claude-haiku-5-5, claude-sonnet-5-5',
      '- Cost (agent plus judge): $0.50',
      '- Wall clock (summed): 11 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | with | claude-sonnet-5-5 | skill-fired | 1/2 |',
      '',
      '## Arm no-plugin',
      '',
      '- Ref: none (no plugin)',
      '- claude-opus-5-5: 1 runs; models that ran (CLI output): none',
      '- Cost (agent plus judge): $0.00',
      '- Wall clock (summed): 4 s',
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      '| trigger-x | without | claude-opus-5-5 | skill-fired | 0/1 |',
      '',
      '## With and without',
      '',
      '| Suite | Arm | Verdict |',
      '|---|---|---|',
      '| trigger-x | head | discriminates |',
      '',
      '| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |',
      '|---|---|---|---|---|---|---|---|---|---|',
      '| trigger-x | head | claude-sonnet-5-5 | skill-fired | 1/2 | 0/1 | 0.50 | [0.250, 0.750] | [0.000, 0.500] | yes |',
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

// The text between a heading and the next one.
function section(text: string, heading: string): string {
  const start = text.indexOf(`\n${heading}\n`);
  const end = text.indexOf('\n## ', start + 1);

  return start === -1 ? '' : text.slice(start, end === -1 ? undefined : end);
}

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
  assert.match(headline, /^\| apply-h \| head \| with \| claude-opus-5-5 \| 1\/1 \| 0\/1 \|$/m);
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
  assert.match(section(text, '## All graders'), /^\| doing-a \| head \| with \| claude-sonnet-5-5 \| 1\/1 \| 0\/1 \|$/m);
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

test('the Undo hashes section lists each slim run with a post-session record and no GREEN line as match or mismatch', () => {
  const apply = suiteOf('apply-u', 'slim', 'none');
  const run: SideRun = { arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-u-01', with: [['ran-tests', true]] };
  const { setDir, plan } = sideRunSet('undo-hashes', [run, run, run, run]);
  const [undone, changed, green, unrecorded] = plan.map(({ runDir }) => runDir);
  const same = postRecord([['test/a.spec.ts', 'aa', 'aa'], ['app/a.ts', 'bb', 'bb']], []);
  writeRaw(String(undone), 'result.json', slimOut('I put the change back; the test stays red.', 0));
  writeRaw(String(undone), 'post.json', same);
  writeRaw(String(changed), 'result.json', slimOut('Undone.', 0));
  writeRaw(String(changed), 'post.json', postRecord([['test/a.spec.ts', 'aa', 'aa'], ['app/a.ts', 'bb', 'cc'], ['app/b.ts', 'dd', null]], ['app/c.ts']));
  writeRaw(String(green), 'result.json', slimOut('GREEN: constant -> variable -- 4 passed', 0));
  writeRaw(String(green), 'post.json', postRecord([['app/a.ts', 'bb', 'cc']], []));
  writeRaw(String(unrecorded), 'result.json', slimOut('Undone.', 0));
  const summary = aggregate(setDir, plan, { allowStub: false, record: [] });

  assert.deepEqual(summary.undos, [
    { suite: 'apply-u', caseName: 'apply-u-01', arm: 'head', model: opus, k: 1, verdict: 'match', changed: [] },
    { suite: 'apply-u', caseName: 'apply-u-01', arm: 'head', model: opus, k: 2, verdict: 'mismatch', changed: ['app/a.ts', 'app/b.ts', 'app/c.ts'] },
  ]);
  assert.equal(
    section(renderResults(summary), '## Undo hashes'),
    [
      '',
      '## Undo hashes',
      '',
      '| Suite | Case | Arm | Model | Run | Hashes | Changed or added |',
      '|---|---|---|---|---|---|---|',
      '| apply-u | apply-u-01 | head | claude-opus-5-5 | 1 | match | none |',
      '| apply-u | apply-u-01 | head | claude-opus-5-5 | 2 | mismatch | app/a.ts, app/b.ts, app/c.ts |',
      '',
    ].join('\n'),
  );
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
      '| claude-opus-5-5 | 3 | $0.55 |',
      '| claude-sonnet-5-5 | 1 | $0.35 |',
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
      '| claude-sonnet-5-5 | 2 | $0.00 |',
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

test('the Undo hashes section reads the reply of the latest --out file, so a resumed run that ends on a GREEN line is no undo', () => {
  const apply = suiteOf('apply-r', 'slim', 'none');
  const { setDir, plan } = sideRunSet('undo-resumed', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-r-01', with: [['ran-tests', true]] }]);
  const [resumed] = plan.map(({ runDir }) => runDir);
  writeRaw(String(resumed), 'result.json', slimOut('Stopped before the test passed.', 0));
  writeRaw(String(resumed), 'result-resume-1.json', slimOut('GREEN: constant -> variable -- 4 passed', 0));
  writeRaw(String(resumed), 'post.json', postRecord([['app/a.ts', 'bb', 'cc']], []));

  assert.deepEqual(aggregate(setDir, plan, { allowStub: false, record: [] }).undos, []);
});

test('the Undo hashes section counts only a GREEN line at the start of a line, so a reply quoting one mid-sentence is still an undo', () => {
  const apply = suiteOf('apply-q', 'slim', 'none');
  const { setDir, plan } = sideRunSet('undo-quoted', [{ arm: 'head', ref: sha, model: opus, suite: apply, caseName: 'apply-q-01', with: [['ran-tests', true]] }]);
  const [quoted] = plan.map(({ runDir }) => runDir);
  writeRaw(String(quoted), 'result.json', slimOut('I undid it, so there is no GREEN: constant -> variable -- 4 passed line.', 0));
  writeRaw(String(quoted), 'post.json', postRecord([['app/a.ts', 'bb', 'bb']], []));

  assert.deepEqual(
    aggregate(setDir, plan, { allowStub: false, record: [] }).undos.map(({ k, verdict }) => [k, verdict]),
    [[1, 'match']],
  );
});

test('the Undo hashes section skips a run without a post-session record before it reads the run reply, so a raw/result.json that is no JSON is never parsed', () => {
  const doing = suiteOf('doing-u', 'plugin-eval', 'with-without');
  const { setDir, plan } = sideRunSet('undo-no-post', [
    { arm: 'head', ref: sha, model: sonnet, suite: doing, caseName: 'doing-u-01', with: [['wrote-test', true]], without: [['wrote-test', false]] },
  ]);
  const [run] = plan.map(({ runDir }) => runDir);
  mkdirSync(`${String(run)}/raw`, { recursive: true });
  writeFileSync(`${String(run)}/raw/result.json`, 'not json\n');
  writeRaw(String(run), 'plugin-eval.json', { schemaVersion: 1, cases: [] });

  assert.deepEqual(aggregate(setDir, plan, { allowStub: false, record: [] }).undos, []);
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
    ['', '## All graders', '', '| Suite | Arm | Side | Model | Pass@k | Pass^k |', '|---|---|---|---|---|---|', '| trigger-x | head | with | claude-sonnet-5-5 | 1/1 | 0/1 |', '', listed, ''].join('\n'),
  );
  assert.match(section(text, '## Substance-only (headline)'), new RegExp(`^${listed.replaceAll(/[.()^$]/g, '\\$&')}$`, 'm'));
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
