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

type Quote = 'none' | 'single' | 'double';

// What stands around a substitution or a subshell, kept while the commands inside it are read.
interface Surroundings {
  readonly words: string[];
  readonly word: string | undefined;
  readonly quote: Quote;
  readonly redirection: boolean;
  readonly targetFollows: boolean;
  readonly closer: ')' | '`';
}

// Splits a command line into the words of each command in it, quotes removed, so a quoted argument stays one word.
// The commands inside $(...), backticks and a subshell are read too. One pass, so a long line costs its length.
function segmentsOf(command: string, dialect: Dialect): readonly (readonly string[])[] {
  // In PowerShell the backtick escapes and a backslash is an ordinary character.
  const escape = dialect === 'bash' ? '\\' : '`';
  const segments: string[][] = [];
  const around: Surroundings[] = [];
  let words: string[] = [];
  let word: string | undefined;
  let quote: Quote = 'none';
  let escaped = false;
  let comment = false;
  let redirection = false;
  let targetFollows = false;
  let afterDollar = false;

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

  const open = (closer: ')' | '`'): void => {
    around.push({ words, word, quote, redirection, targetFollows, closer });
    words = [];
    word = undefined;
    quote = 'none';
    redirection = false;
    targetFollows = false;
  };

  const resume = (surroundings: Surroundings): void => {
    endSegment();
    ({ words, word, quote, redirection, targetFollows } = surroundings);
  };

  // Closes the innermost substitution when this character ends it; a stray closer only ends the command.
  const close = (closer: ')' | '`'): void => {
    const surroundings = around.at(-1)?.closer === closer ? around.pop() : undefined;

    if (surroundings) {
      resume(surroundings);
    } else {
      endSegment();
    }
  };

  [...command].forEach((character) => {
    const opensSubstitution = afterDollar && character === '(';

    afterDollar = character === '$' && !comment && !escaped && quote !== 'single';

    if (comment) {
      if (character === '\n') {
        comment = false;
        endSegment();
      }
    } else if (escaped) {
      escaped = false;

      // An escaped newline joins the two lines.
      if (character !== '\n') {
        // Inside Bash double quotes a backslash stays, unless it escapes one of these.
        const keepsBackslash = dialect === 'bash' && quote === 'double' && !'$`"\\'.includes(character);

        append(keepsBackslash ? `\\${character}` : character);
      }
    } else if (quote === 'single') {
      if (character === "'") {
        quote = 'none';
      } else {
        append(character);
      }
    } else if (character === escape) {
      escaped = true;
    } else if (character === '"') {
      quote = quote === 'double' ? 'none' : 'double';
    } else if (character === '`') {
      if (around.at(-1)?.closer === '`') {
        close('`');
      } else {
        open('`');
      }
    } else if (opensSubstitution) {
      open(')');
    } else if (quote === 'double') {
      append(character);
    } else if (character === "'") {
      quote = 'single';
    } else if (character === '(') {
      open(')');
    } else if (character === ')') {
      close(')');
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
    } else if (separators.has(character) || (dialect === 'powershell' && '{}'.includes(character))) {
      endSegment();
    } else {
      append(character);
    }
  });

  // What stood around a substitution that never closed is still a command.
  around.forEach(resume);
  endSegment();

  return segments;
}

// Options of git itself whose value is the next word.
const valueOptions = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--super-prefix', '--config-env']);

function gitUndo(args: readonly string[]): UndoForm | undefined {
  // The subcommand is the first word that is neither an option nor the value of one.
  const at = args.findIndex((arg, index) => !arg.startsWith('-') && !valueOptions.has(args[index - 1] ?? ''));
  const [subcommand = '', ...rest] = at === -1 ? [] : args.slice(at);
  const rule = undoRules.get(subcommand);

  return rule?.undoes(rest) ? rule.form : undefined;
}

const assignment = /^[A-Za-z_][A-Za-z0-9_]*=/;
const prefixCommands = new Set(['env', 'command', 'rtk']);
// Shell keywords that stand in front of a command, as in `then git stash`.
const keywords = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '{', '!']);
// A shell runs the word after its options as a script, in its own dialect whatever shell started it.
const shellDialects: ReadonlyMap<string, Dialect> = new Map<string, Dialect>([
  ['bash', 'bash'],
  ['sh', 'bash'],
  ['pwsh', 'powershell'],
  ['powershell', 'powershell'],
]);

// The program a command word names: its last path part, in lower case, without .exe.
function commandName(word: string): string {
  const base = word.split(/[/\\]/).at(-1) ?? '';

  return base.toLowerCase().replace(/\.exe$/, '');
}

const evalFlags = new Set(['-e', '--eval', '-p', '--print']);
const stringLiteral = /'[^']*'|"[^"]*"|`[^`]*`/g;

// The command lines a node script may hand to a shell: each string literal in the JavaScript after -e or -p.
function nodeCommandLines(args: readonly string[]): readonly string[] {
  const flag = args.findIndex((arg) => evalFlags.has(arg));

  return flag === -1
    ? []
    : args
        .slice(flag + 1, flag + 2)
        .flatMap((script) => [...script.matchAll(stringLiteral)])
        .map(([literal]) => literal.slice(1, -1));
}

// The undo one command holds. Only a shell's script and a node script are read as commands; a quoted argument of
// any other command stays data.
function undoInSegment(words: readonly string[], dialect: Dialect): UndoForm | undefined {
  // The dialect of the shell seen in front of the command word, once one is.
  let shell: Dialect | undefined;

  // The command word is the first word that is none of: an option, the name after env -u, an assignment, a
  // keyword, a prefix command, a shell. One pass with the shell remembered, so a long run of prefixes costs its
  // length.
  const start = words.findIndex((word, index) => {
    if (word.startsWith('-') || words[index - 1] === '-u') {
      return false;
    }

    // After a shell, a word with a blank in it was quoted as one: it is the script, whatever it starts with.
    if (shell !== undefined && /\s/.test(word)) {
      return true;
    }

    const name = commandName(word);

    shell = shellDialects.get(name) ?? shell;

    return !(assignment.test(word) || keywords.has(word) || prefixCommands.has(name) || shellDialects.has(name));
  });

  if (start === -1) {
    return undefined;
  }

  const [command = '', ...args] = words.slice(start);

  // A script holds its own commands. Its words came quoted as one, so nesting costs quoting and stays shallow.
  if (shell !== undefined && /\s/.test(command)) {
    return findUndo(command, shell);
  }

  const name = commandName(command);

  if (name === 'git') {
    return gitUndo(args);
  }

  if (name === 'node') {
    return nodeCommandLines(args)
      .map((line) => findUndo(line, dialect))
      .find((form) => form !== undefined);
  }

  return undefined;
}

export function findUndo(command: string, dialect: Dialect): UndoForm | undefined {
  return segmentsOf(command, dialect)
    .map((words) => undoInSegment(words, dialect))
    .find((form) => form !== undefined);
}
