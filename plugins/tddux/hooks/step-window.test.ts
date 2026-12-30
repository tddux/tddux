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

test('the end of the session leaves nothing under check', () => {
  assert.deepEqual(after(skillCalled('tddux:tddux-green'), { kind: 'sessionEnd' }), idle);
});

test('a Skill call for tddux:tddux-coach starts no step', () => {
  assert.equal(isChecked(after(skillCalled('tddux:tddux-coach')), undefined), false);
});
