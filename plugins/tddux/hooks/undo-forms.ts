// Decides whether a command line holds a git undo of uncommitted work. It only reads the text and never runs it.
export type Dialect = 'bash' | 'powershell';

export type UndoForm =
  | 'git checkout'
  | 'git restore'
  | 'git stash'
  | 'git reset'
  | 'git clean'
  | 'git switch'
  | 'git checkout-index'
  | 'git read-tree';

interface UndoRule {
  readonly form: UndoForm;
  readonly undoes: (rest: readonly string[]) => boolean;
}

// True for the long name, and for the letter inside a short group such as -SW.
function hasOption(rest: readonly string[], long: string, letter: string): boolean {
  return rest.some((word) => word === long || (word.startsWith('-') && !word.startsWith('--') && word.includes(letter)));
}

function checkoutUndoes(rest: readonly string[]): boolean {
  const operands = rest.filter((word) => !word.startsWith('-'));
  // With one of these the second operand is a start point, not a path.
  const createsBranch = rest.some((word) => ['-b', '-B', '--orphan'].includes(word));

  return (
    rest.includes('--') ||
    rest.some((word) => ['-f', '--force', '-p', '--patch'].includes(word)) ||
    rest.some((word) => word.startsWith('--pathspec-from-file')) ||
    operands.includes('.') ||
    (operands.length > 1 && !createsBranch)
  );
}

// Staged alone only moves the index; every other form writes the working tree.
function restoreUndoes(rest: readonly string[]): boolean {
  return !hasOption(rest, '--staged', 'S') || hasOption(rest, '--worktree', 'W');
}

function stashUndoes(rest: readonly string[]): boolean {
  const [first] = rest;

  return first === undefined || first === 'push' || first === 'save' || first.startsWith('-');
}

function switchUndoes(rest: readonly string[]): boolean {
  return rest.some((word) => ['--discard-changes', '-f', '--force'].includes(word));
}

// A Map, since a plain object would also answer for inherited names such as constructor.
const undoRules: ReadonlyMap<string, UndoRule> = new Map<string, UndoRule>([
  ['checkout', { form: 'git checkout', undoes: checkoutUndoes }],
  ['restore', { form: 'git restore', undoes: restoreUndoes }],
  ['stash', { form: 'git stash', undoes: stashUndoes }],
  ['reset', { form: 'git reset', undoes: (rest) => rest.includes('--hard') || rest.includes('--merge') }],
  // Without a dry run, clean.requireForce=false lets even a bare clean delete.
  ['clean', { form: 'git clean', undoes: (rest) => !hasOption(rest, '--dry-run', 'n') }],
  ['switch', { form: 'git switch', undoes: switchUndoes }],
  [
    'checkout-index',
    { form: 'git checkout-index', undoes: (rest) => hasOption(rest, '--force', 'f') || hasOption(rest, '--all', 'a') },
  ],
  ['read-tree', { form: 'git read-tree', undoes: (rest) => hasOption(rest, '-u', 'u') }],
]);

const blanks = new Set([' ', '\t', '\r']);
const separators = new Set([';', '&', '|', '\n']);

// Splits a command line into the words of each command in it, quotes removed, so a quoted argument stays one word.
function segmentsOf(command: string): readonly (readonly string[])[] {
  const segments: string[][] = [];
  let words: string[] = [];
  let word: string | undefined;
  let quote: 'none' | 'single' | 'double' = 'none';
  let escaped = false;
  let comment = false;
  let redirection = false;
  let targetFollows = false;

  const append = (text: string): void => {
    word = `${word ?? ''}${text}`;
  };

  // A redirection and its target are no arguments of the command, so neither becomes a word.
  const endWord = (): void => {
    if (redirection) {
      targetFollows = /[<>]$/.test(word ?? '');
    } else if (targetFollows) {
      targetFollows = word === undefined;
    } else if (word !== undefined) {
      words.push(word);
    }

    word = undefined;
    redirection = false;
  };

  const endSegment = (): void => {
    endWord();
    segments.push(words);
    words = [];
  };

  [...command].forEach((character) => {
    if (comment) {
      if (character === '\n') {
        comment = false;
        endSegment();
      }
    } else if (escaped) {
      escaped = false;
      append(character);
    } else if (quote === 'single') {
      if (character === "'") {
        quote = 'none';
      } else {
        append(character);
      }
    } else if (character === '\\') {
      escaped = true;
    } else if (character === '"') {
      quote = quote === 'double' ? 'none' : 'double';
    } else if (quote === 'double') {
      append(character);
    } else if (character === "'") {
      quote = 'single';
    } else if (character === '#' && word === undefined) {
      comment = true;
    } else if (blanks.has(character)) {
      endWord();
    } else if (character === '>' || character === '<') {
      // Only a file descriptor number in front belongs to the redirection.
      if (!/^\d*$/.test(word ?? '')) {
        endWord();
      }

      redirection = true;
      append(character);
    } else if (character === '&' && redirection && word?.endsWith('>')) {
      append(character);
    } else if (separators.has(character)) {
      endSegment();
    } else {
      append(character);
    }
  });

  endSegment();

  return segments;
}

function undoInSegment(words: readonly string[]): UndoForm | undefined {
  const [name, subcommand = '', ...rest] = words;
  const rule = name === 'git' ? undoRules.get(subcommand) : undefined;

  return rule?.undoes(rest) ? rule.form : undefined;
}

export function findUndo(command: string, _dialect: Dialect): UndoForm | undefined {
  return segmentsOf(command)
    .map(undoInSegment)
    .find((form) => form !== undefined);
}
