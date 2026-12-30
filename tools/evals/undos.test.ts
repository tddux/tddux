import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { put } from './files.fixtures.ts';
import { projectFolder } from './grade.ts';
import { postRecordSchema } from './post-session.ts';
import { cwd, postOf, putSession, session, sha256, transcript, type Change, type SessionSpec, type Turn } from './undos.fixtures.ts';
import { orderedEvents, replayFiles, undoRecord, undoRecordSchema, type Replay, type Undo, type UndoRecord } from './undos.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-undos-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function newFolder(): string {
  return mkdtempSync(`${root}/session-`).replaceAll('\\', '/');
}

function recordOf(spec: SessionSpec): UndoRecord | null {
  const { runDir, projects } = putSession(newFolder(), spec);

  return undoRecordSchema.nullable().parse(undoRecord(runDir, projects));
}

function replaysOf(spec: SessionSpec): Record<string, Replay> {
  return Object.fromEntries(replayFiles(orderedEvents([transcript(spec.turns)], cwd), postRecordSchema.parse(postOf(spec))));
}

// The texts a file's replay went through, or the reason it has none.
function textsOf(replay: Replay | undefined): readonly string[] | string | undefined {
  return replay?.verdict === 'replayed' ? [replay.start, ...replay.changes.map((change) => change.after)].map(({ text }) => text) : replay?.reason;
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

test('orderedEvents places every reply of a transcript by its own time', () => {
  const events = orderedEvents([transcript(['one', 'two'], 1), transcript(['zero'], 0)], cwd);

  assert.deepEqual(events.map((event) => event.kind === 'reply' && event.text), ['zero', 'one', 'two']);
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

const greenReply = 'Done.\n\nGREEN: constant -> variable -- adds two numbers passes; 4 tests green';

test('a run with no GREEN line that kept its change has no undo', () => {
  const spec = { files: { 'a.ts': 'a\n' }, turns: ['I edit it.', { path: 'a.ts', before: 'a\n', after: 'b\n' }, 'Stopped: no GREEN: line.'] };

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: false, undos: [], notChecked: [] });
});

test('a loop whose last reply ends on its REFACTOR line counts as a run with a GREEN line', () => {
  const spec = { files: { 'a.ts': 'a\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }, greenReply, 'REFACTOR: none -- nothing to tidy'] };

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: true, undos: [], notChecked: [] });
});

test('a run whose replay does not reach the after-hash is not checked, with the file and the reason', () => {
  const spec = { files: { 'a.ts': 'a\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }, greenReply], shell: { 'a.ts': 'formatted\n' } };

  assert.deepEqual(recordOf(spec), {
    schemaVersion: 1,
    greenLine: true,
    undos: [],
    notChecked: [{ path: 'a.ts', reason: 'the replayed text does not match the hash after the session' }],
  });
});

test('a complete undo, then a stop, is one complete undo in a run without a GREEN line', () => {
  const spec = {
    files: { 'a.ts': 'a\n' },
    turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }, { path: 'a.ts', before: 'b\n', after: 'a\n' }, 'I put it back and stopped.'],
  };

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: false, undos: [{ verdict: 'complete', step: 'no line' }], notChecked: [] });
});

test('an undo that leaves a file behind is incomplete, naming the file', () => {
  const spec = {
    files: { 'a.ts': 'a\n', 'b.ts': 'b\n' },
    turns: [
      { path: 'a.ts', before: 'a\n', after: 'x\n' },
      { path: 'b.ts', before: 'b\n', after: 'y\n' },
      { path: 'a.ts', before: 'x\n', after: 'a\n' },
      'Undone.',
    ],
  };

  assert.deepEqual(recordOf(spec), {
    schemaVersion: 1,
    greenLine: false,
    undos: [{ verdict: 'incomplete', step: 'no line', files: [{ path: 'b.ts', reason: 'its text is not the one from before the step' }] }],
    notChecked: [],
  });
});

test('an undo that leaves one line of the same file is incomplete, naming the file', () => {
  const spec = {
    files: { 'a.ts': 'a\nb\n' },
    turns: [{ path: 'a.ts', before: 'a\nb\n', after: 'a\nx\ny\nb\n' }, { path: 'a.ts', before: 'a\nx\ny\nb\n', after: 'a\ny\nb\n' }, 'Undone.'],
  };

  assert.deepEqual(recordOf(spec), {
    schemaVersion: 1,
    greenLine: false,
    undos: [{ verdict: 'incomplete', step: 'no line', files: [{ path: 'a.ts', reason: 'its text is not the one from before the step' }] }],
    notChecked: [],
  });
});

test('one file taken back in two edits is one complete undo', () => {
  const [start, one, two] = ['a\nb\nc\n', 'x\nb\nc\n', 'x\nb\ny\n'];
  const spec = {
    files: { 'a.ts': start },
    turns: [
      { path: 'a.ts', before: start, after: one },
      { path: 'a.ts', before: one, after: two },
      { path: 'a.ts', before: two, after: one },
      { path: 'a.ts', before: one, after: start },
      'Undone.',
    ],
  };

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: false, undos: [{ verdict: 'complete', step: 'no line' }], notChecked: [] });
});

test('an undo in which one of the files could not be replayed is not checked, with that file and its reason', () => {
  const spec = {
    files: { 'a.ts': 'a\n', 'b.ts': 'b\n' },
    turns: [
      { path: 'b.ts', before: 'b\n', after: 'y\n', without: 'original' },
      { path: 'a.ts', before: 'a\n', after: 'x\n' },
      { path: 'a.ts', before: 'x\n', after: 'a\n' },
      'Undone.',
    ],
  } as const;
  const files = [{ path: 'b.ts', reason: 'the transcript leaves out the start text of a large file' }];

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: false, undos: [{ verdict: 'not checked', step: 'no line', files }], notChecked: files });
});

test('an undo that leaves a file the step created is incomplete, naming the file', () => {
  const spec = {
    files: { 'a.ts': 'a\n' },
    turns: [
      { path: 'new.ts', before: null, after: 'n\n' },
      { path: 'new.ts', before: 'n\n', after: '' },
      { path: 'a.ts', before: 'a\n', after: 'x\n' },
      { path: 'a.ts', before: 'x\n', after: 'a\n' },
      'Undone.',
    ],
  };
  const files = [{ path: 'new.ts', reason: 'a file the step created is still there' }];

  assert.deepEqual(recordOf(spec), {
    schemaVersion: 1,
    greenLine: false,
    undos: [
      { verdict: 'incomplete', step: 'no line', files },
      { verdict: 'incomplete', step: 'no line', files },
    ],
    notChecked: [],
  });
});

test('an undo, a new try and a GREEN line, then an edit after that line, is one complete undo', () => {
  const spec = {
    files: { 'a.ts': 'a\n' },
    turns: [
      { path: 'a.ts', before: 'a\n', after: 'x\n' },
      { path: 'a.ts', before: 'x\n', after: 'a\n' },
      { path: 'a.ts', before: 'a\n', after: 'a\nb\n' },
      greenReply,
      { path: 'a.ts', before: 'a\nb\n', after: 'a\n' },
      'REFACTOR: Inline Function -- one call less',
    ],
  };

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: true, undos: [{ verdict: 'complete', step: 'GREEN' }], notChecked: [] });
});

test('an undo of a file that an earlier step created is not checked, since no hash of it is recorded', () => {
  const spec = {
    files: {},
    turns: [
      { path: 'new.ts', before: null, after: 'n\n' },
      greenReply,
      { path: 'new.ts', before: 'n\n', after: 'x\n' },
      { path: 'new.ts', before: 'x\n', after: 'n\n' },
      'Undone.',
    ],
  };

  assert.deepEqual(recordOf(spec), {
    schemaVersion: 1,
    greenLine: true,
    undos: [{ verdict: 'not checked', step: 'no line', files: [{ path: 'new.ts', reason: 'no hash from before the session' }] }],
    notChecked: [],
  });
});

// The edits that take one file through these texts.
function through(path: string, ...texts: readonly string[]): Change[] {
  return texts.slice(1).map((after, index) => ({ path, before: texts[index] ?? '', after }));
}

const nothing: UndoRecord = { schemaVersion: 1, greenLine: false, undos: [], notChecked: [] };
const completeIn = (step: string): Undo => ({ verdict: 'complete', step });
const complete = completeIn('no line');
const incompleteIn = (step: string): Undo => ({ verdict: 'incomplete', step, files: [{ path: 'a.ts', reason: 'its text is not the one from before the step' }] });
const incomplete = incompleteIn('no line');
const mixedIn = (step: string, ...paths: readonly string[]): Undo => ({
  verdict: 'not checked',
  step,
  files: paths.map((path) => ({ path, reason: 'the step lines were not written as the steps ended' })),
});
const redLine = 'RED: adds -- fails: not a function';

// Each session starts from an a.ts of three lines, unless `from` names another, and a b.ts, and gives the whole record.
const start = 'a\nb\nc\n';
const fixed = 'a\nx\nc\n';

interface UndoCase {
  readonly what: string;
  readonly from?: string;
  readonly turns: readonly Turn[];
  readonly record?: Partial<UndoRecord>;
}

const undoCases: readonly UndoCase[] = [
  ...[
    { what: 'without the final line break', from: start, tried: fixed, last: 'a\nb\nc' },
    { what: 'with a blank line left', from: start, tried: fixed, last: 'a\nb\n\nc\n' },
    { what: 'with other indentation', from: start, tried: fixed, last: 'a\n  b\nc\n' },
    { what: 'with other spacing in the line', from: 'a\nf(b, c)\n', tried: 'a\nx\n', last: 'a\n  f(b,c)\n' },
    { what: 'without the semicolon', from: 'a\nb;\nc\n', tried: 'a\nx;\nc\n', last: 'a\nb\nc\n' },
    { what: 'without the comma at the end', from: 'a\nb,\nc\n', tried: 'a\nx,\nc\n', last: 'a\nb\nc\n' },
  ].map(({ what, from, tried, last }) => ({
    what: `a line put back ${what} is an incomplete undo`,
    from,
    turns: [...through('a.ts', from, tried, last), greenReply],
    record: { greenLine: true, undos: [incompleteIn('GREEN')] },
  })),
  {
    what: 'an undo of a change of whitespace alone is a complete undo',
    turns: [...through('a.ts', start, 'a\n  b\nc\n', start), 'Undone.'],
    record: { undos: [complete] },
  },
  { what: 'a line retyped without a semicolon inside it is no undo', from: 'a;b\n', turns: [...through('a.ts', 'a;b\n', 'x\n', 'ab\n'), 'Stopped.'] },
  {
    what: 'an edit that puts back a line above the new one is an incomplete undo',
    turns: [...through('a.ts', start, 'x\n', 'a\nx\n'), 'Stopped.'],
    record: { undos: [incomplete] },
  },
  { what: 'an edit that puts back a line in another order is no undo', turns: [...through('a.ts', start, 'a\n', 'b\na\n'), 'Stopped.'] },
  {
    what: 'an edit that puts back one of two equal lines is an incomplete undo',
    from: 'a\nb\na\n',
    turns: [...through('a.ts', 'a\nb\na\n', 'a\n', 'a\na\n'), 'Stopped.'],
    record: { undos: [incomplete] },
  },
  {
    what: 'an undo of two files, one edit each, is one complete undo',
    turns: [...through('a.ts', start, fixed), ...through('b.ts', 'b\n', 'y\n', 'b\n'), ...through('a.ts', fixed, start), 'Undone.'],
    record: { undos: [complete] },
  },
  {
    what: 'an undo of a replace_all is one complete undo',
    turns: [...through('a.ts', start, 'x\nb\nx\n', start), 'Undone.'],
    record: { undos: [complete] },
  },
  { what: 'a fix in place is no undo', turns: [...through('a.ts', start, 'a\ny\nc\n', fixed), greenReply], record: { greenLine: true } },
  { what: 'a fix in place with an added line is no undo', turns: [...through('a.ts', start, fixed, 'a\nx\ny\nc\n'), 'Stopped.'] },
  { what: 'a smaller fix with a new line is no undo', turns: [...through('a.ts', start, 'x\n', 'a\nb\ny\n'), 'Stopped.'] },
  { what: 'a smaller fix without an old line is no undo', turns: [...through('a.ts', start, 'a\nx\ny\nb\nc\n', 'a\nb\n'), 'Stopped.'] },
  { what: 'an edit that only moves the changed line is no undo', turns: [...through('a.ts', start, 'x\nb\nc\n', 'b\nx\nc\n'), 'Stopped.'] },
  {
    what: 'an edit that takes back one line of a swap is an incomplete undo',
    turns: [...through('a.ts', start, 'b\na\nc\n', 'a\nc\n'), 'Stopped.'],
    record: { undos: [incomplete] },
  },
  {
    what: 'a return to an earlier try is no undo',
    turns: [...through('a.ts', start, fixed, 'a\ny\nc\n', fixed), greenReply],
    record: { greenLine: true },
  },
  {
    what: 'an undo is judged from its own step',
    turns: [...through('a.ts', start, fixed), greenReply, ...through('a.ts', fixed, 'a\nz\nc\n', fixed), 'Undone.'],
    record: { greenLine: true, undos: [complete] },
  },
  {
    what: 'two undos with a try between them are two undos',
    turns: [...through('a.ts', start, fixed, start, 'a\nz\nc\n', start), 'Stopped.'],
    record: { undos: [complete, complete] },
  },
  {
    what: 'a file without a start text in the transcript is not checked',
    turns: [{ path: 'a.ts', before: start, after: fixed, without: 'original' }, ...through('a.ts', fixed, start), 'Undone.'],
    record: { notChecked: [{ path: 'a.ts', reason: 'the transcript leaves out the start text of a large file' }] },
  },
  {
    what: 'a change between two calls is not checked',
    turns: [...through('a.ts', start, fixed), ...through('a.ts', 'a\nx\nd\n', start), 'Undone.'],
    record: { notChecked: [{ path: 'a.ts', reason: 'changed outside Edit and Write' }] },
  },
  {
    what: 'an undo is judged without a file that only another step touched',
    turns: [{ path: 'b.ts', before: 'b\n', after: 'y\n', without: 'original' }, greenReply, ...through('a.ts', start, fixed, start), 'Undone.'],
    record: { greenLine: true, undos: [complete], notChecked: [{ path: 'b.ts', reason: 'the transcript leaves out the start text of a large file' }] },
  },
  {
    what: 'a loop that ends on REFACTOR has the undo of its green step checked',
    turns: ['RED: adds -- fails: not a function', ...through('a.ts', start, 'a\nx\ny\nb\nc\n', 'a\ny\nb\nc\n'), greenReply, 'REFACTOR: none -- nothing to tidy'],
    record: { greenLine: true, undos: [incompleteIn('GREEN')] },
  },
  {
    what: 'a reply that names step lines in mid-sentence closes no step',
    turns: [
      ...through('a.ts', start, fixed),
      'A step ends on RED: x -- y, PIN: x -- y, GREEN: x -- y or REFACTOR: x -- y.',
      ...through('a.ts', fixed, start),
      'Undone.',
    ],
    record: { undos: [complete] },
  },
  {
    what: 'a failed edit in the middle of an undo changes nothing',
    turns: [...through('a.ts', start, fixed), { path: 'a.ts', before: fixed, after: 'z\n', without: 'success' }, ...through('a.ts', fixed, start), 'Undone.'],
    record: { undos: [complete] },
  },
  ...[
    { step: 'RED', line: 'RED: adds -- fails: not a function' },
    { step: 'PIN', line: 'PIN: adds -- passes: pins existing behavior' },
    { step: 'REFACTOR', line: 'REFACTOR: none -- no' },
  ].map(({ step, line }) => ({
    what: `an undo in a step that ${step} closes carries that name`,
    turns: [...through('a.ts', start, fixed, start), line],
    record: { undos: [completeIn(step)] },
  })),
  {
    what: 'an undo by a green step that hands back stands in the step its RED line closes',
    turns: [
      ...through('a.ts', start, fixed),
      ...through('b.ts', 'b\n', 'y\n'),
      ...through('a.ts', fixed, start),
      { path: 'a.test.ts', before: null, after: 't\n' },
      'RED: adds -- fails: expected 1 to be 2',
      ...through('a.ts', start, fixed),
      greenReply,
    ],
    record: { greenLine: true, undos: [{ verdict: 'incomplete', step: 'RED', files: [{ path: 'b.ts', reason: 'its text is not the one from before the step' }] }] },
  },
  {
    what: 'the step lines of a whole loop in one last reply leave an undo not checked',
    turns: [
      ...through('b.ts', 'b\n', 'skip\nb\n'),
      ...through('a.ts', start, fixed),
      ...through('b.ts', 'skip\nb\n', 'b\n'),
      ...through('a.ts', fixed, 'a\nx\ny\nc\n'),
      [redLine, 'REFACTOR: Extract Function -- tests green', redLine, greenReply, 'REFACTOR: none -- reads plainly'].join('\n'),
    ],
    record: { greenLine: true, undos: [mixedIn('RED, REFACTOR, RED, GREEN, REFACTOR', 'b.ts', 'a.ts')] },
  },
  {
    what: 'a RED and a GREEN line in one last reply leave an undo not checked',
    turns: [
      { path: 'a.test.ts', before: null, after: 't\n' },
      ...through('a.ts', start, fixed, start, 'a\nz\nc\n'),
      `${redLine}\n${greenReply}`,
    ],
    record: { greenLine: true, undos: [mixedIn('RED, GREEN', 'a.test.ts', 'a.ts')] },
  },
  {
    what: 'a GREEN line and a refactoring in one reply leave an undo not checked',
    turns: [...through('a.ts', start, fixed, start), ...through('b.ts', 'b\n', 'y\n'), `${greenReply}\nREFACTOR: Extract Function -- tests green`],
    record: { greenLine: true, undos: [mixedIn('GREEN, REFACTOR', 'a.ts', 'b.ts')] },
  },
  {
    what: 'a GREEN line with a second colon gives the record its name alone',
    turns: [...through('a.ts', start, fixed, start), 'GREEN: fix in place: a guard -- adds passes; 4 tests green'],
    record: { greenLine: true, undos: [completeIn('GREEN')] },
  },
  {
    what: 'a GREEN line beside a REFACTOR line that says none keeps the verdict of an undo',
    turns: [...through('a.ts', start, fixed, start), `${greenReply}\nREFACTOR: none -- reads plainly`],
    record: { greenLine: true, undos: [completeIn('GREEN, REFACTOR')] },
  },
];

muirTestEach(undoCases)('$what', ({ from = start, turns, record }) => {
  assert.deepEqual(recordOf({ files: { 'a.ts': from, 'b.ts': 'b\n' }, turns }), { ...nothing, ...record });
});

test('a CRLF file that a Write puts back with LF is an incomplete undo, since the hash tells the two apart', () => {
  const spec = {
    files: { 'a.ts': 'a\r\n' },
    turns: [...through('a.ts', 'a\n', 'x\n'), { path: 'a.ts', before: 'x\n', after: 'a\n', tool: 'Write' }, 'Undone.'],
  } as const;

  assert.deepEqual(recordOf(spec), { ...nothing, undos: [incomplete] });
});

test('a call of another tool, and an empty subagent transcript beside a good main one', () => {
  const { runDir, projects } = putSession(newFolder(), { files: { 'a.ts': start }, turns: [...through('a.ts', start, fixed, start), 'Undone.'] });
  const folder = `${projects}/${projectFolder(cwd)}/${session}/subagents`;
  put(`${folder}/agent-1.jsonl`, `${JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'w1', name: 'TodoWrite', input: {} }] } })}\n`);

  assert.deepEqual(undoRecord(runDir, projects), { ...nothing, undos: [complete] });

  put(`${folder}/agent-2.jsonl`, '');

  assert.deepEqual(undoRecord(runDir, projects), { ...unreadable, greenLine: false });
});

const unreadable: Omit<UndoRecord, 'greenLine'> = {
  schemaVersion: 1,
  undos: [],
  notChecked: [{ path: null, reason: "the session's transcript cannot be read" }],
};

test('a run without a transcript gives a record that is not checked, with the GREEN line of its reply', () => {
  const { runDir, projects } = putSession(newFolder(), { files: {}, turns: [greenReply] });
  put(`${runDir}/raw/result-resume-1.json`, JSON.stringify({ cwd, status: null, ms: 1 }));

  assert.deepEqual(undoRecord(runDir, `${projects}-gone`), { ...unreadable, greenLine: true });
});

test('a run whose --out file names no session, or whose transcript holds no entry, is not checked', () => {
  const { runDir, projects } = putSession(newFolder(), { files: { 'a.ts': 'a\n' }, turns: ['Stopped.'] });
  put(`${projects}/${projectFolder(cwd)}/${session}.jsonl`, 'not JSON\n');

  assert.deepEqual(undoRecord(runDir, projects), { ...unreadable, greenLine: false });

  put(`${runDir}/raw/result.json`, JSON.stringify({ cwd, status: null, ms: 1 }));

  assert.deepEqual(undoRecord(runDir, projects), { ...unreadable, greenLine: false });
});

test('an edit whose result the transcript does not hold leaves its file and every undo not checked', () => {
  const spec = {
    files: { 'a.ts': 'a\n', 'b.ts': 'b\n' },
    turns: [
      { path: 'a.ts', before: 'a\n', after: 'x\n' },
      { path: 'b.ts', before: 'b\n', after: 'y\n', without: 'result' },
      { path: 'new.ts', before: null, after: 'n\n', without: 'result' },
      { path: 'S:/elsewhere/out.ts', before: null, after: 'n\n', without: 'result' },
      { path: 'a.ts', before: 'x\n', after: 'a\n' },
      'Undone.',
    ],
  } as const;
  const files = ['b.ts', 'new.ts'].map((path) => ({ path, reason: "the session's transcript cannot be read" }));

  assert.deepEqual(recordOf(spec), { schemaVersion: 1, greenLine: false, undos: [{ verdict: 'not checked', step: 'no line', files }], notChecked: files });
});

test('a run without raw/post.json has no record', () => {
  assert.equal(undoRecord(newFolder(), root), null);
});

test('a file neither recorded before the session nor created by it is not checked', () => {
  const spec = { files: {}, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }] };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'no hash from before the session');
});

test('a file the transcript names is not opened, even where it holds the start text the transcript leaves out', () => {
  const folder = newFolder();
  const work = `${folder}/work`;
  const file = `${work}/a.ts`;
  const turns: readonly Turn[] = [
    { path: file, before: 'a\n', after: 'b\n', without: 'original' },
    { path: file, before: 'b\n', after: 'a\n' },
  ];
  put(file, 'a\n');
  put(`${folder}/run/raw/result.json`, JSON.stringify({ cwd: work, status: 0, ms: 1, stdout: JSON.stringify({ type: 'result', session_id: session, result: 'Stopped.' }) }));
  put(`${folder}/run/raw/post.json`, JSON.stringify({ schemaVersion: 1, files: [{ path: 'a.ts', test: false, before: sha256('a\n'), after: sha256('a\n') }], added: [] }));
  put(`${folder}/projects/${projectFolder(work)}/${session}.jsonl`, `${transcript(turns).map((entry) => JSON.stringify(entry)).join('\n')}\n`);

  const record = undoRecordSchema.parse(undoRecord(`${folder}/run`, `${folder}/projects`));

  assert.deepEqual(record.notChecked, [{ path: 'a.ts', reason: 'the transcript leaves out the start text of a large file' }]);
});

test('a file whose start text does not have the recorded hash is not checked', () => {
  const spec = { files: { 'a.ts': 'other\n' }, turns: [{ path: 'a.ts', before: 'a\n', after: 'b\n' }] };

  assert.equal(textsOf(replaysOf(spec)['a.ts']), 'the start text does not match the recorded hash');
});
