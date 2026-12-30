import { holdsStoreName, namesStore } from './store-path.ts';

export const refusalText =
  'oracle-firewall: this call did not run, because it names the sealed book store. Only the oracle and oracle-reviewer agents may read the store, with Read and Glob. To get an answer from a book, ask the oracle agent with a question and the index path of one book. To check a draft against the books, hand it to the oracle-reviewer agent.';

export const guardFailedText =
  'oracle-firewall: this call did not run. The guard of the sealed book store failed while checking it, and the call names the store or could not be read. Go on without this call. If the work needs it, stop and report that the guard failed.';

// The parts of the engine's agent record that say who a caller is.
interface Agent {
  readonly id: string;
  readonly type: string;
}

export function callerTypeOf(agentId: string | undefined, agents: readonly Agent[] | undefined): string | undefined {
  return agents?.find(({ id }) => id === agentId)?.type;
}

// The fields through which a tool reaches a file. Grep's pattern is left out, since it is searched for, not opened.
const judgedFields: ReadonlyMap<string, readonly string[]> = new Map([
  ['Read', ['file_path']],
  ['Edit', ['file_path']],
  ['Write', ['file_path']],
  ['NotebookEdit', ['notebook_path']],
  ['LSP', ['filePath']],
  ['Glob', ['pattern', 'path']],
  ['Grep', ['path', 'glob']],
  ['Bash', ['command']],
  ['PowerShell', ['command']],
  ['Monitor', ['command']],
]);

// Tools that carry words to an agent or a person and open no file, so that a brief to the oracle can name a book.
const messageTools: ReadonlySet<string> = new Set([
  'Agent',
  'SendMessage',
  'SubagentHandback',
  'SendUserMessage',
  'TodoWrite',
  'TaskCreate',
  'TaskUpdate',
  'AskUserQuestion',
  'PushNotification',
  'WrapUp',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Whether a call names the store where the tool could reach it. A tool with no known fields, or a field that is not
// text, is judged by its whole input.
export function reachesStore(tool: string, input: unknown): boolean {
  if (messageTools.has(tool)) {
    return false;
  }

  const fields = judgedFields.get(tool);

  if (fields === undefined || !isRecord(input)) {
    return holdsStoreName(input);
  }

  const values = fields.map((field) => input[field]).filter((value) => value !== undefined);

  return values.every((value) => typeof value === 'string') ? values.some(namesStore) : holdsStoreName(input);
}

const readerTypes: readonly unknown[] = ['oracle', 'oracle-reviewer'];
const readerTools: readonly string[] = ['Read', 'Glob'];

function isReader(tool: string, callerType: string | undefined): boolean {
  return readerTypes.includes(callerType) && readerTools.includes(tool);
}

export type ReadBanDecision = { readonly kind: 'pass' } | { readonly kind: 'refuse'; readonly text: string };

export function decideReadBan(tool: string, input: unknown, callerType: string | undefined): ReadBanDecision {
  return isReader(tool, callerType) || !reachesStore(tool, input)
    ? { kind: 'pass' }
    : { kind: 'refuse', text: refusalText };
}
