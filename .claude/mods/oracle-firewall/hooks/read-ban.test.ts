import assert from 'node:assert/strict';
import { test } from 'node:test';

import { callerOf, guardFailedText, mayReadStore, reachesStore, refusalText } from './read-ban.ts';

function isRefused(tool: string, input: unknown, caller: string): boolean {
  return reachesStore(tool, input) && !mayReadStore(tool, caller);
}

const agents = [
  { id: 'a1', type: 'oracle' },
  { id: 'a2', type: 'oracle-reviewer' },
  { id: 'a3', type: 'general-purpose' },
] as const;

const callerRows = [
  { name: 'the main loop, which has no agent id', agentId: undefined, agents, expected: 'main' },
  { name: 'a listed agent', agentId: 'a3', agents, expected: 'general-purpose' },
  { name: 'an agent the list does not name', agentId: 'a9', agents, expected: 'unknown' },
  { name: 'an agent when the list is empty', agentId: 'a1', agents: [], expected: 'unknown' },
  { name: 'an agent when the list is not available', agentId: 'a1', agents: undefined, expected: 'unknown' },
] as const;

callerRows.forEach(({ name, agentId, agents: listed, expected }) => {
  test(`the caller is ${expected} for ${name}`, () => {
    assert.equal(callerOf(agentId, listed), expected);
  });
});

const readerRows = [
  { tool: 'Read', caller: 'main', expected: false },
  { tool: 'Read', caller: 'unknown', expected: false },
  { tool: 'Read', caller: 'general-purpose', expected: false },
  { tool: 'Read', caller: 'oracle', expected: true },
  { tool: 'Read', caller: 'oracle-reviewer', expected: true },
  { tool: 'Glob', caller: 'oracle', expected: true },
  { tool: 'Glob', caller: 'oracle-reviewer', expected: true },
  { tool: 'Grep', caller: 'oracle', expected: false },
  { tool: 'Bash', caller: 'oracle', expected: false },
  { tool: 'Write', caller: 'oracle-reviewer', expected: false },
] as const;

readerRows.forEach(({ tool, caller, expected }) => {
  test(`${caller} ${expected ? 'may' : 'may not'} use ${tool} on the store`, () => {
    assert.equal(mayReadStore(tool, caller), expected);
  });
});

const store = '.oracle/made-up/x.md';

const reachingRows = [
  { name: 'Read in the store', tool: 'Read', input: { file_path: store } },
  { name: 'Edit in the store', tool: 'Edit', input: { file_path: store, old_string: 'a', new_string: 'b' } },
  { name: 'Write in the store', tool: 'Write', input: { file_path: store, content: '' } },
  { name: 'NotebookEdit in the store', tool: 'NotebookEdit', input: { notebook_path: '.oracle/x.ipynb', new_source: '' } },
  { name: 'LSP on a file in the store', tool: 'LSP', input: { operation: 'hover', filePath: store, line: 1, character: 1 } },
  { name: 'Glob from the store folder', tool: 'Glob', input: { pattern: '*', path: '.oracle' } },
  { name: 'Glob with a pattern in the store', tool: 'Glob', input: { pattern: '.oracle/**' } },
  { name: 'Grep from the store folder', tool: 'Grep', input: { pattern: 'x', path: '.oracle' } },
  { name: 'Grep with a glob in the store', tool: 'Grep', input: { pattern: 'x', glob: '.oracle/**' } },
  { name: 'Grep with the store after an excluded glob and a comma', tool: 'Grep', input: { pattern: 'x', glob: '!a,.oracle/**' } },
  { name: 'Grep with the store after an excluded glob and a space', tool: 'Grep', input: { pattern: 'x', glob: '!a .oracle/**' } },
  { name: 'Grep with the store after another glob and a space', tool: 'Grep', input: { pattern: 'x', glob: 'docs .oracle/**' } },
  { name: 'a Bash command', tool: 'Bash', input: { command: `cat ${store}` } },
  { name: 'a Bash command with the store at the start of a line', tool: 'Bash', input: { command: `cat \\\n${store}` } },
  { name: 'a PowerShell command', tool: 'PowerShell', input: { command: 'Get-Content .oracle\\x.md' } },
  { name: 'a Monitor command', tool: 'Monitor', input: { description: 'd', timeout_ms: 1, command: `tail -f ${store}` } },
  { name: 'SendUserFile with a file in the store', tool: 'SendUserFile', input: { files: [store], status: 'normal' } },
  { name: 'SendFile with a file in the store', tool: 'SendFile', input: { to: 'peer', files: [store] } },
  { name: 'an MCP tool with a nested path', tool: 'mcp__files__open', input: { query: { paths: ['a', store] } } },
  { name: 'an MCP tool with the store as a key', tool: 'mcp__files__open', input: { files: { [store]: 1 } } },
  { name: 'Read whose path is no string and that names the store elsewhere', tool: 'Read', input: { file_path: 42, pages: store } },
] as const;

reachingRows.forEach(({ name, tool, input }) => {
  test(`${name} reaches the store`, () => {
    assert.equal(reachesStore(tool, input), true);
  });
});

const harmlessRows = [
  { name: 'Read outside the store', tool: 'Read', input: { file_path: 'a.md' } },
  { name: 'a tool with no known fields that names no store', tool: 'WebFetch', input: { url: 'https://example.com', prompt: 'p' } },
  { name: 'Read with no path', tool: 'Read', input: {} },
  { name: 'Read with an empty path', tool: 'Read', input: { file_path: '' } },
  { name: 'Read whose path is no string, with no store name in it', tool: 'Read', input: { file_path: 42 } },
  { name: 'Read with no input at all', tool: 'Read', input: undefined },
  { name: 'Read whose input is null', tool: 'Read', input: null },
  { name: 'Grep for the folder name outside the store', tool: 'Grep', input: { pattern: '\\.oracle', path: 'docs' } },
  { name: 'Grep with a glob that leaves the store out', tool: 'Grep', input: { pattern: 'x', glob: '!.oracle/**' } },
  { name: 'Grep that leaves out the store after another glob', tool: 'Grep', input: { pattern: 'x', glob: '*.md,!.oracle/**' } },
  { name: 'Grep that leaves out the store in braces', tool: 'Grep', input: { pattern: 'x', glob: '!{dist,.oracle}/**' } },
  {
    name: 'Edit outside the store of a text that names it',
    tool: 'Edit',
    input: { file_path: 'AGENTS.md', old_string: 'a', new_string: `see ${store}` },
  },
  {
    name: 'Bash whose description names the store',
    tool: 'Bash',
    input: { command: 'git status', description: `Check that ${store} is ignored` },
  },
] as const;

harmlessRows.forEach(({ name, tool, input }) => {
  test(`${name} does not reach the store`, () => {
    assert.equal(reachesStore(tool, input), false);
  });
});

const fileToolRows = [
  { tool: 'Read', input: { file_path: 'a.md' } },
  { tool: 'Edit', input: { file_path: 'a.md' } },
  { tool: 'Write', input: { file_path: 'a.md' } },
  { tool: 'NotebookEdit', input: { notebook_path: 'a.ipynb' } },
  { tool: 'LSP', input: { filePath: 'a.ts' } },
  { tool: 'Glob', input: { pattern: '*.md', path: 'docs' } },
  { tool: 'Grep', input: { path: 'docs', glob: '*.md' } },
  { tool: 'Bash', input: { command: 'git status' } },
  { tool: 'PowerShell', input: { command: 'git status' } },
  { tool: 'Monitor', input: { command: 'git status' } },
] as const;

fileToolRows.forEach(({ tool, input }) => {
  test(`${tool} may name the store in a field through which it reaches no file`, () => {
    assert.equal(reachesStore(tool, { ...input, note: `see ${store}` }), false);
  });
});

const messageRows = [
  { tool: 'Agent', input: { description: 'd', prompt: `Ask ${store} about x`, subagent_type: 'oracle' } },
  { tool: 'SendMessage', input: { to: 'a1', message: `See ${store}` } },
  { tool: 'SubagentHandback', input: { message: `Nobody read ${store}` } },
  { tool: 'SendUserMessage', input: { message: store } },
  { tool: 'TodoWrite', input: { todos: [{ content: store }] } },
  { tool: 'TaskCreate', input: { subject: store } },
  { tool: 'TaskUpdate', input: { taskId: '1', description: store } },
  { tool: 'AskUserQuestion', input: { questions: [{ question: store }] } },
  { tool: 'PushNotification', input: { message: store } },
  { tool: 'WrapUp', input: { recap: store } },
  { tool: 'ReportFindings', input: { findings: [{ file: 'a.ts', summary: store, failure_scenario: 'f' }] } },
  { tool: 'SetGoal', input: { condition: `Nobody read ${store}` } },
  { tool: 'ScheduleWakeup', input: { delaySeconds: 60, reason: 'r', prompt: `Check ${store}` } },
] as const;

messageRows.forEach(({ tool, input }) => {
  test(`${tool}, which sends a message, may name the store`, () => {
    assert.equal(reachesStore(tool, input), false);
  });
});

test('each of two callers is judged by its own agent id', () => {
  const refusals = ['a1', 'a3', 'a1'].map((id) => isRefused('Read', { file_path: store }, callerOf(id, agents)));

  assert.deepEqual(refusals, [false, true, false]);
});

test('oracle and oracle-reviewer pass one after the other in either order', () => {
  const readByOracle = () => isRefused('Read', { file_path: store }, 'oracle');
  const globByReviewer = () => isRefused('Glob', { pattern: '.oracle/**' }, 'oracle-reviewer');

  assert.deepEqual([readByOracle(), globByReviewer()], [false, false]);
  assert.deepEqual([globByReviewer(), readByOracle()], [false, false]);
});

test('the same refused call is refused again', () => {
  const readByMain = () => isRefused('Read', { file_path: store }, 'main');

  assert.deepEqual([readByMain(), readByMain()], [true, true]);
});

test('the refusal says that the call did not run and names both routes', () => {
  assert.match(refusalText, /^oracle-firewall: this call did not run/);
  assert.match(refusalText, /ask the oracle agent with a question and the index path of one book/);
  assert.match(refusalText, /give the oracle-reviewer agent the draft's path, the index path of that book/);
});

test('the refusal says how to go on without the store', () => {
  assert.match(refusalText, /only excludes or mentions the store, leave that part out/);
  assert.match(refusalText, /`git commit -F <file>`/);
  assert.match(refusalText, /stop and report this refusal to your caller/);
});

test('the refusal holds nothing from the call', () => {
  assert.doesNotMatch(refusalText, /quokka|made-up|\.oracle/i);
});

test('the text for a failed guard says what happened and what to do', () => {
  assert.match(guardFailedText, /^oracle-firewall: this call did not run\. The guard .* failed/);
  assert.match(guardFailedText, /stop and report that the guard failed/);
  assert.doesNotMatch(guardFailedText, /\.oracle/i);
});
