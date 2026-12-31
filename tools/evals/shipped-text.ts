// The shipped plugin text and where a pattern hits in it, for the checks that scan that text. Repository-only;
// nothing here ships with the plugin.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { evalRepo, treeFiles } from './cases.ts';

export const pluginRoot = 'plugins/tddux';

// The git subcommands the plugin's guard refuses as an undo. Parsed, since a static import would type-check the plugin's
// folder under this folder's module settings.
export const { undoSubcommands } = z
  .object({ undoSubcommands: z.array(z.string()).min(1) })
  .parse(await import(new URL('../../plugins/tddux/hooks/git-undo-rules.ts', import.meta.url).href));

// The repository whose shipped text the checks read: this checkout, or the one _TDDUX_INTERNAL_EVAL_REPO names.
export const repoRoot = evalRepo(process.env);

// The named skill's SKILL.md as this checkout ships it.
export function skillText(name: string): string {
  return readFileSync(join(repoRoot, pluginRoot, 'skills', name, 'SKILL.md'), 'utf8');
}

// The transformation names as tddux-green's transformations.md in the repository lists them, without number and
// parentheses.
export function transformationNames(repo = repoRoot): string[] {
  const text = readFileSync(join(repo, pluginRoot, 'skills', 'tddux-green', 'references', 'transformations.md'), 'utf8');

  return [...text.matchAll(/^\d+\. `\((.+?)\)`/gm)].map(([, name]) => String(name));
}

export function countMatches(text: string, pattern: RegExp): number {
  return [...text.matchAll(pattern)].length;
}

// Text with every whitespace run, line breaks included, turned into one space, so a phrase matches across wrapping.
export function fold(text: string): string {
  return text.replace(/\s+/g, ' ');
}

// Fails unless every anchor is in the text and their first matches come in the order given; a string anchor matches
// as written, a pattern by its first match.
export function assertInOrder(text: string, anchors: readonly (string | RegExp)[]): void {
  const positions = anchors.map((anchor) => (typeof anchor === 'string' ? text.indexOf(anchor) : text.search(anchor)));

  assert.ok(positions.every((position) => position >= 0), `missing anchor: ${String(anchors[positions.indexOf(-1)])}`);
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
}

// The text from the line that is the given level-2 heading, trailing spaces aside, up to the next level-2 heading, or
// to the end; undefined when no line is that heading.
export function findSection(text: string, heading: string): string | undefined {
  return text.split(/^(?=## )/m).find((part) => part.split(/\r?\n/)[0]?.trimEnd() === heading);
}

// The section findSection gives; a missing heading throws, so no check passes on an empty string.
export function section(text: string, heading: string): string {
  const found = findSection(text, heading);

  if (found === undefined) {
    throw new Error(`no "${heading}" section`);
  }

  return found;
}

// The numbered steps of the text's "## Decision procedure" section by number, each from its `N. ` line up to the next
// step or the end of the section.
export function steps(text: string): ReadonlyMap<string, string> {
  return new Map(
    section(text, '## Decision procedure')
      .split(/^(?=\d+\. )/m)
      .flatMap((part) => {
        const number = /^(\d+)\. /.exec(part)?.[1];

        return number === undefined ? [] : [[number, part] as const];
      }),
  );
}

export interface Hit {
  readonly line: number;
  readonly column: number;
  readonly text: string;
}

// The file's matches, left to right, each at the line and column where it starts; a match may run across a line break
// and is reported with single spaces. A match inside an earlier, longer one (the surname inside a full name) is the same
// mention and is dropped.
export function matches(text: string, patterns: readonly RegExp[]): Hit[] {
  const lineStarts = [0, ...[...text.matchAll(/\n/g)].map(({ index }) => index + 1)];
  const found = patterns
    .flatMap((pattern) => [...text.matchAll(pattern)])
    .sort((left, right) => left.index - right.index || right[0].length - left[0].length);
  let end = -Infinity;

  return found.flatMap((match) => {
    if (match.index < end) {
      return [];
    }

    end = match.index + match[0].length;
    const line = lineStarts.findLastIndex((start) => start <= match.index);

    // lineStarts holds 0, so the line is never -1.
    return [{ line: line + 1, column: match.index - Number(lineStarts[line]) + 1, text: fold(match[0]) }];
  });
}

// The text a user reads, found by walking a folder: the Markdown and the plugin manifest. A walked path always holds
// the folder and a slash.
const shippedText = /\/(?:[^/]+\.md|plugin\.json)$/;
const insideDependencies = /(?:^|\/)node_modules\//;

export interface ScannedFiles {
  readonly problems: readonly string[];
  readonly files: readonly string[];
}

// The shipped text under the named repository-relative files and folders, each file once; a missing path or a folder
// with nothing to scan is a problem.
export function scannedFiles(repo: string, trees: readonly string[]): ScannedFiles {
  const missing = trees.filter((tree) => !existsSync(`${repo}/${tree}`));

  if (missing.length > 0) {
    return { problems: missing.map((tree) => `${tree}: no such file or folder`), files: [] };
  }

  const files = trees.flatMap((tree) =>
    statSync(`${repo}/${tree}`).isFile()
      ? [tree]
      : treeFiles(repo, tree).filter((file) => shippedText.test(file) && !insideDependencies.test(file)),
  );

  if (files.length === 0) {
    return { problems: [`no file to scan under ${trees.join(', ')}`], files: [] };
  }

  return { problems: [], files: [...new Set(files)].sort() };
}

export function located(file: string, found: readonly Hit[]): string[] {
  return found.map(({ line, column, text }) => `${file}:${String(line)}:${String(column)}: ${text}`);
}
