// Decides whether a command line holds a git undo of uncommitted work. It only reads the text and never runs it.
import { gitUndo } from './git-undo-rules.ts';
import type { UndoForm } from './git-undo-rules.ts';
import { shellSegments } from './shell-segments.ts';
import type { Dialect } from './shell-segments.ts';

export type { UndoForm } from './git-undo-rules.ts';
export type { Dialect } from './shell-segments.ts';

const assignment = /^[A-Za-z_][A-Za-z0-9_]*=/;
// PowerShell assigns with spaces: `$name = command`, or += and the like, so the command is what follows.
const assignmentOperator = /^[-+*/%]?=$/;
const prefixCommands = new Set(['env', 'command', 'rtk']);
// Shell keywords that stand in front of a command, as in `then git stash`.
const keywords = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '{', '!']);

// The flag that hands a Bash-family shell its script, alone or in a group such as -ec or -lc.
const bashScriptFlag = /^-[A-Za-z]*c[A-Za-z]*$/;

// PowerShell takes any prefix of -Command, from -c up.
function powershellScriptFlag(word: string): boolean {
  const flag = word.toLowerCase();

  return flag.length > 1 && '-command'.startsWith(flag);
}

interface Shell {
  readonly dialect: Dialect;
  readonly isScriptFlag: (word: string) => boolean;
}

// A shell runs the word after its script flag as a script, in its own dialect whatever shell started it.
const shells: ReadonlyMap<string, Shell> = new Map<string, Shell>([
  ['bash', { dialect: 'bash', isScriptFlag: (word) => bashScriptFlag.test(word) }],
  ['sh', { dialect: 'bash', isScriptFlag: (word) => bashScriptFlag.test(word) }],
  ['pwsh', { dialect: 'powershell', isScriptFlag: powershellScriptFlag }],
  ['powershell', { dialect: 'powershell', isScriptFlag: powershellScriptFlag }],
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
  // The options of a shell before its script flag may have values of their own, which are no command word.
  let skipTo = 0;
  const flagless = new Set<Shell>();

  for (const [index, word] of words.entries()) {
    if (index < skipTo || word.startsWith('-') || words[index - 1] === '-u') {
      continue;
    }

    if (assignmentOperator.test(word) || (word.startsWith('$') && assignmentOperator.test(words[index + 1] ?? ''))) {
      continue;
    }

    // After a shell, a word with a blank in it was quoted as one: it is the script, whatever it starts with.
    if (shell !== undefined && /\s/.test(word)) {
      return { start: index, shell };
    }

    const name = commandName(word);
    const found = shells.get(name);

    if (found !== undefined) {
      shell = found.dialect;

      // A scan that found no flag is not repeated for the next shell word, so a long run of shells stays linear.
      if (!flagless.has(found)) {
        const flag = words.findIndex((later, at) => at > index && found.isScriptFlag(later));

        if (flag === -1) {
          flagless.add(found);
        } else {
          skipTo = flag + 1;
        }
      }
    }

    if (!(assignment.test(word) || keywords.has(word) || prefixCommands.has(name) || found !== undefined)) {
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
