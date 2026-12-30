// Keeps every caller except the oracle and oracle-reviewer agents out of the sealed book store.
// If this mod is broken, restore its files from a terminal outside Claude Code, then run /reload-plugins.
import type { AgentInfo, EngineInterface, Register } from 'claude-code';

import { callerOf, guardFailedText, mayReadStore, reachesStore, refusalText } from './read-ban.ts';
import { decideScrub, scrubFailedText, scrubGlob, scrubGrep } from './scrub.ts';
import { refusesOnFailure } from './store-path.ts';

interface Call {
  readonly tool: string;
  readonly agentId?: string;
}

async function listAgents($: EngineInterface): Promise<readonly AgentInfo[] | undefined> {
  try {
    return await $.agent.list();
  } catch {
    return undefined;
  }
}

async function findCaller($: EngineInterface, { agentId }: Call): Promise<string> {
  return callerOf(agentId, await listAgents($));
}

interface LogRecord {
  readonly event: 'guard' | 'scrub';
  readonly verdict: 'passed' | 'refused' | 'scrubbed' | 'withheld';
  // Whether the hook failed, so that the verdict is its catch handler's.
  readonly failed: boolean;
  // After a failure also true for a call that could not be read.
  readonly namesStore: boolean;
}

let logged = 0;

// Writes one file per decision when the environment names a folder. No command, path or result line is ever written.
async function log($: EngineInterface, call: Call, record: LogRecord, knownCaller?: string): Promise<void> {
  try {
    const folder = await $.env.get('ORACLE_FIREWALL_LOG_DIR');

    if (!folder) {
      return;
    }

    const ts = Date.now();
    const seq = logged++;
    const { tool, agentId: loop = 'main' } = call;
    const caller = knownCaller ?? (await findCaller($, call));
    const name = `${ts}-${String(seq).padStart(4, '0')}-${record.event}.json`;

    await $.fs.write(`${folder}/${name}`, JSON.stringify({ ts, seq, tool, loop, caller, ...record }));
  } catch {
    // A log must not change what was decided.
  }
}

export const register: Register = (on) => {
  on('tool.call', async ($, e, next) => {
    if (!reachesStore(e.tool, e)) {
      return next(e);
    }

    const caller = await findCaller($, e);
    const isRefused = !mayReadStore(e.tool, caller);
    const verdict = isRefused ? 'refused' : 'passed';

    await log($, e, { event: 'guard', verdict, failed: false, namesStore: true }, caller);

    return isRefused ? { deny: refusalText } : next(e);
  }).catch(async ($, e, next) => {
    // The call already ran, so its own result stands.
    if (next.called) {
      return next(e);
    }

    const isRefused = refusesOnFailure(e);

    await log($, e, { event: 'guard', verdict: isRefused ? 'refused' : 'passed', failed: true, namesStore: isRefused });

    return isRefused ? { deny: guardFailedText } : next(e);
  });

  // Registered second, so it runs inside the guard and sees only the calls the guard let through.
  on('tool.call', { tool: ['Glob', 'Grep', 'Bash', 'PowerShell', 'Monitor'] }, async ($, e, next) => {
    // Only an oracle's own search of the store gets here, and its result stays whole.
    if (reachesStore(e.tool, e)) {
      return next(e);
    }

    // A Monitor's lines arrive after its call has ended, so only its first answer is looked at.
    const { verdict, answer } =
      e.tool === 'Glob'
        ? decideScrub(await next(e), scrubGlob)
        : e.tool === 'Grep'
          ? decideScrub(await next(e), scrubGrep)
          : decideScrub(await next(e));

    if (verdict !== 'passed') {
      await log($, e, { event: 'scrub', verdict, failed: false, namesStore: false });
    }

    return answer;
  }).catch(async ($, e, next) => {
    const isWithheld = next.called;
    const verdict = isWithheld ? 'withheld' : 'passed';

    await log($, e, { event: 'scrub', verdict, failed: true, namesStore: refusesOnFailure(e) });

    return isWithheld ? { deny: scrubFailedText } : next(e);
  });
};
