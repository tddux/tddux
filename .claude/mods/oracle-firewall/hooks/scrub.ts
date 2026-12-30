import { holdsStoreName, namesStore } from './store-path.ts';

export const droppedLinesNotice = 'oracle-firewall: lines that name the sealed book store were left out of this result.';

export const withheldText =
  'oracle-firewall: this output was withheld, because it names paths inside the sealed book store. Whatever the call did still stands. To see output, narrow the call to a place outside the store.';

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
    ...(hasDroppedLines ? { content: [...kept, droppedLinesNotice].join('\n') } : {}),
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

type ScrubDecision<T, TRan> =
  | { readonly verdict: 'passed'; readonly answer: TRan }
  | { readonly verdict: 'withheld'; readonly answer: { readonly deny: string } }
  | { readonly verdict: 'scrubbed'; readonly answer: Answered<T> };

const withheld = { verdict: 'withheld', answer: { deny: withheldText } } as const;

// Decides what the caller gets of an answer. A search passes its own scrub, which drops single paths and lines; any
// answer that names the store after that, a shell's above all, is withheld whole.
export function decideScrub<T, TRan extends Answer<NoInfer<T>>>(
  ran: TRan,
  scrub: (result: T) => T = (result) => result,
): ScrubDecision<T, TRan> {
  if (ran.deny !== undefined) {
    return { verdict: 'passed', answer: ran };
  }

  // A failed search can print paths too. The model reads a denial as an error, so it still sees that the call failed.
  if (ran.isError) {
    return holdsStoreName([ran.result, ran.text]) ? withheld : { verdict: 'passed', answer: ran };
  }

  const result = scrub(ran.result);

  if (holdsStoreName(result)) {
    return withheld;
  }

  // Only the very object the engine gave keeps what the engine knows about it.
  if (result === ran.result) {
    return { verdict: 'passed', answer: ran };
  }

  const { context } = ran;

  return { verdict: 'scrubbed', answer: { result, ...(context === undefined ? {} : { context }) } };
}
