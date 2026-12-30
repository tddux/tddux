// Keeps every caller except the oracle and oracle-reviewer agents out of the sealed book store.
// If this mod is broken, restore its files from a terminal outside Claude Code, then run /reload-plugins.
import type { AgentInfo, EngineInterface, Register } from 'claude-code';

import { callerTypeOf, decideReadBan, guardFailedText, reachesStore } from './read-ban.ts';
import { refusesOnFailure } from './store-path.ts';

async function listAgents($: EngineInterface): Promise<readonly AgentInfo[] | undefined> {
  try {
    return await $.agent.list();
  } catch {
    return undefined;
  }
}

export const register: Register = (on) => {
  on('tool.call', async ($, e, next) => {
    if (!reachesStore(e.tool, e)) {
      return next(e);
    }

    const decision = decideReadBan(e.tool, e, callerTypeOf(e.agentId, await listAgents($)));

    return decision.kind === 'refuse' ? { deny: decision.text } : next(e);
  }).catch(($, e, next) => {
    // The call already ran, so its own result stands.
    if (next.called) {
      return next(e);
    }

    return refusesOnFailure(e) ? { deny: guardFailedText } : next(e);
  });
};
