// Decides whether a command line holds a git undo of uncommitted work. It only reads the text and never runs it.
import { gitUndo } from './git-undo-rules.ts';
import type { UndoForm } from './git-undo-rules.ts';
import { shellSegments } from './shell-segments.ts';
import type { Dialect } from './shell-segments.ts';

export type { UndoForm } from './git-undo-rules.ts';
export type { Dialect } from './shell-segments.ts';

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

interface CommandStart {
  readonly start: number;
  // The dialect of the shell seen in front of the command word, once one is.
  readonly shell: Dialect | undefined;
}

// The command word is the first word that is none of: an option, the name after env -u, an assignment, a keyword,
// a prefix command, a shell. One pass with the shell remembered, so a long run of prefixes costs its length.
function commandStart(words: readonly string[]): CommandStart | undefined {
  let shell: Dialect | undefined;

  for (const [index, word] of words.entries()) {
    if (word.startsWith('-') || words[index - 1] === '-u') {
      continue;
    }

    // After a shell, a word with a blank in it was quoted as one: it is the script, whatever it starts with.
    if (shell !== undefined && /\s/.test(word)) {
      return { start: index, shell };
    }

    const name = commandName(word);

    shell = shellDialects.get(name) ?? shell;

    if (!(assignment.test(word) || keywords.has(word) || prefixCommands.has(name) || shellDialects.has(name))) {
      return { start: index, shell };
    }
  }

  return undefined;
}

const evalFlags = new Set(['-e', '--eval', '-p', '--print']);
const stringLiteral = /'[^']*'|"[^"]*"|`[^`]*`/g;

// The command lines a node script may hand to a shell: each string literal in the JavaScript after -e or -p.
function nodeCommandLines(args: readonly string[]): readonly string[] {
  const flag = args.findIndex((arg) => evalFlags.has(arg));
  const script = flag === -1 ? undefined : args[flag + 1];

  return script === undefined ? [] : [...script.matchAll(stringLiteral)].map(([literal]) => literal.slice(1, -1));
}

// The undo one command holds. Only a shell's script and a node script are read as commands; a quoted argument of
// any other command stays data.
function undoInSegment(words: readonly string[], dialect: Dialect): UndoForm | undefined {
  const found = commandStart(words);

  if (found === undefined) {
    return undefined;
  }

  const [command = '', ...args] = words.slice(found.start);

  // A script holds its own commands. Its words came quoted as one, so nesting costs quoting and stays shallow.
  if (found.shell !== undefined && /\s/.test(command)) {
    return findUndo(command, found.shell);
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
  return shellSegments(command, dialect)
    .map((words) => undoInSegment(words, dialect))
    .find((form) => form !== undefined);
}
