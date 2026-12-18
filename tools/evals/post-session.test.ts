import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { afterHashes, hashRunFolder } from './post-session.ts';
import { git } from './stage.ts';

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
