// The slim `claude -p` backend, through run-slim.ts, for cases that must run tests. Each run gets its own working
// folder below _TDDUX_INTERNAL_EVAL_SLIM_ROOT, and a stopped run continues its own session with `--resume`. Repository-only;
// nothing here ships with the plugin.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { isPlainRelativePath, readCaseYaml } from './cases.ts';
import { z } from 'zod';
import { errorMessage, readJson } from './guards.ts';
import { runFolder, settleRun, stageDir, type Normalized, type PlannedRun, type RunOutcome, type Trees } from './run-set.ts';
import { scriptOrBinary, spawnLogged, type Command } from './spawn.ts';
import { gradeRun, projectFolder, readGraders, runEvidence, type GraderDef } from './grade.ts';
import { assertHeldOutNotShipped, hashRunFolder, refuseLeftHeldOut, runPostStep, type HeldOutFile, type PostStepInput } from './post-session.ts';
import { assertBelowRuns, copyTemplate } from './run-folders.ts';
import { cleanEnv, type Toolchain } from './templates.ts';
import {
  limitStopped,
  modelRefusal,
  namesModel,
  outFiles,
  slimOutputSchema,
  toTraceResult,
  usageTokens,
  type SlimOutput,
} from './trace.ts';
import { undoRecord, writeUndoRecord } from './undos.ts';

export function runSlimCommand(env: NodeJS.ProcessEnv): Command {
  return scriptOrBinary(env['_TDDUX_INTERNAL_EVAL_RUN_SLIM'] ?? join(homedir(), '.claude/references/slim-claude-p/run-slim.ts'));
}

export interface SlimInput {
  readonly cwd: string;
  readonly rawDir: string;
  readonly model: string;
  readonly timeoutMinutes: number;
  readonly pluginDir: string | null;
  readonly allow: string | null;
  readonly deny: string | null;
}

// A suite's allow list names the staged plugin folder as {plugin}, since its path depends on the checkout and the
// ref. Permission rules match Windows paths in POSIX form (D:\x is /d/x) and take // for a path from the root. With
// no plugin (the no-plugin arm) a rule naming {plugin} is dropped.
function expandAllow(allow: string, pluginDir: string | null): string {
  if (pluginDir === null) {
    return allow.replaceAll(/\s*[A-Za-z]+\(\{plugin\}[^)]*\)/g, '').trim();
  }

  if (/[\s()]/.test(pluginDir)) {
    throw new Error(`the plugin folder ${pluginDir} holds a space or a parenthesis, which an allow rule cannot carry`);
  }

  const posix = pluginDir.replaceAll('\\', '/').replace(/^([A-Za-z]):/, (_drive, letter: string) => `/${letter.toLowerCase()}`);

  return allow.replaceAll('{plugin}', `/${posix}`);
}

// Each whole rule Bash(npx <tool> *) or Bash(npx <tool>:*) gains the tool's no-install spellings and its bin paths
// after it, with the rule's own suffix; any other rule passes unchanged.
function withNoInstallSpellings(allow: string): string {
  return allow.replaceAll(/(?<=^|\s)Bash\(npx ([^\s()-][^\s()]*)( \*|:\*)\)(?=\s|$)/g, (rule, tool: string, suffix: string) =>
    [
      rule,
      ...['npx --no-install', 'npx --no', 'npx --no --', 'npm exec --no', 'npm exec --no --'].map((prefix) => `Bash(${prefix} ${tool}${suffix})`),
      ...['./node_modules/.bin/', 'node_modules/.bin/'].map((bin) => `Bash(${bin}${tool}${suffix})`),
    ].join(' '),
  );
}

// No rules folder: the session sees the plugin under test and nothing of the maintainer's setup. --offline replaces
// the maintainer's allow list with run-slim's read-only one and denies the network tools, so the suite's own allow
// list is all a run may do beyond reading; dontAsk refuses a call that allow list does not cover instead of passing
// it to the auto-mode classifier, so an allowed npx tool also gets the spellings that only keep npm from installing it.
export function slimArgs(input: SlimInput): string[] {
  return [
    ...['--cwd', input.cwd, '--prompt-file', `${input.rawDir}/prompt.txt`, '--out', `${input.rawDir}/result.json`],
    ...['--model', input.model, '--rules', 'none', '--timeout-min', String(input.timeoutMinutes)],
    ...['--offline', '--permission-mode', 'dontAsk'],
    ...(input.pluginDir === null ? [] : ['--plugin-dir', input.pluginDir]),
    ...(input.allow === null ? [] : ['--allow', expandAllow(withNoInstallSpellings(input.allow), input.pluginDir)]),
    ...(input.deny === null ? [] : ['--deny', input.deny]),
  ];
}

function nextResume(rawDir: string): number {
  const last = outFiles(rawDir)
    .map((file) => /result-resume-(\d+)\.json$/.exec(file)?.[1])
    .filter((number) => number !== undefined)
    .map(Number);

  return Math.max(0, ...last) + 1;
}

// A stopped run goes on in its own session, from continue.txt, into the next result-resume-<n>.json.
export function resumeArgs(input: SlimInput, session: string): string[] {
  const args = slimArgs(input);
  args[args.indexOf('--prompt-file') + 1] = `${input.rawDir}/continue.txt`;
  args[args.indexOf('--out') + 1] = `${input.rawDir}/result-resume-${String(nextResume(input.rawDir))}.json`;

  return [...args, '--resume', session];
}

// raw/started.json, written as a slim run starts; a run reads only startedAt and cwd back.
export const slimStartedSchema = z.object({ startedAt: z.string(), cwd: z.string() });

function readStarted(runDir: string): z.infer<typeof slimStartedSchema> | null {
  const file = `${runDir}/raw/started.json`;

  return existsSync(file) ? readJson(file, slimStartedSchema) : null;
}

const startedArgvSchema = z.object({ argv: z.array(z.unknown()).optional() });

// The --permission-mode the run's session started under, read from the run-slim argv raw/started.json records; null
// when the run has no started.json or its argv passed no mode, as runs from before slimArgs passed one.
export function startedPermissionMode(runDir: string): string | null {
  const file = `${runDir}/raw/started.json`;

  if (!existsSync(file)) {
    return null;
  }

  const mode = readJson(file, startedArgvSchema).argv?.find((_value, index, argv) => argv[index - 1] === '--permission-mode');

  return typeof mode === 'string' ? mode : null;
}

const transcriptName = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.jsonl$/;

// The latest --out file names the session. A session killed before it printed anything left none, so then the run's
// own transcript folder does: each run has its own working folder, so one transcript written since the run started is
// that run's. Zero or two candidates give null: rerun it.
export function sessionId(runDir: string, projectsDir: string): string | null {
  const latest = outFiles(`${runDir}/raw`).at(-1);
  const fromOut = latest === undefined ? null : readJson(latest, slimOutputSchema).session;

  if (fromOut !== null) {
    return fromOut;
  }

  const started = readStarted(runDir);

  if (started === null) {
    return null;
  }

  const folder = `${projectsDir}/${projectFolder(started.cwd)}`;
  const since = Date.parse(started.startedAt);
  const candidates = existsSync(folder)
    ? readdirSync(folder).flatMap((name) => {
        const session = transcriptName.exec(name)?.[1];

        return session !== undefined && statSync(`${folder}/${name}`).mtimeMs >= since ? [session] : [];
      })
    : [];

  return candidates.length === 1 ? (candidates[0] ?? null) : null;
}

// Short, so a copied node_modules stays under the Windows path limit; below the slim root, outside the home folder and
// this repository, so no CLAUDE.md above it loads. The checkout is in the key, so two checkouts never share a folder.
export function slimCwd(slimRoot: string, checkout: string, run: PlannedRun): string {
  const key = `${checkout}\n${runFolder(run.arm, run.model, run.recorded.case, run.k)}`;

  return `${slimRoot}/runs/${run.runSetName}-${createHash('sha256').update(key).digest('hex').slice(0, 12)}`;
}

function freshCwd(slimRoot: string, cwd: string): void {
  assertBelowRuns(slimRoot, cwd, 'delete');
  rmSync(cwd, { recursive: true, force: true });
  mkdirSync(cwd, { recursive: true });
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

function usedModels(output: SlimOutput): string[] {
  return Object.keys(output.result.modelUsage ?? {});
}

export interface SlimMeta extends Trees {
  readonly binary: string;
}

// Seconds and turns are each part's own; cost and tokens are running totals of the session every resume continues.
export function normalizeSlim(run: PlannedRun, outs: readonly SlimOutput[], latest: SlimOutput | null, meta: SlimMeta): Normalized {
  if (latest === null) {
    return { outcome: 'failed', reason: 'run-slim wrote no --out file' };
  }

  const text = toTraceResult(latest.result).resultText;

  // A session the usage limit ended exits 0; its result text decides.
  if (limitStopped(text, latest.result)) {
    return { outcome: 'limit', reason: `usage limit: ${String(text)}` };
  }

  if (latest.status !== 0 || latest.result.is_error !== false) {
    return { outcome: 'failed', reason: `the session ended with status ${String(latest.status)} or an error result` };
  }

  const used = [...new Set(outs.flatMap(usedModels))];
  const ran = used.find((model) => namesModel(run.model, model)) ?? used[0] ?? null;
  const refusal = modelRefusal(run.model, ran, used);

  if (refusal !== null) {
    return { outcome: 'failed', reason: refusal };
  }

  const facts = outs.map((output) => toTraceResult(output.result));
  const tokens = outs.map((output) => usageTokens(output.result.modelUsage));
  const started = readStarted(run.runDir);

  return {
    outcome: 'done',
    result: {
      schemaVersion: 1,
      backend: 'slim',
      runSet: run.runSetName,
      arm: run.arm,
      ref: run.ref,
      pluginTree: meta.pluginTree,
      casesTree: meta.casesTree,
      suite: run.recorded.suite,
      case: run.recorded.case,
      k: run.k,
      requestedModel: run.model,
      initModel: ran,
      modelsUsed: used,
      claudeCodeVersion: null,
      binary: meta.binary,
      startedAt: started?.startedAt ?? '',
      seconds: Math.round(sum(outs.map(({ ms }) => ms)) / 1000),
      turns: sum(facts.map(({ turns }) => turns)),
      costUsd: Math.max(0, ...facts.map(({ costUsd }) => costUsd)),
      judgeCostUsd: 0,
      tokens: {
        input: Math.max(0, ...tokens.map(({ input }) => input)),
        output: Math.max(0, ...tokens.map(({ output }) => output)),
        cacheRead: Math.max(0, ...tokens.map(({ cacheRead }) => cacheRead)),
        cacheCreation: Math.max(0, ...tokens.map(({ cacheCreation }) => cacheCreation)),
      },
      maxTurns: false,
      graded: false,
      arms: { with: [], without: null },
    },
  };
}

// Only a run that took raw/pre.json before its session gets the post step, in the working folder it started in.
function postStep(run: PlannedRun, post: PostInputs): void {
  const rawDir = `${run.runDir}/raw`;

  if (!existsSync(`${rawDir}/pre.json`)) {
    return;
  }

  const started = readStarted(run.runDir);

  if (started === null) {
    throw new Error(`${rawDir}/pre.json has no started.json naming the run's working folder`);
  }

  runPostStep({ rawDir, cwd: started.cwd, testCommand: run.suite.testCommand, ...post });
}

// What the post step takes beyond the run: the toolchain it runs Vitest with, and the case's held-out files as read
// before the first spawn.
export type PostInputs = Pick<PostStepInput, 'toolchain' | 'heldOut'>;

// A finished session is graded from its own transcripts with the case's graders, as read when `run` found the
// cases committed, so an edit made while runs go on never grades them; a session whose transcript is gone cannot be
// graded, so it fails.
function graded(run: PlannedRun, normalized: Normalized, projectsDir: string, graders: readonly GraderDef[], post: PostInputs): Normalized {
  if (normalized.outcome !== 'done') {
    return normalized;
  }

  try {
    postStep(run, post);
    const verdicts = gradeRun(graders, runEvidence(run.runDir, projectsDir));
    writeUndoRecord(run.runDir, undoRecord(run.runDir, projectsDir));

    return { outcome: 'done', result: { ...normalized.result, graded: true, arms: { with: verdicts, without: null } } };
  } catch (error) {
    return { outcome: 'failed', reason: errorMessage(error) };
  }
}

// Reads what the invocation that just ended wrote (outFile) and every earlier part, grades it and settles the run.
export function settleSlim(
  run: PlannedRun,
  outFile: string,
  status: number | null,
  meta: SlimMeta,
  projectsDir: string,
  graders: readonly GraderDef[],
  post: PostInputs,
): RunOutcome {
  const outs = outFiles(`${run.runDir}/raw`).map((file) => readJson(file, slimOutputSchema));
  const latest = existsSync(outFile) ? readJson(outFile, slimOutputSchema) : null;

  return settleRun(run.runDir, graded(run, normalizeSlim(run, outs, latest, meta), projectsDir, graders, post), status);
}

export interface SlimContext {
  readonly stageRoot: string;
  readonly slimRoot: string;
  // The checkout's absolute root, in forward slashes.
  readonly checkout: string;
  readonly runSlim: Command;
  readonly projectsDir: string;
  readonly trees: (run: PlannedRun) => Trees;
  // Built template folders by template name, for suites with a target.
  readonly templates: ReadonlyMap<string, string>;
  // What each case folder held when the uncommitted-cases check passed, by case folder.
  readonly cases: ReadonlyMap<string, CaseInputs>;
  // Runs Vitest for the post step.
  readonly toolchain: Toolchain;
}

function postInputs(run: PlannedRun, ctx: SlimContext): PostInputs {
  return { toolchain: ctx.toolchain, heldOut: caseInputs(run, ctx).heldOut };
}

export interface CaseInputs {
  readonly graders: readonly GraderDef[];
  readonly scaffold: Buffer | null;
  readonly heldOut: readonly HeldOutFile[];
}

export function readCaseInputs(caseDir: string): CaseInputs {
  const script = scaffoldScript(caseDir);

  return { graders: readGraders(caseDir), scaffold: script === null ? null : readFileSync(script), heldOut: readHeldOut(caseDir) };
}

// The files below the case's held-out/ folder, each at the same path in the run folder, read before the first spawn.
function readHeldOut(caseDir: string): HeldOutFile[] {
  const folder = `${caseDir}/held-out`;

  if (!existsSync(folder)) {
    return [];
  }

  const paths = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => relative(folder, join(entry.parentPath, entry.name)).replaceAll(sep, '/'))
    .sort();
  const odd = paths.find((path) => !isPlainRelativePath(path));

  if (odd !== undefined) {
    throw new Error(`${folder}: held-out files must have paths of plain segments, not ${JSON.stringify(odd)}`);
  }

  return paths.map((path) => ({ path, bytes: readFileSync(`${folder}/${path}`) }));
}

function caseInputs(run: PlannedRun, ctx: SlimContext): CaseInputs {
  const inputs = ctx.cases.get(run.caseInfo.dir);

  if (inputs === undefined) {
    throw new Error(`the inputs of ${run.caseInfo.name} were not read before the first spawn`);
  }

  return inputs;
}

// The case's committed scaffold script, from case.yaml context.scaffold_script, or null when it has none.
export function scaffoldScript(caseDir: string): string | null {
  const file = `${caseDir}/case.yaml`;
  const script = existsSync(file) ? readCaseYaml(readFileSync(file, 'utf8')).scaffoldScript : null;

  if (script === null) {
    return null;
  }

  if (!isPlainRelativePath(script)) {
    throw new Error(`${file}: scaffold_script must name a file inside the case folder, not ${JSON.stringify(script)}`);
  }

  return `${caseDir}/${script}`;
}

export function slimPluginDir(stageRoot: string, run: PlannedRun): string | null {
  return run.ref === null ? null : `${stageDir(stageRoot, run.ref)}/plugin`;
}

export function slimInput(run: PlannedRun, ctx: SlimContext): SlimInput {
  return {
    cwd: slimCwd(ctx.slimRoot, ctx.checkout, run),
    rawDir: `${run.runDir}/raw`,
    model: run.model,
    timeoutMinutes: run.suite.timeoutMinutes,
    pluginDir: slimPluginDir(ctx.stageRoot, run),
    allow: run.suite.allow,
    deny: run.suite.deny,
  };
}

// The --heavy-lock and --lock-owner flags of run, rerun and resume.
export interface LockFlags {
  readonly path: string | undefined;
  readonly owner: string | undefined;
}

export function heavyLockOf(flags: LockFlags): { readonly path: string; readonly owner: string } {
  const { path, owner } = flags;

  if (path === undefined || path === '') {
    throw new Error('pass --heavy-lock <path to heavy-lock.ts>');
  }

  if (owner === undefined || owner === '') {
    throw new Error('pass --lock-owner <name>');
  }

  return { path, owner };
}

function heavyLock(lock: string, args: readonly string[]): number {
  return spawnSync(process.execPath, [lock, ...args], { stdio: 'inherit' }).status ?? 1;
}

// `heavy`: a stub run of a suite that runs a test suite. `timing`: a paid run, whose cost and wall clock are
// measured, so peers hold their machine load until it ends.
export type LockMode = 'none' | 'heavy' | 'timing';

export async function withHeavyLock<T>(
  mode: LockMode,
  task: string,
  minutes: number,
  work: () => Promise<T>,
  flags: LockFlags,
): Promise<T> {
  if (mode === 'none') {
    return work();
  }

  const { path: lock, owner } = heavyLockOf(flags);
  const slot = ['--owner', owner, '--task', task, '--minutes', String(minutes)];
  const acquire = ['acquire', ...slot, ...(mode === 'timing' ? ['--timing'] : []), '--pid', String(process.pid)];
  heavyLock(lock, ['wait', ...slot]);

  for (let code = heavyLock(lock, acquire); code !== 0;) {
    if (code === 4) {
      heavyLock(lock, ['wait', ...slot]);
    } else if (code !== 2) {
      throw new Error(`heavy-lock acquire exited ${String(code)}`);
    }

    await new Promise((done) => setTimeout(done, 30_000));
    code = heavyLock(lock, acquire);
  }

  try {
    return await work();
  } finally {
    heavyLock(lock, ['release', '--owner', owner]);
  }
}

function metaOf(run: PlannedRun, ctx: SlimContext): SlimMeta {
  return { binary: ctx.runSlim.prefix[0] ?? ctx.runSlim.file, ...ctx.trees(run) };
}

// The bash that runs scaffold scripts: Git Bash on Windows unless _TDDUX_INTERNAL_EVAL_BASH names another.
export function bashOf(env: NodeJS.ProcessEnv, platform: NodeJS.Platform = process.platform): string {
  return env['_TDDUX_INTERNAL_EVAL_BASH'] ?? (platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash');
}

// The `plugin eval` scaffold contract, kept for slim runs: bash runs the script in the run's folder for at most 120 s
// with PATH, a temp HOME and TMPDIR only. The script runs from the bytes it is handed, kept as raw/scaffold.sh, and its
// output goes to raw/scaffold.*.txt.
export function runScaffold(bytes: Buffer, cwd: string, rawDir: string, env: NodeJS.ProcessEnv): void {
  const home = mkdtempSync(join(tmpdir(), 'tddux-eval-home-'));
  const script = `${rawDir}/scaffold.sh`;
  mkdirSync(rawDir, { recursive: true });
  writeFileSync(script, bytes);

  try {
    const result = spawnSync(bashOf(env), [script], {
      cwd,
      env: cleanEnv(env, home),
      encoding: 'utf8',
      // Stryker disable next-line MuirProteusJsNumericLiteral: 120 s +/-1 ms; no script can end inside that one millisecond reproducibly, so no run tells them apart
      timeout: 120_000,
      // Stryker disable next-line BooleanLiteral: windowsHide only keeps a console window from showing on Windows; no output, status or file changes
      windowsHide: true,
    });
    writeFileSync(`${rawDir}/scaffold.stdout.txt`, result.stdout ?? '');
    writeFileSync(`${rawDir}/scaffold.stderr.txt`, result.stderr ?? '');

    if (result.status !== 0) {
      throw new Error(`scaffold ${script} exited ${String(result.status)}${result.error === undefined ? '' : ` (${result.error.message})`}`);
    }
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

export async function startSlimRun(run: PlannedRun, ctx: SlimContext): Promise<RunOutcome> {
  const input = slimInput(run, ctx);
  const args = slimArgs(input);
  const { scaffold, heldOut } = caseInputs(run, ctx);
  freshCwd(ctx.slimRoot, input.cwd);

  if (run.suite.target !== null) {
    const template = ctx.templates.get(run.suite.target);

    if (template === undefined) {
      throw new Error(`template ${run.suite.target} was not built`);
    }

    copyTemplate(template, input.cwd, ctx.slimRoot);
  }

  mkdirSync(input.rawDir, { recursive: true });
  const startedAt = new Date().toISOString();
  writeFileSync(
    `${input.rawDir}/started.json`,
    `${JSON.stringify({ startedAt, cwd: input.cwd, argv: [...ctx.runSlim.prefix, ...args] }, null, 2)}\n`,
  );

  try {
    if (scaffold !== null) {
      runScaffold(scaffold, input.cwd, input.rawDir, process.env);
    }

    // Taken once, before the session, so a resume never takes it again over the session's edits.
    if (run.suite.testPaths.length > 0) {
      const pre = hashRunFolder(input.cwd, run.suite.testPaths);
      writeFileSync(`${input.rawDir}/pre.json`, `${JSON.stringify(pre, null, 2)}\n`);
      assertHeldOutNotShipped(pre, heldOut);
    }
  } catch (error) {
    return settleRun(run.runDir, { outcome: 'failed', reason: errorMessage(error) }, null);
  }

  writeFileSync(`${input.rawDir}/prompt.txt`, run.caseInfo.body);
  const { status } = await spawnLogged(ctx.runSlim, args, input.rawDir, 'run-slim');

  return settleSlim(run, `${input.rawDir}/result.json`, status, metaOf(run, ctx), ctx.projectsDir, caseInputs(run, ctx).graders, postInputs(run, ctx));
}

// A run goes on in the folder it started in, as raw/started.json records it, so a change of key strands no run.
export async function resumeSlimRun(run: PlannedRun, ctx: SlimContext, session: string): Promise<RunOutcome> {
  const computed = slimInput(run, ctx);
  const input = { ...computed, cwd: readStarted(run.runDir)?.cwd ?? computed.cwd };
  assertBelowRuns(ctx.slimRoot, input.cwd, 'resume in');

  const args = resumeArgs(input, session);
  const started = startedPermissionMode(run.runDir);
  const mode = args[args.indexOf('--permission-mode') + 1];

  try {
    refuseLeftHeldOut(input.rawDir, input.cwd);

    if (started !== null && started !== mode) {
      throw new Error(`the session started under permission mode ${started} and would resume under ${String(mode)}; rerun the run`);
    }
  } catch (error) {
    return settleRun(run.runDir, { outcome: 'failed', reason: errorMessage(error) }, null);
  }

  const out = String(args[args.indexOf('--out') + 1]);
  writeFileSync(`${input.rawDir}/continue.txt`, 'Continue the task from where you stopped.\n');
  rmSync(`${input.rawDir}/refused.txt`, { force: true });
  const { status } = await spawnLogged(ctx.runSlim, args, input.rawDir, `run-slim-resume-${String(nextResume(input.rawDir))}`);

  return settleSlim(run, out, status, metaOf(run, ctx), ctx.projectsDir, caseInputs(run, ctx).graders, postInputs(run, ctx));
}
