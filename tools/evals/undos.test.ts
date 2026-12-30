import assert from 'node:assert/strict';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { postRecordSchema } from './post-session.ts';
import { cwd, postOf, transcript, type SessionSpec } from './undos.fixtures.ts';
import { orderedEvents, replayFiles, type Replay } from './undos.ts';

function replaysOf(spec: SessionSpec): Record<string, Replay> {
  return Object.fromEntries(replayFiles(orderedEvents([transcript(spec.turns)], cwd), postRecordSchema.parse(postOf(spec))));
}

// The texts a file's replay went through, or the reason it has none.
function textsOf(replay: Replay | undefined): readonly string[] | string | undefined {
  return replay?.verdict === 'replayed' ? [replay.start, ...replay.after].map(({ text }) => text) : replay?.reason;
}

test('a file edited twice by Edit and once by Write replays from its hash before the session to its hash after it', () => {
  const [one, two, three, four] = ['a\nb\nc\nd\n', 'a\nB\nc\nd\n', 'a\nB\nc\nx\ny\nd\n', 'z\nc\n'];
  const spec = {
    files: { 'src/a.ts': one },
    turns: [
      { path: 'src/a.ts', before: one, after: two },
      { path: 'src/a.ts', before: two, after: three },
      { path: 'src/a.ts', before: three, after: four, tool: 'Write' },
    ],
  } as const;

  assert.deepEqual(textsOf(replaysOf(spec)['src/a.ts']), [one, two, three, four]);
});

// One edit whose texts a loose reading of the patch would get wrong.
muirTestEach([
  { what: 'a replace_all with three replacements', before: 'x\n1\n2\n3\nx\n4\n5\n6\nx\n', after: 'y\n1\n2\n3\ny\n4\n5\n6\ny\n' },
  { what: 'a deleted line', before: 'a\nb\nc\n', after: 'a\nc\n' },
  { what: 'a file without a final line break', before: 'a\nb', after: 'a\nc' },
  { what: 'an edit that adds the final line break', before: 'a', after: 'a\n' },
  { what: 'an edit that empties the file', before: 'a\n', after: '' },
])('$what replays', ({ before, after }) => {
  const spec = { files: { 'a.ts': before }, turns: [{ path: 'a.ts', before, after }] };

  assert.deepEqual(textsOf(replaysOf(spec)['a.ts']), [before, after]);
});

test('a CRLF file, which the transcript shows with LF, keeps its CRLF through an Edit', () => {
  const spec = {
    files: { 'a.ts': 'a\r\nb\r\n' },
    turns: [{ path: 'a.ts', before: 'a\nb\n', after: 'a\nB\n' }],
    shell: { 'a.ts': 'a\r\nB\r\n' },
  };

  assert.deepEqual(textsOf(replaysOf(spec)['a.ts']), ['a\nb\n', 'a\nB\n']);
});

test('a Write gives a CRLF file LF', () => {
  const spec = {
    files: { 'a.ts': 'a\r\nb\r\n' },
    turns: [{ path: 'a.ts', before: 'a\nb\n', after: 'a\nB\n', tool: 'Write' }],
  } as const;

  assert.deepEqual(textsOf(replaysOf(spec)['a.ts']), ['a\nb\n', 'a\nB\n']);
});

test('a file whose replayed text does not have the hash after the session is not checked', () => {
  const spec = { files: { 'a.ts': 'a\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }], shell: { 'a.ts': 'c\n' } };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the replayed text does not match the hash after the session');
});

test('a file whose start text the transcript leaves out is not checked', () => {
  const spec = { files: { 'a.ts': 'a\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n', without: 'original' }] } as const;

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the transcript leaves out the start text of a large file');
});

test('a file that something else changed between two edits is not checked', () => {
  const spec = {
    files: { 'a.ts': 'a\nb\n' },
    turns: [
      { path: 'a.ts', before: 'a\nb\n', after: 'x\nb\n' },
      { path: 'a.ts', before: 'x\nc\n', after: 'a\nc\n' },
    ],
  };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'changed outside Edit and Write');
});

// The second call's entry has no start text, so only its patch can show that the file was another one.
muirTestEach([
  { line: 'kept', before: 'a\nb\n', other: 'x\nb\n', after: 'x\nc\n' },
  { line: 'removed', before: 'a\nb\n', other: 'a\nx\n', after: 'a\nc\n' },
])('a file whose replayed text lacks a line the patch has as $line is not checked', ({ before, other, after }) => {
  const spec = {
    files: { 'a.ts': 'z\n' },
    turns: [
      { path: 'a.ts', before: 'z\n', after: before },
      { path: 'a.ts', before: other, after, without: 'original' },
    ],
  } as const;

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the recorded patch does not fit the replayed text');
});

test('a file with an edit whose entry has no time is not checked, since its place in the order is not known', () => {
  const spec = {
    files: { 'a.ts': 'a\n' },
    turns: [
      { path: 'a.ts', before: 'a\n', after: 'b\n' },
      { path: 'a.ts', before: 'b\n', after: 'a\n', without: 'time' },
    ],
  } as const;

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the transcript gives no time for an edit');
});

test('a file a Write created replays from its content', () => {
  const spec = {
    files: {},
    turns: [
      { path: 'a.ts', before: null, after: 'a\nb' },
      { path: 'a.ts', before: 'a\nb', after: 'a\nc' },
    ],
  };

  assert.deepEqual(textsOf(replaysOf(spec)['a.ts']), ['', 'a\nb', 'a\nc']);
});

test('a file an Edit created, whose start text is empty, replays', () => {
  const spec = { files: {}, turns: [{ path: 'a.ts', before: '', after: 'a\n' }] };

  assert.deepEqual(textsOf(replaysOf(spec)['a.ts']), ['', 'a\n']);
});

test('a file the session created that is gone afterwards is not checked', () => {
  const spec = { files: {}, turns: [{ path: 'a.ts', before: null, after: 'a\n' }], shell: { 'a.ts': null } };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'removed outside Edit and Write');
});

// A Write creates a file only where none is, so a shell command deleted it first.
muirTestEach([
  { what: 'recorded before the session', files: { 'a.ts': 'a\n' }, turns: [{ path: 'a.ts', before: null, after: 'b\n' }] },
  {
    what: 'created earlier in the session',
    files: {},
    turns: [
      { path: 'a.ts', before: null, after: 'a\n' },
      { path: 'a.ts', before: null, after: 'b\n' },
    ],
  },
])('a file $what that a Write creates again is not checked', (spec) => {
  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'changed outside Edit and Write');
});

test('each changed or added file that no Edit or Write touched is not checked, and an unchanged one has no replay', () => {
  const spec = { files: { 'a.ts': 'a\n', 'b.ts': 'b\n', 'c.ts': 'c\n' }, turns: [], shell: { 'a.ts': 'x\n', 'b.ts': null, 'new.snap': 'n\n' } };

  assert.deepEqual(replaysOf(spec), {
    'a.ts': { verdict: 'not checked', reason: 'changed outside Edit and Write' },
    'b.ts': { verdict: 'not checked', reason: 'changed outside Edit and Write' },
    'new.snap': { verdict: 'not checked', reason: 'no hash from before the session' },
  });
});

test('orderedEvents puts the edits of a main and a subagent transcript in the order of their times, each call once', () => {
  const [one, two, three] = ['a\n', 'b\n', 'c\n'];
  const first = transcript([{ path: 'a.ts', before: one, after: two, id: 'm1' }], 1);
  const second = transcript([{ path: 'a.ts', before: two, after: three, id: 's1' }], 2);
  const third = transcript([{ path: 'a.ts', before: three, after: one, id: 'm2' }], 3);
  const events = orderedEvents([[...first, ...third], [...first, ...second]], cwd);

  assert.deepEqual(events.map((event) => (event.kind === 'edit' ? event.id : event.text)), ['m1', 's1', 'm2']);
});

test('orderedEvents keeps an entry without a time behind the entry before it in its own transcript', () => {
  const untimed = (text: string): unknown => ({ type: 'assistant', message: { content: [{ type: 'text', text }] } });
  const events = orderedEvents([[untimed('start'), ...transcript(['one'], 1), untimed('after one'), ...transcript(['three'], 3)], transcript(['two'], 2)], cwd);

  assert.deepEqual(events.map((event) => event.kind === 'reply' && event.text), ['start', 'one', 'after one', 'two', 'three']);
});

test('a path names the file below the run folder with either slash, and one outside that folder is left out', () => {
  const outside = ['S:/other/a.ts', 'S:/run-2/a.ts', 'D:/run/a.ts', '/run/a.ts'];
  const spec = {
    files: { 'src/a.ts': 'a\n' },
    turns: [
      { path: 'S:\\run\\src\\a.ts', before: 'a\n', after: 'b\n' },
      { path: 's:/run/src/a.ts', before: 'b\n', after: 'c\n' },
      ...outside.map((path) => ({ path, before: null, after: 'x\n' })),
    ],
  };
  const events = orderedEvents([transcript(spec.turns)], cwd);

  assert.deepEqual(events.map((event) => event.kind === 'edit' && event.path), ['src/a.ts', 'src/a.ts']);
});

test('a file neither recorded before the session nor created by it is not checked', () => {
  const spec = { files: {}, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }] };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'no hash from before the session');
});

test('a file whose start text does not have the recorded hash is not checked', () => {
  const spec = { files: { 'a.ts': 'other\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }] };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the start text does not match the recorded hash');
});
