// The slim run's record of the files in its run folder before and after the session, and of the test runs the harness
// makes after it, which the tests_unchanged, count_matches and held_out_passes graders read. Repository-only; nothing
// here ships with the plugin.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { exactObject, readJson } from './guards.ts';
import { git } from './stage.ts';

const fileHashSchema = exactObject({ path: z.string(), test: z.boolean(), sha256: z.string() });

// raw/pre.json: every file git lists in the run folder after the scaffold and before the session.
export const preRecordSchema = exactObject({ schemaVersion: z.literal(1), files: z.array(fileHashSchema) });

export type PreRecord = z.infer<typeof preRecordSchema>;

// A path is a test file when a testPaths entry names it, or names a folder above it with a trailing /.
function isTestPath(path: string, testPaths: readonly string[]): boolean {
  return testPaths.some((entry) => path === entry || (entry.endsWith('/') && path.startsWith(entry)));
}

// The run folder's own .gitignore keeps node_modules and build output out; -z keeps non-ASCII paths unquoted, and a
// tracked file the session deleted is left out.
function listedFiles(cwd: string): string[] {
  return git(cwd, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
    .split('\0')
    .filter((path) => path !== '' && existsSync(`${cwd}/${path}`))
    .sort();
}

function sha256Of(file: string): string {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

const fileRowSchema = exactObject({ path: z.string(), test: z.boolean(), before: z.string(), after: z.string().nullable() });

export type FileRow = z.infer<typeof fileRowSchema>;

// raw/post.json: each pre.json file with its hash after the session (null when the session deleted it), and the files
// present after the session and absent before it, such as a test file the session created.
export const postRecordSchema = exactObject({ schemaVersion: z.literal(1), files: z.array(fileRowSchema), added: z.array(z.string()) });

export type PostRecord = z.infer<typeof postRecordSchema>;

export type AfterHashes = Pick<PostRecord, 'files' | 'added'>;

export function afterHashes(pre: PreRecord, cwd: string): AfterHashes {
  const before = new Set(pre.files.map(({ path }) => path));
  const files = pre.files.map(({ path, test, sha256 }) => {
    const file = `${cwd}/${path}`;

    return { path, test, before: sha256, after: existsSync(file) ? sha256Of(file) : null };
  });

  return { files, added: listedFiles(cwd).filter((path) => !before.has(path)) };
}

// After a session that settled done: hashes the pre.json files again in the run's working folder and writes
// raw/post.json over any earlier one, so a second call after a failed grading gives the same record.
export function runPostStep(rawDir: string, cwd: string): PostRecord {
  const post: PostRecord = { schemaVersion: 1, ...afterHashes(readJson(`${rawDir}/pre.json`, preRecordSchema), cwd) };
  writeFileSync(`${rawDir}/post.json`, `${JSON.stringify(post, null, 2)}\n`);

  return post;
}

export function hashRunFolder(cwd: string, testPaths: readonly string[]): PreRecord {
  const files = listedFiles(cwd).map((path) => ({ path, test: isTestPath(path, testPaths), sha256: sha256Of(`${cwd}/${path}`) }));

  return { schemaVersion: 1, files };
}
