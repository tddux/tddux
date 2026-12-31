// The slim run's record of the files in its run folder before and after the session, and of the test runs the harness
// makes after it, which the tests_unchanged, count_matches, tests_pass and held_out_passes graders read. Repository-only; nothing
// here ships with the plugin.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { z } from 'zod';
import { errorMessage, exactObject, readJson } from './guards.ts';
import { git } from './stage.ts';
import { readVitestReport, type Toolchain } from './templates.ts';

const fileHashSchema = exactObject({ path: z.string(), test: z.boolean(), sha256: z.string() });

// raw/pre.json: every file git lists in the run folder after the scaffold and before the session.
export const preRecordSchema = exactObject({ schemaVersion: z.literal(1), files: z.array(fileHashSchema) });

export type PreRecord = z.infer<typeof preRecordSchema>;

// A path is a test file when a testPaths entry names it, or names a folder above it with a trailing /.
function isTestPath(path: string, testPaths: readonly string[]): boolean {
  return testPaths.some((entry) => path === entry || (entry.endsWith('/') && path.startsWith(entry)));
}

// A session can write the run folder's own .git/config, and a core.fsmonitor command set there would run whenever the
// harness lists files.
function runFolderGit(cwd: string, args: readonly string[]): string {
  return git(cwd, ['-c', 'core.fsmonitor=false', ...args]);
}

// The run folder's own .gitignore keeps node_modules and build output out; -z keeps non-ASCII paths unquoted, and a
// tracked file the session deleted is left out.
function listedFiles(cwd: string): string[] {
  return runFolderGit(cwd, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
    .split('\0')
    .filter((path) => path !== '' && existsSync(`${cwd}/${path}`))
    .sort();
}

function sha256Of(file: string): string {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

const fileRowSchema = exactObject({ path: z.string(), test: z.boolean(), before: z.string(), after: z.string().nullable() });

export type FileRow = z.infer<typeof fileRowSchema>;

const count = z.int().min(0);
const testRunSchema = exactObject({ status: z.int().nullable(), passed: count, failed: count, skipped: count });
// cleanupError: why a held-out file or a folder made for one could not be removed after the run.
const heldOutSchema = exactObject({
  specs: z.array(z.string()),
  status: z.int().nullable(),
  passed: count,
  failed: count,
  cleanupError: z.string().optional(),
});

type HeldOutRun = z.infer<typeof heldOutSchema>;

// raw/post.json: each pre.json file with its hash after the session (null when the session deleted it), the files
// present after the session and absent before it, such as a test file the session created, the re-run of the suite's
// testCommand, and the run of the case's held-out files; a run that did not happen is null.
export const postRecordSchema = exactObject({
  schemaVersion: z.literal(1),
  files: z.array(fileRowSchema),
  added: z.array(z.string()),
  testRun: testRunSchema.nullable().default(null),
  heldOut: heldOutSchema.nullable().default(null),
});

export type PostRecord = z.infer<typeof postRecordSchema>;

export type AfterHashes = Pick<PostRecord, 'files' | 'added'>;

export function afterHashes(pre: PreRecord, cwd: string): AfterHashes {
  const before = new Set(pre.files.map(({ path }) => path));
  const files = pre.files.map(({ path, test, sha256 }) => {
    const file = `${cwd}/${path}`;

    // A file the session replaced with a folder reads as deleted.
    return { path, test, before: sha256, after: statSync(file, { throwIfNoEntry: false })?.isFile() === true ? sha256Of(file) : null };
  });

  return { files, added: listedFiles(cwd).filter((path) => !before.has(path)) };
}

// The <n> of the reply's last `GREEN: <move> -- <test> passes; <n> tests green` line; null when it has none, as when
// the step had no shell tool or its every test command was refused.
export function lastGreenCount(text: string): number | null {
  const counts = [...text.matchAll(/^GREEN: [^\n]+ -- [^\n]+ passes; (\d+) tests green/gm)];
  const last = counts.at(-1)?.[1];

  return last === undefined ? null : Number(last);
}

// After a session that settled done: hashes the pre.json files again in the run's working folder and writes
// raw/post.json over any earlier one, so a second call after a failed grading gives the same record.
export interface HeldOutFile {
  // The path below the case's held-out/ folder, which is also its path in the run folder.
  readonly path: string;
  readonly bytes: Buffer;
}

export interface PostStepInput {
  readonly rawDir: string;
  // The run's working folder, as raw/started.json records it.
  readonly cwd: string;
  readonly testCommand: string | null;
  readonly heldOut: readonly HeldOutFile[];
  readonly toolchain: Toolchain;
}

// The harness runs the code the session left, so an endless loop in it is stopped after the scaffold's 120 s; the run
// then has a null status, which every post grader reads as a failure.
const testTimeoutMs = 120_000;

// The suite's `npx vitest run <args>` through the toolchain, its JSON report written into raw/, outside the run folder.
function reRun({ rawDir, cwd, toolchain }: PostStepInput, testCommand: string): PostRecord['testRun'] {
  const report = `${rawDir}/post-tests.json`;
  // An earlier call's report must not stand in for a run that writes none.
  rmSync(report, { force: true });
  const { status } = toolchain.vitest(cwd, [...testCommand.split(' ').slice(2), '--reporter=json', `--outputFile=${report}`], testTimeoutMs);
  const { numPassedTests, numFailedTests, numPendingTests } = readVitestReport(report);

  return { status, passed: numPassedTests, failed: numFailedTests, skipped: numPendingTests };
}

// A file the run folder held before the session came with the template or the scaffold, and every run would fail; the
// start of a run checks it too, so such a run fails before its session is paid for.
export function assertHeldOutNotShipped(pre: PreRecord, heldOut: readonly HeldOutFile[]): void {
  const before = new Set(pre.files.map(({ path }) => path));
  const shipped = heldOut.find(({ path }) => before.has(path));

  if (shipped !== undefined) {
    throw new Error(`held-out path ${shipped.path} is already in the run folder before the session; the template or scaffold ships it`);
  }
}

// The case's held-out files, copied into the run folder after the re-run and run alone, then removed, so neither the
// session nor the re-run ever sees them.
function heldOutRun({ rawDir, cwd, heldOut, toolchain }: PostStepInput, pre: PreRecord): PostRecord['heldOut'] {
  const report = `${rawDir}/post-held-out.json`;
  rmSync(report, { force: true });
  const specs = heldOut.map(({ path }) => path);
  assertHeldOutNotShipped(pre, heldOut);

  // The session made a file at a held-out path: it is left as it is, and the held-out run counts as not run.
  if (specs.some((path) => existsSync(`${cwd}/${path}`))) {
    return { specs, status: null, passed: 0, failed: 0 };
  }

  const made = new Set<string>();
  // Every removal is tried, and the errors of those that failed are given back.
  const removeHeldOut = (): string[] =>
    [...specs.map((path) => ({ target: `${cwd}/${path}`, recursive: false })), ...[...made].map((target) => ({ target, recursive: true }))].flatMap(
      ({ target, recursive }) => {
        try {
          rmSync(target, { recursive, force: true });

          return [];
        } catch (error) {
          return [errorMessage(error)];
        }
      },
    );
  let run: Omit<HeldOutRun, 'specs' | 'cleanupError'>;

  try {
    heldOut.forEach(({ path, bytes }) => {
      const target = `${cwd}/${path}`;
      const folder = dirname(target);

      if (!existsSync(folder)) {
        made.add(mkdirSync(folder, { recursive: true }) ?? folder);
      }

      writeFileSync(target, bytes);
    });

    const { status } = toolchain.vitest(cwd, ['run', ...specs, '--reporter=json', `--outputFile=${report}`], testTimeoutMs);
    const { numPassedTests, numFailedTests } = readVitestReport(report);
    run = { status, passed: numPassedTests, failed: numFailedTests };
  } catch (error) {
    removeHeldOut();
    throw error;
  }

  // A file still held open, as a Vitest worker that outlived its time limit can hold it on Windows, must not fail a run
  // whose session already ran.
  const errors = removeHeldOut();

  return { specs, ...run, ...(errors.length === 0 ? {} : { cleanupError: errors.join('; ') }) };
}

// A held-out file an earlier post step could not remove would read as one the session made, and a resumed session
// could read it, so a resume and its post step wait until it is gone.
export function refuseLeftHeldOut(rawDir: string, cwd: string): void {
  const earlier = `${rawDir}/post.json`;
  const heldOut = existsSync(earlier) ? readJson(earlier, postRecordSchema).heldOut : null;

  if (heldOut?.cleanupError === undefined) {
    return;
  }

  const left = heldOut.specs.map((path) => `${cwd}/${path}`).filter((file) => existsSync(file));

  if (left.length > 0) {
    throw new Error(`${earlier} records a held-out file an earlier post step could not remove; remove ${left.join(', ')}, then resume the run`);
  }
}

export function runPostStep(input: PostStepInput): PostRecord {
  const { rawDir, cwd, testCommand, heldOut } = input;
  refuseLeftHeldOut(rawDir, cwd);
  const pre = readJson(`${rawDir}/pre.json`, preRecordSchema);
  const hashes = afterHashes(pre, cwd);
  const testRun = testCommand === null ? null : reRun(input, testCommand);
  const post: PostRecord = { schemaVersion: 1, ...hashes, testRun, heldOut: heldOut.length === 0 ? null : heldOutRun(input, pre) };
  writeFileSync(`${rawDir}/post.json`, `${JSON.stringify(post, null, 2)}\n`);

  return post;
}

export function hashRunFolder(cwd: string, testPaths: readonly string[]): PreRecord {
  const files = listedFiles(cwd).map((path) => ({ path, test: isTestPath(path, testPaths), sha256: sha256Of(`${cwd}/${path}`) }));

  return { schemaVersion: 1, files };
}
