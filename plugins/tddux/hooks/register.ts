// Refuses a git command that would discard uncommitted work while a tddux step runs, and passes every other call on.
import type { EngineInterface, Register } from 'claude-code';

import { callVerdict, refusedAfterFailure, skillLoaded } from './call-verdict.ts';
import type { CallVerdict, GuardedCall } from './call-verdict.ts';
import { idle, isChecked, stepAfter } from './step-window.ts';
import type { StepEvent } from './step-window.ts';
import { refusalText } from './undo-forms.ts';
import type { UndoForm } from './undo-forms.ts';

const guardFailedText =
  'tddux: the git-undo guard failed during a tddux step, so no git command runs until the step ends.';

interface LogRecord {
  readonly event: StepEvent['kind'];
  readonly agentId?: string | undefined;
  // For a tool call only.
  readonly tool?: GuardedCall['tool'];
  readonly verdict?: CallVerdict['verdict'] | 'failed';
  readonly form?: UndoForm;
}

// Kept in memory only, so a resumed or continued session starts with no step running.
let steps = idle;
// Read once per process, so later calls make no trip to the engine for it.
let logFolder: { readonly path: string | undefined } | undefined;
let logged = 0;

// Writes one file per event when the environment names a folder. The command text is never written.
async function log($: EngineInterface, { event, agentId, ...rest }: LogRecord): Promise<void> {
  const state = { armed: isChecked(steps, agentId), pending: steps.pendingMainArm };

  try {
    logFolder ??= { path: await $.env.get('TDDUX_GUARD_LOG_DIR') };

    if (!logFolder.path) {
      return;
    }

    const ts = Date.now();
    const seq = logged++;
    const record = { ts, seq, event, loop: agentId ?? 'main', ...state, ...rest };

    await $.fs.write(`${logFolder.path}/${ts}-${String(seq).padStart(4, '0')}-${event}.json`, JSON.stringify(record));
  } catch {
    // A log must not change what the guard decides.
  }
}

export const register: Register = (on) => {
  // A typed step command. Its skill text reaches the model with no Skill call.
  on('command.run', async ($, e, next) => {
    steps = stepAfter(steps, { kind: 'command.run', command: e.command });

    await log($, { event: 'command.run' });

    return next(e);
  });

  on('turn.start', async ($, e, next) => {
    steps = stepAfter(steps, { kind: 'turn.start', agentId: e.agentId });

    await log($, { event: 'turn.start', agentId: e.agentId });

    return next(e);
  });

  on('turn.complete', async ($, e, next) => {
    steps = stepAfter(steps, { kind: 'turn.complete', agentId: e.agentId });

    await log($, { event: 'turn.complete', agentId: e.agentId });

    return next(e);
  });

  on('session.end', async ($, e, next) => {
    steps = stepAfter(steps, { kind: 'session.end' });

    await log($, { event: 'session.end' });

    return next(e);
  });

  // Naming three tools keeps the engine's handling of every other tool as it is.
  on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, async ($, e, next) => {
    const call = { event: 'tool.call', agentId: e.agentId, tool: e.tool } as const;

    if (e.tool === 'Skill') {
      const ran = await next(e);

      if (skillLoaded(ran)) {
        steps = stepAfter(steps, { kind: 'tool.call', agentId: e.agentId, skill: e.skill });

        await log($, { ...call, verdict: 'unchecked' });
      }

      // The object next gave, since a copy would drop the skill's text.
      return ran;
    }

    const decided = callVerdict(steps, e);

    await log($, { ...call, ...decided });

    return decided.verdict === 'refused' ? { deny: refusalText(decided.form) } : next(e);
  }).catch(async ($, e, next) => {
    // The call already ran, so its own result stands.
    if (next.called) {
      return next(e);
    }

    // Decided before the log is awaited, since the step can end meanwhile.
    const refused = refusedAfterFailure(steps, e);

    await log($, { event: 'tool.call', agentId: e.agentId, tool: e.tool, verdict: 'failed' });

    return refused ? { deny: guardFailedText } : next(e);
  });
};
