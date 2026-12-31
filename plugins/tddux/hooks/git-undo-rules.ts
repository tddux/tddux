// The git undo forms and the arguments that make each one throw uncommitted work away. It reads words only.

// True for the letter inside a short group such as -SW, and for the long name when one is given.
function hasOption(rest: readonly string[], letter: string, long?: string): boolean {
  return rest.some((word) => word === long || (word.startsWith('-') && !word.startsWith('--') && word.includes(letter)));
}

// The words, with the value cut off a short option that holds one, as in -bfix: no letter of a value is an option.
// Each subcommand gives its own letters, since a letter that takes a value in one is a plain flag in another.
function withoutValues(rest: readonly string[], valueLetters: RegExp): readonly string[] {
  return rest.map((word) => {
    const at = /^-[^-]/.test(word) ? word.search(valueLetters) : -1;

    return at === -1 ? word : word.slice(0, at + 1);
  });
}

function checkoutUndoes(rest: readonly string[]): boolean {
  const operands = rest.filter((word) => !word.startsWith('-'));
  // With one of these the second operand is a start point, not a path.
  const createsBranch = hasOption(rest, 'b') || hasOption(rest, 'B') || rest.includes('--orphan');

  // The words after -- are paths; with none after it nothing is checked out.
  const dashes = rest.indexOf('--');
  const pathsFollow = dashes !== -1 && dashes < rest.length - 1;

  // These redo or pick a side of a file, which only makes sense for a path.
  const rewritesPath =
    operands.length > 0 &&
    (rest.includes('--ours') ||
      rest.includes('--theirs') ||
      rest.some((word) => word.startsWith('--conflict=')) ||
      hasOption(rest, 'm', '--merge'));

  return (
    pathsFollow ||
    rewritesPath ||
    hasOption(rest, 'f', '--force') ||
    hasOption(rest, 'p', '--patch') ||
    rest.some((word) => word.startsWith('--pathspec-from-file')) ||
    operands.includes('.') ||
    (operands.length > 1 && !createsBranch)
  );
}

// Staged alone only moves the index; every other form writes the working tree.
function restoreUndoes(rest: readonly string[]): boolean {
  return !hasOption(rest, 'S', '--staged') || hasOption(rest, 'W', '--worktree');
}

function stashUndoes(rest: readonly string[]): boolean {
  const [first] = rest;

  return first === undefined || first === 'push' || first === 'save' || first.startsWith('-');
}

function switchUndoes(rest: readonly string[]): boolean {
  return rest.includes('--discard-changes') || hasOption(rest, 'f', '--force');
}

// Each key is the git subcommand; the form is "git " and the key.
const undoes = {
  checkout: (rest) => checkoutUndoes(withoutValues(rest, /[bB]/)),
  restore: (rest) => restoreUndoes(withoutValues(rest, /s/)),
  stash: stashUndoes,
  reset: (rest) => rest.includes('--hard') || rest.includes('--merge'),
  // Without a dry run, clean.requireForce=false lets even a bare clean delete.
  clean: (rest) => !hasOption(withoutValues(rest, /e/), 'n', '--dry-run'),
  switch: (rest) => switchUndoes(withoutValues(rest, /[cC]/)),
  'checkout-index': (rest) => hasOption(rest, 'f', '--force') || hasOption(rest, 'a', '--all'),
  'read-tree': (rest) => hasOption(rest, 'u'),
} as const satisfies Record<string, (rest: readonly string[]) => boolean>;

export const undoSubcommands: readonly string[] = Object.keys(undoes);
type UndoSubcommand = keyof typeof undoes;

export type UndoForm = `git ${UndoSubcommand}`;

// Object.hasOwn, since a plain lookup would also answer for inherited names such as constructor.
function isUndoSubcommand(name: string): name is UndoSubcommand {
  return Object.hasOwn(undoes, name);
}

// Options of git itself whose value is the next word.
const valueOptions: ReadonlySet<string | undefined> = new Set([
  '-C',
  '-c',
  '--git-dir',
  '--work-tree',
  '--namespace',
  '--super-prefix',
  '--config-env',
]);

// The undo form the arguments after the word git hold, if any.
export function gitUndo(args: readonly string[]): UndoForm | undefined {
  // The subcommand is the first word that is neither an option nor the value of one.
  const at = args.findIndex((arg, index) => !arg.startsWith('-') && !valueOptions.has(args[index - 1]));
  const subcommand = args[at];
  const rest = args.slice(at + 1);

  // Asking for help changes nothing.
  if (rest.includes('-h') || rest.includes('--help')) {
    return undefined;
  }

  return subcommand !== undefined && isUndoSubcommand(subcommand) && undoes[subcommand](rest)
    ? `git ${subcommand}`
    : undefined;
}
