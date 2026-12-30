// Refuses a git command that would discard uncommitted work while a tddux step runs, and passes every other call on.
import type { EngineInterface, Register } from 'claude-code';

import { idle, isChecked, stepAfter } from './step-window.ts';
import type { StepEvent } from './step-window.ts';
import { findUndo, mayHoldGit, refusalText } from './undo-forms.ts';
import type { UndoForm } from './undo-forms.ts';

const guardFailedText =
  'tddux: the git-undo guard failed during a tddux step, so no git command runs until the step ends.';

interface LogRecord {
  readonly event: string;
  readonly agentId?: string | undefined;
  readonly verdict: 'unchecked' | 'passed' | 'refused' | 'armed' | 'disarmed' | 'failed';
  readonly tool?: string;
  readonly form?: UndoForm;
}

// Kept in memory only, so a resumed or continued session starts with no step running.
let steps = idle;
// Read once per process, so later calls make no trip to the engine for it.
let logFolder: { readonly path: string | undefined } | undefined;
let logged = 0;

// Applies the event and says what it did to the loop it happened in.
function apply(event: StepEvent, agentId?: string): LogRecord['verdict'] {
  const before = isChecked(steps, agentId);

  steps = stepAfter(steps, event);

  const now = isChecked(steps, agentId);

  if (before === now) {
    return now ? 'passed' : 'unchecked';
  }

  return now ? 'armed' : 'disarmed';
}

// Writes one file per event when the environment names a folder. The command text is never written.
async function log($: EngineInterface,{ event, agentId, ...rest }: LogRecord): Promise<void> {
  const armed = isChecked(steps, agentId);

  try {
    logFolder ??= { path: await $.env.get('TDDUX_GUARD_LOG_DIR') };

    if (!logFolder.path) {
      return;
    }

    const ts = Date.now();
    const seq = logged++;
    const record = { ts, seq, event, loop: agentId ?? 'main', armed, ...rest };

    await $.fs.write(`${logFolder.path}/${ts}-${String(seq).padStart(4, '0')}-${event}.json`, JSON.stringify(record));
  } catch {
    // A log must not change what the guard decides.
  }
}

export const register: Register = (on) => {
  // A typed step command. Its skill text reaches the model with no Skill call.
  on('command.run', async ($, e, next) => {
    const verdict = apply({ kind: 'commandSubmitted', name: e.command });

    await log($, { event: 'command.run', verdict });

    return next(e);
  });

  on('turn.start', async ($, e, next) => {
    const verdict = apply({ kind: 'turnStart', agentId: e.agentId }, e.agentId);

    await log($, { event: 'turn.start', agentId: e.agentId, verdict });

    return next(e);
  });

  on('turn.complete', async ($, e, next) => {
    const verdict = apply({ kind: 'turnComplete', agentId: e.agentId }, e.agentId);

    await log($, { event: 'turn.complete', agentId: e.agentId, verdict });

    return next(e);
  });

  on('session.end', async ($, e, next) => {
    const verdict = apply({ kind: 'sessionEnd' });

    await log($, { event: 'session.end', verdict });

    return next(e);
  });

  // Naming three tools keeps the engine's handling of every other tool as it is.
  on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, async ($, e, next) => {
    const call = { event: 'tool.call', agentId: e.agentId, tool: e.tool };

    if (e.tool === 'Skill') {
      const ran = await next(e);

      if (ran.deny === undefined && ran.isError !== true) {
        const verdict = apply({ kind: 'skillCalled', agentId: e.agentId, skill: e.skill }, e.agentId);

        await log($, { ...call, verdict });
      }

      // The object next gave, since a copy would drop the skill's text.
      return ran;
    }

    if (!isChecked(steps, e.agentId)) {
      await log($, { ...call, verdict: 'unchecked' });

      return next(e);
    }

    const form = findUndo(e.command, e.tool === 'PowerShell' ? 'powershell' : 'bash');

    if (form === undefined) {
      await log($, { ...call, verdict: 'passed' });

      return next(e);
    }

    await log($, { ...call, verdict: 'refused', form });

    return { deny: refusalText(form) };
  }).catch(async ($, e, next) => {
    // The call already ran, so its own result stands.
    if (next.called) {
      return next(e);
    }

    await log($, { event: 'tool.call', agentId: e.agentId, tool: e.tool, verdict: 'failed' });

    const holdsBack = e.tool !== 'Skill' && isChecked(steps, e.agentId) && mayHoldGit(e.command);

    return holdsBack ? { deny: guardFailedText } : next(e);
  });
};
