// Sessions built from texts for undos.test.ts and the tests of its callers: the transcript entries with their patches,
// and the hashes before and after, so that no hash is written by hand. The patches come from the line comparison here,
// never from undos.ts.
import { createHash } from 'node:crypto';
import { posix } from 'node:path';

import { put } from './files.fixtures.ts';
import { projectFolder } from './grade.ts';

export const cwd = 'S:/run';
export const session = '11111111-2222-4333-8444-555555555555';

// One Edit or Write call, given as the file's text before and after it; before is null for a file a Write creates.
export interface Change {
  readonly path: string;
  readonly before: string | null;
  readonly after: string;
  readonly tool?: 'Edit' | 'Write';
  readonly id?: string;
  // The start text, the time or the whole edit result is left out of the entry, or the call failed.
  readonly without?: 'original' | 'time' | 'result' | 'success';
}

export type Turn = string | Change;

export function sha256(text: string): string {
  return createHash('sha256').update(text).digest('hex');
}

interface LineOp {
  readonly sign: ' ' | '-' | '+';
  readonly line: string;
}

function linesOf(text: string): string[] {
  return text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
}

// Texts of as many lines differ line by line; any others differ in everything between their common start and end.
function lineOps(before: readonly string[], after: readonly string[]): LineOp[] {
  if (before.length === after.length) {
    return before.flatMap((line, index): LineOp[] => {
      const next = after[index] ?? '';

      return line === next ? [{ sign: ' ', line }] : [{ sign: '-', line }, { sign: '+', line: next }];
    });
  }

  const shorter = Math.min(before.length, after.length);
  const firstDifference = before.findIndex((line, index) => line !== after[index]);
  const head = firstDifference === -1 ? shorter : Math.min(firstDifference, shorter);
  const reversed = after.toReversed();
  const lastDifference = before.toReversed().findIndex((line, index) => line !== reversed[index]);
  const tail = Math.min(lastDifference === -1 ? shorter : lastDifference, shorter - head);
  const ops = (sign: LineOp['sign'], lines: readonly string[]): LineOp[] => lines.map((line) => ({ sign, line }));

  return [
    ...ops(' ', before.slice(0, head)),
    ...ops('-', before.slice(head, before.length - tail)),
    ...ops('+', after.slice(head, after.length - tail)),
    ...ops(' ', before.slice(before.length - tail)),
  ];
}

// One hunk per group of changed lines, with one kept line on each side.
function structuredPatch(before: string, after: string): unknown[] {
  const ops = lineOps(linesOf(before), linesOf(after));
  const shown = ops.map((_, index) => ops.slice(Math.max(index - 1, 0), index + 2).some(({ sign }) => sign !== ' '));
  const starts = shown.flatMap((inHunk, index) => (inHunk && shown[index - 1] !== true ? [index] : []));

  return starts.map((start) => {
    const length = shown.slice(start).indexOf(false);
    const hunk = ops.slice(start, length === -1 ? undefined : start + length);

    return {
      oldStart: ops.slice(0, start).filter(({ sign }) => sign !== '+').length + 1,
      lines: hunk.flatMap(({ sign, line }) =>
        line.endsWith('\n') ? [`${sign}${line.slice(0, -1)}`] : [`${sign}${line}`, '\\ No newline at end of file'],
      ),
    };
  });
}

function timeAt(second: number): string {
  return new Date(Date.UTC(2026, 11, 30, 10, 0, second)).toISOString();
}

function changeEntries(change: Change, second: number): unknown[] {
  const { path, before, after, tool = before === null ? 'Write' : 'Edit', id = `t${String(second)}`, without } = change;
  const filePath = posix.isAbsolute(path) || /^[A-Za-z]:/.test(path) ? path : `${cwd}/${path}`;
  const failed = without === 'success';
  const edited = {
    filePath,
    originalFile: without === 'original' ? null : before,
    structuredPatch: before === null ? [] : structuredPatch(before, after),
    ...(tool === 'Write' ? { type: before === null ? 'create' : 'update', content: after } : {}),
  };

  return [
    { type: 'assistant', timestamp: timeAt(second), message: { content: [{ type: 'tool_use', id, name: tool, input: { file_path: filePath } }] } },
    {
      type: 'user',
      ...(without === 'time' ? {} : { timestamp: timeAt(second) }),
      message: { content: [{ type: 'tool_result', tool_use_id: id, content: failed ? 'No match.' : 'Updated.', is_error: failed }] },
      ...(without === 'result' ? {} : { toolUseResult: failed ? 'Error: No match.' : edited }),
    },
  ];
}

// The transcript entries of the turns, one second apart from `first` on.
export function transcript(turns: readonly Turn[], first = 0): unknown[] {
  return turns.flatMap((turn, index) =>
    typeof turn === 'string'
      ? [{ type: 'assistant', timestamp: timeAt(first + index), message: { content: [{ type: 'text', text: turn }] } }]
      : changeEntries(turn, first + index),
  );
}

export interface SessionSpec {
  readonly turns: readonly Turn[];
  // The files before the session, then what a file held after it where a shell command made that (null: deleted).
  readonly files: Readonly<Record<string, string>>;
  readonly shell?: Readonly<Record<string, string | null>>;
}

// The raw/post.json of the session: a file ends as its last successful change left it, unless `shell` says otherwise.
export function postOf({ turns, files, shell = {} }: SessionSpec): unknown {
  const changes = turns.filter((turn) => typeof turn !== 'string').filter(({ without }) => without !== 'success');
  const end: Record<string, string | null> = { ...files, ...Object.fromEntries(changes.map(({ path, after }) => [path, after])), ...shell };

  return {
    schemaVersion: 1,
    files: Object.entries(files).map(([path, text]) => {
      const after = end[path] ?? null;

      return { path, test: false, before: sha256(text), after: after === null ? null : sha256(after) };
    }),
    added: Object.keys(end).filter((path) => !(path in files) && end[path] !== null && !posix.isAbsolute(path)),
  };
}

// Writes the run folder's raw/ files and the session's transcript, and gives back the run folder.
export function putSession(base: string, spec: SessionSpec): { readonly runDir: string; readonly projects: string } {
  const lastReply = spec.turns.findLast((turn) => typeof turn === 'string') ?? '';
  const stdout = JSON.stringify({ type: 'result', session_id: session, result: lastReply });
  const lines = transcript(spec.turns).map((entry) => JSON.stringify(entry));
  put(`${base}/run/raw/result.json`, JSON.stringify({ cwd, status: 0, ms: 1, stdout }));
  put(`${base}/run/raw/post.json`, JSON.stringify(postOf(spec)));
  put(`${base}/projects/${projectFolder(cwd)}/${session}.jsonl`, `${lines.join('\n')}\n`);

  return { runDir: `${base}/run`, projects: `${base}/projects` };
}
