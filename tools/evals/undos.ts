// Tells whether a green step that undid its change put every file back: rebuilds each file's texts from the session's
// own Edit and Write results, between the hashes raw/post.json holds, and says why where it cannot. Reads the
// transcripts and the run folder's raw/ files only, never a file a transcript names. Repository-only; nothing here
// ships with the plugin.
import { createHash } from 'node:crypto';
import { win32 } from 'node:path';
import type { FileRow, PostRecord } from './post-session.ts';
import { sessionEvents, type EditEvent, type Hunk, type SessionEvent } from './trace.ts';

// A file at one moment of the session. The transcript shows every line break as LF; lineBreak is the file's own.
interface FileState {
  readonly text: string;
  readonly lineBreak: '\n' | '\r\n';
}

export type Replay =
  // The file before its first edit, and after each edit. A file the session created starts empty, and no hash of it is
  // recorded.
  | { readonly verdict: 'replayed'; readonly created: boolean; readonly start: FileState; readonly after: readonly FileState[] }
  | { readonly verdict: 'not checked'; readonly reason: string };

const changedOutside = 'changed outside Edit and Write';
const noHashBefore = 'no hash from before the session';

function notChecked(reason: string): Replay {
  return { verdict: 'not checked', reason };
}

// Each line with its line break, so a text that ends without one differs from a text that ends with one.
function linesOf(text: string): string[] {
  return text.split(/(?<=\n)/);
}

interface PatchLine {
  readonly sign: string;
  readonly line: string;
}

function patchLines({ lines }: Hunk): PatchLine[] {
  return lines.flatMap((line, index) =>
    line.startsWith('\\') ? [] : [{ sign: line.slice(0, 1), line: `${line.slice(1)}${lines[index + 1]?.startsWith('\\') === true ? '' : '\n'}` }],
  );
}

// The patched text, or null when a line the patch keeps or removes is not where the patch says. Hunks count lines of the
// old text, so they are applied from the last to the first.
function applyPatch(text: string, patch: readonly Hunk[]): string | null {
  const patched = patch.reduceRight<readonly string[] | null>((lines, hunk) => {
    const changes = patchLines(hunk);
    const linesWithout = (sign: string): string[] => changes.filter((change) => change.sign !== sign).map(({ line }) => line);
    const from = hunk.oldStart - 1;
    const old = linesWithout('+');

    return lines !== null && old.every((line, index) => lines[from + index] === line)
      ? lines.toSpliced(from, old.length, ...linesWithout('-'))
      : null;
  }, linesOf(text));

  return patched === null ? null : patched.join('');
}

function hashOf({ text, lineBreak }: FileState): string {
  return createHash('sha256').update(text.replaceAll('\n', lineBreak)).digest('hex');
}

// The file before its first edit. Without an edit, the file is one that something else changed or added.
function startOf(edits: readonly EditEvent[], row: FileRow | undefined): Replay {
  const [first] = edits;

  if (first === undefined) {
    return notChecked(row === undefined ? noHashBefore : changedOutside);
  }

  if (edits.some(({ time }) => time === null)) {
    return notChecked('the transcript gives no time for an edit');
  }

  // A Write creates a file only where none is, so something else removed this one first.
  if (edits.some(({ written }, index) => written?.created === true && (index > 0 || row !== undefined))) {
    return notChecked(changedOutside);
  }

  if (row === undefined) {
    return (first.written?.created ?? first.original === '')
      ? { verdict: 'replayed', created: true, start: { text: '', lineBreak: '\n' }, after: [] }
      : notChecked(noHashBefore);
  }

  const text = first.original;

  if (text === null) {
    return notChecked('the transcript leaves out the start text of a large file');
  }

  const start = (['\n', '\r\n'] as const).map((lineBreak) => ({ text, lineBreak })).find((state) => hashOf(state) === row.before);

  return start === undefined ? notChecked('the start text does not match the recorded hash') : { verdict: 'replayed', created: false, start, after: [] };
}

function afterEdit(replay: Replay, edit: EditEvent): Replay {
  if (replay.verdict === 'not checked') {
    return replay;
  }

  const now = replay.after.at(-1) ?? replay.start;

  if (edit.original !== null && edit.original !== now.text) {
    return notChecked(changedOutside);
  }

  const text = edit.written?.created === true ? edit.written.content : applyPatch(now.text, edit.patch);

  if (text === null) {
    return notChecked('the recorded patch does not fit the replayed text');
  }

  return { ...replay, after: [...replay.after, { text, lineBreak: edit.written === null ? now.lineBreak : '\n' }] };
}

// Rebuilds one file's texts from its edits in order. `added`: the file is there after the session and was not before it.
function replayFile(edits: readonly EditEvent[], row: FileRow | undefined, added: boolean): Replay {
  const replay = edits.reduce(afterEdit, startOf(edits, row));

  if (replay.verdict === 'not checked') {
    return replay;
  }

  if (replay.created) {
    return added ? replay : notChecked('removed outside Edit and Write');
  }

  return hashOf(replay.after.at(-1) ?? replay.start) === row?.after ? replay : notChecked('the replayed text does not match the hash after the session');
}

// The path below the run folder as raw/post.json writes it, or null for a file outside. The Windows rules read a path with
// either slash, also where the harness runs on Linux.
function pathBelow(cwd: string, file: string): string | null {
  const path = win32.relative(cwd, file);

  return win32.isAbsolute(path) || path.startsWith('..\\') ? null : path.replaceAll('\\', '/');
}

// The session's events in the order they happened: each transcript is a file of its own, a call can stand in two of them,
// and an entry without a time follows the one before it. Edits outside the run folder are left out.
export function orderedEvents(transcripts: readonly (readonly unknown[])[], cwd: string): SessionEvent[] {
  return transcripts
    .flatMap((entries) => {
      const events = sessionEvents(entries);

      return events.map((event, index) => ({ event, at: events.slice(0, index + 1).findLast(({ time }) => time !== null)?.time ?? '' }));
    })
    .toSorted((a, b) => a.at.localeCompare(b.at))
    .map(({ event }) => event)
    .filter((event, index, all) => event.kind === 'reply' || index === all.findIndex((other) => other.kind === 'edit' && other.id === event.id))
    .flatMap((event): SessionEvent[] => {
      if (event.kind === 'reply') {
        return [event];
      }

      const path = pathBelow(cwd, event.path);

      return path === null ? [] : [{ ...event, path }];
    });
}

// The replay of every file the session edited, changed or added.
export function replayFiles(events: readonly SessionEvent[], post: PostRecord): ReadonlyMap<string, Replay> {
  const edits = events.filter((event) => event.kind === 'edit');
  const changed = post.files.filter(({ before, after }) => before !== after);
  const paths = new Set([...edits, ...changed].map(({ path }) => path).concat(post.added));

  return new Map(
    [...paths].map((path) => [
      path,
      replayFile(
        edits.filter((edit) => edit.path === path),
        post.files.find((row) => row.path === path),
        post.added.includes(path),
      ),
    ]),
  );
}
