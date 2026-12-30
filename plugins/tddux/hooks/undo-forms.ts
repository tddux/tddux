// Decides whether a command line holds a git undo of uncommitted work. It only reads the text and never runs it.
import { gitUndo } from './git-undo-rules.ts';
import type { UndoForm } from './git-undo-rules.ts';
import { shellSegments } from './shell-segments.ts';
import type { Dialect } from './shell-segments.ts';

export type { UndoForm } from './git-undo-rules.ts';
export type { Dialect } from './shell-segments.ts';

const assignment = /^[A-Za-z_][A-Za-z0-9_]*=/;
// PowerShell assigns a command's output with or without blanks: `$name = command`, `$name=command`, or += and the
// like, so the command is what follows.
const assignmentStart = /^(?:\$[^\s=]*|[-+*/%])?=/;
// What may stand in front of a variable that PowerShell assigns to: its types, as in `[string]$name = command`, and the
// comma of a list, as in `$a, $b = command`.
const beforeVariable = /^(?:\[[^\s\]]+\]+|,)+/;
// How the next word starts when a list of variables goes on.
const listGoesOn = /^[,$[]/;
// Commands that run the command after them, with options of their own in between.
const prefixCommands = new Set(['env', 'command', 'rtk', 'exec', 'time', 'sudo', 'wsl']);
// Shell keywords that stand in front of a command, as in `then git stash`.
const keywords = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '{', '!']);
// Options of a prefix command whose value is the next word, which is no command word.
const valueFlags: ReadonlySet<string | undefined> = new Set(['-u', '-C']);
// The value of env -S is a command line, which may name a command and its arguments in one word.
const commandLineFlag = '-S';

interface Shell {
  readonly dialect: Dialect;
  readonly isScriptFlag: (word: string) => boolean;
}

// The flag that hands a Bash-family shell its script, alone or in a group such as -ec or -lc.
const bashFamily: Shell = { dialect: 'bash', isScriptFlag: (word) => /^-[A-Za-z]*c[A-Za-z]*$/.test(word) };

// PowerShell takes any prefix of -Command, from -c up.
const powershellFamily: Shell = {
  dialect: 'powershell',
  isScriptFlag: (word) => word.length > 1 && '-command'.startsWith(word.toLowerCase()),
};

// A script word has a blank in it, so a command line holding a script is read like one; /c and /k are the flags of
// cmd, whose command lines read like PowerShell for the commands here. cmd also takes them behind another flag, as in
// /d/c, and Git Bash needs //c.
const cmdFamily: Shell = { dialect: 'powershell', isScriptFlag: (word) => /\/[ck]$/i.test(word) };

// eval and Invoke-Expression read their argument as a script and have no flag in front of it.
const evalBash: Shell = { dialect: 'bash', isScriptFlag: () => false };
const evalPowershell: Shell = { dialect: 'powershell', isScriptFlag: () => false };

// A shell runs the word after its script flag as a script, in its own dialect whatever shell started it.
const shells: ReadonlyMap<string, Shell> = new Map<string, Shell>([
  ['bash', bashFamily],
  ['sh', bashFamily],
  ['zsh', bashFamily],
  ['dash', bashFamily],
  ['pwsh', powershellFamily],
  ['powershell', powershellFamily],
  ['cmd', cmdFamily],
  ['eval', evalBash],
  ['iex', evalPowershell],
  ['invoke-expression', evalPowershell],
]);

// The program a command word names: its last path part, in lower case, without .exe.
function commandName(word: string): string {
  const base = word.slice(Math.max(word.lastIndexOf('/'), word.lastIndexOf('\\')) + 1);

  return base.toLowerCase().replace('.exe', '');
}

interface CommandStart {
  readonly command: string;
  readonly args: readonly string[];
  // The dialect of the shell seen in front of the command word, once one is.
  readonly shell: Dialect | undefined;
}

// The command word is the first word that is none of: an option, the name after env -u, an assignment, a keyword,
// a prefix command, a shell. One pass with the shell remembered, so a long run of prefixes costs its length.
function commandStart(words: readonly string[]): CommandStart | undefined {
  let shell: Dialect | undefined;
  // The options of a shell before its script flag may have values of their own, which are no command word.
  // Stryker disable next-line MuirProteusJsNumericLiteral: no index is below 0, so -1 skips nothing either
  let skipTo = 0;
  const flagless = new Set<Shell>();

  for (const [index, written] of words.entries()) {
    const before = words[index - 1];
    const next = words[index + 1];

    if (index < skipTo || written.startsWith('-') || valueFlags.has(before)) {
      continue;
    }

    const word = written.replace(beforeVariable, '').replace(assignmentStart, '');
    const isAssignedTo =
      word.startsWith('$') && next !== undefined && (assignmentStart.test(next) || listGoesOn.test(next));
    const startIn = (dialect: Dialect | undefined): CommandStart => ({
      command: word,
      args: words.slice(index + 1),
      shell: dialect,
    });

    if (before === commandLineFlag) {
      return startIn('bash');
    }

    // After a shell, a word with a blank in it was quoted as one: it is the script, whatever it starts with.
    if (shell !== undefined && /\s/.test(word)) {
      return startIn(shell);
    }

    if (word === '' || isAssignedTo) {
      continue;
    }

    const name = commandName(word);
    const found = shells.get(name);

    if (found !== undefined) {
      shell = found.dialect;

      // A scan that found no flag is not repeated for the next shell word, so a long run of shells stays linear.
      if (!flagless.has(found)) {
        // Stryker disable next-line EqualityOperator: no shell's name is its own script flag, so >= finds the same
        const flag = words.findIndex((later, at) => at > index && found.isScriptFlag(later));

        if (flag === -1) {
          flagless.add(found);
        } else {
          skipTo = flag + 1;
        }
      }
    }

    if (!(assignment.test(word) || keywords.has(word) || prefixCommands.has(name) || found !== undefined)) {
      return startIn(shell);
    }
  }

  return undefined;
}

const evalFlags: ReadonlySet<string | undefined> = new Set(['-e', '--eval', '-p', '--print', '-pe', '-ep']);
// --eval=<script> and --print=<script> carry the script in the same word.
const attachedScript = /^--(?:eval|print)=/;
const stringLiteral = /'[^']*'|"[^"]*"|`[^`]*`/g;

// The command lines a node script may hand to a shell: each string literal in the JavaScript after -e or -p.
function nodeCommandLines(args: readonly string[]): readonly string[] {
  return args
    .filter((arg, index) => evalFlags.has(args[index - 1]) || attachedScript.test(arg))
    .flatMap((script) => [...script.matchAll(stringLiteral)])
    .map(([literal]) => literal.slice(1, -1));
}

// The undo one command holds. Only a shell's script and a node script are read as commands; a quoted argument of
// any other command stays data.
function undoInSegment(words: readonly string[], dialect: Dialect): UndoForm | undefined {
  const found = commandStart(words);

  if (found === undefined) {
    return undefined;
  }

  const { command, args, shell } = found;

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
  return shellSegments(command, dialect)
    .map((words) => undoInSegment(words, dialect))
    .find((form) => form !== undefined);
}

// What the agent reads when its command is refused. It names no other command, so it cannot suggest another undo.
export function refusalText(form: UndoForm): string {
  return [
    `tddux: ${form} would discard uncommitted work during a tddux step, so nothing in this command ran.`,
    'To undo your own edits, put the files back by editing them, and delete only files this step created.',
    'If those edits are no longer in the conversation, report that instead of undoing them.',
    'If the command was run for any other reason, leave it out and go on with the step.',
  ].join(' ');
}

// What the agent reads when the guard failed on its command.
export const guardFailedText = [
  'tddux: this command did not run, because the git-undo guard failed while checking it.',
  'Go on with the step without it.',
  'If the step cannot go on without it, stop and report that the guard failed.',
].join(' ');

// Whether a command could reach git at all, for when the classifier itself failed.
export function mayHoldGit(command: string): boolean {
  return /git/i.test(command);
}
