import assert from 'node:assert/strict';
import { test } from 'node:test';

import { idle, isChecked, isDoingSkill, stepAfter } from './step-window.ts';
import type { StepEvent, StepState } from './step-window.ts';

// The state once the events happened, in this order.
function after(...events: readonly StepEvent[]): StepState {
  return events.reduce<StepState>((state, event) => stepAfter(state, event), idle);
}

function skillCalled(skill: string, agentId?: string): StepEvent {
  return { kind: 'skillCalled', agentId, skill };
}

function commandSubmitted(name: string): StepEvent {
  return { kind: 'commandSubmitted', name };
}

function turnStart(agentId?: string): StepEvent {
  return { kind: 'turnStart', agentId };
}

function turnComplete(agentId?: string): StepEvent {
  return { kind: 'turnComplete', agentId };
}

const skillRows = [
  { name: 'tddux-red', doing: true },
  { name: 'tddux-green', doing: true },
  { name: 'tddux-refactor', doing: true },
  { name: 'tddux:tddux-red', doing: true },
  { name: 'tddux:tddux-green', doing: true },
  { name: 'tddux:tddux-refactor', doing: true },
  { name: 'tddux-coach', doing: false },
  { name: 'tddux:tddux-coach', doing: false },
  { name: 'other:tddux-green', doing: false },
] as const;

skillRows.forEach(({ name, doing }) => {
  test(`${name} is ${doing ? 'a' : 'no'} doing skill`, () => {
    assert.equal(isDoingSkill(name), doing);
  });
});

test('with no step running the main loop is not checked', () => {
  assert.equal(isChecked(idle, undefined), false);
});

test('a Skill call for tddux:tddux-green puts the main loop under check', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green')), undefined), true);
});

test('the end of the main turn ends its step', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green'), turnComplete()), undefined), false);
});

test('a subagent that ends its turn leaves the main step running', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green'), turnComplete('a1')), undefined), true);
});

test('a step started inside a subagent leaves the main loop unchecked', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1')), undefined), false);
});

test('a step started inside a subagent puts that subagent under check', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1')), 'a1'), true);
});

test("the end of a subagent's turn ends its own step", () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1'), turnComplete('a1')), 'a1'), false);
});

test('a second subagent that starts a step leaves the first one under check', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1'), skillCalled('tddux:tddux-red', 'a2')), 'a1'), true);
});

test('a typed /tddux:tddux-green puts the turn it starts under check', () => {
  assert.equal(isChecked(after(commandSubmitted('tddux:tddux-green'), turnStart()), undefined), true);
});

test('a command typed while a turn runs leaves that turn unchecked', () => {
  assert.equal(isChecked(after(turnStart(), commandSubmitted('tddux:tddux-green')), undefined), false);
});

test('a typed command covers one turn and not the one after it', () => {
  const events = [commandSubmitted('tddux:tddux-green'), turnStart(), turnComplete(), turnStart()];

  assert.equal(isChecked(after(...events), undefined), false);
});

test("a subagent's turn start leaves the typed command waiting for the main loop", () => {
  assert.equal(isChecked(after(commandSubmitted('tddux:tddux-green'), turnStart('a1')), undefined), false);
});

test('a typed /tddux:tddux-coach starts no step', () => {
  assert.equal(isChecked(after(commandSubmitted('tddux:tddux-coach'), turnStart()), undefined), false);
});

test('a command typed while a turn runs covers the next turn', () => {
  const events = [turnStart(), commandSubmitted('tddux:tddux-green'), turnComplete(), turnStart()];

  assert.equal(isChecked(after(...events), undefined), true);
});

// The event has no prompt text to read, so a prompt that only names a skill cannot start a step.
test('a turn that starts with no typed step command is not checked', () => {
  assert.equal(isChecked(after(turnStart()), undefined), false);
});

test('the hand-offs from red to green to refactor keep the step running', () => {
  const events = [skillCalled('tddux:tddux-red'), skillCalled('tddux:tddux-green'), skillCalled('tddux:tddux-refactor')];

  assert.equal(isChecked(after(...events), undefined), true);
});

test('a step on the main loop covers the calls of its subagents', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green')), 'a1'), true);
});

test('a step started inside a subagent leaves another subagent unchecked', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1')), 'a2'), false);
});

test("the end of the main turn leaves a subagent's own step running", () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-green', 'a1'), turnComplete()), 'a1'), true);
});

test('a call made before the Skill call of the same turn stays unchecked', () => {
  const before = after(turnStart());
  const during = stepAfter(before, skillCalled('tddux:tddux-green'));

  assert.equal(isChecked(before, undefined), false);
  assert.equal(isChecked(during, undefined), true);
});

const statesBeforeEnd = [
  { name: 'a running step', events: [skillCalled('tddux:tddux-green')] },
  { name: "a subagent's step", events: [skillCalled('tddux:tddux-green', 'a1')] },
  { name: 'a typed command still waiting', events: [commandSubmitted('tddux:tddux-green')] },
] as const;

statesBeforeEnd.forEach(({ name, events }) => {
  test(`the end of the session clears ${name}`, () => {
    assert.deepEqual(after(...events, { kind: 'sessionEnd' }), idle);
  });
});

test('a Skill call for tddux:tddux-coach starts no step', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-coach')), undefined), false);
});
