import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  cutShortNotice,
  decideScrub,
  droppedNotice,
  scrubFailedText,
  scrubGlob,
  scrubGrep,
  withheldErrorText,
  withheldText,
  withheldUnfinishedText,
} from './scrub.ts';

const storeFile = '.oracle/made-up/quokka.md';

function globResult(...filenames: string[]) {
  return { durationMs: 1, truncated: false, filenames, numFiles: filenames.length };
}

test('a file list loses its store paths, and its count follows', () => {
  assert.deepEqual(scrubGlob(globResult('a.ts', storeFile, 'b.ts')), globResult('a.ts', 'b.ts'));
});

test('a file list that lost a path gives no total, which would tell how many files the store holds', () => {
  const found = { ...globResult('a.ts', storeFile), totalMatches: 40, countIsComplete: true };

  assert.deepEqual(scrubGlob(found), globResult('a.ts'));
});

test('a Grep file list loses its store paths, and only the count of what is left stays', () => {
  const found = { mode: 'files_with_matches', filenames: ['a.ts', storeFile], numFiles: 2, totalFiles: 40 } as const;

  assert.deepEqual(scrubGrep({ ...found, filenames: [...found.filenames] }), {
    mode: 'files_with_matches',
    filenames: ['a.ts'],
    numFiles: 1,
  });
});

function contentResult(...lines: string[]) {
  return { mode: 'content', filenames: [], numFiles: 0, content: lines.join('\n'), numLines: lines.length } as const;
}

test('Grep content loses each line that names a store path anywhere', () => {
  const found = contentResult(`${storeFile}:3:quokka`, 'a.ts:1:x', `docs/b.md:2:see ./${storeFile}`, 'a.ts-2-y');

  assert.deepEqual(scrubGrep({ ...found, filenames: [], totalLines: 90 }), contentResult('a.ts:1:x', 'a.ts-2-y'));
});

const cleanGlobRows = [
  { name: 'a file list with no store path', result: globResult('a.ts', 'b.md') },
  { name: 'an empty file list', result: globResult() },
  { name: 'a file list that was scrubbed before', result: scrubGlob(globResult('a.ts', storeFile)) },
] as const;

cleanGlobRows.forEach(({ name, result }) => {
  test(`${name} comes back as the same object`, () => {
    assert.equal(scrubGlob(result), result);
  });
});

test('Grep counts lose the lines of store files, and the sums follow', () => {
  const content = `a.ts:2\n${storeFile}:40\nsrc/b.ts:3`;
  const found = { mode: 'count', filenames: [], content, numFiles: 3, numMatches: 45, totalFiles: 3 } as const;

  assert.deepEqual(scrubGrep({ ...found, filenames: [] }), {
    mode: 'count',
    filenames: [],
    content: 'a.ts:2\nsrc/b.ts:3',
    numFiles: 2,
    numMatches: 5,
  });
});

test('Grep counts with no lines and only store files come down to nothing', () => {
  const found = { mode: 'count', filenames: [storeFile], numFiles: 1, numMatches: 40 } as const;

  assert.deepEqual(scrubGrep({ ...found, filenames: [...found.filenames] }), {
    mode: 'count',
    filenames: [],
    numFiles: 0,
    numMatches: 0,
  });
});

test('a Grep result that loses a file name keeps content that names no store path', () => {
  const found = { ...contentResult('1:x'), filenames: ['a.ts', storeFile], numFiles: 2 };

  assert.deepEqual(scrubGrep(found), { ...contentResult('1:x'), filenames: ['a.ts'], numFiles: 1 });
});

const cleanGrepRows = [
  {
    name: 'a Grep file list with no store path',
    result: { mode: 'files_with_matches', filenames: ['a.ts'], numFiles: 1, totalFiles: 9 },
  },
  { name: 'Grep content with no store path', result: { ...contentResult('a.ts:1:x'), filenames: [], totalLines: 9 } },
  { name: 'a Grep result with nothing in it', result: { ...contentResult(), filenames: [] } },
  {
    name: 'Grep content that was scrubbed before',
    result: scrubGrep({ ...contentResult('a.ts:1:x', `${storeFile}:3:quokka`), filenames: [] }),
  },
] as const satisfies readonly { readonly name: string; readonly result: Parameters<typeof scrubGrep>[0] }[];

cleanGrepRows.forEach(({ name, result }) => {
  test(`${name} comes back as the same object`, () => {
    assert.equal(scrubGrep(result), result);
  });
});

const withheldRows = [
  { name: 'standard output', result: { stdout: `a.ts\n${storeFile}\n`, stderr: '', interrupted: false } },
  { name: 'standard error', result: { stdout: 'a.ts', stderr: `cannot open ${storeFile}`, interrupted: false } },
  { name: 'field the scrub does not know', result: { stdout: '', stderr: '', hint: `changed: ${storeFile}` } },
] as const;

withheldRows.forEach(({ name, result }) => {
  test(`a shell result whose ${name} names a store path is withheld whole`, () => {
    const ran = { result };

    assert.deepEqual(decideScrub(ran), { verdict: 'withheld', answer: { deny: withheldText }, ran });
  });
});

test('a withheld result of an interrupted command does not say that the command ended', () => {
  const ran = { result: { stdout: storeFile, stderr: '', interrupted: true } };

  assert.deepEqual(decideScrub(ran).answer, { deny: withheldUnfinishedText() });
  assert.match(withheldUnfinishedText(), /this command was interrupted\./);
});

test('a withheld result of a command that runs on in the background names its task', () => {
  const ran = { result: { stdout: storeFile, stderr: '', interrupted: false, backgroundTaskId: 'b1' } };

  assert.deepEqual(decideScrub(ran).answer, { deny: withheldUnfinishedText('b1') });
  assert.match(withheldUnfinishedText('b1'), /background as task b1/);
});

const withheldErrorRows = [
  { name: 'text', ran: { isError: true, result: undefined, text: `rg: ${storeFile}: denied` } },
  { name: 'stored result', ran: { isError: true, result: `Error: ${storeFile}` } },
] as const;

withheldErrorRows.forEach(({ name, ran }) => {
  test(`an error whose ${name} names a store path is withheld`, () => {
    assert.deepEqual(decideScrub(ran), { verdict: 'withheld', answer: { deny: withheldErrorText }, ran });
  });
});

const shell = { stdout: 'a.md', stderr: '', interrupted: false } as const;

const passedRows = [
  { name: 'a shell result that names no store path', ran: { result: shell } },
  {
    name: 'a shell result that names a store path only in the diff the model never sees',
    ran: { result: { ...shell, bashEditDiff: { files: [{ filePath: storeFile, hunks: [] }], moreFiles: 0 } } },
  },
  { name: 'an error that names no store path', ran: { isError: true, result: 'exit 1', text: 'exit 1' } },
] as const;

passedRows.forEach(({ name, ran }) => {
  test(`${name} passes as the same object`, () => {
    const { verdict, answer } = decideScrub(ran);

    assert.equal(verdict, 'passed');
    assert.equal(answer, ran);
  });
});

test('a denied search, whose denial may name the store, passes as the same object', () => {
  const ran = { deny: `not ${storeFile}` };

  assert.equal(decideScrub(ran, scrubGlob).answer, ran);
});

test('a search result with store paths is answered without them, with a notice after what other hooks said', () => {
  const ran = { result: globResult('a.ts', storeFile), text: storeFile, ref: 7, context: ['a reminder'] };

  assert.deepEqual(decideScrub(ran, scrubGlob), {
    verdict: 'scrubbed',
    answer: { result: globResult('a.ts'), context: ['a reminder', droppedNotice] },
    ran,
  });
});

const cutShortRows = [
  { name: 'at the file limit', part: { truncated: true } },
  { name: 'at the time limit', part: { timedOut: true } },
  { name: 'at the line limit', part: { appliedLimit: 250 } },
] as const;

cutShortRows.forEach(({ name, part }) => {
  test(`the notice for a list cut short ${name} also says to search a narrower folder`, () => {
    const { answer } = decideScrub({ result: { ...globResult(storeFile), ...part } }, scrubGlob);

    assert.deepEqual(answer, { result: { ...globResult(), ...part }, context: [`${droppedNotice} ${cutShortNotice}`] });
  });
});

test('a search result with nothing to drop passes as the same object', () => {
  const ran = { result: globResult('a.ts'), ref: 7 };

  assert.equal(decideScrub(ran, scrubGlob).answer, ran);
});

test('a search result that still names the store after its scrub is withheld', () => {
  const result = { ...globResult('a.ts'), cwd: '/x/.oracle' };

  assert.equal(decideScrub({ result }, scrubGlob).verdict, 'withheld');
});

test('the notice says what was left out and that Read can open a file that only mentions the store', () => {
  assert.match(droppedNotice, /entries of this result that name the sealed book store were left out/);
  assert.match(droppedNotice, /other files that only mention the store, and Read can open/);
  assert.match(cutShortNotice, /search a narrower folder/);
});

test('the texts for a withheld output say whether the call ended in an error', () => {
  assert.match(withheldText, /ended without an error, but its output was withheld.* do not repeat it/);
  assert.match(withheldErrorText, /ended in an error, and its output was withheld/);
});

const withheldTexts = { withheldText, withheldErrorText, withheldUnfinishedText: withheldUnfinishedText('b1') } as const;

Object.entries(withheldTexts).forEach(([name, text]) => {
  test(`${name} gives the true cause and the ways to go on`, () => {
    assert.match(text, /a line of it names the folder of the sealed book store/);
    assert.match(text, /open it with Read/);
    assert.match(text, /`-- <paths>`/);
    assert.match(text, /`--format=%h`/);
  });
});

const texts = { droppedNotice, ...withheldTexts, scrubFailedText } as const;

Object.entries(texts).forEach(([name, text]) => {
  test(`${name} says who speaks and holds nothing of an output`, () => {
    assert.match(text, /^oracle-firewall: /);
    assert.doesNotMatch(text, /quokka|made-up|\.oracle/i);
  });
});
