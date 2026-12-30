import { namesStore } from './store-path.ts';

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

export type ReadBanDecision = { readonly kind: 'pass' } | { readonly kind: 'refuse'; readonly text: string };

export function decideReadBan(tool: string, input: unknown, callerType: string | undefined): ReadBanDecision {
  const isReader = tool === 'Read' && callerType === 'oracle';

  return isReader || !namesStore(JSON.stringify(input)) ? { kind: 'pass' } : { kind: 'refuse', text: refusalText };
}
