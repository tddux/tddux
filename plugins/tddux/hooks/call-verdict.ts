// Decides what the guard does with one tool call, from the step state and the call alone.
import { isChecked } from './step-window.ts';
import type { StepState } from './step-window.ts';
import { findUndo, mayHoldGit } from './undo-forms.ts';
import type { UndoForm } from './undo-forms.ts';

export interface ShellCall {
  readonly tool: 'Bash' | 'PowerShell';
  readonly command: string;
  readonly agentId?: string | undefined;
}

// unchecked: no step runs, so the command was not read.
export type CallVerdict =
  | { readonly verdict: 'unchecked' }
  | { readonly verdict: 'passed' }
  | { readonly verdict: 'refused'; readonly form: UndoForm };

export function callVerdict(steps: StepState, { tool, command, agentId }: ShellCall): CallVerdict {
  if (!isChecked(steps, agentId)) {
    return { verdict: 'unchecked' };
  }

  const form = findUndo(command, tool === 'PowerShell' ? 'powershell' : 'bash');

  return form === undefined ? { verdict: 'passed' } : { verdict: 'refused', form };
}

export interface SkillResult {
  readonly deny?: unknown;
  readonly isError?: unknown;
}

// Whether a finished Skill call gave the model the skill's text, so that a step can start.
export function skillLoaded({ deny, isError }: SkillResult): boolean {
  return deny === undefined && isError !== true;
}

export type GuardedCall = ShellCall | { readonly tool: 'Skill'; readonly agentId?: string | undefined };

// Whether a call is held back when the guard itself failed on it: only a command that could reach git, in a step.
export function refusedAfterFailure(steps: StepState, call: GuardedCall): boolean {
  return call.tool !== 'Skill' && isChecked(steps, call.agentId) && mayHoldGit(call.command);
}
