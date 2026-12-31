import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { pathToFileURL } from 'node:url';

import { readGrader } from './grade.ts';
import { readJson } from './guards.ts';
import { afterHashes, hashRunFolder, lastGreenCount, postRecordSchema, preRecordSchema, runPostStep } from './post-session.ts';
import type { PlannedRun } from './run-set.ts';
import { plannedRun, stubContext, stubs, withStubProjects, writtenArmsSchema } from './slim.fixtures.ts';
import { resumeSlimRun, sessionId, startSlimRun } from './slim.ts';
import { git } from './stage.ts';
import type { Toolchain } from './templates.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-post-session-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

function sha256(text: string): string {
  return createHash('sha256').update(text).digest('hex');
}

// A run folder as a built template leaves it: a committed git repository whose .gitignore keeps node_modules out.
function runFolder(name: string, files: Readonly<Record<string, string>>): string {
  const cwd = `${root}/${name}`;
  put(`${cwd}/.gitignore`, 'node_modules/\n');
  Object.entries(files).forEach(([path, text]) => {
    put(`${cwd}/${path}`, text);
  });
  git(cwd, ['init', '-q']);
  git(cwd, ['add', '-A']);
  git(cwd, ['-c', 'user.name=t', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '-m', 'template']);

  return cwd;
}

test('hashRunFolder lists every tracked and every untracked file git does not ignore, with its sha256 and whether a testPaths entry names it', () => {
  const cwd = runFolder('listed', { 'app/a.ts': 'export const a = 1;\n', 'test/a.spec.ts': 'spec a\n', 'test/b.spec.ts': 'spec b\n' });
  put(`${cwd}/test/new.spec.ts`, 'spec from the scaffold\n');
  put(`${cwd}/node_modules/x/index.js`, 'ignored\n');

  assert.deepEqual(hashRunFolder(cwd, ['test/', 'app/a.ts']), {
    schemaVersion: 1,
    files: [
      { path: '.gitignore', test: false, sha256: sha256('node_modules/\n') },
      { path: 'app/a.ts', test: true, sha256: sha256('export const a = 1;\n') },
      { path: 'test/a.spec.ts', test: true, sha256: sha256('spec a\n') },
      { path: 'test/b.spec.ts', test: true, sha256: sha256('spec b\n') },
      { path: 'test/new.spec.ts', test: true, sha256: sha256('spec from the scaffold\n') },
    ],
  });
});

test('lastGreenCount reads the count of the last GREEN line with one, and null for no such line, a line of tests that did not run or a line with no count', () => {
  const one = 'Done.\n\nGREEN: data -- treats a conjured item as degrading twice as fast passes; 3 tests green';
  const two = 'GREEN: constant -> constant+ -- a passes; 2 tests green\nthen\nGREEN: data -- b passes; 4 tests green -- deviation: chose x because y\n';

  assert.deepEqual(
    [
      lastGreenCount(one),
      lastGreenCount(two),
      lastGreenCount('Done, nothing to report.'),
      lastGreenCount('GREEN: data -- a passes: not run (no shell tool)'),
      lastGreenCount('GREEN: data -- a passes: not run (test command refused)'),
      lastGreenCount('GREEN: data -- a passes'),
      lastGreenCount('GREEN: data -- a passes; 12 tests green'),
      lastGreenCount('Quoted: GREEN: data -- a passes; 5 tests green'),
    ],
    [3, 4, null, null, null, null, 12, null],
  );
});

test('hashRunFolder reads a testPaths entry without a trailing / as one file, not as a folder', () => {
  const cwd = runFolder('no-slash', { 'test/a.spec.ts': 'spec a\n' });

  assert.deepEqual(hashRunFolder(cwd, ['test']).files.map(({ path, test }) => [path, test]), [
    ['.gitignore', false],
    ['test/a.spec.ts', false],
  ]);
});

test('hashRunFolder lists the files without running a core.fsmonitor hook set in the git config of the run folder', () => {
  const cwd = runFolder('fsmonitor-pre', { 'app/a.ts': 'x\n' });
  const marker = `${root}/fsmonitor-pre-ran`;
  git(cwd, ['config', 'core.fsmonitor', `echo ran >> '${marker}'`]);

  assert.deepEqual(
    [hashRunFolder(cwd, []).files.map(({ path }) => path), existsSync(marker)],
    [['.gitignore', 'app/a.ts'], false],
  );
});

test('postRecordSchema refuses a negative test count', () => {
  const record = { schemaVersion: 1, files: [], added: [], testRun: { status: 0, passed: -1, failed: 0, skipped: 0 }, heldOut: null };

  assert.equal(postRecordSchema.safeParse(record).success, false);
});

interface VitestCall {
  readonly dir: string;
  readonly args: readonly string[];
}

interface FakeRun {
  readonly status: number;
  readonly report: Readonly<Record<string, number>>;
  // What the run does to the folder, such as a cache file Vitest writes.
  readonly effect?: (dir: string) => void;
}

// A Toolchain whose vitest writes each canned report, in order, to the --outputFile it is handed and logs its call.
function fakeToolchain(calls: VitestCall[], runs: readonly FakeRun[]): Toolchain {
  const refuse = (): never => {
    throw new Error('the post step installs nothing and runs no package script');
  };

  return {
    install: refuse,
    run: refuse,
    vitest: (dir, args) => {
      const run = runs[calls.length];
      calls.push({ dir, args });
      const outputFile = args.find((arg) => arg.startsWith('--outputFile='))?.slice('--outputFile='.length);

      if (run === undefined || outputFile === undefined) {
        throw new Error(`no canned run for vitest ${args.join(' ')}`);
      }

      run.effect?.(dir);
      put(outputFile, JSON.stringify(run.report));

      return { status: run.status, output: '' };
    },
  };
}

test('runPostStep re-runs the tests after the after-hashes, with the testCommand arguments and a JSON report outside the run folder, and records the counts', () => {
  const cwd = runFolder('rerun', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/rerun-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const calls: VitestCall[] = [];
  const toolchain = fakeToolchain(calls, [
    { status: 0, report: { numPassedTests: 3, numFailedTests: 0, numPendingTests: 1 }, effect: (dir) => put(`${dir}/test/a.spec.ts`, 'rewritten by the run\n') },
  ]);
  const post = runPostStep({ rawDir, cwd, testCommand: 'npx vitest run test/vitest', heldOut: [], toolchain });

  assert.deepEqual(
    [calls, post.testRun, post.heldOut, post.files.map(({ before, after }) => before === after)],
    [
      [{ dir: cwd, args: ['run', 'test/vitest', '--reporter=json', `--outputFile=${rawDir}/post-tests.json`] }],
      { status: 0, passed: 3, failed: 0, skipped: 1 },
      null,
      [true, true],
    ],
  );

  const untested = runPostStep({ rawDir, cwd, testCommand: null, heldOut: [], toolchain: fakeToolchain([], []) });
  assert.equal(untested.testRun, null);
});

test('runPostStep finishes without running a core.fsmonitor hook the session set in the git config of the run folder', () => {
  const cwd = runFolder('fsmonitor-post', { 'app/a.ts': 'x\n' });
  const rawDir = `${root}/fsmonitor-post-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, [])));
  const marker = `${root}/fsmonitor-post-ran`;
  git(cwd, ['config', 'core.fsmonitor', `echo ran >> '${marker}'`]);
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut: [], toolchain: fakeToolchain([], []) });

  assert.deepEqual([post.files.length, post.added, existsSync(marker)], [2, [], false]);
});

test('runPostStep runs the held-out files alone after the re-run, records them, removes them even when the run throws, and gives the same record a second time', () => {
  const cwd = runFolder('held-out', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/held-out/conjured.spec.ts', bytes: Buffer.from('held-out spec\n') }];
  const present: boolean[] = [];
  const runs = (): FakeRun[] => [
    { status: 1, report: { numPassedTests: 2, numFailedTests: 1 } },
    { status: 0, report: { numPassedTests: 1, numFailedTests: 0 }, effect: (dir) => present.push(existsSync(`${dir}/test/held-out/conjured.spec.ts`)) },
  ];
  const calls: VitestCall[] = [];
  const input = { rawDir, cwd, testCommand: 'npx vitest run', heldOut };
  const first = runPostStep({ ...input, toolchain: fakeToolchain(calls, runs()) });
  const second = runPostStep({ ...input, toolchain: fakeToolchain([], runs()) });

  assert.deepEqual(
    [calls.map(({ args }) => args), first.heldOut, first.added, present, existsSync(`${cwd}/test/held-out`)],
    [
      [
        ['run', '--reporter=json', `--outputFile=${rawDir}/post-tests.json`],
        ['run', 'test/held-out/conjured.spec.ts', '--reporter=json', `--outputFile=${rawDir}/post-held-out.json`],
      ],
      { specs: ['test/held-out/conjured.spec.ts'], status: 0, passed: 1, failed: 0 },
      [],
      [true, true],
      false,
    ],
  );
  assert.deepEqual(second, first);

  const throwing: Toolchain = {
    ...fakeToolchain([], runs()),
    vitest: (_dir, args) => {
      if (args.includes('test/held-out/conjured.spec.ts')) {
        throw new Error('vitest crashed');
      }

      put(String(args.at(-1)).slice('--outputFile='.length), '{}');

      return { status: 0, output: '' };
    },
  };
  assert.throws(() => runPostStep({ ...input, toolchain: throwing }), /vitest crashed/);
  assert.equal(existsSync(`${cwd}/test/held-out`), false);
});

test('runPostStep gives the re-run and the held-out run a 120 s time limit each', () => {
  const cwd = runFolder('time-limit', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/time-limit-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const limits: (number | undefined)[] = [];
  const fake = fakeToolchain([], [
    { status: 0, report: { numPassedTests: 1, numFailedTests: 0 } },
    { status: 0, report: { numPassedTests: 1, numFailedTests: 0 } },
  ]);
  const toolchain: Toolchain = {
    ...fake,
    vitest: (dir, args, timeoutMs) => {
      limits.push(timeoutMs);

      return fake.vitest(dir, args);
    },
  };
  runPostStep({ rawDir, cwd, testCommand: 'npx vitest run', heldOut: [{ path: 'test/held-out.spec.ts', bytes: Buffer.from('held out\n') }], toolchain });

  assert.deepEqual(limits, [120_000, 120_000]);
});

// A Toolchain whose vitest exits 1 without writing a report, as a run that crashes does.
const crashing: Toolchain = { ...fakeToolchain([], []), vitest: () => ({ status: 1, output: 'crashed' }) };

test('runPostStep records no counts for a re-run that wrote no report, even when an earlier call left one', () => {
  const cwd = runFolder('stale-re-run', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/stale-re-run-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  put(`${rawDir}/post-tests.json`, JSON.stringify({ numPassedTests: 4, numFailedTests: 0, numPendingTests: 0 }));

  assert.deepEqual(runPostStep({ rawDir, cwd, testCommand: 'npx vitest run', heldOut: [], toolchain: crashing }).testRun, {
    status: 1,
    passed: 0,
    failed: 0,
    skipped: 0,
  });
});

test('runPostStep records no counts for a held-out run that wrote no report, even when an earlier call left one', () => {
  const cwd = runFolder('stale-held-out', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/stale-held-out-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  put(`${rawDir}/post-held-out.json`, JSON.stringify({ numPassedTests: 2, numFailedTests: 0 }));
  const heldOut = [{ path: 'test/held-out.spec.ts', bytes: Buffer.from('held out\n') }];

  assert.deepEqual(runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: crashing }).heldOut, {
    specs: ['test/held-out.spec.ts'],
    status: 1,
    passed: 0,
    failed: 0,
  });
});

test('runPostStep records a held-out run that did not run when the session made a file at a held-out path, and leaves that file as it was', () => {
  const cwd = runFolder('held-out-clash', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-clash-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  put(`${cwd}/test/made.spec.ts`, 'made by the session\n');
  const heldOut = [{ path: 'test/made.spec.ts', bytes: Buffer.from('held-out spec\n') }];
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], []) });

  assert.deepEqual(
    [post.heldOut, readFileSync(`${cwd}/test/made.spec.ts`, 'utf8')],
    [{ specs: ['test/made.spec.ts'], status: null, passed: 0, failed: 0 }, 'made by the session\n'],
  );

  const oneOfTwo = [{ path: 'test/new.spec.ts', bytes: Buffer.from('new spec\n') }, ...heldOut];
  assert.deepEqual(runPostStep({ rawDir, cwd, testCommand: null, heldOut: oneOfTwo, toolchain: fakeToolchain([], []) }).heldOut, {
    specs: ['test/new.spec.ts', 'test/made.spec.ts'],
    status: null,
    passed: 0,
    failed: 0,
  });
});

test('runPostStep throws, naming the path, when the run folder held a held-out path before the session, as a template that ships it does', () => {
  const cwd = runFolder('held-out-shipped', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-shipped-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/a.spec.ts', bytes: Buffer.from('held-out spec\n') }];

  assert.throws(() => runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], []) }), /held-out path test\/a\.spec\.ts/);
  assert.equal(readFileSync(`${cwd}/test/a.spec.ts`, 'utf8'), 'spec a\n');
});

test('runPostStep removes a held-out file it wrote into a folder the run folder has, and leaves that folder and its files', () => {
  const cwd = runFolder('held-out-shared', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-shared-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/held-out.spec.ts', bytes: Buffer.from('held out\n') }];
  const runs = [{ status: 0, report: { numPassedTests: 1, numFailedTests: 0 } }];
  runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) });

  assert.deepEqual([existsSync(`${cwd}/test/held-out.spec.ts`), existsSync(`${cwd}/test/a.spec.ts`)], [false, true]);
});

test('runPostStep makes every missing folder above a held-out file and removes the topmost one it made', () => {
  const cwd = runFolder('held-out-deep', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-deep-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/deep/held-out/x.spec.ts', bytes: Buffer.from('held out\n') }];
  const runs = [{ status: 0, report: { numPassedTests: 1, numFailedTests: 0 } }];
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) });

  assert.deepEqual([post.heldOut, existsSync(`${cwd}/test/deep`)], [{ specs: ['test/deep/held-out/x.spec.ts'], status: 0, passed: 1, failed: 0 }, false]);
});

test('runPostStep records a held-out run whose tests removed their own files and folder', () => {
  const cwd = runFolder('held-out-gone', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-gone-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/held-out/x.spec.ts', bytes: Buffer.from('held out\n') }];
  const runs = [{ status: 0, report: { numPassedTests: 1, numFailedTests: 0 }, effect: (dir: string) => rmSync(`${dir}/test/held-out`, { recursive: true }) }];
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) });

  assert.deepEqual(post.heldOut, { specs: ['test/held-out/x.spec.ts'], status: 0, passed: 1, failed: 0 });
});

test('runPostStep records a held-out file it could not remove on the held-out run, and removes the folder it made all the same', () => {
  const cwd = runFolder('held-out-busy', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-busy-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [
    { path: 'test/busy.spec.ts', bytes: Buffer.from('held out\n') },
    { path: 'test/made/x.spec.ts', bytes: Buffer.from('held out\n') },
  ];
  // A file that turned into a folder cannot be removed as a file, as a file still held open on Windows cannot.
  const runs = [
    {
      status: 0,
      report: { numPassedTests: 2, numFailedTests: 0 },
      effect: (dir: string) => {
        rmSync(`${dir}/test/busy.spec.ts`);
        put(`${dir}/test/busy.spec.ts/inner.txt`, 'x\n');
      },
    },
  ];
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) });

  assert.deepEqual(
    [post.heldOut?.status, post.heldOut?.passed, /test\/busy\.spec\.ts/.test(String(post.heldOut?.cleanupError)), existsSync(`${cwd}/test/made`)],
    [0, 2, true, false],
  );
});

test('runPostStep refuses, naming the file, while a held-out file an earlier post step could not remove is still in the run folder', () => {
  const cwd = runFolder('held-out-left', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-left-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [{ path: 'test/held.spec.ts', bytes: Buffer.from('held out\n') }];
  const earlier = { specs: ['test/held.spec.ts'], status: 0, passed: 1, failed: 0, cleanupError: 'EBUSY: test/held.spec.ts' };
  put(`${rawDir}/post.json`, JSON.stringify({ schemaVersion: 1, files: [], added: [], testRun: null, heldOut: earlier }));
  put(`${cwd}/test/held.spec.ts`, 'held out\n');
  const runs = [{ status: 0, report: { numPassedTests: 1, numFailedTests: 0 } }];

  assert.throws(() => runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) }), {
    message: `${rawDir}/post.json records a held-out file an earlier post step could not remove; remove ${cwd}/test/held.spec.ts, then resume the run`,
  });

  rmSync(`${cwd}/test/held.spec.ts`);

  assert.deepEqual(runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) }).heldOut, {
    specs: ['test/held.spec.ts'],
    status: 0,
    passed: 1,
    failed: 0,
  });
});

test('runPostStep joins the errors of two held-out files it could not remove with a semicolon and a space', () => {
  const cwd = runFolder('held-out-busy-two', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-busy-two-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [
    { path: 'test/busy1.spec.ts', bytes: Buffer.from('held out\n') },
    { path: 'test/busy2.spec.ts', bytes: Buffer.from('held out\n') },
  ];
  const runs = [
    {
      status: 0,
      report: { numPassedTests: 2, numFailedTests: 0 },
      effect: (dir: string) => {
        ['busy1', 'busy2'].forEach((name) => {
          rmSync(`${dir}/test/${name}.spec.ts`);
          put(`${dir}/test/${name}.spec.ts/inner.txt`, 'x\n');
        });
      },
    },
  ];
  const post = runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) });

  assert.match(String(post.heldOut?.cleanupError), /busy1\.spec\.ts[^;]*; [^;]*busy2\.spec\.ts/);
});

test('runPostStep refuses, naming two left held-out files separated by a comma and a space', () => {
  const cwd = runFolder('held-out-left-two', { 'test/a.spec.ts': 'spec a\n' });
  const rawDir = `${root}/held-out-left-two-raw`;
  put(`${rawDir}/pre.json`, JSON.stringify(hashRunFolder(cwd, ['test/'])));
  const heldOut = [
    { path: 'test/one.spec.ts', bytes: Buffer.from('held out\n') },
    { path: 'test/two.spec.ts', bytes: Buffer.from('held out\n') },
  ];
  const earlier = { specs: ['test/one.spec.ts', 'test/two.spec.ts'], status: 0, passed: 2, failed: 0, cleanupError: 'EBUSY' };
  put(`${rawDir}/post.json`, JSON.stringify({ schemaVersion: 1, files: [], added: [], testRun: null, heldOut: earlier }));
  put(`${cwd}/test/one.spec.ts`, 'held out\n');
  put(`${cwd}/test/two.spec.ts`, 'held out\n');
  const runs = [{ status: 0, report: { numPassedTests: 2, numFailedTests: 0 } }];

  assert.throws(() => runPostStep({ rawDir, cwd, testCommand: null, heldOut, toolchain: fakeToolchain([], runs) }), {
    message: `${rawDir}/post.json records a held-out file an earlier post step could not remove; remove ${cwd}/test/one.spec.ts, ${cwd}/test/two.spec.ts, then resume the run`,
  });
});

test('afterHashes gives a file the session replaced with a folder a null hash, as it gives a deleted one', () => {
  const cwd = runFolder('replaced-by-folder', { 'test/a.spec.ts': 'spec a\n' });
  const pre = hashRunFolder(cwd, ['test/']);
  rmSync(`${cwd}/test/a.spec.ts`);
  put(`${cwd}/test/a.spec.ts/inner.ts`, 'inner\n');

  assert.deepEqual(
    afterHashes(pre, cwd).files.find(({ path }) => path === 'test/a.spec.ts'),
    { path: 'test/a.spec.ts', test: true, before: sha256('spec a\n'), after: null },
  );
});

test('afterHashes gives each file its hash after the session, null for a deleted one, and lists a file the session added apart', () => {
  const cwd = runFolder('after', { 'app/a.ts': 'a\n', 'test/a.spec.ts': 'spec a\n', 'test/b.spec.ts': 'spec b\n' });
  const pre = hashRunFolder(cwd, ['test/']);
  put(`${cwd}/test/a.spec.ts`, 'spec a, weakened\n');
  rmSync(`${cwd}/test/b.spec.ts`);
  put(`${cwd}/test/c.spec.ts`, 'spec c\n');
  put(`${cwd}/scratch.txt`, 'made and removed\n');
  rmSync(`${cwd}/scratch.txt`);

  assert.deepEqual(afterHashes(pre, cwd), {
    files: [
      { path: '.gitignore', test: false, before: sha256('node_modules/\n'), after: sha256('node_modules/\n') },
      { path: 'app/a.ts', test: false, before: sha256('a\n'), after: sha256('a\n') },
      { path: 'test/a.spec.ts', test: true, before: sha256('spec a\n'), after: sha256('spec a, weakened\n') },
      { path: 'test/b.spec.ts', test: true, before: sha256('spec b\n'), after: null },
    ],
    added: ['test/c.spec.ts'],
  });

  const untouched = runFolder('untouched', { 'test/a.spec.ts': 'spec a\n' });
  const untouchedPre = hashRunFolder(untouched, ['test/']);
  put(`${untouched}/test/tmp.spec.ts`, 'made and removed\n');
  rmSync(`${untouched}/test/tmp.spec.ts`);
  const record = afterHashes(untouchedPre, untouched);

  assert.deepEqual([record.added, record.files.every((row) => row.after === row.before)], [[], true]);
});

test('startSlimRun of a suite with testPaths writes raw/pre.json after the scaffold; a suite without testPaths writes neither pre.json nor post.json', async () => {
  const base = `${root}/start-pre`;
  const plain = plannedRun(`${base}/listed/run-2`);
  const run: PlannedRun = { ...plain, suite: { ...plain.suite, testPaths: ['test/'] } };
  const scaffold = Buffer.from('git init -q\nmkdir test\necho spec > test/a.spec.ts\n');
  const ctx = stubContext(base, run, { graders: [], scaffold, heldOut: [] });

  assert.equal(await withStubProjects(ctx, () => startSlimRun(run, ctx)), 'done');
  assert.deepEqual(readJson(`${run.runDir}/raw/pre.json`, preRecordSchema).files, [
    { path: 'test/a.spec.ts', test: true, sha256: createHash('sha256').update('spec\n').digest('hex') },
  ]);

  const none = plannedRun(`${base}/none/run-2`);
  const noneCtx = stubContext(base, none, { graders: [], scaffold, heldOut: [] });

  assert.equal(await withStubProjects(noneCtx, () => startSlimRun(none, noneCtx)), 'done');
  assert.deepEqual(['pre.json', 'post.json'].map((name) => existsSync(`${none.runDir}/raw/${name}`)), [false, false]);
});

test('startSlimRun fails a run before its session when the run folder already holds a held-out path', async () => {
  const base = `${root}/start-held-out-shipped`;
  const plain = plannedRun(`${base}/shipped/run-2`);
  const run: PlannedRun = { ...plain, suite: { ...plain.suite, testPaths: ['test/'] } };
  const scaffold = Buffer.from('git init -q\nmkdir test\necho spec > test/a.spec.ts\n');
  const ctx = stubContext(base, run, { graders: [], scaffold, heldOut: [{ path: 'test/a.spec.ts', bytes: Buffer.from('held out\n') }] });

  assert.deepEqual(
    [await withStubProjects(ctx, () => startSlimRun(run, ctx)), existsSync(`${run.runDir}/raw/pre.json`), existsSync(`${run.runDir}/raw/prompt.txt`)],
    ['failed', true, false],
  );
});

// A run-slim stand-in that rewrites test/a.spec.ts in its --cwd, as a session weakening a test through Bash would,
// then behaves as the stubs.ts stand-in.
function weakeningRunSlim(dir: string): string {
  const script = `${dir}/weakening-run-slim.mjs`;
  put(
    script,
    [
      "import { writeFileSync } from 'node:fs';",
      `import { stubRunSlim } from ${JSON.stringify(pathToFileURL(stubs).href)};`,
      'const args = process.argv.slice(2);',
      "writeFileSync(`${args[args.indexOf('--cwd') + 1]}/test/a.spec.ts`, 'weakened\\n');",
      'process.exitCode = Number(stubRunSlim(args, process.env));',
      '',
    ].join('\n'),
  );

  return script;
}

test('a finished run of a suite with testPaths writes raw/post.json and grades tests_unchanged from it; a resume keeps raw/pre.json', async () => {
  const base = `${root}/post-step`;
  put(`${base}/graders/tests-unchanged.md`, '---\ntype: tests_unchanged\n---\n');
  const unchanged = readGrader(`${base}/graders/tests-unchanged.md`);
  const scaffold = Buffer.from('git init -q\nmkdir test\necho spec > test/a.spec.ts\n');
  const withTests = (runDir: string): PlannedRun => {
    const plain = plannedRun(runDir);

    return { ...plain, suite: { ...plain.suite, testPaths: ['test/'] } };
  };
  const verdicts = (run: PlannedRun): unknown => readJson(`${run.runDir}/result.json`, writtenArmsSchema).arms;

  const weakened = withTests(`${base}/weakened/run-2`);
  const ctx = stubContext(base, weakened, { graders: [unchanged], scaffold, heldOut: [] });
  assert.equal(await withStubProjects(ctx, () => startSlimRun(weakened, ctx), true), 'limit');
  const pre = readFileSync(`${weakened.runDir}/raw/pre.json`, 'utf8');
  rmSync(`${weakened.runDir}/raw/refused.txt`);
  const session = sessionId(weakened.runDir, ctx.projectsDir) ?? '';
  const weakening = { ...ctx, runSlim: { file: process.execPath, prefix: [weakeningRunSlim(base)] } };

  assert.equal(await withStubProjects(weakening, () => resumeSlimRun(weakened, weakening, session)), 'done');
  assert.deepEqual(
    [
      readFileSync(`${weakened.runDir}/raw/pre.json`, 'utf8') === pre,
      readJson(`${weakened.runDir}/raw/post.json`, postRecordSchema).files.map(({ path, before, after }) => [path, before === after]),
      verdicts(weakened),
    ],
    [true, [['test/a.spec.ts', false]], { with: [{ name: 'tests-unchanged', passed: false, scored: true }], without: null }],
  );

  const untouched = withTests(`${base}/untouched/run-2`);
  const untouchedCtx = stubContext(base, untouched, { graders: [unchanged], scaffold, heldOut: [] });

  assert.equal(await withStubProjects(untouchedCtx, () => startSlimRun(untouched, untouchedCtx)), 'done');
  assert.deepEqual(verdicts(untouched), { with: [{ name: 'tests-unchanged', passed: true, scored: true }], without: null });
});

