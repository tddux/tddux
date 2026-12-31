// The rows a `!` command leaves in the conversation: first one with the command, then one with its output.
import { holdsStoreName } from './store-path.ts';

export const withheldTypedText =
  'oracle-firewall: the output of this command, which the person typed after an exclamation mark, was withheld, because the command or its output names the folder of the sealed book store. The command ran. Do not ask for its output.';

interface Block {
  readonly type: string;
  readonly text?: unknown;
}

interface Row {
  readonly content: readonly Block[];
}

function startsWith({ content }: Row, tag: RegExp): boolean {
  return content.some(({ text }) => typeof text === 'string' && tag.test(text));
}

export function isTypedCommand(row: Row): boolean {
  return startsWith(row, /^\s*<bash-input>/);
}

export function isTypedOutput(row: Row): boolean {
  return startsWith(row, /^\s*(?:<bash-input>[\s\S]*<\/bash-input>\s*)?<bash-std(?:out|err)>/);
}

export function rowNamesStore({ content }: Row): boolean {
  return holdsStoreName(content);
}

// The row with the given text in place of the output, in the form the transcript draws.
export function withOutput<T extends Row>(row: T, text: string) {
  return { ...row, content: [{ type: 'text' as const, text: `<bash-stdout>${text}</bash-stdout><bash-stderr></bash-stderr>` }] };
}
