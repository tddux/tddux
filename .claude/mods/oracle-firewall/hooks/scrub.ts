import { holdsStoreName, namesStore } from './store-path.ts';

export const droppedNotice =
  'oracle-firewall: entries of this result that name the sealed book store were left out. Some may belong to other files that only mention the store, and Read can open those files.';

export const cutShortNotice =
  'The search may also have stopped before its end, so other matches may be missing: search a narrower folder to find them.';

const withheldAdvice =
  'If you need the content of a repository file, open it with Read. If you need the output of a git command that changes nothing, run it again with `-- <paths>` at its end, for files that do not name the store. If a commit message names the store, use a format without messages, such as `--format=%h`.';

export const withheldText = `oracle-firewall: this call ended without an error, but its output was withheld, because a line of it names the folder of the sealed book store. What the call did stands, so do not repeat it to change anything. ${withheldAdvice}`;

export const withheldErrorText = `oracle-firewall: this call ended in an error, and its output was withheld, because a line of it names the folder of the sealed book store. Check what the call changed before you run it again. ${withheldAdvice}`;

// For a shell command that was interrupted, or that runs on in the background as the given task.
export function withheldUnfinishedText(taskId?: string): string {
  const state = taskId === undefined ? 'was interrupted' : `still runs in the background as task ${taskId}`;

  return `oracle-firewall: this command ${state}. Its output so far was withheld, because a line of it names the folder of the sealed book store. Check what the command changed before you run it again. ${withheldAdvice}`;
}

export const scrubFailedText =
  'oracle-firewall: this output was withheld, because the check for paths of the sealed book store failed on it. Whatever the call did still stands. Go on without the output. If the work needs it, stop and report that the check failed.';

// The least the scrub needs of the engine's search results. The engine's own types ask for arrays they can change.
interface GlobResult {
  readonly durationMs: number;
  readonly truncated: boolean;
  readonly filenames: string[];
  readonly numFiles: number;
  readonly totalMatches?: number;
  readonly countIsComplete?: boolean;
}

interface GrepResult {
  readonly mode?: 'content' | 'files_with_matches' | 'count';
  readonly filenames: string[];
  readonly numFiles: number;
  readonly content?: string;
  readonly numLines?: number;
  readonly numMatches?: number;
  readonly totalFiles?: number;
  readonly totalLines?: number;
}

function withoutStoreNames(texts: readonly string[]): string[] {
  return texts.filter((text) => !namesStore(text));
}

export function scrubGlob(result: GlobResult): GlobResult {
  const filenames = withoutStoreNames(result.filenames);

  if (filenames.length === result.filenames.length) {
    return result;
  }

  // The totals count the store's files too, so they go.
  const { totalMatches, countIsComplete, ...rest } = result;

  return { ...rest, filenames, numFiles: filenames.length };
}

// The number at the end of a `path:count` line.
function countOf(line: string): number {
  return Number(line.slice(line.lastIndexOf(':') + 1));
}

export function scrubGrep(result: GrepResult): GrepResult {
  const filenames = withoutStoreNames(result.filenames);
  const lines = result.content?.split('\n') ?? [];
  const kept = withoutStoreNames(lines);
  const hasDroppedLines = kept.length < lines.length;

  if (filenames.length === result.filenames.length && !hasDroppedLines) {
    return result;
  }

  const { numLines, numMatches, totalFiles, totalLines, ...rest } = result;
  const scrubbed = {
    ...rest,
    ...(hasDroppedLines ? { content: kept.join('\n') } : {}),
    filenames,
    numFiles: filenames.length,
  };

  if (result.mode === 'count') {
    const keptMatches = kept.map(countOf).reduce((sum, count) => sum + count, 0);

    return { ...scrubbed, numFiles: kept.length, numMatches: keptMatches };
  }

  return result.content === undefined ? scrubbed : { ...scrubbed, numLines: kept.length };
}

interface Answered<T> {
  readonly result: T;
  // What other hooks want the model to read after the result.
  readonly context?: readonly string[];
}

// What the engine hands back for a call: refused, ended in an error, or answered.
type Answer<T> =
  | { readonly deny: string }
  | { readonly deny?: undefined; readonly isError: true; readonly result: unknown; readonly text?: string }
  | ({ readonly deny?: undefined; readonly isError?: undefined } & Answered<T>);

interface ScrubDecision<T, TRan> {
  readonly verdict: 'passed' | 'scrubbed' | 'withheld';
  readonly answer: TRan | Answered<T> | { readonly deny: string };
  // The engine's own object, for a caller that may read the store.
  readonly ran: TRan;
}

// The fields by which Glob and Grep say that there may be more matches than they gave.
interface SearchEnd {
  readonly truncated?: unknown;
  readonly timedOut?: unknown;
  readonly appliedLimit?: unknown;
}

function noticeFor({ truncated, timedOut, appliedLimit }: SearchEnd): string {
  const isCutShort = truncated === true || timedOut === true || appliedLimit !== undefined;

  return isCutShort ? `${droppedNotice} ${cutShortNotice}` : droppedNotice;
}

// The fields by which a shell says that its command did not end by itself.
interface ShellEnd {
  readonly interrupted?: unknown;
  readonly backgroundTaskId?: unknown;
}

function withheldTextFor({ interrupted, backgroundTaskId }: ShellEnd): string {
  if (typeof backgroundTaskId === 'string') {
    return withheldUnfinishedText(backgroundTaskId);
  }

  return interrupted === true ? withheldUnfinishedText() : withheldText;
}

// Decides what the caller gets of an answer. A search passes its own scrub, which drops single paths and lines; any
// answer that names the store after that, a shell's above all, is withheld whole.
export function decideScrub<T extends object, TRan extends Answer<NoInfer<T>>>(
  ran: TRan,
  scrub: (result: T) => T = (result) => result,
): ScrubDecision<T, TRan> {
  const passed = { verdict: 'passed', answer: ran, ran } as const;

  if (ran.deny !== undefined) {
    return passed;
  }

  // A failed search can print paths too.
  if (ran.isError) {
    return holdsStoreName([ran.result, ran.text])
      ? { verdict: 'withheld', answer: { deny: withheldErrorText }, ran }
      : passed;
  }

  const result = scrub(ran.result);

  // The engine never shows the model a shell's `bashEditDiff`, so a path in there tells it nothing.
  if (holdsStoreName({ ...result, bashEditDiff: undefined })) {
    return { verdict: 'withheld', answer: { deny: withheldTextFor(result) }, ran };
  }

  // Only the very object the engine gave keeps what the engine knows about it.
  if (result === ran.result) {
    return passed;
  }

  return { verdict: 'scrubbed', answer: { result, context: [...(ran.context ?? []), noticeFor(result)] }, ran };
}
