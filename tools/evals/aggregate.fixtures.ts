// Run sets, suites and results that aggregate.test.ts and aggregate-spend.test.ts build their cases from.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';

import { type Suite } from './cases.ts';
import { opus, sonnet } from './models.ts';
import { writeResult, type GraderVerdict, type PlannedRun, type RecordedCell } from './run-set.ts';

export { opus, sonnet };

export const root = mkdtempSync(join(tmpdir(), 'tddux-evals-aggregate-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

export interface RunSpec {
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
export function runSet(name: string, specs: readonly RunSpec[]): { setDir: string; plan: PlannedRun[] } {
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
      recheck: false,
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

export function runs(model: string, caseName: string, outcomes: readonly boolean[], tags: readonly string[] = []): RunSpec[] {
  return outcomes.map((passed) => ({ model, caseName, tags, verdicts: [['skill-fired', passed]] }));
}

export type Verdict = readonly [string, boolean] | readonly [string, boolean, boolean];

export interface SideRun {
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

export const graderText: Record<string, string> = {
  'skill-fired': '---\ntype: tool_used\ntool: Skill\n---\n',
  'wrote-test': '---\ntype: tool_used\ntool: Write\n---\n',
  'ran-tests': '---\ntype: tool_used\ntool: Bash\n---\n',
  quiet: "---\ntype: regex\npattern: '^'\n---\n",
};

export function suiteOf(name: string, backend: Suite['backend'], ablation: Suite['ablation'], invokeTwin: string | null = null): Suite {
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
export function sideRunSet(name: string, specs: readonly SideRun[]): { setDir: string; plan: PlannedRun[] } {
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
      recheck: false,
    };
  });

  return { setDir, plan };
}

export const sha = '1'.repeat(40);

export function times(count: number, make: (index: number) => SideRun): SideRun[] {
  return Array.from({ length: count }, (_, index) => make(index));
}

export function recordOf(unit: RecordedCell['unit'], passed: number, total: number, fields: Partial<RecordedCell> = {}): RecordedCell {
  return { label: unit, cell: 'head', model: sonnet, suite: 'trigger-x', grader: 'skill-fired', unit, passed, total, ...fields };
}

// The text between a heading and the next one.
export function section(text: string, heading: string): string {
  const start = text.indexOf(`\n${heading}\n`);
  const end = text.indexOf('\n## ', start + 1);

  return start === -1 ? '' : text.slice(start, end === -1 ? undefined : end);
}

