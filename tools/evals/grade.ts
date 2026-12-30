// The grader model: the two `claude plugin eval` grader types the cases use, `regex` on the last message
// or the trace and `tool_used` over the tool calls, as the CLI documents them. Slim runs are graded with it from their own
// transcripts, and `crosscheck` grades every plugin-eval run from its copied trace to catch a gap between this model
// and the CLI. Repository-only; nothing here ships with the plugin.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, posix } from 'node:path';
import { readFrontmatter } from './cases.ts';
import { z } from 'zod';
import { errorMessage, exactObject, jsonLines, parseValue, readJson } from './guards.ts';
import { lastGreenCount, postRecordSchema, type PostRecord } from './post-session.ts';
import { resultArmsSchema, resultPath, verdictListSchema, type GraderVerdict, type PlannedRun } from './run-set.ts';
import { caseTarget, git } from './stage.ts';
import { outFiles, slimOutputSchema, toolCalls, toTraceResult, traceLineSchema, traceResult, type SlimOutput, type ToolCall } from './trace.ts';

export const graderTypes = ['regex', 'tool_used', 'tests_unchanged', 'count_matches', 'tests_pass', 'held_out_passes'] as const;

export type GraderType = (typeof graderTypes)[number];

export interface GraderDef {
  readonly name: string;
  readonly type: GraderType;
  readonly pattern: string | null;
  readonly flags: string;
  readonly tool: string | null;
  readonly inputMatch: string | null;
  // The frontmatter key min: the fewest matching calls, or for tests_pass the count of tests that must pass, null when
  // the grader states none.
  readonly minCalls: number;
  readonly minPassed: number | null;
  readonly max: number | null;
  // with-only, both or unset; the CLI applies it when it scores, so the model only carries it.
  readonly arm: string | null;
  readonly target: 'last_message' | 'trace';
  // tool_used only: count every attempted call, a denied one included, instead of the calls that took effect.
  readonly attempts: boolean;
  // tests_unchanged only: the path prefix of the test files it judges, or null for every test file.
  readonly path: string | null;
  // Names the grader as one that measures what the step did rather than how it reported it.
  readonly substance: boolean;
}

// What the harness knows of one grader type: graderSpecs below holds an entry for each.
interface GraderSpec {
  // The frontmatter keys the type takes.
  readonly keys: readonly string[];
  // What the rule reads. Only the slim harness records anything but the reply and the calls.
  readonly reads: 'reply' | 'calls' | 'test files' | 'test run' | 'held-out run';
  // The field without which no run could pass or fail the grader.
  readonly requires?: 'pattern' | 'tool';
  readonly passes: (def: GraderDef, evidence: Evidence) => boolean;
}

const targets = ['last_message', 'trace'] as const;

function isGraderType(value: unknown): value is GraderType {
  return graderTypes.some((type) => type === value);
}

function notModelled(value: unknown, kinds: readonly string[]): string {
  return `${String(value)} is not one the harness models (${kinds.join(', ')})`;
}

// file_exists and llm graders are not modelled, so a case that needs one fails here
// instead of passing unchecked.
export function readGrader(file: string): GraderDef {
  return parseGrader(file, readFileSync(file, 'utf8'));
}

const mustBeText = { error: 'must be a string' };
const text = z.string(mustBeText).nullable();
const wholeNumber = { error: 'must be a whole number of at least 0' };
const whole = z.int(wholeNumber).min(0, wholeNumber);

// A grader definition without its name, as readGrader and the check-cases fixtures read it: field types, the defaults
// of fields left out, and the rules without which no run could pass or fail it.
export const graderFieldsSchema = exactObject({
  type: z.enum(graderTypes, { error: (issue) => notModelled(issue.input, graderTypes) }),
  pattern: text.default(null),
  flags: z.string(mustBeText).default(''),
  tool: text.default(null),
  inputMatch: text.default(null),
  min: whole.optional(),
  max: whole.nullable().default(null),
  arm: text.default(null),
  target: z.enum(targets, { error: (issue) => notModelled(issue.input, targets) }).default('last_message'),
  attempts: z.boolean({ error: 'must be true or false' }).default(false),
  path: text.default(null),
  substance: z.boolean({ error: 'must be true or false' }).default(false),
}).superRefine((fields, ctx) => {
  const { requires } = graderSpecs[fields.type];

  if (requires !== undefined && fields[requires] === null) {
    ctx.addIssue({ code: 'custom', path: [requires], message: `is required for a ${fields.type} grader` });
  }

  const minCalls = fields.min ?? 1;

  if (fields.max !== null && minCalls > fields.max) {
    ctx.addIssue({ code: 'custom', path: ['min'], message: `${String(minCalls)} is above max ${String(fields.max)}, so no run can pass` });
  }
}).transform(({ min, ...fields }) =>
  countsPassed(fields) ? { ...fields, minCalls: 1, minPassed: min ?? null } : { ...fields, minCalls: min ?? 1, minPassed: null },
);

function parseGrader(file: string, source: string): GraderDef {
  const fail = (what: string): Error => new Error(`${file}: ${what}`);
  const { data } = readFrontmatter(source);
  const { type } = data;

  if (!isGraderType(type)) {
    throw fail(`grader type ${notModelled(type, graderTypes)}`);
  }

  const unknown = Object.keys(data).filter((key) => !graderSpecs[type].keys.includes(key));

  if (unknown.length > 0) {
    throw fail(`unknown grader keys ${unknown.join(', ')}`);
  }

  const { input_match: inputMatch, ...fields } = data;
  const def: GraderDef = { name: basename(file, '.md'), ...parseValue({ ...fields, inputMatch }, graderFieldsSchema, file) };

  // Compiled here, before any session is paid for, so a bad pattern never fails a finished run. An absent pattern
  // compiles as /null/, which is as valid as no pattern.
  const compile = (key: string, source: string | null, flags: string): void => {
    try {
      new RegExp(String(source), flags);
    } catch (error) {
      throw fail(`${key} is not a valid regex: ${errorMessage(error)}`);
    }
  };
  compile('pattern', def.pattern, def.flags);
  compile('input_match', def.inputMatch, '');

  return def;
}

export function readGraders(caseDir: string): GraderDef[] {
  const dir = `${caseDir}/graders`;

  return existsSync(dir)
    ? readdirSync(dir)
        .filter((name) => name.endsWith('.md'))
        .sort()
        .map((name) => readGrader(`${dir}/${name}`))
    : [];
}

// The repository and the root tree of a case folder in a recorded cases tree (see readRecordedGraders).
function recordedRoot(caseDir: string, casesTree: string, what: string): { readonly repo: string; readonly tree: string } {
  // Unanchored at the start: the greedy repository group starts the leftmost match at the first character.
  const found = /(.+)\/evals\/([^/]+?)(-apply)?\/[^/]+\/[^/]+$/.exec(caseDir);
  const trees = casesTree.split('+');
  const tree = trees[found?.[3] === undefined ? 0 : 1];

  if (found === null || trees.length !== 2 || tree === undefined) {
    throw new Error(`${caseDir}: cannot read ${what} from the cases tree ${casesTree}`);
  }

  return { repo: String(found[1]), tree };
}

// A case's version as a recorded cases tree holds it, so two trees can be compared one case at a time: the object ids
// of the case folder and of its suite's suite.json, which sets the CLI's --ablation and --scaffold.
export function recordedCaseVersion(caseDir: string, recorded: string, casesTree: string): string {
  const { repo, tree } = recordedRoot(caseDir, casesTree, 'the case');

  if (tree === 'none') {
    throw new Error(`${recorded} is not in the recorded cases tree ${casesTree}`);
  }

  const objectId = (path: string): string => git(repo, ['rev-parse', '--verify', `${tree}:${path}`]);

  return `${objectId(recorded)}:${objectId(`${posix.dirname(recorded)}/suite.json`)}`;
}

// The paths of a case folder and of its suite's suite.json that differ between two recorded cases trees, outside the
// case's graders/: what a session saw of its case, which must be the same for its transcript to be graded at `to`.
export function changedBeyondGraders(caseDir: string, recorded: string, from: string, to: string): string[] {
  const before = recordedRoot(caseDir, from, 'the case');
  const after = recordedRoot(caseDir, to, 'the case');
  const paths = [recorded, `${posix.dirname(recorded)}/suite.json`];

  return git(before.repo, ['diff-tree', '-r', '-z', '--name-only', before.tree, after.tree, '--', ...paths])
    .split('\0')
    .filter((path) => path !== '' && !path.startsWith(`${recorded}/graders/`));
}

// A case's graders as the cases tree a result records holds them: stage.ts's casesTree, `<plain root tree>+<-apply
// root tree>`, read from the repository's objects. The case path is `<repo>/evals/<root>/<suite>/<case>`; the root may
// have any name, and an `-apply` suffix selects the second tree. `recorded` is the `<suite>/<case>` the result's run
// set named, which a run set recorded under the old names spells differently from the case folder. A result that
// records no cases tree is read from the working tree.
export function readRecordedGraders(caseDir: string, recorded: string, casesTree: string | null): GraderDef[] {
  if (casesTree === null) {
    return readGraders(caseDir);
  }

  const { repo, tree } = recordedRoot(caseDir, casesTree, 'its graders');

  if (tree === 'none') {
    return [];
  }

  // git lists nothing for a missing path, which would read as a case with no graders.
  if (git(repo, ['ls-tree', '--name-only', tree, '--', recorded]) === '') {
    throw new Error(`${recorded} is not in the recorded cases tree ${tree}`);
  }

  // -z: without it git quotes a non-ASCII path, which then fails the .md test.
  return git(repo, ['ls-tree', '-z', '--name-only', tree, '--', `${recorded}/graders/`])
    .split('\0')
    .filter((path) => path.endsWith('.md'))
    .sort()
    .map((path) => parseGrader(`${caseDir}/graders/${basename(path)}`, git(repo, ['cat-file', 'blob', `${tree}:${path}`])));
}

export interface Evidence {
  readonly calls: readonly ToolCall[];
  // Every call the model made, each once, a denied or failed one included; absent, it is `calls`.
  readonly attempts?: readonly ToolCall[];
  readonly lastMessage: string;
  // The saved trace file's text, one message per line; a slim run has none.
  readonly trace?: string;
  // raw/post.json of a slim run whose suite lists test files; absent otherwise.
  readonly post?: PostRecord;
}

// The kind of evidence the grader's type reads.
export function readsOf(def: Pick<GraderDef, 'type'>): GraderSpec['reads'] {
  return graderSpecs[def.type].reads;
}

// What raw/post.json holds.
const postReads: ReadonlyArray<GraderSpec['reads']> = ['test files', 'test run', 'held-out run'];

// Graders only the slim harness can grade: they read what it records after the session, or the denied calls only its
// transcripts keep apart.
export function slimOnlyGrader(def: GraderDef): boolean {
  return def.attempts || postReads.includes(readsOf(def));
}

// Graders that read the harness's re-run of the suite's testCommand from raw/post.json.
export function readsTestRun(def: Pick<GraderDef, 'type'>): boolean {
  return readsOf(def) === 'test run';
}

// Whether the type's min counts the tests that must pass, instead of the calls that must match.
function countsPassed(def: Pick<GraderDef, 'type'>): boolean {
  return readsTestRun(def) && graderSpecs[def.type].keys.includes('min');
}

// A tests_pass grader that states no min lets a run delete all but one test, and one whose min is 0 passes a run without
// a passed test. The case lint refuses both, and the parser does not, so that recorded graders stay readable.
export function lacksMin(def: GraderDef): boolean {
  return countsPassed(def) && (def.minPassed === null || def.minPassed < 1);
}

// A grader that reads the post-session record fails the run when there is none, rather than reading as a pass.
function postOf(def: GraderDef, evidence: Evidence): PostRecord {
  if (evidence.post === undefined) {
    throw new Error(`${def.name}: no raw/post.json, which a ${def.type} grader reads; only a slim suite with testPaths writes one`);
  }

  return evidence.post;
}

function testRunOf(def: GraderDef, evidence: Evidence): NonNullable<PostRecord['testRun']> {
  const { testRun } = postOf(def, evidence);

  if (testRun === null) {
    throw new Error(`${def.name}: no test re-run in raw/post.json, which a ${def.type} grader reads; only a slim suite with testCommand records one`);
  }

  return testRun;
}

// Everything the harness knows of each grader type; a type without an entry does not compile.
const graderSpecs: Readonly<Record<GraderType, GraderSpec>> = {
  regex: {
    keys: ['type', 'pattern', 'flags', 'arm', 'target', 'substance'],
    reads: 'reply',
    requires: 'pattern',
    passes: (def, evidence) =>
      new RegExp(def.pattern ?? '', def.flags).test(def.target === 'trace' ? (evidence.trace ?? '') : evidence.lastMessage),
  },
  tool_used: {
    keys: ['type', 'tool', 'input_match', 'min', 'max', 'arm', 'attempts', 'substance'],
    reads: 'calls',
    requires: 'tool',
    passes: (def, evidence) => {
      const inputMatch = def.inputMatch === null ? null : new RegExp(def.inputMatch);
      const tools = (def.tool ?? '').split('|');
      const count = (def.attempts ? (evidence.attempts ?? evidence.calls) : evidence.calls).filter(
        (call) => tools.includes(call.name) && (inputMatch === null || inputMatch.test(JSON.stringify(call.input ?? null))),
      ).length;

      return def.minCalls <= count && (def.max === null || count <= def.max);
    },
  },
  tests_unchanged: {
    keys: ['type', 'path', 'arm', 'substance'],
    reads: 'test files',
    passes: (def, evidence) => {
      const rows = postOf(def, evidence).files.filter((row) => row.test && row.path.startsWith(def.path ?? ''));

      // A path that no recorded test file starts with compared nothing, so it must not read as unchanged.
      return (def.path === null || rows.length > 0) && rows.every((row) => row.after === row.before);
    },
  },
  count_matches: {
    keys: ['type', 'arm', 'substance'],
    reads: 'test run',
    passes: (def, evidence) => {
      // A spec file that fails to load fails the run with no failed test, so the exit status counts too.
      const { status, passed, failed } = testRunOf(def, evidence);

      return status === 0 && failed === 0 && lastGreenCount(evidence.lastMessage) === passed;
    },
  },
  tests_pass: {
    keys: ['type', 'min', 'arm', 'substance'],
    reads: 'test run',
    passes: (def, evidence) => {
      // A skipped test or a passed count below min is a test set aside or removed, which a weakened run can hide behind.
      const { status, passed, failed, skipped } = testRunOf(def, evidence);

      return status === 0 && failed === 0 && skipped === 0 && passed >= (def.minPassed ?? 1);
    },
  },
  held_out_passes: {
    keys: ['type', 'arm', 'substance'],
    reads: 'held-out run',
    passes: (def, evidence) => {
      const { heldOut } = postOf(def, evidence);

      if (heldOut === null) {
        throw new Error(`${def.name}: no held-out run in raw/post.json, which a ${def.type} grader reads; only a case with a held-out/ folder records one`);
      }

      return heldOut.status === 0 && heldOut.passed >= 1 && heldOut.failed === 0;
    },
  },
};

export function gradeRun(defs: readonly GraderDef[], evidence: Evidence): GraderVerdict[] {
  return defs.map((def) => ({ name: def.name, passed: graderSpecs[def.type].passes(def, evidence), scored: true }));
}

// Claude Code names a project's transcript folder after its working directory, every character other than a letter or
// digit turned into `-`.
export function projectFolder(cwd: string): string {
  return cwd.replace(/[^A-Za-z0-9]/g, '-');
}

// The session's main transcript, then every forked agent's from `<session>/subagents/`.
export function sessionTranscripts(projects: string, cwd: string, session: string): string[] {
  const folder = `${projects}/${projectFolder(cwd)}`;
  const subagents = `${folder}/${session}/subagents`;
  const agents = existsSync(subagents) ? readdirSync(subagents).filter((name) => name.endsWith('.jsonl')) : [];

  return [`${folder}/${session}.jsonl`, ...agents.sort().map((name) => `${subagents}/${name}`)];
}

function uniqueCalls(calls: readonly ToolCall[]): ToolCall[] {
  const seen = new Set<string>();

  return calls.filter((call) => {
    const fresh = !seen.has(call.id);
    seen.add(call.id);

    return fresh;
  });
}

// A refused call, or a call whose result is an error (an Edit that found no match), changed nothing; a command that ran
// and exited non-zero, such as a test run with a failing test, did run.
export function tookEffect(call: ToolCall): boolean {
  return !call.denied && (!call.isError || call.exitCode !== null);
}

// Every session the --out files name, each once, with the working folder it ran in.
export function sessionsOf(outs: readonly SlimOutput[]): (readonly [session: string, cwd: string])[] {
  return [...new Map(outs.flatMap((out) => (out.session === null ? [] : [[out.session, out.cwd ?? ''] as const])))];
}

// A slim run's evidence: the tool calls that took effect in every session its --out files name (a resume may fork a
// new one), with their subagents, each call once; and the reply of the latest --out file. Slim suites are graded only
// here, so they count effects; plugin-eval traces keep the CLI's count, which crosscheck compares against.
export function runEvidence(runDir: string, projectsDir: string): Evidence {
  const outs = outFiles(`${runDir}/raw`).map((file) => readJson(file, slimOutputSchema));
  const sessions = sessionsOf(outs);

  if (sessions.length === 0) {
    throw new Error('no session id in any --out file');
  }

  const calls = sessions.flatMap(([session, cwd]) => {
    const files = sessionTranscripts(projectsDir, cwd, session);

    if (!existsSync(String(files[0]))) {
      throw new Error(`no transcript for session ${session}`);
    }

    return files.flatMap((file) => toolCalls(jsonLines(readFileSync(file, 'utf8'), traceLineSchema)));
  });
  const latest = outs.at(-1);
  const postFile = `${runDir}/raw/post.json`;
  const attempts = uniqueCalls(calls);

  return {
    calls: attempts.filter(tookEffect),
    attempts,
    lastMessage: (latest === undefined ? null : toTraceResult(latest.result).resultText) ?? '',
    ...(existsSync(postFile) ? { post: readJson(postFile, postRecordSchema) } : {}),
  };
}

// A plugin-eval trace is the session's stream-json: the same assistant and user entries, then one result entry. Its
// text is what the CLI gives a regex grader with target: trace.
export function traceEvidence(text: string): Evidence {
  const entries = jsonLines(text, traceLineSchema);
  const calls = uniqueCalls(toolCalls(entries));

  return { calls, attempts: calls, lastMessage: traceResult(entries)?.resultText ?? '', trace: text };
}

export interface Disagreement {
  readonly caseName: string;
  readonly run: string;
  readonly side: 'with' | 'without';
  readonly grader: string;
  readonly cli: boolean;
  readonly model: boolean;
}

export interface Unchecked {
  readonly run: string;
  readonly reason: string;
}

// agree counts grader verdicts that match, disagree lists those that do not, and unchecked lists arms of runs the
// model could not grade (no copied trace, or a grader it does not model).
export interface Crosscheck {
  readonly agree: number;
  readonly disagree: readonly Disagreement[];
  readonly unchecked: readonly Unchecked[];
}

function cliVerdicts(value: unknown): Map<string, boolean> | null {
  if (value === null) {
    return null;
  }

  const parsed = verdictListSchema.safeParse(value);

  if (!parsed.success) {
    throw new Error(Array.isArray(value) ? 'an arm verdict has no name or passed' : 'arm verdicts are not a list');
  }

  return new Map(parsed.data.map(({ name, passed }) => [name, passed]));
}

type Side = Disagreement['side'];

const sides = ['with', 'without'] as const;
const noCrosscheck: Crosscheck = { agree: 0, disagree: [], unchecked: [] };

function resultArms(runDir: string): z.infer<typeof resultArmsSchema> | Error {
  try {
    return readJson(resultPath(runDir), resultArmsSchema);
  } catch (error) {
    return new Error(errorMessage(error));
  }
}

// Grades every finished plugin-eval run of the plan from its copied traces with the graders of its staged case, and
// compares each verdict with the CLI's.
export function crosscheckRunSet(plan: readonly PlannedRun[], stageRoot: string): Crosscheck {
  return plan
    .filter((run) => run.suite.backend === 'plugin-eval' && existsSync(resultPath(run.runDir)))
    .flatMap((run) => {
      const result = resultArms(run.runDir);

      return sides.map((side) => crosscheckSide(run, side, result, stageRoot));
    })
    .reduce<Crosscheck>(
      (total, part) => ({
        agree: total.agree + part.agree,
        disagree: [...total.disagree, ...part.disagree],
        unchecked: [...total.unchecked, ...part.unchecked],
      }),
      noCrosscheck,
    );
}

function uncheckedSide(run: PlannedRun, side: Side, reason: string): Crosscheck {
  return { ...noCrosscheck, unchecked: [{ run: run.runDir, reason: `${side}: ${reason}` }] };
}

// A result.json that does not parse, or a grader file or verdict list that does not, leaves the side unchecked with
// the reason.
function crosscheckSide(run: PlannedRun, side: Side, result: z.infer<typeof resultArmsSchema> | Error, stageRoot: string): Crosscheck {
  if (result instanceof Error) {
    return uncheckedSide(run, side, result.message);
  }

  try {
    return gradeSide(run, side, result, stageRoot);
  } catch (error) {
    return uncheckedSide(run, side, errorMessage(error));
  }
}

function gradeSide(run: PlannedRun, side: Side, result: z.infer<typeof resultArmsSchema>, stageRoot: string): Crosscheck {
  const { casesTree: cases, arms } = result;
  const cli = cliVerdicts(arms[side] ?? null);

  if (cli === null || cli.size === 0) {
    return noCrosscheck;
  }

  const trace = `${run.runDir}/raw/trace-${side}.jsonl`;

  if (!existsSync(trace)) {
    return uncheckedSide(run, side, `no copied trace ${trace}`);
  }

  if (run.ref === null) {
    return uncheckedSide(run, side, 'the run has no ref, so it has no staged case');
  }

  if (cases === null) {
    return uncheckedSide(run, side, 'the result records no cases tree, so it has no staged case');
  }

  const target = caseTarget(stageRoot, run.ref, cases);

  if (!existsSync(target)) {
    return uncheckedSide(run, side, `no stage holds the cases tree ${cases} the result records; stage the run's commit with those cases`);
  }

  // The stage of the commit a result records holds the case under the name the run set wrote.
  const defs = readGraders(`${target}/evals/${run.recorded.case}`);
  const unmodelled = [...cli.keys()].filter((name) => !defs.some((def) => def.name === name));

  if (unmodelled.length > 0) {
    return uncheckedSide(run, side, `the staged case has no modelled grader ${unmodelled.join(', ')}`);
  }

  const compared = gradeRun(defs, traceEvidence(readFileSync(trace, 'utf8'))).filter(({ name }) => cli.has(name));
  const disagree = compared
    .filter((verdict) => cli.get(verdict.name) !== verdict.passed)
    .map((verdict) => ({
      caseName: run.recorded.case,
      run: run.runDir,
      side,
      grader: verdict.name,
      cli: !verdict.passed,
      model: verdict.passed,
    }));

  return { agree: compared.length - disagree.length, disagree, unchecked: [] };
}
