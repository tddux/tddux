// Keeps every caller except the oracle and oracle-reviewer agents out of the sealed book store.
// A guard hook that throws refuses the calls that name the store and passes every other call on. A module that does not
// load leaves the store unguarded: Lars then repairs it from a terminal outside Claude Code and runs /reload-plugins.
import type { AgentInfo, EngineInterface, Register } from 'claude-code';

import { callerOf, guardFailedText, mayReadStore, reachesStore, refusalText } from './read-ban.ts';
import { decideScrub, scrubFailedText, scrubGlob, scrubGrep } from './scrub.ts';
import { holdsStoreName, refusesOnFailure } from './store-path.ts';
import { isTypedCommand, isTypedOutput, rowNamesStore, withheldTypedText, withOutput } from './typed-shell.ts';

interface Call {
  // The hook that looks at the call.
  readonly event: 'guard' | 'scrub' | 'mention' | 'listing' | 'typed';
  readonly tool: string;
  readonly agentId: string | undefined;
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
    const { event, tool, agentId: loop = 'main' } = call;
    const caller = knownCaller ?? (await findCaller($, call));
    const name = `${ts}-${String(seq).padStart(4, '0')}-${event}.json`;

    await $.fs.write(`${folder}/${name}`, JSON.stringify({ ts, seq, event, tool, loop, caller, ...record }));
  } catch {
    // A log must not change what was decided.
  }
}

// The text that refuses a call which names the store, unless its caller may read there.
async function refusalOf($: EngineInterface, call: Call): Promise<string | undefined> {
  const caller = await findCaller($, call);
  const isAllowed = mayReadStore(call.tool, caller);

  await log($, call, { verdict: isAllowed ? 'passed' : 'refused', failed: false, namesStore: true }, caller);

  return isAllowed ? undefined : refusalText;
}

// The text that refuses a call whose own check failed before the call ran.
async function refusalAfterFailure($: EngineInterface, call: Call, input: unknown): Promise<string | undefined> {
  const isRefused = refusesOnFailure(input);

  await log($, call, { verdict: isRefused ? 'refused' : 'passed', failed: true, namesStore: isRefused });

  return isRefused ? guardFailedText : undefined;
}

// The answer for a mention that is not read. A `deny` would reach the debug log only, so the text goes to the model.
function unreadMention(text: string) {
  return { type: null, context: [text] } as const;
}

export const register: Register = (on) => {
  on('tool.call', async ($, e, next) => {
    const refusal = reachesStore(e.tool, e)
      ? await refusalOf($, { event: 'guard', tool: e.tool, agentId: e.agentId })
      : undefined;

    return refusal === undefined ? next(e) : { deny: refusal };
  }).catch(async ($, e, next) => {
    // A call that already ran keeps its own result.
    const refusal = next.called
      ? undefined
      : await refusalAfterFailure($, { event: 'guard', tool: e.tool, agentId: e.agentId }, e);

    return refusal === undefined ? next(e) : { deny: refusal };
  });

  // Registered second, so it runs inside the guard. Another mod may still rewrite a call between the two.
  on('tool.call', { tool: ['Glob', 'Grep', 'Bash', 'PowerShell', 'Monitor'] }, async ($, e, next) => {
    // A Monitor's lines arrive after its call has ended, so only its first answer is looked at.
    const { verdict, answer, ran } =
      e.tool === 'Glob'
        ? decideScrub(await next(e), scrubGlob)
        : e.tool === 'Grep'
          ? decideScrub(await next(e), scrubGrep)
          : decideScrub(await next(e));

    if (verdict === 'passed') {
      return ran;
    }

    const call = { event: 'scrub', tool: e.tool, agentId: e.agentId } as const;
    const caller = await findCaller($, call);

    if (mayReadStore(e.tool, caller)) {
      return ran;
    }

    await log($, call, { verdict, failed: false, namesStore: reachesStore(e.tool, e) }, caller);

    return answer;
  }).catch(async ($, e, next) => {
    const isWithheld = next.called;
    const record = { verdict: isWithheld ? 'withheld' : 'passed', failed: true, namesStore: refusesOnFailure(e) } as const;

    await log($, { event: 'scrub', tool: e.tool, agentId: e.agentId }, record);

    return isWithheld ? { deny: scrubFailedText } : next(e);
  });

  // The engine reads a file that a prompt names after an `@` without a tool call, so the guard never sees it.
  on('prompt.mention', async ($, e, next) => {
    const refusal = holdsStoreName(e)
      ? await refusalOf($, { event: 'mention', tool: 'Read', agentId: e.agentId })
      : undefined;

    return refusal === undefined ? next(e) : unreadMention(refusal);
  }).catch(async ($, e, next) => {
    const refusal = next.called
      ? undefined
      : await refusalAfterFailure($, { event: 'mention', tool: 'Read', agentId: e.agentId }, e);

    return refusal === undefined ? next(e) : unreadMention(refusal);
  });

  // A folder that a prompt names after an `@` raises no mention: the engine attaches a listing of it.
  on('prompt.attachment', { type: 'directory' }, async ($, e, next) => {
    const refusal = holdsStoreName(e.text)
      ? await refusalOf($, { event: 'listing', tool: 'Glob', agentId: e.agentId })
      : undefined;

    return refusal === undefined ? next(e) : { text: refusal };
  }).catch(async ($, e, next) => {
    const refusal = next.called
      ? undefined
      : await refusalAfterFailure($, { event: 'listing', tool: 'Glob', agentId: e.agentId }, e);

    return refusal === undefined ? next(e) : { text: refusal };
  });

  // A `!` command that the person types is no tool call. It runs, but its output row is stored without the output. The
  // engine names no door for these rows, so every door but those of tool results, responses and records is heard.
  // Holds until the next command, since one command may leave several output rows.
  let hasStoreCommand = false;

  on('session.append', { door: ['prompt', 'command', 'delivery', 'tool-message', 'attachment'] }, async ($, e, next) => {
    const { message } = e;

    if (isTypedCommand(message)) {
      hasStoreCommand = rowNamesStore(message);
    }

    // The output itself may be book text without the folder's name, so the command counts too.
    if (!isTypedOutput(message) || !(hasStoreCommand || rowNamesStore(message))) {
      return next(e);
    }

    await log($, { event: 'typed', tool: 'Bash', agentId: e.agentId }, { verdict: 'withheld', failed: false, namesStore: true });

    return next({ ...e, message: withOutput(message, withheldTypedText) });
  }).catch(async ($, e, next) => {
    if (next.called) {
      return next(e);
    }

    // The row may be a command that names the store, so the output after it is withheld.
    hasStoreCommand = true;

    const isWithheld = isTypedOutput(e.message);
    const record = { verdict: isWithheld ? 'withheld' : 'passed', failed: true, namesStore: true } as const;

    await log($, { event: 'typed', tool: 'Bash', agentId: e.agentId }, record);

    return next(isWithheld ? { ...e, message: withOutput(e.message, scrubFailedText) } : e);
  });
};
