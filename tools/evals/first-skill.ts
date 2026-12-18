// Reads which skill each run of a run set loaded first, from the CLI's own trace copied to raw/trace-with.jsonl. A
// tool_used grader counts calls and has no notion of order, so the split spike's primary metric (the first Skill call
// names the expected owner) is read here instead, with Pass@k and Pass^k per arm x model and case group, the runs not
// yet counted, and the Sonnet expansion. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/first-skill.ts <run set dir> [--allow-stub] [--write] [--expand claude-sonnet-5-5]
//       prints `planned runs: <n>`, `unfinished: <n>`, `stale: <n>` and `spend: ...`, then the report. --write also
//       writes it to <run set dir>/FIRST-SKILL.md; --expand merges the expanded Sonnet cases into recheck.json and
//       prints `expanded: <n> cases`. Exits 1 on a dry-run stub result without --allow-stub, an unreadable run set, a
//       suite of a backend other than plugin-eval or an --expand model other than claude-sonnet-5-5; unfinished runs
//       still exit 0.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { z } from 'zod';
import { assertOneCaseVersion, assertPlanCoversResults, isStubBinary, mergeRecheck, type RecordedRun } from './aggregate.ts';
import { evalRepo, evalsRoots } from './cases.ts';
import { traceEvidence } from './grade.ts';
import { errorMessage, readJson } from './guards.ts';
import { isMain } from './is-main.ts';
import { forwardSlashes, planRuns, readRunSet, recheckRuns, recheckSchema, resultPath, resultSchema, runFolder, runState, type PlannedRun } from './run-set.ts';
import { limitStopped } from './trace.ts';

const skillInputSchema = z.object({ skill: z.string() });

const usage = 'usage: node tools/evals/first-skill.ts <run set dir> [--allow-stub] [--write] [--expand claude-sonnet-5-5]';

// The skills a trace's Skill calls load, in trace order, as `tddux-red` rather than `tddux:tddux-red`.
export function skillCalls(traceText: string): string[] {
  return traceEvidence(traceText)
    .calls.filter((call) => call.name === 'Skill')
    .flatMap((call) => {
      const parsed = skillInputSchema.safeParse(call.input);

      // Stryker disable next-line Regex: for a plugin name of word characters and dashes the first match starts at 0 with or without the anchor
      return parsed.success ? [parsed.data.skill.replace(/^[\w-]+:/, '')] : [];
    });
}

export type Outcome = 'pass' | 'via-green' | 'fail' | 'none';

// D-10: the first Skill call decides; every later call is recorded and is no pass condition. D-08 and review R4: under
// tpp-consult-only a TPP-named ask that reaches tddux-tpp through tddux-green is recorded as via-green, not failed.
export function runOutcome(calls: readonly string[], owner: string, arm: string, group: string): Outcome {
  const [first, ...later] = calls;

  if (first === undefined) {
    return 'none';
  }

  if (first === owner) {
    return 'pass';
  }

  const throughGreen = arm === 'tpp-consult-only' && group === 'tpp-named' && first === 'tddux-green' && later.includes('tddux-tpp');

  return throughGreen ? 'via-green' : 'fail';
}

export type Status = 'done' | 'new' | 'died' | 'limit';

export interface Row {
  readonly arm: string;
  readonly model: string;
  readonly caseName: string;
  readonly k: number;
  // The runs the plan holds for this case (5 on an expanded Sonnet case), and the cell's runs per model before any.
  readonly runs: number;
  readonly baseRuns: number;
  readonly group: string;
  readonly kind: string | null;
  readonly twin: boolean;
  readonly status: Status;
  // A result whose ref differs from its cell's ref: listed, never counted.
  readonly stale: boolean;
  readonly stub: boolean;
  readonly initModel: string | null;
  readonly modelsUsed: readonly string[];
  readonly costUsd: number;
  readonly calls: readonly string[];
  // The headline: the owner tag's outcome, or for a case with only an avoid tag, whether that skill stayed off first.
  readonly outcome: Outcome | null;
  // Review R19: whether the arm's green owner stayed off first, for a case tagged avoid-<skill>.
  readonly avoid: 'pass' | 'fail' | null;
}

const groups = ['generic', 'tpp-named', 'kind', 'near-miss'] as const;

function tagged(tags: readonly string[], prefix: string): string | null {
  return tags.find((tag) => tag.startsWith(prefix))?.slice(prefix.length) ?? null;
}

function avoidOutcome(calls: readonly string[], avoid: string): 'pass' | 'fail' {
  return calls[0] === avoid ? 'fail' : 'pass';
}

// A run stopped by a usage limit is unfinished and restarted later, never counted as failed. A refusal sits in raw/,
// which makes an unfinished run died.
function unfinishedStatus(runDir: string): Status {
  const state = runState(runDir);
  const refused = `${runDir}/raw/refused.txt`;

  // Stryker disable next-line Regex: an unanchored match lies inside the text, which then does not start with the limit wording either way
  if (existsSync(refused) && limitStopped(readFileSync(refused, 'utf8').replace(/^exit [^:]*: /, ''))) {
    return 'limit';
  }

  return state;
}

// Refuses what aggregate.ts refuses over the same run set: a result the plan does not name, and a case whose results
// come from two versions of it.
export function readRuns(runSetDir: string, plan: readonly PlannedRun[], options: { readonly allowStub: boolean }): Row[] {
  assertPlanCoversResults(runSetDir, plan);
  const { cells } = readRunSet(runSetDir);
  const caseKey = (run: PlannedRun): string => `${run.arm}/${run.model}/${run.recorded.case}`;
  const runs = new Map<string, number>();
  plan.forEach((run) => runs.set(caseKey(run), (runs.get(caseKey(run)) ?? 0) + 1));

  const read = plan.map((run): { readonly row: Row; readonly recorded: readonly RecordedRun[] } => {
    const tags = run.caseInfo.tags;
    const owner = tagged(tags, 'owner-');
    const avoid = tagged(tags, 'avoid-');
    const group = groups.find((name) => tags.includes(name)) ?? '-';
    const where = {
      arm: run.arm,
      model: run.model,
      caseName: run.recorded.case,
      k: run.k,
      runs: runs.get(caseKey(run)) ?? run.k,
      baseRuns: cells.find((cell) => cell.arm === run.arm)?.models[run.model] ?? run.k,
      group,
      kind: tags.find((tag) => /^(?:gk-[0-9]+|green-kind-[a-z]+(?:-[a-z]+)*)$/.test(tag)) ?? null,
      twin: tags.includes('twin'),
    };

    // Only the plugin-eval backend copies the CLI's trace to raw/trace-with.jsonl.
    if (run.suite.backend !== 'plugin-eval') {
      throw new Error(`${runFolder(run.arm, run.model, run.recorded.case, run.k)}: first-skill reads plugin-eval traces only; suite ${run.recorded.suite} is ${run.suite.backend}`);
    }

    if (runState(run.runDir) !== 'done') {
      return {
        row: { ...where, status: unfinishedStatus(run.runDir), stale: false, stub: false, initModel: null, modelsUsed: [], costUsd: 0, calls: [], outcome: null, avoid: null },
        recorded: [],
      };
    }

    const result = readJson(resultPath(run.runDir), resultSchema);
    const stub = isStubBinary(result.binary);

    if (stub && !options.allowStub) {
      throw new Error(`${runFolder(run.arm, run.model, run.recorded.case, run.k)} is a dry-run stub result; pass --allow-stub to read it`);
    }

    const calls = skillCalls(readFileSync(`${run.runDir}/raw/trace-with.jsonl`, 'utf8'));
    const avoided = avoid === null ? null : avoidOutcome(calls, avoid);

    return {
      row: {
        ...where,
        status: 'done',
        stale: result.ref !== run.ref,
        stub,
        initModel: result.initModel,
        modelsUsed: result.modelsUsed,
        costUsd: result.costUsd + result.judgeCostUsd,
        calls,
        outcome: owner === null ? avoided : runOutcome(calls, owner, run.arm, group),
        avoid: avoided,
      },
      recorded: [{ run, casesTree: result.casesTree }],
    };
  });
  assertOneCaseVersion(read.flatMap(({ recorded }) => recorded));

  return read.map(({ row }) => row);
}

export interface Rate {
  readonly group: string;
  readonly passAtK: number;
  readonly passHatK: number;
  readonly cases: number;
}

export interface ArmModel {
  readonly arm: string;
  readonly model: string;
  // Finished runs that are not stale, by headline outcome and by avoid result.
  readonly outcomes: Readonly<Record<Outcome, number>>;
  readonly avoid: { readonly pass: number; readonly fail: number };
  readonly rates: readonly Rate[];
  readonly incomplete: readonly string[];
}

export interface Summary {
  readonly planned: number;
  readonly finished: number;
  readonly unfinished: number;
  readonly stale: number;
  readonly stub: number;
  // USD per model over every run with a result, stale ones included: they were paid for too.
  readonly spend: Readonly<Record<string, number>>;
  readonly armModels: readonly ArmModel[];
  // A1 under tpp-consult-only: finished TPP-named runs, twins included, that reach tddux-tpp first or via tddux-green.
  readonly a1: readonly { readonly model: string; readonly reached: number; readonly runs: number }[];
  // Claude's call Q4: the GK-12 and GK-16 cases keep D-08's owner and are shown per case.
  readonly kinds: readonly KindCase[];
  // Every run, by arm, model, case and run number.
  readonly runs: readonly Row[];
}

export interface KindCase {
  readonly arm: string;
  readonly model: string;
  readonly caseName: string;
  readonly kind: string;
  readonly passed: number;
  readonly finished: number;
  readonly runs: number;
}

const shownKinds = ['gk-12', 'gk-16'];

function isShownKind(kind: string): boolean {
  return shownKinds.includes(kind) || kind.startsWith('green-kind-');
}

function kindCases(cases: readonly CaseRuns[]): KindCase[] {
  return cases.flatMap(({ arm, model, caseName, rows }) => {
    const kind = rows[0]?.kind ?? null;

    if (kind === null || !isShownKind(kind)) {
      return [];
    }

    const finished = rows.filter((run) => run.status === 'done' && !run.stale);

    return [{ arm, model, caseName, kind, passed: finished.filter(passed).length, finished: finished.length, runs: rows.length }];
  });
}

interface CaseRuns {
  readonly arm: string;
  readonly model: string;
  readonly caseName: string;
  readonly rows: readonly Row[];
}

function sortedKeys(keys: Iterable<string>): string[] {
  return [...new Set(keys)].sort();
}

// The runs of each arm x model x case, in name order so the order the runs come in changes nothing.
function caseRuns(rows: readonly Row[]): CaseRuns[] {
  const key = (one: Row): string => `${one.arm}/${one.model}/${one.caseName}`;

  return sortedKeys(rows.map(key)).flatMap((name) => {
    const ofCase = rows.filter((one) => key(one) === name).toSorted((left, right) => left.k - right.k);
    const [first] = ofCase;

    return first === undefined ? [] : [{ arm: first.arm, model: first.model, caseName: first.caseName, rows: ofCase }];
  });
}

// A stale run was started on another ref, so its case waits for a rerun like an unfinished one.
function complete(one: CaseRuns): boolean {
  return one.rows.every((run) => run.status === 'done' && !run.stale);
}

function rate(group: string, cases: readonly CaseRuns[], passed: (run: Row) => boolean): Rate {
  return {
    group,
    passAtK: cases.filter((one) => one.rows.some(passed)).length,
    passHatK: cases.filter((one) => one.rows.every(passed)).length,
    cases: cases.length,
  };
}

const passed = (run: Row): boolean => run.outcome === 'pass';

// Each case group over its base cases, the twins on their own, and review R19's near-miss avoid result, which reads R5
// (does the green owner claim a sibling's ask) apart from whether the sibling fired.
function groupRates(cases: readonly CaseRuns[]): Rate[] {
  const base = (group: string): CaseRuns[] => cases.filter(({ rows }) => rows[0]?.group === group && rows[0].twin === false);

  return [
    rate('all', cases, passed),
    ...groups.map((group) => rate(group, base(group), passed)),
    rate('twin', cases.filter(({ rows }) => rows[0]?.twin === true), passed),
    rate('near-miss avoid', base('near-miss'), (run) => run.avoid === 'pass'),
  ];
}

export function summarize(rows: readonly Row[]): Summary {
  const cases = caseRuns(rows);
  const pairs = sortedKeys(cases.map(({ arm, model }) => `${arm}\n${model}`));
  const withResult = rows.filter((run) => run.status === 'done');
  const a1Runs = withResult.filter((run) => !run.stale && run.arm === 'tpp-consult-only' && run.group === 'tpp-named');

  return {
    runs: cases.flatMap((one) => one.rows),
    kinds: kindCases(cases),
    a1: sortedKeys(a1Runs.map((run) => run.model)).map((model) => {
      const ofModel = a1Runs.filter((run) => run.model === model);

      return { model, reached: ofModel.filter((run) => run.outcome === 'pass' || run.outcome === 'via-green').length, runs: ofModel.length };
    }),
    planned: rows.length,
    finished: withResult.filter((run) => !run.stale).length,
    unfinished: rows.length - withResult.length,
    stale: withResult.filter((run) => run.stale).length,
    stub: withResult.filter((run) => run.stub).length,
    spend: Object.fromEntries(
      sortedKeys(withResult.map((run) => run.model)).map((model) => [
        model,
        withResult.filter((run) => run.model === model).reduce((total, run) => total + run.costUsd, 0),
      ]),
    ),
    armModels: pairs.map((pair) => {
      const ofPair = cases.filter(({ arm, model }) => `${arm}\n${model}` === pair);
      const [first] = ofPair;
      const done = ofPair.filter(complete);
      // Stryker disable next-line ConditionalExpression: an unfinished row has a null outcome and avoid, so counting it changes no count
      const counted = ofPair.flatMap((one) => one.rows).filter((run) => run.status === 'done' && !run.stale);
      const count = (match: (run: Row) => boolean): number => counted.filter(match).length;

      return {
        // Stryker disable next-line StringLiteral: every pair comes from a case, so first is never undefined
        arm: first?.arm ?? '',
        // Stryker disable next-line StringLiteral: same reason
        model: first?.model ?? '',
        outcomes: {
          pass: count((run) => run.outcome === 'pass'),
          'via-green': count((run) => run.outcome === 'via-green'),
          fail: count((run) => run.outcome === 'fail'),
          none: count((run) => run.outcome === 'none'),
        },
        avoid: { pass: count((run) => run.avoid === 'pass'), fail: count((run) => run.avoid === 'fail') },
        rates: groupRates(done),
        incomplete: ofPair.filter((one) => !complete(one)).map(({ caseName }) => caseName),
      };
    }),
  };
}

export const expansionModel = 'claude-sonnet-5-5';

// Lars, 2026-12-13: "3 Sonnet, 3 Opus as originally planned sound reasonable, then expanding to 5 Sonnet runs if issues
// are detected". A Sonnet case whose base runs are all finished and not all pass gets recheckRuns runs, as recheck.json
// keys <arm>/<model>/<case>.
export function expansionKeys(rows: readonly Row[], model: string): Record<string, number> {
  if (model !== expansionModel) {
    return {};
  }

  return Object.fromEntries(
    caseRuns(rows.filter((run) => run.model === model)).flatMap(({ arm, caseName, rows: ofCase }) => {
      const base = ofCase.filter((run) => run.k <= run.baseRuns);
      const finished = base.every((run) => run.status === 'done' && !run.stale);

      return finished && !base.every(passed) ? [[`${arm}/${model}/${caseName}`, recheckRuns] as const] : [];
    }),
  );
}

function fraction(count: number, total: number): string {
  return `${String(count)}/${String(total)}`;
}

function listOrNone(items: readonly string[]): readonly string[] {
  return items.length === 0 ? ['None.'] : items;
}

function armModelSection(one: ArmModel): string[] {
  const { pass, 'via-green': viaGreen, fail, none } = one.outcomes;

  return [
    `## ${one.arm} on ${one.model}`,
    '',
    `Finished runs ${String(pass + viaGreen + fail + none)}: pass ${String(pass)}, via-green ${String(viaGreen)}, fail ${String(fail)}, none ${String(none)}. Avoid results: pass ${String(one.avoid.pass)}, fail ${String(one.avoid.fail)}.`,
    '',
    '| Group | Pass@k | Pass^k |',
    '|-------|--------|--------|',
    ...one.rates.map((rated) => `| ${rated.group} | ${fraction(rated.passAtK, rated.cases)} | ${fraction(rated.passHatK, rated.cases)} |`),
    '',
    one.incomplete.length === 0 ? 'Every case is complete.' : `Cases left out until every run finishes: ${one.incomplete.join(', ')}.`,
    '',
  ];
}

// Names arms, models, suites' cases and numbers only, never a path, so the report can be committed.
export function renderReport(summary: Summary): string {
  const expanded = caseRuns(summary.runs).filter(({ rows }) => rows.some((run) => run.k > run.baseRuns));
  const notCounted = summary.runs.filter((run) => run.status !== 'done' || run.stale);
  const finished = summary.runs.filter((run) => run.status === 'done');

  return [
    '# First Skill call per run',
    '',
    `Planned runs ${String(summary.planned)}: finished ${String(summary.finished)}, unfinished ${String(summary.unfinished)}, stale ${String(summary.stale)}, stub results ${String(summary.stub)}.`,
    '',
    'Each run is graded by its first Skill call (D-10): pass when it names the case\'s owner (an `owner-` tag), none with no',
    'Skill call, via-green for a tpp-consult-only TPP-named run that loads tddux-green and then tddux-tpp, else fail. A',
    'case with only an `avoid-` tag passes on any first skill but that one, none included. The avoid result says whether',
    "the arm's green owner stayed off first on a near-miss case (review R19). Pass@k counts the cases with at least one",
    'pass among their k planned runs, Pass^k the cases with k passes; a case with an unfinished or stale run is left out',
    'until it is rerun. A Sonnet case grows to 5 runs only after a non-pass, so Pass@5 and Pass@3 cases are not pooled',
    'as one rate: the expanded cases are listed below. The sibling-quiet graders in RESULTS.md are secondary signals.',
    '',
    ...summary.armModels.flatMap(armModelSection),
    '## A1: tpp-consult-only TPP-named runs that reach tddux-tpp',
    '',
    ...listOrNone(summary.a1.map(({ model, reached, runs }) => `- ${model}: ${fraction(reached, runs)} finished runs reach tddux-tpp first or through tddux-green`)),
    '',
    '## GK-12, GK-16 and green-kind cases',
    '',
    '| Arm | Model | Case | Kind | Passed | k |',
    '|-----|-------|------|------|--------|---|',
    ...summary.kinds.map((one) => `| ${one.arm} | ${one.model} | ${one.caseName} | ${one.kind} | ${fraction(one.passed, one.finished)} | ${String(one.runs)} |`),
    '',
    '## Expanded cases',
    '',
    ...listOrNone(expanded.map(({ arm, model, caseName, rows }) => `- ${arm} ${model} ${caseName}: ${String(rows.length)} runs`)),
    '',
    '## Unfinished and stale runs',
    '',
    ...listOrNone(notCounted.map((run) => `- ${run.arm} ${run.model} ${run.caseName} run-${String(run.k)}: ${run.stale ? 'stale' : run.status}`)),
    '',
    '## Finished runs',
    '',
    '| Arm | Model | Case | Run | Session model | Skill calls | Outcome | Avoid |',
    '|-----|-------|------|-----|---------------|-------------|---------|-------|',
    ...finished.map(
      (run) =>
        `| ${run.arm} | ${run.model} | ${run.caseName} | ${String(run.k)} | ${run.initModel ?? '-'} | ${run.calls.length === 0 ? 'none' : run.calls.join(', ')} | ${run.outcome ?? '-'} | ${run.avoid ?? '-'} |`,
    ),
    '',
  ].join('\n');
}

function usd(amount: number): string {
  return `${amount.toFixed(2)} USD`;
}

// The command: the counts and spend first, so a part log can read them, then the report.
export function firstSkill(argv: readonly string[], roots: readonly string[]): string[] {
  const { values, positionals } = parseArgs({
    args: [...argv],
    options: { 'allow-stub': { type: 'boolean', default: false }, write: { type: 'boolean', default: false }, expand: { type: 'string' } },
    allowPositionals: true,
  });
  const [dir] = positionals;

  if (dir === undefined || positionals.length > 1) {
    throw new Error(usage);
  }

  if (values.expand !== undefined && values.expand !== expansionModel) {
    throw new Error(`only ${expansionModel} runs expand to 5 (Lars, 2026-12-13); --expand ${values.expand} is refused`);
  }

  const rows = readRuns(dir, planRuns(readRunSet(dir), roots), { allowStub: values['allow-stub'] });
  const summary = summarize(rows);
  const expanded = values.expand === undefined ? [] : [`expanded: ${String(expand(dir, rows, values.expand))} cases`];
  const spend = Object.entries(summary.spend);
  const report = renderReport(summary);

  if (values.write) {
    writeFileSync(`${forwardSlashes(dir)}/FIRST-SKILL.md`, report);
  }

  return [
    `planned runs: ${String(summary.planned)}`,
    `unfinished: ${String(summary.unfinished)}`,
    `stale: ${String(summary.stale)}`,
    `spend: ${[...spend.map(([model, amount]) => `${model} ${usd(amount)}`), `total ${usd(spend.reduce((total, [, amount]) => total + amount, 0))}`].join(', ')}`,
    ...report.trimEnd().split('\n'),
    ...expanded,
  ];
}

// Merges the model's expansion keys into recheck.json, keeping every key it held; gives back how many cases it listed.
function expand(dir: string, rows: readonly Row[], model: string): number {
  const file = `${forwardSlashes(dir)}/recheck.json`;
  const listed = expansionKeys(rows, model);
  const before = existsSync(file) ? readJson(file, recheckSchema) : {};
  const merged = mergeRecheck(before, listed);

  if (Object.keys(merged).length > 0) {
    writeFileSync(file, `${JSON.stringify(merged, null, 2)}\n`);
  }

  return Object.keys(listed).length;
}

if (isMain(import.meta.main, import.meta.filename)) {
  try {
    for (const line of firstSkill(process.argv.slice(2), evalsRoots(evalRepo(process.env)))) {
      console.log(line);
    }
  } catch (error) {
    console.error(errorMessage(error));
    process.exitCode = 1;
  }
}
