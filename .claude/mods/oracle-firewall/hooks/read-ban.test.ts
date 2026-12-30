import assert from 'node:assert/strict';
import { test } from 'node:test';

import { callerTypeOf, decideReadBan, guardFailedText, refusalText } from './read-ban.ts';

const agents = [
  { id: 'a1', type: 'oracle' },
  { id: 'a2', type: 'oracle-reviewer' },
  { id: 'a3', type: 'general-purpose' },
] as const;

const callerRows = [
  { name: 'the main loop, which has no agent id', agentId: undefined, agents, expected: undefined },
  { name: 'a listed agent', agentId: 'a3', agents, expected: 'general-purpose' },
  { name: 'an agent the list does not name', agentId: 'a9', agents, expected: undefined },
  { name: 'an agent when the list is empty', agentId: 'a1', agents: [], expected: undefined },
  { name: 'an agent when the list is not available', agentId: 'a1', agents: undefined, expected: undefined },
] as const;

callerRows.forEach(({ name, agentId, agents: listed, expected }) => {
  test(`the type of ${name} is ${expected ?? 'unknown'}`, () => {
    assert.equal(callerTypeOf(agentId, listed), expected);
  });
});

const read = { tool: 'Read', input: { file_path: '.oracle/made-up/index.md' } } as const;

const callerDecisionRows = [
  { ...read, caller: undefined, kind: 'refuse' },
  { ...read, caller: 'general-purpose', kind: 'refuse' },
  { ...read, caller: 'oracle', kind: 'pass' },
  { tool: 'Glob', input: { pattern: '.oracle/**' }, caller: 'oracle-reviewer', kind: 'pass' },
  { tool: 'Glob', input: { pattern: '.oracle/**' }, caller: 'oracle', kind: 'pass' },
  { ...read, caller: 'oracle-reviewer', kind: 'pass' },
  { tool: 'Grep', input: { pattern: 'x', path: '.oracle/made-up' }, caller: 'oracle', kind: 'refuse' },
  { tool: 'Bash', input: { command: 'cat .oracle/made-up/x.md' }, caller: 'oracle', kind: 'refuse' },
  { tool: 'Write', input: { file_path: '.oracle/x.md', content: '' }, caller: 'oracle-reviewer', kind: 'refuse' },
] as const;

callerDecisionRows.forEach(({ tool, input, caller, kind }) => {
  test(`${tool} in the store by ${caller ?? 'the main loop'}: ${kind}`, () => {
    assert.equal(decideReadBan(tool, input, caller).kind, kind);
  });
});

const store = '.oracle/made-up/x.md';

const reachingRows = [
  { name: 'Read of a worktree copy', tool: 'Read', input: { file_path: `.claude/worktrees/w/${store}` } },
  { name: 'Read with an upper-case spelling', tool: 'Read', input: { file_path: '.ORACLE/x.md' } },
  { name: 'Read of a Windows path', tool: 'Read', input: { file_path: 'D:\\x\\.oracle\\y' } },
  { name: 'Read of the folder with ./ in front', tool: 'Read', input: { file_path: './.oracle/' } },
  { name: 'Edit in the store', tool: 'Edit', input: { file_path: store, old_string: 'a', new_string: 'b' } },
  { name: 'Write in the store', tool: 'Write', input: { file_path: store, content: '' } },
  { name: 'NotebookEdit in the store', tool: 'NotebookEdit', input: { notebook_path: '.oracle/x.ipynb', new_source: '' } },
  { name: 'LSP on a file in the store', tool: 'LSP', input: { operation: 'hover', filePath: store, line: 1, character: 1 } },
  { name: 'Glob from the store folder', tool: 'Glob', input: { pattern: '*', path: '.oracle' } },
  { name: 'Glob with a pattern in the store', tool: 'Glob', input: { pattern: '.oracle/**' } },
  { name: 'Grep from the store folder', tool: 'Grep', input: { pattern: 'x', path: '.oracle' } },
  { name: 'Grep with a glob in the store', tool: 'Grep', input: { pattern: 'x', glob: '.oracle/**' } },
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
  test(`${name} is refused to the main loop`, () => {
    assert.equal(decideReadBan(tool, input, undefined).kind, 'refuse');
  });
});

const harmlessRows = [
  { name: 'Read of a file named after the oracle', tool: 'Read', input: { file_path: 'docs/oracle.md' } },
  { name: 'Read in a folder whose name goes on with -notes', tool: 'Read', input: { file_path: '.oracle-notes/x' } },
  { name: 'Read of a name that goes on with _x', tool: 'Read', input: { file_path: '.oracle_x' } },
  { name: 'WebFetch from the domain of a database vendor', tool: 'WebFetch', input: { url: 'https://docs.oracle.com', prompt: 'p' } },
  { name: 'Read with no path', tool: 'Read', input: {} },
  { name: 'Read with an empty path', tool: 'Read', input: { file_path: '' } },
  { name: 'Read whose path is no string, with no store name in it', tool: 'Read', input: { file_path: 42 } },
  { name: 'Read with no input at all', tool: 'Read', input: undefined },
  { name: 'Grep for the folder name outside the store', tool: 'Grep', input: { pattern: '\\.oracle', path: 'docs' } },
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
] as const;

messageRows.forEach(({ tool, input }) => {
  test(`${tool}, which sends a message, may name the store`, () => {
    assert.equal(decideReadBan(tool, input, undefined).kind, 'pass');
  });
});

harmlessRows.forEach(({ name, tool, input }) => {
  test(`${name} passes for the main loop`, () => {
    assert.equal(decideReadBan(tool, input, undefined).kind, 'pass');
  });
});

test('each of two callers is judged by its own agent id', () => {
  const kinds = ['a1', 'a3', 'a1'].map((id) => decideReadBan(read.tool, read.input, callerTypeOf(id, agents)).kind);

  assert.deepEqual(kinds, ['pass', 'refuse', 'pass']);
});

test('oracle and oracle-reviewer pass one after the other in either order', () => {
  const readByOracle = () => decideReadBan('Read', { file_path: store }, 'oracle').kind;
  const globByReviewer = () => decideReadBan('Glob', { pattern: '.oracle/**' }, 'oracle-reviewer').kind;

  assert.deepEqual([readByOracle(), globByReviewer()], ['pass', 'pass']);
  assert.deepEqual([globByReviewer(), readByOracle()], ['pass', 'pass']);
});

test('the same refused call gets the same refusal again', () => {
  assert.deepEqual(decideReadBan(read.tool, read.input, undefined), decideReadBan(read.tool, read.input, undefined));
});

test('the refusal says that the call did not run and names both routes', () => {
  assert.match(refusalText, /^oracle-firewall: this call did not run/);
  assert.match(refusalText, /ask the oracle agent with a question and the index path of one book/);
  assert.match(refusalText, /oracle-reviewer agent/);
});

test('the refusal holds nothing from the call', () => {
  const decision = decideReadBan('Bash', { command: 'cat .oracle/made-up/quokka.md' }, undefined);

  assert.deepEqual(decision, { kind: 'refuse', text: refusalText });
  assert.doesNotMatch(refusalText, /quokka|made-up|\.oracle/i);
});

test('the text for a failed guard says what happened and what to do', () => {
  assert.match(guardFailedText, /^oracle-firewall: this call did not run\. The guard .* failed/);
  assert.match(guardFailedText, /stop and report that the guard failed/);
  assert.doesNotMatch(guardFailedText, /\.oracle/i);
});
