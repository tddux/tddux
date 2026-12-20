// Counts the graders' verdicts over a run set's result.json files and renders RESULTS.md, which names suites, cases,
// graders and numbers only, never a path. Repository-only; nothing here ships with the plugin.
import { existsSync, readdirSync } from 'node:fs';
import { basename, relative, sep } from 'node:path';
import { z } from 'zod';
import { readRecordedGraders, recordedCaseVersion, type GraderDef } from './grade.ts';
import { readJson } from './guards.ts';
import { postRecordSchema } from './post-session.ts';
import { startedPermissionMode } from './slim.ts';
import { outFiles, slimOutputSchema } from './trace.ts';
import { recheckRuns, resultPath, resultSchema, runResultPattern, type GraderVerdict, type PlannedRun, type RecordedCell } from './run-set.ts';

export interface ResultFacts {
  readonly binary: string;
  readonly casesTree: string | null;
  readonly modelsUsed: readonly string[];
  readonly costUsd: number;
  readonly judgeCostUsd: number;
  readonly seconds: number;
  readonly with: readonly GraderVerdict[];
  readonly without: readonly GraderVerdict[] | null;
}

export function readResultFacts(file: string): ResultFacts {
  const { binary, casesTree, modelsUsed, costUsd, judgeCostUsd, seconds, arms } = readJson(file, resultSchema);

  return { binary, casesTree, modelsUsed, costUsd, judgeCostUsd, seconds, with: arms.with, without: arms.without };
}

export interface RunRow {
  readonly run: PlannedRun;
  readonly facts: ResultFacts;
}

export interface GraderCount {
  readonly arm: string;
  readonly suite: string;
  readonly side: 'with' | 'without';
  readonly model: string;
  readonly grader: string;
  readonly passed: number;
  readonly total: number;
}

export interface CellModel {
  readonly model: string;
  readonly runs: number;
  readonly used: readonly string[];
}

export interface CellLine {
  readonly arm: string;
  readonly ref: string | null;
  readonly models: readonly CellModel[];
  readonly costUsd: number;
  readonly seconds: number;
}

export interface Comparison {
  readonly record: RecordedCell;
  readonly interval: readonly [number, number];
  readonly reproduced: { readonly passed: number; readonly total: number };
  readonly inside: boolean;
}

export interface SideCount {
  readonly passed: number;
  readonly total: number;
}

export interface WithWithoutRow {
  readonly suite: string;
  readonly arm: string;
  readonly model: string;
  readonly grader: string;
  readonly with: SideCount;
  readonly without: SideCount;
  readonly delta: number;
  readonly withInterval: readonly [number, number];
  readonly withoutInterval: readonly [number, number];
  readonly overlap: boolean;
}

export type Discrimination = 'discriminates' | 'does not discriminate' | 'no without arm';

export interface WithWithout {
  readonly verdicts: readonly { readonly suite: string; readonly arm: string; readonly verdict: Discrimination }[];
  readonly rows: readonly WithWithoutRow[];
}

export interface PassRate {
  readonly suite: string;
  readonly arm: string;
  readonly side: 'with' | 'without';
  readonly model: string;
  // substance: a run passes when every substance verdict of the side passed; all: when every verdict did.
  readonly scope: 'substance' | 'all';
  readonly cases: number;
  readonly passAtK: number;
  readonly passHatK: number;
}

// A slim run that ended without a GREEN line and recorded raw/post.json: match when every file's hash after the session
// equals its hash before and nothing was added.
export interface Undo {
  readonly suite: string;
  readonly caseName: string;
  readonly arm: string;
  readonly model: string;
  readonly k: number;
  readonly verdict: 'match' | 'mismatch';
  // The paths in the run folder whose hash changed, the session deleted or added, sorted.
  readonly changed: readonly string[];
}

export interface ModelSpend {
  readonly model: string;
  readonly runs: number;
  readonly usd: number;
}

// What every run folder below the run set cost, set-aside and refused runs included, read from each run's own usage
// record rather than from result.json, which a refused run never writes.
export interface Spend {
  readonly runs: number;
  readonly usd: number;
  readonly byModel: readonly ModelSpend[];
  // The run folders, below the run set and sorted, whose usage record could not be read; each counts at $0.
  readonly unread: readonly string[];
}

// A case of an arm and model with a planned run that has no result.json, as a run that settled failed leaves it.
export interface IncompleteCase {
  readonly arm: string;
  readonly model: string;
  readonly suite: string;
  readonly caseName: string;
  readonly results: number;
  readonly planned: number;
}

export interface Summary {
  readonly runSet: string;
  readonly planned: number;
  // Over the cases whose every planned run has a result, so a Pass^k is never over fewer than k runs.
  readonly passRates: readonly PassRate[];
  // The cases left out of passRates, in plan order.
  readonly incomplete: readonly IncompleteCase[];
  // Per suite, the grader names the substance scope counts, sorted.
  readonly substance: readonly { readonly suite: string; readonly graders: readonly string[] }[];
  readonly undos: readonly Undo[];
  readonly spend: Spend;
  readonly rows: readonly RunRow[];
  readonly cells: readonly CellLine[];
  readonly counts: readonly GraderCount[];
  readonly comparisons: readonly Comparison[];
  readonly withWithout: WithWithout;
}

export interface AggregateOptions {
  readonly allowStub: boolean;
  readonly record: readonly RecordedCell[];
}

// The 95% Wilson score interval of passed/total; [0, 1] when nothing ran. z is the exact 97.5% normal quantile: the
// rounded 1.96 moves some bounds in the third decimal (3/3 gives 0.438 instead of 0.439). At n/n and 0/n the end the
// rate sits on is exact: the general formula misses it by rounding (10/10 gives 0.9999999999999999), which would put
// an n/n reproduction outside its own n/n record.
export function wilson(passed: number, total: number, z = 1.959964): readonly [number, number] {
  if (total === 0) {
    return [0, 1];
  }

  const p = passed / total;
  const z2 = z * z;
  const centre = (p + z2 / (2 * total)) / (1 + z2 / total);
  const half = (z * Math.sqrt((p * (1 - p)) / total + z2 / (4 * total * total))) / (1 + z2 / total);

  if (passed === total) {
    return [centre - half, 1];
  }

  if (passed === 0) {
    return [0, centre + half];
  }

  // With 0 < passed < total both ends lie strictly inside [0, 1].
  return [centre - half, centre + half];
}

export interface PassCounts {
  readonly passAtK: number;
  readonly passHatK: number;
}

// Pass@k: the cases where some run passed. Pass^k: the cases where every run passed.
export function passCounts<T>(cases: readonly (readonly T[])[], passed: (run: T) => boolean): PassCounts {
  return {
    passAtK: cases.filter((runs) => runs.some(passed)).length,
    passHatK: cases.filter((runs) => runs.every(passed)).length,
  };
}

interface CaseRate {
  readonly key: string;
  readonly passed: number;
  readonly runs: number;
}

// Per arm, model and case: the runs whose `passes` verdict held.
function caseRates(rows: readonly RunRow[], passes: (row: RunRow) => boolean | null): CaseRate[] {
  const rates = new Map<string, CaseRate>();

  for (const row of rows) {
    const passed = passes(row);

    if (passed === null) {
      continue;
    }

    const key = `${row.run.arm}/${row.run.model}/${row.run.recorded.case}`;
    const before = rates.get(key) ?? { key, passed: 0, runs: 0 };
    rates.set(key, { key, passed: before.passed + (passed ? 1 : 0), runs: before.runs + 1 });
  }

  return [...rates.values()];
}

export const sonnet = 'claude-sonnet-5-5';
export const opus = 'claude-opus-5-5';

// A run passes when every verdict of its with side passed. A case that passes on Sonnet and fails on Opus with fewer
// than 5 Opus runs gets 5 Opus runs before it counts.
export function recheckCases(summary: Summary): Record<string, number> {
  const rates = caseRates(summary.rows, ({ facts }) => facts.with.every((verdict) => verdict.passed));
  const rateOf = (key: string): CaseRate | undefined => rates.find((rate) => rate.key === key);
  const listed = rates.flatMap(({ key, passed, runs }) => {
    const [arm, model, caseName] = key.split('/');
    const onSonnet = rateOf(`${String(arm)}/${sonnet}/${String(caseName)}`);

    return model === opus && passed / runs < 0.5 && runs < recheckRuns && onSonnet !== undefined && onSonnet.passed / onSonnet.runs >= 0.5
      ? [[key, recheckRuns] as const]
      : [];
  });

  return Object.fromEntries(listed);
}

// recheck.json only grows: a case once listed keeps its extra runs in the plan, so their results stay counted, and a
// count is never lowered. planRuns refuses a count above recheckRuns, so a hand-raised one stops the next run.
export function mergeRecheck(before: Readonly<Record<string, number>>, listed: Readonly<Record<string, number>>): Record<string, number> {
  const grown = Object.entries(listed).map(([key, runs]) => [key, Math.max(before[key] ?? runs, runs)] as const);

  return { ...before, ...Object.fromEntries(grown) };
}

function compare(rows: readonly RunRow[], record: RecordedCell): Comparison {
  const matching = rows.filter(
    ({ run }) =>
      run.arm === record.cell &&
      run.model === record.model &&
      run.recorded.suite === record.suite &&
      (record.tags ?? []).every((tag) => run.caseInfo.tags.includes(tag)),
  );
  const rates = caseRates(matching, ({ facts }) => facts.with.find((verdict) => verdict.name === record.grader)?.passed ?? null);
  const counted = (rate: CaseRate): boolean => {
    if (record.unit === 'case-fired') {
      return rate.passed / rate.runs >= 0.5;
    }

    return rate.passed / rate.runs > 0.5;
  };
  const reproduced =
    record.unit === 'run'
      ? { passed: rates.reduce((total, rate) => total + rate.passed, 0), total: rates.reduce((total, rate) => total + rate.runs, 0) }
      : { passed: rates.filter(counted).length, total: rates.length };
  const interval = wilson(record.passed, record.total);
  // Nothing reproduced gives NaN, which lies inside no interval.
  const share = reproduced.passed / reproduced.total;

  return { record, interval, reproduced, inside: share >= interval[0] && share <= interval[1] };
}

// A result made by a dry-run stub must never be recorded as a real one.
export function isStubBinary(binary: string): boolean {
  return basename(binary.replaceAll('\\', '/')) === 'stubs.ts';
}

function unique<T>(values: readonly T[]): T[] {
  return [...new Set(values)];
}

function cellLines(rows: readonly RunRow[]): CellLine[] {
  return unique(rows.map(({ run }) => run.arm)).map((arm) => {
    const inArm = rows.filter(({ run }) => run.arm === arm);

    return {
      arm,
      ref: inArm[0]?.run.ref ?? null,
      models: unique(inArm.map(({ run }) => run.model)).map((model) => {
        const ran = inArm.filter(({ run }) => run.model === model);

        return { model, runs: ran.length, used: unique(ran.flatMap(({ facts }) => facts.modelsUsed)).sort() };
      }),
      costUsd: inArm.reduce((total, { facts }) => total + facts.costUsd + facts.judgeCostUsd, 0),
      seconds: inArm.reduce((total, { facts }) => total + facts.seconds, 0),
    };
  });
}

function sidesOf(facts: ResultFacts): readonly { readonly side: 'with' | 'without'; readonly verdicts: readonly GraderVerdict[] }[] {
  return [{ side: 'with', verdicts: facts.with }, ...(facts.without === null ? [] : [{ side: 'without' as const, verdicts: facts.without }])];
}

function graderCounts(rows: readonly RunRow[]): GraderCount[] {
  const counts = new Map<string, GraderCount>();

  for (const { run, facts } of rows) {
    for (const { side, verdicts } of sidesOf(facts)) {
      for (const verdict of verdicts) {
        const key = JSON.stringify([run.arm, run.recorded.suite, side, run.model, verdict.name]);
        const before = counts.get(key) ?? {
          arm: run.arm,
          suite: run.recorded.suite,
          side,
          model: run.model,
          grader: verdict.name,
          passed: 0,
          total: 0,
        };
        counts.set(key, { ...before, passed: before.passed + (verdict.passed ? 1 : 0), total: before.total + 1 });
      }
    }
  }

  return [...counts.values()];
}

// The grader names a run's case counts as substance: the slim graders whose own frontmatter says substance: true, as
// the cases tree its result records holds them, or the list of a plugin-eval suite's suite.json, since the CLI's
// graders carry no such key.
export function substanceNames(run: PlannedRun, defs: readonly GraderDef[]): ReadonlySet<string> {
  return new Set(run.suite.backend === 'slim' ? defs.filter(({ substance }) => substance).map(({ name }) => name) : run.suite.substance);
}

interface RateGroup {
  readonly suite: string;
  readonly arm: string;
  readonly side: 'with' | 'without';
  readonly model: string;
  // Per case, whether each run's counted verdicts all passed.
  readonly cases: Map<string, boolean[]>;
}

// Per suite, arm, side and model: Pass@k and Pass^k over the cases, a run passing when every scored verdict `counted`
// keeps passed. A run of a side with no counted verdict is left out, so a case with none is no case of the row.
function passRates(rows: readonly RunRow[], scope: PassRate['scope'], counted: (row: RunRow) => (name: string) => boolean): PassRate[] {
  const groups = new Map<string, RateGroup>();

  for (const row of rows) {
    const { run, facts } = row;
    const isCounted = counted(row);

    for (const { side, verdicts } of sidesOf(facts)) {
      const scoped = verdicts.filter(({ name, scored }) => scored && isCounted(name));

      if (scoped.length === 0) {
        continue;
      }

      const key = JSON.stringify([run.recorded.suite, run.arm, side, run.model]);
      const group = groups.get(key) ?? { suite: run.recorded.suite, arm: run.arm, side, model: run.model, cases: new Map<string, boolean[]>() };
      groups.set(key, group);
      group.cases.set(run.recorded.case, [...(group.cases.get(run.recorded.case) ?? []), scoped.every(({ passed }) => passed)]);
    }
  }

  return [...groups.values()].map(({ cases, ...fields }) => ({
    ...fields,
    scope,
    cases: cases.size,
    ...passCounts([...cases.values()], (passed) => passed),
  }));
}

const caseKey = (run: PlannedRun): string => JSON.stringify([run.arm, run.model, run.recorded.suite, run.recorded.case]);

// The cases with a planned run that has no result yet, and their caseKey keys, which the pass rates leave out.
function incompleteCases(plan: readonly PlannedRun[], rows: readonly RunRow[]): { incomplete: IncompleteCase[]; leftOut: ReadonlySet<string> } {
  const resulted = new Set(rows.map(({ run }) => run.runDir));
  const open = [...Map.groupBy(plan, caseKey).entries()].filter(([, planned]) => planned.some(({ runDir }) => !resulted.has(runDir)));
  const incomplete = open.flatMap(([, planned]): IncompleteCase[] => {
    const [run] = planned;
    const results = planned.filter(({ runDir }) => resulted.has(runDir)).length;

    return run === undefined ? [] : [{ arm: run.arm, model: run.model, suite: run.recorded.suite, caseName: run.recorded.case, results, planned: planned.length }];
  });

  return { incomplete, leftOut: new Set(open.map(([key]) => key)) };
}

interface SideEntry {
  readonly model: string;
  readonly verdicts: readonly GraderVerdict[];
  // The run's case's Skill graders, whose verdicts stay out of the table.
  readonly excluded: ReadonlySet<string>;
}

// Per model and grader, the scored verdicts that passed.
function tally(entries: readonly SideEntry[]): Map<string, Map<string, SideCount>> {
  const byModel = new Map<string, Map<string, SideCount>>();

  for (const { model, verdicts, excluded } of entries) {
    const graders = byModel.get(model) ?? new Map<string, SideCount>();
    byModel.set(model, graders);

    for (const verdict of verdicts.filter(({ name, scored }) => scored && !excluded.has(name))) {
      const before = graders.get(verdict.name) ?? { passed: 0, total: 0 };
      graders.set(verdict.name, { passed: before.passed + (verdict.passed ? 1 : 0), total: before.total + 1 });
    }
  }

  return byModel;
}

type GradersOf = (run: PlannedRun, casesTree: string | null) => readonly GraderDef[];

// A case's graders, read once per case and cases tree from the cases tree its results record.
function recordedGraders(): GradersOf {
  const byCase = new Map<string, readonly GraderDef[]>();

  return (run, casesTree) => {
    const recorded = `${run.recorded.suite}/${run.recorded.case}`;
    const key = `${recorded}\n${String(casesTree)}`;
    const defs = byCase.get(key) ?? readRecordedGraders(run.caseInfo.dir, recorded, casesTree);
    // Stryker disable next-line CallExpression: the cache only spares a second read of the same case's graders, which gives the same list
    byCase.set(key, defs);

    return defs;
  };
}

// A Skill grader says whether the plugin loaded, which the without side never can, so it says nothing about whether
// the skill changes the outcome. Excluded only in its own case.
function skillGraders(gradersOf: GradersOf): (run: PlannedRun, casesTree: string | null) => ReadonlySet<string> {
  // A regex grader has no tool, which String() reads as "null".
  return (run, casesTree) =>
    new Set(
      gradersOf(run, casesTree)
        .filter((def) => String(def.tool).split('|').includes('Skill'))
        .map((def) => def.name),
    );
}

// Per suite and plugin arm: the with side is that arm's runs, never pooled with another arm's. The without side is the
// CLI's without arm for a with-without suite, the runs of a cell without a ref for any other suite, and an invoke
// twin's natural suite's without side.
function withWithout(rows: readonly RunRow[], gradersOf: GradersOf): WithWithout {
  const suites = unique(rows.map(({ run }) => run.recorded.suite));
  const skillOf = skillGraders(gradersOf);
  const entry = ({ run, facts }: RunRow, verdicts: readonly GraderVerdict[]): SideEntry => ({
    model: run.model,
    verdicts,
    excluded: skillOf(run, facts.casesTree),
  });
  const inSuite = (name: string): RunRow[] => rows.filter(({ run }) => run.recorded.suite === name);
  const withoutOf = (name: string, arm: string): SideEntry[] =>
    inSuite(name).flatMap((row): SideEntry[] => {
      const { run, facts } = row;

      if (run.suite.ablation === 'with-without') {
        return facts.without === null || run.arm !== arm ? [] : [entry(row, facts.without)];
      }

      return run.ref === null ? [entry(row, facts.with)] : [];
    });
  const verdicts: { suite: string; arm: string; verdict: Discrimination }[] = [];
  const table: WithWithoutRow[] = [];

  for (const suite of suites) {
    // invokeTwin names the twin's current folder, so the pair is found by current names and shown by recorded ones.
    const folder = inSuite(suite)[0]?.run.suite.name;
    const natural = rows.find(({ run }) => run.suite.invokeTwin === folder)?.run.recorded.suite;
    const pluginArms = unique(inSuite(suite).flatMap(({ run }) => (run.ref === null ? [] : [run.arm])));

    for (const arm of pluginArms) {
      const without = tally(withoutOf(natural ?? suite, arm));
      const withSide = tally(inSuite(suite).flatMap((row) => (row.run.arm === arm ? [entry(row, row.facts.with)] : [])));

      if (without.size === 0) {
        verdicts.push({ suite, arm, verdict: 'no without arm' });
        continue;
      }

      const armRows = sideRows(suite, arm, withSide, without);
      table.push(...armRows);
      verdicts.push({ suite, arm, verdict: armRows.some(({ overlap }) => !overlap) ? 'discriminates' : 'does not discriminate' });
    }
  }

  return { verdicts, rows: table };
}

export function overlaps(a: readonly [number, number], b: readonly [number, number]): boolean {
  return a[0] <= b[1] && b[0] <= a[1];
}

function sideRows(
  suite: string,
  arm: string,
  withSide: ReadonlyMap<string, ReadonlyMap<string, SideCount>>,
  without: ReadonlyMap<string, ReadonlyMap<string, SideCount>>,
): WithWithoutRow[] {
  return [...withSide].flatMap(([model, graders]) =>
    [...graders].flatMap(([grader, withCount]): WithWithoutRow[] => {
      const withoutCount = without.get(model)?.get(grader);

      if (withoutCount === undefined) {
        return [];
      }

      const withInterval = wilson(withCount.passed, withCount.total);
      const withoutInterval = wilson(withoutCount.passed, withoutCount.total);

      return [
        {
          suite,
          arm,
          model,
          grader,
          with: withCount,
          without: withoutCount,
          delta: withCount.passed / withCount.total - withoutCount.passed / withoutCount.total,
          withInterval,
          withoutInterval,
          overlap: overlaps(withInterval, withoutInterval),
        },
      ];
    }),
  );
}

// A line that starts with the GREEN line's form, anchored as post-session.ts lastGreenCount reads it, so a reply that
// quotes one mid-sentence writes none.
const greenLine = /^GREEN: [^\n]+ -- /m;

// The runs whose post-session record holds before and after hashes and whose last reply writes no GREEN line. A
// mid-session undo followed by a retry leaves no trace in these hashes.
function undos(rows: readonly RunRow[]): Undo[] {
  return rows.flatMap(({ run }): Undo[] => {
    const rawDir = `${run.runDir}/raw`;
    const postFile = `${rawDir}/post.json`;

    if (!existsSync(postFile)) {
      return [];
    }

    const latest = outFiles(rawDir).at(-1);
    // Stryker disable next-line StringLiteral: the reply is only tested for a GREEN line, which no stand-in text for a missing reply holds
    const reply = latest === undefined ? '' : (readJson(latest, slimOutputSchema).result.result ?? '');

    if (greenLine.test(reply)) {
      return [];
    }

    const { files, added } = readJson(postFile, postRecordSchema);
    const changed = [...files.filter(({ before, after }) => after !== before).map(({ path }) => path), ...added].toSorted();

    return [
      {
        suite: run.recorded.suite,
        caseName: run.recorded.case,
        arm: run.arm,
        model: run.model,
        k: run.k,
        verdict: changed.length === 0 ? 'match' : 'mismatch',
        changed,
      },
    ];
  });
}

// A run's raw/ folder below the run set, as runFolder lays it out, directly or below a set-aside-<n> folder.
const rawFolderPattern = /^(?:set-aside-[0-9]+\/)?[^/]+\/([^/]+)\/[^/]+\/run-[0-9]+\/raw$/;

const sideCostSchema = z.object({ costUsd: z.number().catch(0), judgeCostUsd: z.number().catch(0) });
const sideCostsSchema = z.array(sideCostSchema).nullish().transform((sides) => sides ?? []);

// The side costs of raw/plugin-eval.json; a cost the CLI wrote as anything but a number reads as 0, as plugin-eval.ts
// reads it, and a file without its cases and arms has no cost to read.
const pluginEvalCostSchema = z.object({
  cases: z.array(z.object({ arms: z.object({ with: sideCostsSchema, without: sideCostsSchema }) })),
});

const startedArgvSchema = z.object({ argv: z.array(z.unknown()) });

// A plugin-eval run that died before the CLI wrote plugin-eval.json still has its copied traces, or a started.json whose
// argv runs `plugin eval`.
function ranPluginEval(rawDir: string): boolean {
  if (readdirSync(rawDir).some((name) => /^trace-.+\.jsonl$/.test(name))) {
    return true;
  }

  try {
    const { argv } = readJson(`${rawDir}/started.json`, startedArgvSchema);

    return argv.some((arg, index) => arg === 'plugin' && argv[index + 1] === 'eval');
  } catch {
    return false;
  }
}

// A plugin-eval run's agent and judge costs over both sides, null when a refused run's file is missing, no JSON or has
// no cases; a slim run's latest session cost over its --out files, as slim.ts records it (a resumed session's total
// covers the parts before it), null when one of them is no JSON, as a killed session can leave it.
function rawCost(rawDir: string): number | null {
  const pluginEvalFile = `${rawDir}/plugin-eval.json`;

  if (existsSync(pluginEvalFile) || ranPluginEval(rawDir)) {
    try {
      return readJson(pluginEvalFile, pluginEvalCostSchema)
        .cases.flatMap(({ arms }) => [...arms.with, ...arms.without])
        .reduce((total, side) => total + side.costUsd + side.judgeCostUsd, 0);
    } catch {
      return null;
    }
  }

  try {
    // A part that records no cost adds nothing.
    return Math.max(0, ...outFiles(rawDir).flatMap((file) => readJson(file, slimOutputSchema).result.total_cost_usd ?? []));
  } catch {
    return null;
  }
}

function spendOf(runSetDir: string): Spend {
  const costs = readdirSync(runSetDir, { recursive: true, encoding: 'utf8' })
    .map((path) => path.replaceAll(sep, '/'))
    .flatMap((path) => {
      const model = rawFolderPattern.exec(path)?.[1];

      return model === undefined ? [] : [{ model, run: path.slice(0, -'/raw'.length), usd: rawCost(`${runSetDir}/${path}`) }];
    });
  const sum = (some: typeof costs): number => some.reduce((total, { usd }) => total + (usd ?? 0), 0);
  const byModel = unique(costs.map(({ model }) => model))
    .toSorted()
    .map((model) => {
      const ofModel = costs.filter((cost) => cost.model === model);

      return { model, runs: ofModel.length, usd: sum(ofModel) };
    });
  const unread = costs
    .filter(({ usd }) => usd === null)
    .map(({ run }) => run)
    .toSorted();

  return { runs: costs.length, usd: sum(costs), byModel, unread };
}

export function assertPlanCoversResults(runSetDir: string, plan: readonly PlannedRun[]): void {
  const below = (path: string): string => path.replaceAll(sep, '/');
  const planned = new Set(plan.map((run) => below(relative(runSetDir, resultPath(run.runDir)))));
  const outside = readdirSync(runSetDir, { recursive: true, encoding: 'utf8' })
    .map(below)
    .filter((path) => runResultPattern.test(path) && !planned.has(path))
    .toSorted();

  if (outside.length > 0) {
    throw new Error(
      `recorded results the plan no longer names, since the cases' tags or names, or the run set's cells, models, run counts or recheck.json changed after they ran: ${outside.join(', ')}; aggregating would leave them out of every figure`,
    );
  }
}

export interface RecordedRun {
  readonly run: PlannedRun;
  readonly casesTree: string | null;
}

// One cell's numbers must all come from one set of cases, or they compare different tests. A cases tree covers every
// suite, so when an arm's results record several, each case's own files and its suite's suite.json decide.
export function assertOneCaseVersion(recorded: readonly RecordedRun[]): void {
  unique(recorded.map(({ run }) => run.arm)).forEach((arm) => {
    const armRows = recorded.filter(({ run }) => run.arm === arm);

    if (unique(armRows.map(({ casesTree }) => casesTree)).length <= 1) {
      return;
    }

    const caseName = ({ run }: RecordedRun): string => `${run.recorded.suite}/${run.recorded.case}`;
    const caseVersion = (row: RecordedRun): string =>
      // Stryker disable next-line StringLiteral: the label only has to differ from a recorded version (two object ids joined by a colon)
      row.casesTree === null ? 'working tree' : recordedCaseVersion(row.run.caseInfo.dir, caseName(row), row.casesTree);
    const mixed = unique(armRows.map(caseName))
      .map((name) => ({ name, versions: unique(armRows.filter((row) => caseName(row) === name).map(caseVersion)) }))
      .find(({ versions }) => versions.length > 1);

    if (mixed !== undefined) {
      throw new Error(`arm ${arm} case ${mixed.name} has results from ${String(mixed.versions.length)} versions of the case; rerun the stale runs`);
    }
  });
}

// A permission mode decides which calls a session may make, so slim runs started under two modes, or under one and
// none, compare different conditions. A run set whose slim runs all recorded no mode predates the flag and stays
// readable.
export function assertOnePermissionMode(runs: readonly PlannedRun[]): void {
  const modes = unique(runs.filter((run) => run.suite.backend === 'slim').map((run) => startedPermissionMode(run.runDir)));

  if (modes.length > 1) {
    throw new Error(
      `slim runs started under permission modes ${modes.map((mode) => mode ?? 'none recorded').join(' and ')}; rerun the runs of one mode so the run set holds one`,
    );
  }
}

export function aggregate(runSetDir: string, plan: readonly PlannedRun[], options: AggregateOptions): Summary {
  assertPlanCoversResults(runSetDir, plan);

  const rows = plan
    .filter((run) => existsSync(resultPath(run.runDir)))
    .map((run) => ({ run, facts: readResultFacts(resultPath(run.runDir)) }));
  const stubbed = rows.filter(({ facts }) => isStubBinary(facts.binary));

  if (stubbed.length > 0 && !options.allowStub) {
    throw new Error(
      `${String(stubbed.length)} results were made by a dry-run stub; pass --allow-stub only for a dry run`,
    );
  }

  assertOneCaseVersion(rows.map(({ run, facts }) => ({ run, casesTree: facts.casesTree })));
  assertOnePermissionMode(rows.map(({ run }) => run));

  const gradersOf = recordedGraders();
  const namesOf = ({ run, facts }: RunRow): ReadonlySet<string> => substanceNames(run, gradersOf(run, facts.casesTree));
  const substanceOf = (row: RunRow): ((name: string) => boolean) => {
    const names = namesOf(row);

    return (name) => names.has(name);
  };
  const substance = unique(rows.map(({ run }) => run.recorded.suite)).map((suite) => ({
    suite,
    graders: unique(rows.filter(({ run }) => run.recorded.suite === suite).flatMap((row) => [...namesOf(row)])).toSorted(),
  }));
  const { incomplete, leftOut } = incompleteCases(plan, rows);
  const rated = rows.filter(({ run }) => !leftOut.has(caseKey(run)));

  return {
    runSet: basename(runSetDir),
    planned: plan.length,
    passRates: [...passRates(rated, 'substance', substanceOf), ...passRates(rated, 'all', () => () => true)],
    incomplete,
    substance,
    undos: undos(rows),
    spend: spendOf(runSetDir),
    rows,
    cells: cellLines(rows),
    counts: graderCounts(rows),
    comparisons: options.record.map((record) => compare(rows, record)),
    withWithout: withWithout(rows, gradersOf),
  };
}

const fixed = (value: number): string => value.toFixed(3);

function rateSection(summary: Summary, heading: string, scope: PassRate['scope'], none: string): string[] {
  const rates = summary.passRates.filter((rate) => rate.scope === scope);
  const leftOut = summary.incomplete.map(
    ({ arm, model, suite, caseName, results, planned }) => `${arm}/${model}/${suite}/${caseName} (${String(results)} of ${String(planned)} runs)`,
  );

  return [
    heading,
    '',
    ...(rates.length === 0
      ? [none]
      : [
          '| Suite | Arm | Side | Model | Pass@k | Pass^k |',
          '|---|---|---|---|---|---|',
          ...rates.map(
            (rate) =>
              `| ${rate.suite} | ${rate.arm} | ${rate.side} | ${rate.model} | ${String(rate.passAtK)}/${String(rate.cases)} | ${String(rate.passHatK)}/${String(rate.cases)} |`,
          ),
        ]),
    '',
    ...(leftOut.length === 0 ? [] : [`Cases left out until every planned run has a result: ${leftOut.join(', ')}.`, '']),
  ];
}

// The sections RESULTS.md opens with: the substance-only headline, the same measures over all graders, the substance
// graders they count, the undo hashes and the whole spend.
function leadSections(summary: Summary): string[] {
  const { substance, undos, spend } = summary;

  return [
    ...rateSection(summary, '## Substance-only (headline)', 'substance', 'No case has a substance grader.'),
    ...rateSection(summary, '## All graders', 'all', 'No run has a verdict.'),
    '## Substance graders',
    '',
    '| Suite | Graders |',
    '|---|---|',
    ...substance.map(({ suite, graders }) => `| ${suite} | ${graders.join(', ') || 'none'} |`),
    '',
    '## Undo hashes',
    '',
    'A run with a post-session record is listed when its last reply has no GREEN line; a GREEN line counts only where `GREEN: ` starts a line, so one after `> `, `**` or other text does not.',
    '',
    ...(undos.length === 0
      ? ['None: no run ended without a GREEN line and with a post-session record.']
      : [
          '| Suite | Case | Arm | Model | Run | Hashes | Changed or added |',
          '|---|---|---|---|---|---|---|',
          ...undos.map(
            (undo) =>
              `| ${undo.suite} | ${undo.caseName} | ${undo.arm} | ${undo.model} | ${String(undo.k)} | ${undo.verdict} | ${undo.changed.join(', ') || 'none'} |`,
          ),
        ]),
    '',
    '## Spend',
    '',
    `Every run folder below the run set, set-aside runs included, from its own usage record: ${String(spend.runs)} runs, $${spend.usd.toFixed(2)}.`,
    '',
    ...(spend.unread.length === 0 ? [] : [`Cost not read, counted as $0.00: ${spend.unread.join(', ')}.`, '']),
    ...(spend.byModel.length === 0
      ? []
      : [
          '| Model | Runs | USD |',
          '|---|---|---|',
          ...spend.byModel.map(({ model, runs, usd }) => `| ${model} | ${String(runs)} | $${usd.toFixed(2)} |`),
          '',
        ]),
  ];
}

export function renderResults(summary: Summary): string {
  const lines = [`# Run set ${summary.runSet}`, ''];

  if (summary.rows.length < summary.planned) {
    lines.push(`partial: ${String(summary.rows.length)} of ${String(summary.planned)} planned runs have results`, '');
  }

  lines.push(...leadSections(summary));

  if (summary.comparisons.length > 0) {
    lines.push(
      '## Recorded cells',
      '',
      '| Record | Recorded k/n [95% Wilson] | Reproduced k/m | Verdict |',
      '|---|---|---|---|',
      ...summary.comparisons.map(
        ({ record, interval, reproduced, inside }) =>
          `| ${record.label} | ${String(record.passed)}/${String(record.total)} [${fixed(interval[0])}, ${fixed(interval[1])}] | ${String(reproduced.passed)}/${String(reproduced.total)} | ${inside ? 'inside' : 'outside'} |`,
      ),
      '',
    );
  }

  for (const line of summary.cells) {
    lines.push(
      `## Arm ${line.arm}`,
      '',
      `- Ref: ${line.ref ?? 'none (no plugin)'}`,
      ...line.models.map(
        (model) =>
          `- ${model.model}: ${String(model.runs)} runs; models that ran (CLI output): ${model.used.join(', ') || 'none'}`,
      ),
      `- Cost (agent plus judge): $${line.costUsd.toFixed(2)}`,
      `- Wall clock (summed): ${String(Math.round(line.seconds))} s`,
      '',
      '| Suite | Side | Model | Grader | Passed |',
      '|---|---|---|---|---|',
      ...summary.counts
        .filter((count) => count.arm === line.arm)
        .map(
          (count) =>
            `| ${count.suite} | ${count.side} | ${count.model} | ${count.grader} | ${String(count.passed)}/${String(count.total)} |`,
        ),
      '',
    );
  }

  const interval = ([low, high]: readonly [number, number]): string => `[${fixed(low)}, ${fixed(high)}]`;
  const count = ({ passed, total }: SideCount): string => `${String(passed)}/${String(total)}`;

  if (summary.withWithout.verdicts.length > 0) {
    lines.push(
      '## With and without',
      '',
      '| Suite | Arm | Verdict |',
      '|---|---|---|',
      ...summary.withWithout.verdicts.map(({ suite, arm, verdict }) => `| ${suite} | ${arm} | ${verdict} |`),
      '',
    );
  }

  if (summary.withWithout.rows.length > 0) {
    lines.push(
      '| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |',
      '|---|---|---|---|---|---|---|---|---|---|',
      ...summary.withWithout.rows.map(
        (row) =>
          `| ${row.suite} | ${row.arm} | ${row.model} | ${row.grader} | ${count(row.with)} | ${count(row.without)} | ${row.delta.toFixed(2)} | ${interval(row.withInterval)} | ${interval(row.withoutInterval)} | ${row.overlap ? 'yes' : 'no'} |`,
      ),
      '',
    );
  }

  return `${lines.join('\n').trimEnd()}\n`;
}
