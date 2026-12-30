import assert from 'node:assert/strict';
import { test } from 'node:test';

import { callVerdict, refusedAfterFailure, skillLoaded } from './call-verdict.ts';
import type { CallVerdict, GuardedCall, ShellCall } from './call-verdict.ts';
import { idle, stepAfter } from './step-window.ts';
import type { StepState } from './step-window.ts';

const greenStep = stepAfter(idle, { kind: 'tool.call', agentId: undefined, skill: 'tddux:tddux-green' });
const subagentStep = stepAfter(idle, { kind: 'tool.call', agentId: 'a1', skill: 'tddux:tddux-green' });

interface VerdictRow {
  readonly name: string;
  readonly steps: StepState;
  readonly call: ShellCall;
  readonly expected: CallVerdict;
}

const verdictRows: readonly VerdictRow[] = [
  {
    name: 'an undo outside a step is unchecked',
    steps: idle,
    call: { tool: 'Bash', command: 'git stash' },
    expected: { verdict: 'unchecked' },
  },
  {
    name: 'an undo during a step is refused with its form',
    steps: greenStep,
    call: { tool: 'Bash', command: 'npm test && git stash' },
    expected: { verdict: 'refused', form: 'git stash' },
  },
  {
    // In Bash the backslash would escape the quote and hide the undo.
    name: 'a PowerShell call is read as PowerShell',
    steps: greenStep,
    call: { tool: 'PowerShell', command: 'Write-Output "C:\\"; git stash' },
    expected: { verdict: 'refused', form: 'git stash' },
  },
  {
    // In PowerShell the backticks would escape a letter and hide the undo.
    name: 'a Bash call is read as Bash',
    steps: greenStep,
    call: { tool: 'Bash', command: 'echo `git stash`' },
    expected: { verdict: 'refused', form: 'git stash' },
  },
  {
    name: 'other git during a step passes',
    steps: greenStep,
    call: { tool: 'Bash', command: 'git status' },
    expected: { verdict: 'passed' },
  },
  {
    name: "a subagent's undo during a step of the main loop is refused",
    steps: greenStep,
    call: { tool: 'Bash', command: 'git reset --hard', agentId: 'a1' },
    expected: { verdict: 'refused', form: 'git reset' },
  },
  {
    name: "an undo on the main loop during a subagent's step is unchecked",
    steps: subagentStep,
    call: { tool: 'Bash', command: 'git stash' },
    expected: { verdict: 'unchecked' },
  },
];

verdictRows.forEach(({ name, steps, call, expected }) => {
  test(name, () => {
    assert.deepEqual(callVerdict(steps, call), expected);
  });
});

const skillRows = [
  { name: 'a denied Skill call loaded no skill', result: { deny: 'no' }, loaded: false },
  { name: 'a failed Skill call loaded no skill', result: { isError: true }, loaded: false },
  { name: 'a Skill call that worked loaded its skill', result: { isError: false }, loaded: true },
] as const;

skillRows.forEach(({ name, result, loaded }) => {
  test(name, () => {
    assert.equal(skillLoaded(result), loaded);
  });
});

interface FailureRow {
  readonly name: string;
  readonly steps: StepState;
  readonly call: GuardedCall;
  readonly refused: boolean;
}

const failureRows: readonly FailureRow[] = [
  {
    name: 'after a guard failure outside a step a git command runs',
    steps: idle,
    call: { tool: 'Bash', command: 'git status' },
    refused: false,
  },
  {
    name: 'after a guard failure during a step a command without git runs',
    steps: greenStep,
    call: { tool: 'Bash', command: 'npm test' },
    refused: false,
  },
  {
    name: 'after a guard failure during a step a git command is refused',
    steps: greenStep,
    call: { tool: 'PowerShell', command: 'git status' },
    refused: true,
  },
  {
    name: 'after a guard failure during a step a Skill call runs',
    steps: greenStep,
    call: { tool: 'Skill' },
    refused: false,
  },
];

failureRows.forEach(({ name, steps, call, refused }) => {
  test(name, () => {
    assert.equal(refusedAfterFailure(steps, call), refused);
  });
});
