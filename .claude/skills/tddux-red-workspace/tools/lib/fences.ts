// The fenced code blocks of a Markdown text, for extract-samples.ts and pipe-table.ts. Repository-only; nothing here
// ships with the plugin.

// shared fence reader: begin
// This block is kept identical in tddux-red-workspace/tools/lib/fences.ts and tddux-refactor-workspace/tools/lib/
// catalog-walk.ts, and tools/evals/copies.test.ts fails when the two copies differ. Change both copies the same way.
export interface Fence {
  // The info string, trimmed.
  readonly info: string;
  // The first word of the info string, lowercased; empty when there is no info string.
  readonly language: string;
  // Zero-based line numbers of the opening delimiter and of the closing one; a fence left open closes at the line
  // count.
  readonly open: number;
  readonly close: number;
  readonly body: readonly string[];
  readonly terminated: boolean;
}

// A fence delimiter, after CommonMark: up to three leading spaces (a tab makes indented code), then three or more
// backticks or tildes; a line holding a lone carriage return or a line separator is none.
const fenceRe = /^ {0,3}(`{3,}|~{3,})(?=.*$)/;

interface OpenFence {
  readonly run: string;
  readonly info: string;
  readonly open: number;
}

interface FenceScan {
  readonly closed: readonly Fence[];
  readonly open: OpenFence | null;
}

function fenceOf(lines: readonly string[], { info, open }: OpenFence, close: number): Fence {
  return {
    info,
    // A split with limit 1 always holds exactly the first word, which String gives back as it is.
    language: String(info.split(/\s/, 1)).toLowerCase(),
    open,
    close,
    body: lines.slice(open + 1, close),
    terminated: close < lines.length,
  };
}

// THE fence reader of the workspace: every fenced code block of a Markdown text, in order. A backtick opener whose
// info string holds a backtick is not a fence. A fence closes on a run of the opener's character at least as long as
// the opener's, with nothing but whitespace after it; a fence never closed runs to the end of the text.
export function fences(markdown: string): Fence[] {
  const lines = markdown.split(/\r?\n/);
  const scan = lines.reduce<FenceScan>(
    ({ closed, open }, line, index) => {
      const run = fenceRe.exec(line)?.[1];

      if (run === undefined) {
        return { closed, open };
      }

      const rest = line.slice(line.indexOf(run) + run.length);

      if (open === null) {
        return run.includes('`') && rest.includes('`') ? { closed, open } : { closed, open: { run, info: rest.trim(), open: index } };
      }

      // A run repeats one character, so it holds the opener's run exactly when it is of that character and as long.
      return run.includes(open.run) && rest.trim() === '' ? { closed: [...closed, fenceOf(lines, open, index)], open: null } : { closed, open };
    },
    { closed: [], open: null },
  );

  return scan.open === null ? [...scan.closed] : [...scan.closed, fenceOf(lines, scan.open, lines.length)];
}
// shared fence reader: end
