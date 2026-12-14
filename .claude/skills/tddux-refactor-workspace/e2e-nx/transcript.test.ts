import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { countModelFired, extractResult, matchesSkillName } from './transcript.ts';

function stream(events: readonly unknown[]): string {
  return events.map((event) => JSON.stringify(event)).join('\n');
}

function toolUse(name: string, input: unknown): unknown {
  return { type: 'assistant', message: { content: [{ type: 'text', text: 'thinking' }, { type: 'tool_use', name, input }] } };
}

const fullStream = stream([
  { type: 'system', subtype: 'init', skills: ['tddux:tddux-refactor'], slash_commands: ['tddux:tddux-green', 'other:tddux-redux'] },
  toolUse('Skill', { command: 'tddux:tddux-refactor', args: 'then hand off to tddux-green' }),
  toolUse('Read', { file_path: 'D:/x/references/RGR-Routing.md' }),
  toolUse('Read', { file_path: 'D:/x/references/rgr-routing.md' }),
  toolUse('Bash', { command: 'npm test' }),
  {
    type: 'result',
    result: 'Extract Function.',
    usage: { input_tokens: 120, output_tokens: 30, cache_read_input_tokens: 5, cache_creation_input_tokens: 7 },
    total_cost_usd: 0.25,
    num_turns: 4,
    modelUsage: { 'claude-opus-5': { inputTokens: 100, outputTokens: 20, costUSD: 0.2 }, 'claude-haiku': { inputTokens: 1 } },
  },
]);

test('a full stream yields the answer, the four trigger facts, usage and the tool histogram', () => {
  assert.deepEqual(extractResult(fullStream), {
    finalText: 'Extract Function.',
    used_skills: { 'tddux-refactor': 1, 'tddux-green': 1 },
    skills_available: { 'tddux-refactor': true, 'tddux-green': true },
    skills_model_fired: { 'tddux-refactor': 1, 'tddux-green': 0 },
    routing_table_read: true,
    routing_table_read_path: 'D:/x/references/RGR-Routing.md',
    usedRefactor: true,
    usedTpp: true,
    refactorHits: 1,
    tppHits: 1,
    skillsInvoked: ['tddux:tddux-refactor'],
    input_tokens: 120,
    output_tokens: 30,
    cache_read_input_tokens: 5,
    cache_creation_input_tokens: 7,
    total_cost_usd: 0.25,
    num_turns: 4,
    model_usage: {
      'claude-opus-5': { input: 100, output: 20, costUSD: 0.2 },
      'claude-haiku': { input: 1, output: 0, costUSD: 0 },
    },
    tool_calls: { Skill: 1, Read: 2, Bash: 1 },
  });
});

test('a transcript file on disk yields token, cost and tool fields from its final result event', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tddux-transcript-'));
  const file = join(dir, 'transcript.stream.jsonl');

  try {
    writeFileSync(
      file,
      `${stream([
        toolUse('Read', { file_path: 'a.ts' }),
        { type: 'result', result: 'first', usage: { input_tokens: 1 }, total_cost_usd: 0.01 },
        toolUse('Edit', { file_path: 'a.ts' }),
        toolUse('Bash', { command: 'npm test' }),
        { type: 'result', result: 'final', usage: { input_tokens: 900, output_tokens: 40 }, total_cost_usd: 1.5, num_turns: 9 },
      ])}\n`,
    );

    const result = extractResult(readFileSync(file, 'utf8'));

    assert.deepEqual(
      [result.finalText, result.input_tokens, result.output_tokens, result.total_cost_usd, result.num_turns, result.tool_calls],
      ['final', 900, 40, 1.5, 9, { Read: 1, Edit: 1, Bash: 1 }],
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a stream with no result event gives empty text and zero counts', () => {
  const result = extractResult(stream([toolUse('Read', { path: 'a.ts' })]), ['tddux-red']);

  assert.deepEqual(
    [result.finalText, result.input_tokens, result.total_cost_usd, result.num_turns, result.model_usage, result.used_skills, result.usedRefactor, result.usedTpp],
    ['', 0, 0, 0, {}, { 'tddux-red': 0 }, false, false],
  );
  assert.deepEqual([result.routing_table_read, result.routing_table_read_path, result.tool_calls], [false, null, { Read: 1 }]);
});

test('a stream with no result event reports every count as zero and the legacy hits as zero for untracked names', () => {
  assert.deepEqual(extractResult(stream([toolUse('Read', { file_path: 'a.ts' })]), ['tddux-red']), {
    finalText: '',
    used_skills: { 'tddux-red': 0 },
    skills_available: { 'tddux-red': false },
    skills_model_fired: { 'tddux-red': 0 },
    routing_table_read: false,
    routing_table_read_path: null,
    usedRefactor: false,
    usedTpp: false,
    refactorHits: 0,
    tppHits: 0,
    skillsInvoked: [],
    input_tokens: 0,
    output_tokens: 0,
    cache_read_input_tokens: 0,
    cache_creation_input_tokens: 0,
    total_cost_usd: 0,
    num_turns: 0,
    model_usage: {},
    tool_calls: { Read: 1 },
  });
});

test('events after the result event leave its text and counts alone, and a reported zero stays zero', () => {
  const result = extractResult(
    stream([
      { type: 'result', result: 'done', usage: { input_tokens: 0, output_tokens: 3 }, num_turns: 2 },
      { type: 'system', subtype: 'other', result: 'late' },
    ]),
  );

  assert.deepEqual([result.finalText, result.input_tokens, result.output_tokens, result.num_turns], ['done', 0, 3, 2]);
});

test('only tool_use blocks count toward the legacy hits, and only Read paths toward the routing table', () => {
  const result = extractResult(
    stream([
      { type: 'assistant', message: { content: [null, 'x', { type: 'text', text: 'use tddux-refactor', name: 'Read', input: { file_path: 'rgr-routing.md' } }] } },
      toolUse('Edit', { file_path: 'D:/edited/rgr-routing.md' }),
      toolUse('Read', { path: 'D:/x/rgr-routing.md' }),
    ]),
  );

  assert.deepEqual(
    [result.used_skills, result.routing_table_read, result.routing_table_read_path, result.tool_calls],
    [{ 'tddux-refactor': 0, 'tddux-green': 0 }, true, 'D:/x/rgr-routing.md', { Edit: 1, Read: 1 }],
  );
});

test('an init event without skill lists advertises nothing', () => {
  assert.deepEqual(extractResult(stream([{ type: 'system', subtype: 'init' }]), ['here']).skills_available, { here: false });
});

test('lines that are not JSON objects are skipped', () => {
  const raw = ['not json', '42', 'null', '[1]', '', JSON.stringify({ type: 'result', result: 'ok', num_turns: 2 })].join('\n');
  const result = extractResult(raw);

  assert.deepEqual([result.finalText, result.num_turns], ['ok', 2]);
});

test('a result without usage or modelUsage reads its counts as zero, and a reported model without a count as zero', () => {
  const result = extractResult(stream([{ type: 'result', modelUsage: { m: {} } }]));

  assert.deepEqual(
    [result.finalText, result.input_tokens, result.total_cost_usd, result.model_usage],
    ['', 0, 0, { m: { input: 0, output: 0, costUSD: 0 } }],
  );
});

// A changed CLI event shape must stop the run, not read as zero tokens, no read or no fire.
test('a result field of another shape fails loud with its line number', () => {
  const fails = (event: unknown, message: RegExp): void => {
    assert.throws(() => extractResult(['not json', stream([event])].join('\n')), message);
  };

  fails({ type: 'result', result: 7 }, /^Error: transcript line 2: result is not a string$/);
  fails({ type: 'result', usage: 'none' }, /^Error: transcript line 2: usage is not an object$/);
  fails({ type: 'result', usage: { input_tokens: '9' } }, /^Error: transcript line 2: usage\.input_tokens is not a number$/);
  fails({ type: 'result', total_cost_usd: 'x' }, /^Error: transcript line 2: total_cost_usd is not a number$/);
  fails({ type: 'result', num_turns: '4' }, /^Error: transcript line 2: num_turns is not a number$/);
  fails({ type: 'result', modelUsage: { m: { costUSD: '0.2' } } }, /^Error: transcript line 2: modelUsage\.m\.costUSD is not a number$/);
  fails({ type: 'result', modelUsage: [] }, /^Error: transcript line 2: modelUsage is not an object$/);
  fails({ type: 'result', modelUsage: { m: null } }, /^Error: transcript line 2: modelUsage\.m is not an object$/);
});

// The model writes a tool call's input, so a malformed one is a call that read or fired nothing, not a broken run.
test('a Read without a path reads nothing and a Skill without a descriptor fires nothing, yet both count as calls', () => {
  const result = extractResult(
    stream([
      toolUse('Read', {}),
      toolUse('Read', { file_path: 5, path: 'rgr-routing.md' }),
      ...['bare', null, { other: 'tddux-refactor' }].map((input) => toolUse('Skill', input)),
    ]),
  );

  assert.deepEqual(
    [result.routing_table_read, result.routing_table_read_path, result.skillsInvoked, result.skills_model_fired, result.tool_calls],
    [true, 'rgr-routing.md', [], { 'tddux-refactor': 0, 'tddux-green': 0 }, { Read: 2, Skill: 3 }],
  );
  assert.equal(extractResult(stream([toolUse('Read', { file_path: 5 })])).routing_table_read, false);
});

test('the Skill descriptor falls back from command to skill to name', () => {
  const skills = ['tddux-red', 'tddux-green', 'tddux-refactor'];
  const result = extractResult(
    stream([
      toolUse('Skill', { skill: 'tddux:tddux-red' }),
      toolUse('Skill', { name: 'tddux-green' }),
      toolUse('Skill', { command: '', skill: 'tddux-refactor' }),
      toolUse('Skill', { name: 'tddux-green' }),
    ]),
    skills,
  );

  assert.deepEqual(result.skillsInvoked, ['tddux:tddux-red', 'tddux-green', 'tddux-refactor']);
  assert.deepEqual(result.skills_model_fired, { 'tddux-red': 1, 'tddux-green': 2, 'tddux-refactor': 1 });
  assert.deepEqual(result.used_skills, { 'tddux-red': 1, 'tddux-green': 2, 'tddux-refactor': 1 });
  assert.deepEqual(result.tool_calls, { Skill: 4 });
});

test('availability needs the name in skills or slash_commands of the init event', () => {
  const only = (event: unknown): Readonly<Record<string, boolean>> => extractResult(stream([event]), ['tddux-red']).skills_available;

  assert.deepEqual(only({ type: 'system', subtype: 'init', slash_commands: ['tddux:tddux-red'] }), { 'tddux-red': true });
  assert.deepEqual(only({ type: 'system', subtype: 'init', skills: 'tddux-red' }), { 'tddux-red': false });
  assert.deepEqual(only({ type: 'system', subtype: 'other', skills: ['tddux-red'] }), { 'tddux-red': false });
  assert.deepEqual(only({ type: 'user', subtype: 'init', skills: ['tddux-red'] }), { 'tddux-red': false });
});

// The CLI writes a tool_use block's name, so a block without one is a changed event shape.
test('a tool_use block without a name fails loud with its line number', () => {
  [{ type: 'tool_use', name: '', input: {} }, { type: 'tool_use' }, { type: 'tool_use', name: 7 }].forEach((block) => {
    const raw = ['not json', stream([{ type: 'assistant', message: { content: ['x', block] } }])].join('\n');

    assert.throws(() => extractResult(raw), /^Error: transcript line 2: tool_use has no name$/);
  });
});

test('matchesSkillName anchors the bare name at both ends, ignoring case', () => {
  assert.equal(matchesSkillName('tddux:tddux-red', 'tddux-red'), true);
  assert.equal(matchesSkillName('tddux-red', 'tddux-red'), true);
  assert.equal(matchesSkillName('/TDDUX:TDDUX-RED now', 'tddux-red'), true);
  assert.equal(matchesSkillName('tddux:tddux-redux', 'tddux-red'), false);
  assert.equal(matchesSkillName('tddux:tddux-red-extra', 'tddux-red'), false);
  assert.equal(matchesSkillName('pre-tddux-red', 'tddux-red'), false);
  assert.equal(matchesSkillName('axb', 'a.b'), false);
  assert.equal(matchesSkillName('x:a.b', 'a.b'), true);
  assert.equal(matchesSkillName(null, 'null'), true);
});

test('countModelFired counts runs where a tracked skill model-fired', () => {
  const metas = [
    { skills_model_fired: { 'tddux-red': 1 } },
    { skills_model_fired: { 'tddux-red': 0, 'tddux-green': 2 } },
    { skills_model_fired: { 'tddux-refactor': 3 } },
    { skills_model_fired: null },
    {},
  ];

  assert.equal(countModelFired(metas, ['tddux-red']), 1);
  assert.equal(countModelFired(metas, ['tddux-red', 'tddux-green']), 2);
  assert.equal(countModelFired(metas), 2);
});
