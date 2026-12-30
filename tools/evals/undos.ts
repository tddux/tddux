// Tells whether a step that undid its change put every file back: rebuilds each file's texts from the session's
// own Edit and Write results, between the hashes raw/post.json holds, and says why where it cannot. Reads the
// transcripts and the run folder's raw/ files only, never a file a transcript names. Repository-only; nothing here
// ships with the plugin.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { win32 } from 'node:path';
import { z } from 'zod';
import { sessionsOf, sessionTranscripts, tookEffect } from './grade.ts';
import { exactObject, jsonLines, readJson } from './guards.ts';
import { postRecordSchema, type FileRow, type PostRecord } from './post-session.ts';
import {
  outFiles,
  sessionEvents,
  slimOutputSchema,
  toolCalls,
  traceLineSchema,
  type EditEvent,
  type Hunk,
  type SessionEvent,
  type SlimOutput,
} from './trace.ts';

const fileReasonSchema = exactObject({ path: z.string(), reason: z.string() });

// `step` names the report lines that closed the undo's step, or says "no line". Only a complete undo has no files: an
// incomplete one names what it left, and one not checked names what is not known.
const undoSchema = z.discriminatedUnion('verdict', [
  exactObject({ verdict: z.literal('complete'), step: z.string() }),
  exactObject({ verdict: z.enum(['incomplete', 'not checked']), step: z.string(), files: z.array(fileReasonSchema) }),
]);

export type Undo = z.infer<typeof undoSchema>;

// raw/undos.json: whether any reply of the session holds a GREEN line, each undo of every step, and each file, or the
// session as a whole (path null), whose texts could not be rebuilt between the recorded hashes.
export const undoRecordSchema = exactObject({
  schemaVersion: z.literal(1),
  greenLine: z.boolean(),
  undos: z.array(undoSchema),
  notChecked: z.array(exactObject({ path: z.string().nullable(), reason: z.string() })),
});

export type UndoRecord = z.infer<typeof undoRecordSchema>;

// A line that starts with the GREEN line's form, anchored as post-session.ts lastGreenCount reads it, so a reply that
// quotes one mid-sentence writes none.
export const greenLine = /^GREEN: [^\n]+ -- /m;

// The start of the line of a refactor step that edited nothing.
const noRefactoring = 'REFACTOR: none';

// The start of each report line that closes a step of the cycle.
const stepLine = new RegExp(`${greenLine.source}|^${noRefactoring}|^(?:RED|PIN|REFACTOR): `, 'gm');

// A file at one moment of the session. The transcript shows every line break as LF; lineBreak is the file's own.
interface FileState {
  readonly text: string;
  readonly lineBreak: '\n' | '\r\n';
}

// One edit of a file, by its call id.
interface Change {
  readonly id: string;
  readonly before: FileState;
  readonly after: FileState;
}

interface NotChecked {
  readonly verdict: 'not checked';
  readonly reason: string;
}

export type Replay =
  | NotChecked
  // The file before its first edit, and what each edit made of it. A file the session created starts empty, and no hash
  // of it is recorded.
  | { readonly verdict: 'replayed'; readonly created: boolean; readonly start: FileState; readonly changes: readonly Change[] };

const changedOutside = 'changed outside Edit and Write';
const noHashBefore = 'no hash from before the session';
const unreadable = "the session's transcript cannot be read";

function notChecked(reason: string): NotChecked {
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
      ? { verdict: 'replayed', created: true, start: { text: '', lineBreak: '\n' }, changes: [] }
      : notChecked(noHashBefore);
  }

  const text = first.original;

  if (text === null) {
    return notChecked('the transcript leaves out the start text of a large file');
  }

  const start = (['\n', '\r\n'] as const).map((lineBreak) => ({ text, lineBreak })).find((state) => hashOf(state) === row.before);

  return start === undefined ? notChecked('the start text does not match the recorded hash') : { verdict: 'replayed', created: false, start, changes: [] };
}

function afterEdit(replay: Replay, edit: EditEvent): Replay {
  if (replay.verdict === 'not checked') {
    return replay;
  }

  const now = replay.changes.at(-1)?.after ?? replay.start;

  if (edit.original !== null && edit.original !== now.text) {
    return notChecked(changedOutside);
  }

  const text = edit.written?.created === true ? edit.written.content : applyPatch(now.text, edit.patch);

  if (text === null) {
    return notChecked('the recorded patch does not fit the replayed text');
  }

  const after: FileState = { text, lineBreak: edit.written === null ? now.lineBreak : '\n' };

  return { ...replay, changes: [...replay.changes, { id: edit.id, before: now, after }] };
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

  return hashOf(replay.changes.at(-1)?.after ?? replay.start) === row?.after ? replay : notChecked('the replayed text does not match the hash after the session');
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

interface Step {
  // The names of the report lines that closed the step, or "no line".
  readonly name: string;
  // The reply that closed the step reports more than one step, so no edit is known to belong to any one of them.
  readonly mixed: boolean;
  readonly edits: readonly EditEvent[];
}

// Every step of the session. A reply with step lines closes a step with all of them. The edits after the last such reply
// are a step too: a green step that undoes its change and stops writes no line.
function stepsOf(events: readonly SessionEvent[]): Step[] {
  const closings = events
    .map((event, index) => ({ index, lines: event.kind === 'reply' ? (event.text.match(stepLine) ?? []) : [] }))
    .filter(({ lines }) => lines.length > 0);

  return [...closings, { index: events.length, lines: [] }].map(({ index, lines }, step) => ({
    name: lines.map((line) => line.slice(0, line.indexOf(':'))).join(', ') || 'no line',
    mixed: lines.filter((line) => line !== noRefactoring).length > 1,
    edits: events.slice(closings[step - 1]?.index, index).filter((event) => event.kind === 'edit'),
  }));
}

type FileCheck = NotChecked | { readonly verdict: 'complete' } | { readonly verdict: 'incomplete'; readonly reason: string };

// Whether the edits with these ids left the file as it was before the first of them.
function checkFile(replay: Replay, ids: ReadonlySet<string>): FileCheck {
  if (replay.verdict === 'not checked') {
    return replay;
  }

  const changes = replay.changes.filter(({ id }) => ids.has(id));
  const before = changes[0]?.before ?? replay.start;

  if (replay.created) {
    // Without a recorded hash, a text of the file from before a later step is not proved.
    return before === replay.start ? { verdict: 'incomplete', reason: 'a file the step created is still there' } : notChecked(noHashBefore);
  }

  return hashOf(changes.at(-1)?.after ?? before) === hashOf(before)
    ? { verdict: 'complete' }
    : { verdict: 'incomplete', reason: 'its text is not the one from before the step' };
}

// The undo that ends the step's edits so far, judged over every file they touched, and over a file with a lost edit, which
// can belong to any step. One file that is not known is enough for no verdict.
function judge(step: string, edits: readonly EditEvent[], replays: ReadonlyMap<string, Replay>): Undo {
  const ids = new Set(edits.map(({ id }) => id));
  const touched = new Set(edits.map(({ path }) => path));
  const checks = [...replays]
    .filter(([path, replay]) => touched.has(path) || (replay.verdict === 'not checked' && replay.reason === unreadable))
    .map(([path, replay]) => ({ path, check: checkFile(replay, ids) }));
  const filesWith = (verdict: 'incomplete' | 'not checked'): { path: string; reason: string }[] =>
    checks.flatMap(({ path, check }) => (check.verdict === verdict ? [{ path, reason: check.reason }] : []));
  const [unknown, left] = [filesWith('not checked'), filesWith('incomplete')];

  if (unknown.length > 0) {
    return { verdict: 'not checked', step, files: unknown };
  }

  return left.length === 0 ? { verdict: 'complete', step } : { verdict: 'incomplete', step, files: left };
}

// Stryker disable next-line ArrayDeclaration: a line put in here is in every cell alike and in neither text, so it changes no comparison and no difference
const noLines: readonly string[] = [];

// A longest common subsequence of the two texts' lines. Each cell of a row holds the common lines of `from` up to the
// row's line and `to` up to the cell's.
// shortcut: compares every line of one text with every line of the other, for files of thousands of lines use a diff package.
function commonLines(from: readonly string[], to: readonly string[]): string[] {
  const lastRow = from.reduce<readonly (readonly string[])[]>((above, line) => {
    const row: (readonly string[])[] = [];

    to.forEach((other, index) => {
      const shorterFrom = above[index] ?? noLines;
      const shorterTo = row[index - 1] ?? noLines;
      row.push(line === other ? [...(above[index - 1] ?? noLines), line] : shorterTo.length > shorterFrom.length ? shorterTo : shorterFrom);
    });

    return row;
  }, []);

  return lastRow.slice(-1).flat();
}

// The lines without one line of theirs for each line taken.
function without(lines: readonly string[], taken: readonly string[]): readonly string[] {
  return taken.reduce((left, line) => {
    const at = left.indexOf(line);

    return at === -1 ? left : left.toSpliced(at, 1);
  }, lines);
}

interface Difference {
  readonly removed: readonly string[];
  readonly added: readonly string[];
}

function differenceOf(from: readonly string[], to: readonly string[]): Difference {
  const common = commonLines(from, to);

  return { removed: without(from, common), added: without(to, common) };
}

// The lines of a text without what an edit that puts a line back by hand can get wrong: whitespace, blank lines and the
// `;` or `,` at a line's end.
function looseLinesOf(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replaceAll(/\s/g, '').replace(/[;,]$/, ''))
    .filter((line) => line !== '');
}

// An edit takes back an earlier one when what still differs from the step's start is a strict part of what differed
// before it, with nothing new. The loose lines see an inexact undo, and the exact ones the undo of a change that only
// touched whitespace. Its limits:
// - a fix in place that only removes a stray line reads as an incomplete undo;
// - an undo made in the same edit as the next try is not seen;
// - going back to an earlier try of the same step is no undo when that try replaced a line;
// - a line put back with other characters is not seen as put back;
// - a try that only changed spacing, or a semicolon or comma, is seen as put back only when its lines are put back exactly;
// - a part put back among many equal lines can be missed, since a line can be paired with another copy of it.
function takesBack(start: string, { before, after }: Change): boolean {
  return [linesOf, looseLinesOf].some((linesIn) => {
    const [from, earlierLines, leftLines] = [linesIn(start), linesIn(before.text), linesIn(after.text)];
    const [earlier, left] = [differenceOf(from, earlierLines), differenceOf(from, leftLines)];
    const nothingNew = without(left.removed, earlier.removed).length === 0 && without(left.added, earlier.added).length === 0;

    return nothingNew && left.removed.length + left.added.length < earlier.removed.length + earlier.added.length;
  });
}

function stepUndos({ name, mixed, edits }: Step, replays: ReadonlyMap<string, Replay>): Undo[] {
  const ids = new Set(edits.map(({ id }) => id));
  const moves = edits.flatMap((edit, index) => {
    const replay = replays.get(edit.path);
    const changes = replay?.verdict === 'replayed' ? replay.changes.filter(({ id }) => ids.has(id)) : [];
    const [first] = changes;

    return changes
      .filter(({ id }) => id === edit.id)
      .map((change) => ({ soFar: edits.slice(0, index + 1), back: first !== undefined && takesBack(first.before.text, change) }));
  });

  const files = [...new Set(edits.map(({ path }) => path))].map((path) => ({ path, reason: 'the step lines were not written as the steps ended' }));

  // Consecutive edits that take back are one undo, judged at its last edit.
  return moves
    .filter(({ back }, index) => back && moves[index + 1]?.back !== true)
    .map(({ soFar }) => (mixed ? { verdict: 'not checked', step: name, files } : judge(name, soFar, replays)));
}

const editInputSchema = z.object({ file_path: z.string() });

// The files below the run folder with an Edit or Write that took effect and whose result is not an edit event.
function lostEdits(transcripts: readonly (readonly unknown[])[], events: readonly SessionEvent[], cwd: string): string[] {
  const seen = new Set(events.filter((event) => event.kind === 'edit').map(({ id }) => id));

  return transcripts
    .flatMap((entries) => toolCalls(entries))
    .filter((call) => ['Edit', 'Write'].includes(call.name) && tookEffect(call) && !seen.has(call.id))
    .flatMap(({ input }) => {
      const path = pathBelow(cwd, editInputSchema.parse(input).file_path);

      return path === null ? [] : [path];
    });
}

interface Session {
  readonly events: readonly SessionEvent[];
  readonly lost: readonly string[];
}

// What the transcripts of a run's sessions hold, or null when one of them is gone, empty or malformed.
function readSession(outs: readonly SlimOutput[], projectsDir: string): Session | null {
  try {
    const sessions = sessionsOf(outs);
    const [first] = sessions;
    const transcripts = sessions
      .flatMap(([session, cwd]) => sessionTranscripts(projectsDir, cwd, session))
      .map((file) => jsonLines(readFileSync(file, 'utf8'), traceLineSchema));

    if (first === undefined || transcripts.some((entries) => entries.length === 0)) {
      return null;
    }

    const events = orderedEvents(transcripts, first[1]);

    return { events, lost: lostEdits(transcripts, events, first[1]) };
  } catch {
    return null;
  }
}

export function writeUndoRecord(runDir: string, record: UndoRecord | null): void {
  if (record !== null) {
    writeFileSync(`${runDir}/raw/undos.json`, `${JSON.stringify(record, null, 2)}\n`);
  }
}

// The undo record of a finished slim run, or null for a run without raw/post.json, which has no hashes to compare.
export function undoRecord(runDir: string, projectsDir: string): UndoRecord | null {
  const postFile = `${runDir}/raw/post.json`;

  if (!existsSync(postFile)) {
    return null;
  }

  const outs = outFiles(`${runDir}/raw`).map((file) => readJson(file, slimOutputSchema));
  const session = readSession(outs, projectsDir);

  if (session === null) {
    return {
      schemaVersion: 1,
      greenLine: outs.some(({ result: { result: reply } }) => typeof reply === 'string' && greenLine.test(reply)),
      undos: [],
      notChecked: [{ path: null, reason: unreadable }],
    };
  }

  const { events, lost } = session;
  const replays = new Map([...replayFiles(events, readJson(postFile, postRecordSchema)), ...lost.map((path) => [path, notChecked(unreadable)] as const)]);

  return {
    schemaVersion: 1,
    greenLine: events.some((event) => event.kind === 'reply' && greenLine.test(event.text)),
    undos: stepsOf(events).flatMap((step) => stepUndos(step, replays)),
    notChecked: [...replays].flatMap(([path, replay]) => (replay.verdict === 'not checked' ? [{ path, reason: replay.reason }] : [])),
  };
}
