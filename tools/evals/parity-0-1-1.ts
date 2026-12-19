// Parity check: every file of the green-step skill folder as released in tddux@0.1.1 against the renamed folder in the
// working tree, after the normalization held in parityRules (the slug, which also covers the command and the paths, and
// the 0.1.1 SKILL.md description lines as a free region, which may hold the description and nothing else). Any other
// difference, a file missing now or a file not in the release fails by file and line. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/parity-0-1-1.ts   prints one line per difference and exits 1, or the OK line and exits 0; a release
//                                       that does not resolve or a missing renamed folder prints the usage line and exits 2
import { readFileSync } from 'node:fs';
import { evalRepo, treeFiles } from './cases.ts';
import { isMain } from './is-main.ts';
import { git, gitIn } from './stage.ts';

export interface ParityRules {
  readonly release: string;
  readonly oldFolder: string;
  readonly newFolder: string;
  readonly token: { readonly from: string; readonly to: string };
  readonly free: { readonly file: string; readonly first: number; readonly last: number };
}

export const parityRules: ParityRules = {
  release: 'tddux@0.1.1',
  oldFolder: 'plugins/tddux/skills/tddux-tpp',
  newFolder: 'plugins/tddux/skills/tddux-green',
  token: { from: 'tddux-tpp', to: 'tddux-green' },
  free: { file: 'SKILL.md', first: 3, last: 16 },
};

function quoted(line: string | undefined): string {
  return line === undefined ? '(no line)' : `"${line}"`;
}

// Pairs the lines in order, up to the longer side; newStart is the index of newLines[0] in its file, so the problem
// names the file's line.
function lineProblems(file: string, oldLines: readonly string[], newLines: readonly string[], newStart: number): string[] {
  return Array.from({ length: Math.max(oldLines.length, newLines.length) }, (_, index) => index).flatMap((index) =>
    oldLines[index] === newLines[index] ? [] : [`${file}:${String(newStart + index + 1)}: 0.1.1 ${quoted(oldLines[index])}, now ${quoted(newLines[index])}`],
  );
}

function lines(text: string): string[] {
  return text.replaceAll('\r\n', '\n').split('\n');
}

function fileProblems(file: string, oldText: string, newText: string, rules: ParityRules): string[] {
  const oldLines = lines(oldText.replaceAll(rules.token.from, rules.token.to));
  const newLines = lines(newText);

  if (file !== rules.free.file) {
    return lineProblems(file, oldLines, newLines, 0);
  }

  // The lines after the free region are aligned from the end, so a longer or shorter description shifts nothing; a file
  // too short for the tail starts it right after the head.
  const head = rules.free.first - 1;
  const oldTail = oldLines.slice(rules.free.last);
  const tailStart = Math.max(head, newLines.length - oldTail.length);

  return [
    ...lineProblems(file, oldLines.slice(0, head), newLines.slice(0, head), 0),
    ...descriptionProblems(file, newLines.slice(head, tailStart), head),
    ...lineProblems(file, oldTail, newLines.slice(tailStart), tailStart),
  ];
}

// The free region holds the description scalar only: its key line, then indented continuation lines.
function descriptionProblems(file: string, free: readonly string[], start: number): string[] {
  if (free.length === 0) {
    return [`${file}:${String(start + 1)}: no description`];
  }

  return free.flatMap((line, index) =>
    (index === 0 ? /^description: / : /^ {2}\S/).test(line) ? [] : [`${file}:${String(start + index + 1)}: not part of the description, "${line}"`],
  );
}

export function compareTrees(oldFiles: ReadonlyMap<string, string>, newFiles: ReadonlyMap<string, string>, rules: ParityRules): string[] {
  const missing = [...oldFiles.keys()].filter((file) => !newFiles.has(file)).map((file) => `${file}: in ${rules.release}, missing now`);

  return [
    ...missing,
    ...[...newFiles].flatMap(([file, text]) => {
      const oldText = oldFiles.get(file);

      return oldText === undefined ? [`${file}: not in ${rules.release}`] : fileProblems(file, oldText, text, rules);
    }),
  ];
}

// A file's bytes at the release, untrimmed, or a throw when git cannot show it.
function releaseText(repo: string, rules: ParityRules, path: string): string {
  const result = gitIn(repo, ['show', `${rules.release}:${path}`]);

  if (result.status !== 0) {
    throw new Error(`git show ${rules.release}:${path} exited ${String(result.status)}: ${result.stderr.trim()}`);
  }

  return result.stdout;
}

// The old folder's files at the release, by folder-relative path; -z keeps each name unquoted.
function releaseFiles(repo: string, rules: ParityRules): Map<string, string> {
  const paths = git(repo, ['ls-tree', '-r', '-z', '--name-only', rules.release, '--', rules.oldFolder])
    .split('\0')
    .filter((path) => path !== '');

  return new Map(paths.map((path) => [path.slice(rules.oldFolder.length + 1), releaseText(repo, rules, path)]));
}

function workingFiles(repo: string, rules: ParityRules): Map<string, string> {
  return new Map(treeFiles(repo, rules.newFolder).map((path) => [path.slice(rules.newFolder.length + 1), readFileSync(`${repo}/${path}`, 'utf8')]));
}

if (isMain(import.meta.main, import.meta.filename)) {
  const repo = evalRepo(process.env);
  const newFiles = workingFiles(repo, parityRules);

  if (gitIn(repo, ['rev-parse', '--verify', '--quiet', `${parityRules.release}^{commit}`]).status !== 0 || newFiles.size === 0) {
    console.error(`usage: node tools/evals/parity-0-1-1.ts\n  needs ${parityRules.release} and ${parityRules.newFolder} in ${repo}`);
    process.exitCode = 2;
  } else {
    const oldFiles = releaseFiles(repo, parityRules);
    const problems = compareTrees(oldFiles, newFiles, parityRules);

    if (problems.length > 0) {
      problems.forEach((problem) => {
        console.log(problem);
      });
      process.exitCode = 1;
    } else {
      console.log(
        `parity-0-1-1: OK - ${String(oldFiles.size)} files match ${parityRules.release} (slug mapped, ${parityRules.free.file} lines ${String(parityRules.free.first)}-${String(parityRules.free.last)} free)`,
      );
    }
  }
}
