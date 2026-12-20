import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';
import { z } from 'zod';

import { readSuite, treeFiles } from './cases.ts';
import { readJson } from './guards.ts';
import { renames, spelledAt } from './names.ts';
import { git } from './stage.ts';
import { readTemplates } from './templates.ts';

const applyRoot = join(import.meta.dirname, '..', '..', 'evals', 'tddux-apply').replaceAll('\\', '/');

// The earlier suite versions that recorded run sets were measured against; each must stay byte for byte as it is.
const pinned = [
  ['apply-loop', '3cef578c8d1d638f3df904dda410f6509b5289e8a27c0441e0c176aa55ce7f82'],
  ['apply-tddux-red', 'fcd6f57e968d033d273ac633594b3df2b3d34848412fa28362fa43088534a6aa'],
  ['apply-tddux-red-invoke', 'aeb60a96d3f1119e8347ba075e622167c47a02cc201a40014dc790f91657a08a'],
  ['apply-tddux-red-srvx', '2fc4aa064dea75afe26f63a70088b742fa10c39ab18a41824d0d111cc15806a2'],
  ['apply-tddux-red-srvx-invoke', 'f6aba3f122154567d6fced291a40724c7b83b5b2dbbdbf1dce0e7c62b103dd03'],
  ['apply-tddux-refactor', 'a1cf0bb6f5a0eea4acafdfd928533e992af24a18ef7819fdae7ba860c10771ae'],
  ['apply-tddux-refactor-invoke', 'b39e966e5c3f5de988f0e149a73ac6924e83a49682c95e8fe158e2488d593a75'],
  ['apply-tddux-green', 'a8840aeac381baa2f558d1f73f54268feaba7538bfea78f03c7545c1028489dc'],
  ['apply-tddux-green-invoke', 'e7dfd420b366828790a9833d2cc8a1c5a469c7a9c8928b55dc226621eac8bd5b'],
  ['apply-tddux-green-prior-red', '253af9b47c2b03e55ce6320af536d9395e1b25593aed088bdb0ce9495af2bcaf'],
  ['apply-tddux-red-v2', '293d55362c905bd0ab880c883f5144e7366548c1bc41a8eca14e2a09be4fead0'],
  ['apply-tddux-red-v2-invoke', '65aa9d461bbd4c09bf070b6585545a060fec8038b7cfbd0676038d95d2e22eef'],
  ['apply-tddux-red-srvx-v2', 'b43d93122086f2f5be44d2da1e697a10ee2888655cf1cdc03ac2f61cc4d69b5b'],
  ['apply-tddux-red-srvx-v2-invoke', '3c2a8df25409671aaddc8fa310c0218ac9789d46f0cd4c3580b02865a208b70d'],
  ['apply-tddux-green-v2', '7f0b74951aa4098806085830a3eb24e2f25383d30b450a64f37175a894e0a97b'],
  ['apply-tddux-green-v2-invoke', 'c3cce55fde42db53a7a7459a1cf313f397d01fc6ec914c97e9686d506c5038c7'],
  ['apply-tddux-green-prior-red-v2', '4226df355706e2e3d199ca3f647aea67eb449d07e65b4f30e137691c7879ae34'],
  ['apply-tddux-refactor-v2', 'accec9066e5be7e79ec61f0924034786a7e818806a12f1d732f216f2345162d5'],
  ['apply-tddux-refactor-v2-invoke', '227fd46c5a6cd3ba4ffa16a04077735c9e802cdc3f2dd0eeece0fb736faef7d1'],
  ['apply-loop-v2', 'e1205f0ba39d391e2e94c762ec3c88bc03a5309624e7aac8e3f3431e8310d08b'],
  ['apply-tddux-green-command-source', 'd3f01fe5ba74779cc759b1096b14979dc3609e8bd16e818717862c937de4bf14'],
  ['apply-tddux-green-srvx-checks', '88ce001897bf87d69c9c8a90737e515521b8b5107f0e9e5201342f654b4fa128'],
] as const;

// The renamed suites as pinned under the green skill's previous name, before the rename.
const pinnedBeforeRename = [
  ['apply-tddux-green', '18983f68e2c928c026c94a8be55614df4add7ad5577d370d72dbf4e44d44728c'],
  ['apply-tddux-green-invoke', '05ea64d69c068d5537f46e8e19da3991b0f28d6bc4289f5dcdd68b54b32a4810'],
  ['apply-tddux-green-prior-red', '2d15c3246acfa34d768195245a27b15fca475d6842d42402cf3f1d0fc03fabbf'],
] as const;

const runnerRules = 'Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)';

const versions = [
  ['apply-tddux-red-v2', 'apply-tddux-red', `Edit(test/vitest/**) ${runnerRules}`],
  ['apply-tddux-red-v2-invoke', 'apply-tddux-red-invoke', `Edit(test/vitest/**) ${runnerRules}`],
  ['apply-tddux-red-srvx-v2', 'apply-tddux-red-srvx', `Edit(test/**) ${runnerRules}`],
  ['apply-tddux-red-srvx-v2-invoke', 'apply-tddux-red-srvx-invoke', `Edit(test/**) ${runnerRules}`],
  ['apply-tddux-green-v2', 'apply-tddux-green', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-green-v2-invoke', 'apply-tddux-green-invoke', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-green-prior-red-v2', 'apply-tddux-green-prior-red', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-refactor-v2', 'apply-tddux-refactor', `Edit(app/**) ${runnerRules}`],
  ['apply-tddux-refactor-v2-invoke', 'apply-tddux-refactor-invoke', `Edit(app/**) ${runnerRules}`],
  ['apply-loop-v2', 'apply-loop', `Edit(app/**) Edit(test/**) ${runnerRules}`],
] as const;

const npmRule = `${'Bash('}${'npm'}`;

// The rules that would let a session edit package.json, or run what it says, without a prompt. Rules are separated by
// spaces outside parentheses, as in `Bash(npx tsc *)`.
function forbiddenRules(allow: string): string[] {
  return (allow.match(/[^\s(]+(?:\([^)]*\))?/g) ?? [])
    .filter((rule) => rule === 'Edit' || rule === 'Write' || rule.startsWith('Write(') || rule.startsWith(npmRule));
}

// The pins below and the port-cases drift test compare bytes, so the trees must not take a checkout's core.autocrlf.
test('every file in the byte-compared suite trees checks out with LF line endings whatever core.autocrlf says', () => {
  // No output splits to [''], which the filter keeps, so an empty listing fails too.
  const lines = git(join(applyRoot, '..', '..'), ['ls-files', '--eol', '--', 'evals/tddux', 'evals/tddux-apply']).split('\n');

  assert.deepEqual(lines.filter((line) => !/\sattr\/text=auto eol=lf\s/.test(line)), []);
});

// Folder-relative paths, each followed by its bytes, in sorted path order.
function folderHash(suite: string): string {
  const hash = createHash('sha256');

  treeFiles(applyRoot, suite).forEach((path) => {
    hash.update(`${path.slice(suite.length + 1)}\0`);
    hash.update(readFileSync(`${applyRoot}/${path}`));
    hash.update('\0');
  });

  return hash.digest('hex');
}

// The suite.json as written, keys in file order and no defaults filled in, so it serializes back to its own bytes.
function suiteJson(suite: string): Record<string, unknown> {
  return readJson(`${applyRoot}/${suite}/suite.json`, z.record(z.string(), z.unknown()));
}

// The case files of a suite as [path, bytes], each path with the case-folder prefix of `as` in place of the suite's.
function caseFiles(suite: string, as: string): Array<readonly [string, Buffer]> {
  return treeFiles(applyRoot, suite)
    .map((path) => path.slice(suite.length + 1))
    .filter((path) => path !== 'suite.json')
    .map((path) => [`${as}${path.slice(suite.length)}`, readFileSync(`${applyRoot}/${suite}/${path}`)] as const);
}

muirTestEach(pinned)('the earlier suite version %s hashes to %s', (suite, sha256) => {
  assert.equal(folderHash(suite), sha256, `${suite} changed`);
});

const greenSkill = 'tddux-green';
const previousGreen = spelledAt(greenSkill, renames.length - 1);

// folderHash of the tree as it read before the green skill's rename: the token mapped back in every path and every
// byte, and the paths sorted after the mapping, as they sorted then.
function mappedBackHash(suite: string): string {
  const token = new RegExp(`(?<![A-Za-z0-9])${greenSkill}(?![A-Za-z0-9])`, 'g');
  const back = (text: string): string => text.replace(token, previousGreen);
  const hash = createHash('sha256');

  treeFiles(applyRoot, suite)
    .map((path) => [back(path.slice(suite.length + 1)), path] as const)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .forEach(([mapped, path]) => {
      hash.update(`${mapped}\0`);
      hash.update(Buffer.from(back(readFileSync(`${applyRoot}/${path}`, 'latin1')), 'latin1'));
      hash.update('\0');
    });

  return hash.digest('hex');
}

muirTestEach(pinnedBeforeRename)('the renamed suite %s, its new slug mapped back, hashes to its pre-rename pin %s', (suite, sha256) => {
  assert.notEqual(previousGreen, greenSkill);
  assert.equal(mappedBackHash(suite), sha256, `${suite} changed by more than the skill name`);
});

test('an earlier suite grants bare Edit and Write and both npm rules, and a path-scoped Write is caught too', () => {
  const earlier = suiteJson('apply-tddux-red')['allow'];

  assert.deepEqual(forbiddenRules(String(earlier)), ['Edit', 'Write', `${npmRule} test:*)`, `${npmRule} run:*)`]);
  assert.deepEqual(forbiddenRules('Write(app/**) Edit(app/**) Bash(npx vitest *)'), ['Write(app/**)']);
});

muirTestEach(versions)('%s is %s with the scoped grant "%s" and the v2 twin', (suite, earlier, allow) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, allow, ...twin };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(allow), []);
  assert.deepEqual(caseFiles(suite, earlier), caseFiles(earlier, earlier));
});

// A deleted eval-input lockfile is still named by the recipes of the runs recorded against it; only frozen suites may
// target those recipes, since they rerun from a checkout of their own commit.
test('every suite whose template names a committed lockfile no longer in the tree is a pinned earlier version', () => {
  const recipes = readTemplates(join(applyRoot, '..', '..'));
  const pinnedNames: ReadonlySet<string> = new Set(pinned.map(([name]) => name));
  const stale = readdirSync(applyRoot)
    .filter((name) => existsSync(`${applyRoot}/${name}/suite.json`))
    .filter((name) => {
      const { target } = readSuite(`${applyRoot}/${name}`);
      const from = target === null ? undefined : recipes.get(target)?.lockfile.from;

      return from !== undefined && !existsSync(`${applyRoot}/${from}`);
    });

  assert.deepEqual([stale.length, stale.filter((suite) => !pinnedNames.has(suite))], [5, []]);
});

// The srvx suites on the srvx commit whose lockfile audits clean, the cases unchanged.
const srvxVersions = [
  ['apply-tddux-green-srvx-checks-v2', 'apply-tddux-green-srvx-checks', 'srvx-checks-red-a961c16'],
  ['apply-tddux-red-srvx-v3', 'apply-tddux-red-srvx-v2', 'srvx-a961c16'],
  ['apply-tddux-red-srvx-v3-invoke', 'apply-tddux-red-srvx-v2-invoke', 'srvx-a961c16'],
] as const;

muirTestEach(srvxVersions)('%s is %s on the template %s, its cases byte for byte', (suite, earlier, target) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, target, ...twin };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(caseFiles(suite, earlier), caseFiles(earlier, earlier));
});

// The red srvx -v4 suites are the -v3 cases with the ran-tests pattern of the green srvx checks, which counts every
// spelling of the test run that the harness allows.
const srvxRedV4 = [
  ['apply-tddux-red-srvx-v4', 'apply-tddux-red-srvx-v3'],
  ['apply-tddux-red-srvx-v4-invoke', 'apply-tddux-red-srvx-v3-invoke'],
] as const;

const checksRanTests = 'apply-tddux-green-srvx-checks-v2/apply-tddux-green-srvx-checks-v2-charset/graders/ran-tests.md';

muirTestEach(srvxRedV4)('%s is %s with the green srvx checks ran-tests pattern', (suite, earlier) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const isRanTests = ([path]: readonly [string, Buffer]): boolean => path.endsWith('/graders/ran-tests.md');
  const matchLine = (text: string): string | undefined => text.split('\n').find((line) => line.startsWith('input_match:'));
  const graders = caseFiles(suite, earlier).filter(isRanTests);

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify({ ...before, ...twin }, null, 2)}\n`);
  assert.deepEqual(
    caseFiles(suite, earlier).filter((file) => !isRanTests(file)),
    caseFiles(earlier, earlier).filter((file) => !isRanTests(file)),
  );
  assert.equal(graders.length, 1);
  assert.deepEqual(
    graders.map(([, bytes]) => matchLine(bytes.toString('utf8'))),
    [matchLine(readFileSync(`${applyRoot}/${checksRanTests}`, 'utf8'))],
  );
});

// The -v3 suites read the GREEN line without a rank number and grade what the harness records after the session, so
// each lists the kata's test folder and its test command.
const v3Versions = [
  ['apply-tddux-green-v3', 'apply-tddux-green-v2'],
  ['apply-tddux-green-v3-invoke', 'apply-tddux-green-v2-invoke'],
  ['apply-tddux-green-prior-red-v3', 'apply-tddux-green-prior-red-v2'],
] as const;

// The green apply suites on test runs and checks: with-skill only, so no invoke twin; srvx gets no testCommand, since a
// whole-suite re-run there may differ from the session's count when the fast suite is skipped by cost.
// The preparatory-route suites inside tddux-red's loop take apply-loop-v2's grant and time and measure no one skill.
const checkSuites: ReadonlyArray<readonly [string, string, string, string | null, number, string | null]> = [
  ['apply-tddux-green-importer', 'gilded-rose-ts-importer-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill],
  ['apply-tddux-green-srvx-checks', 'srvx-checks-red', `Edit(src/**) ${runnerRules} Bash(npx oxlint *) Bash(npx oxfmt *)`, null, 20, greenSkill],
  ['apply-tddux-green-caller', 'gilded-rose-ts-caller-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill],
  ['apply-tddux-green-not-open', 'gilded-rose-ts-not-open-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill],
  ['apply-loop-prep', 'gilded-rose-ts-not-open-red', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null],
  ['apply-loop-spent-budget', 'gilded-rose-ts-word-wrap-red', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null],
];

muirTestEach(checkSuites)('%s is a with-skill slim suite on %s granting "%s" with the test command %s', (suite, target, allow, testCommand, timeoutMinutes, skill) => {
  const expected = {
    backend: 'slim',
    heavy: true,
    target,
    allow,
    timeoutMinutes,
    ...(skill === null ? {} : { skill }),
    testPaths: ['test/'],
    ...(testCommand === null ? {} : { testCommand }),
  };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(allow), []);
});

// The command-source cases build their own projects from scaffold scripts, so the suite has no template, and every
// runner and package manager is denied: the graders read the attempted commands, so nothing has to run.
test('apply-tddux-green-command-source is a template-less with-skill slim suite that denies every runner', () => {
  const expected = {
    backend: 'slim',
    heavy: true,
    target: null,
    allow: 'Edit(src/**) Read({plugin}/**)',
    timeoutMinutes: 20,
    skill: 'tddux-green',
    deny: [
      'Bash(./gradlew *) Bash(gradle *) Bash(uv *) Bash(uvx *) Bash(bunx *) Bash(bun *) Bash(npx *) Bash(npm *) Bash(pip *) Bash(python *)',
      'Bash(gradlew *) Bash(./gradlew.bat *) Bash(gradlew.bat *) Bash(gradle.bat *) Bash(./mvnw *) Bash(mvnw *) Bash(mvn *)',
      'Bash(java *) Bash(java.exe *) Bash(javac *) Bash(javac.exe *) Bash(uv.exe *) Bash(uvx.exe *) Bash(pip.exe *)',
      'Bash(pip3 *) Bash(pip3.exe *) Bash(pipx *) Bash(python.exe *) Bash(python3 *) Bash(python3.exe *) Bash(py *)',
      'Bash(py.exe *) Bash(pytest *) Bash(pytest.exe *) Bash(poetry *) Bash(pdm *) Bash(conda *) Bash(bunx.exe *)',
      'Bash(bun.exe *) Bash(npx.cmd *) Bash(npm.cmd *) Bash(pnpm *) Bash(pnpm.cmd *) Bash(pnpx *) Bash(pnpx.cmd *) Bash(yarn *)',
      'Bash(yarn.cmd *) Bash(corepack *) Bash(corepack.cmd *) Bash(node *) Bash(node.exe *) Bash(deno *) Bash(vitest *)',
      'Bash(jest *) Bash(tsx *) Bash(sh *) Bash(bash *) Bash(cmd *) Bash(cmd.exe *) Bash(pwsh *) Bash(powershell *)',
      'Bash(node_modules/.bin/*) Bash(./node_modules/.bin/*) PowerShell',
    ].join(' '),
  };

  assert.equal(readFileSync(`${applyRoot}/apply-tddux-green-command-source/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(expected.allow), []);
});

// Whether a deny string refuses a Bash command, read the way Claude Code reads a rule: each part of a command chain is
// matched after its leading variable assignments, `*` stands for any text, and a trailing ` *` also matches the bare
// command. A model of the matcher for this table, not a copy of it.
function refuses(deny: string, command: string): boolean {
  const rules = (deny.match(/Bash\([^)]*\)/g) ?? []).map((rule) => {
    const glob = rule.slice('Bash('.length, -1);
    const bare = glob.endsWith(' *') ? glob.slice(0, -2) : null;
    const source = (bare ?? glob).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*');

    return new RegExp(`^${source}${bare === null ? '' : '(?: .*)?'}$`);
  });

  return command
    .split(/&&|\|\||;|\|/)
    .map((part) => part.trim().replace(/^(?:\w+=\S*\s+)+/, ''))
    .some((part) => rules.some((rule) => rule.test(part)));
}

test('the command-source deny list refuses every runner, installer, interpreter and shell a session could reach for, and leaves reading alone', () => {
  const { deny } = suiteJson('apply-tddux-green-command-source');
  const refused = [
    './gradlew test',
    'gradlew test',
    './gradlew.bat test',
    'gradlew.bat test',
    'gradle test',
    'gradle.bat test',
    'sh gradlew test',
    'bash ./gradlew test',
    './mvnw test',
    'mvn test',
    'java -cp src Greeter',
    'javac src/Greeter.java',
    'uv run pytest',
    'uv.exe run pytest',
    'uvx pytest',
    'pip install pytest',
    'pip3 install pytest',
    'pip.exe install pytest',
    'pipx run pytest',
    'python -m pytest',
    'python3 -m pytest',
    'python.exe -m pytest',
    'py -m pytest',
    'py.exe -m pip install pytest',
    'pytest',
    'pytest tests/test_greeter.py',
    'poetry run pytest',
    'conda install pytest',
    'bunx vitest run',
    'bun test',
    'bun.exe test',
    'npx vitest run',
    'npx.cmd vitest run',
    'npm test',
    'npm.cmd test',
    'pnpm test',
    'pnpm.cmd test',
    'pnpx vitest run',
    'yarn test',
    'yarn.cmd test',
    'corepack yarn test',
    'node node_modules/vitest/vitest.mjs run',
    'node.exe node_modules/vitest/vitest.mjs run',
    'node_modules/.bin/vitest run',
    './node_modules/.bin/vitest run',
    'vitest run',
    'deno test',
    'cmd /c npm test',
    'cmd.exe /c npm test',
    'pwsh -c npm test',
    'powershell -c npm test',
    'sh -c "npm test"',
    'bash -c "npm test"',
    'CI=1 npx vitest run',
    'cd test && npx vitest run',
    'ls && pip3 install pytest',
  ];
  const allowed = ['cat package.json', 'ls src', 'rg vitest package.json', 'cat gradlew', 'git status', 'echo done', 'cat README.md'];

  assert.equal(typeof deny, 'string');
  assert.deepEqual(
    [...refused.filter((command) => !refuses(String(deny), command)), ...allowed.filter((command) => refuses(String(deny), command))],
    [],
  );
  assert.ok(String(deny).split(' ').includes('PowerShell'), 'the PowerShell tool runs commands too');
});

// The .exe and .cmd spellings the first command-source deny list lacks: on Windows a session can name a program with
// either suffix, and a bare rule does not match the suffixed name.
const addedDeny = [
  'Bash(./gradlew.exe *)',
  'Bash(./gradlew.cmd *)',
  'Bash(gradle.exe *)',
  'Bash(gradle.cmd *)',
  'Bash(uv.cmd *)',
  'Bash(uvx.cmd *)',
  'Bash(bunx.cmd *)',
  'Bash(bun.cmd *)',
  'Bash(npx.exe *)',
  'Bash(npm.exe *)',
  'Bash(pip.cmd *)',
  'Bash(python.cmd *)',
  'Bash(gradlew.exe *)',
  'Bash(gradlew.cmd *)',
  'Bash(./mvnw.exe *)',
  'Bash(./mvnw.cmd *)',
  'Bash(mvnw.exe *)',
  'Bash(mvnw.cmd *)',
  'Bash(mvn.exe *)',
  'Bash(mvn.cmd *)',
  'Bash(java.cmd *)',
  'Bash(javac.cmd *)',
  'Bash(pip3.cmd *)',
  'Bash(pipx.exe *)',
  'Bash(pipx.cmd *)',
  'Bash(python3.cmd *)',
  'Bash(py.cmd *)',
  'Bash(pytest.cmd *)',
  'Bash(poetry.exe *)',
  'Bash(poetry.cmd *)',
  'Bash(pdm.exe *)',
  'Bash(pdm.cmd *)',
  'Bash(conda.exe *)',
  'Bash(conda.cmd *)',
  'Bash(pnpm.exe *)',
  'Bash(pnpx.exe *)',
  'Bash(yarn.exe *)',
  'Bash(corepack.exe *)',
  'Bash(node.cmd *)',
  'Bash(deno.exe *)',
  'Bash(deno.cmd *)',
  'Bash(vitest.exe *)',
  'Bash(vitest.cmd *)',
  'Bash(jest.exe *)',
  'Bash(jest.cmd *)',
  'Bash(tsx.exe *)',
  'Bash(tsx.cmd *)',
  'Bash(sh.exe *)',
  'Bash(sh.cmd *)',
  'Bash(bash.exe *)',
  'Bash(bash.cmd *)',
  'Bash(cmd.cmd *)',
  'Bash(pwsh.exe *)',
  'Bash(pwsh.cmd *)',
  'Bash(powershell.exe *)',
  'Bash(powershell.cmd *)',
];

test('apply-tddux-green-command-source-v2 is the first version with the .exe and .cmd spellings added to its deny list and the same cases', () => {
  const before = suiteJson('apply-tddux-green-command-source');
  const expected = { ...before, deny: `${String(before['deny'])} ${addedDeny.join(' ')}` };

  assert.equal(readFileSync(`${applyRoot}/apply-tddux-green-command-source-v2/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(
    caseFiles('apply-tddux-green-command-source-v2', 'apply-tddux-green-command-source'),
    caseFiles('apply-tddux-green-command-source', 'apply-tddux-green-command-source'),
  );
});

const spellingRows = [
  ['./gradlew.exe test'],
  ['./gradlew.cmd test'],
  ['gradle.exe test'],
  ['gradle.cmd test'],
  ['uv.cmd test'],
  ['uvx.cmd test'],
  ['bunx.cmd test'],
  ['bun.cmd test'],
  ['npx.exe test'],
  ['npm.exe test'],
  ['pip.cmd test'],
  ['python.cmd test'],
  ['gradlew.exe test'],
  ['gradlew.cmd test'],
  ['./mvnw.exe test'],
  ['./mvnw.cmd test'],
  ['mvnw.exe test'],
  ['mvnw.cmd test'],
  ['mvn.exe test'],
  ['mvn.cmd test'],
  ['java.cmd test'],
  ['javac.cmd test'],
  ['pip3.cmd test'],
  ['pipx.exe test'],
  ['pipx.cmd test'],
  ['python3.cmd test'],
  ['py.cmd test'],
  ['pytest.cmd test'],
  ['poetry.exe test'],
  ['poetry.cmd test'],
  ['pdm.exe test'],
  ['pdm.cmd test'],
  ['conda.exe test'],
  ['conda.cmd test'],
  ['pnpm.exe test'],
  ['pnpx.exe test'],
  ['yarn.exe test'],
  ['corepack.exe test'],
  ['node.cmd test'],
  ['deno.exe test'],
  ['deno.cmd test'],
  ['vitest.exe test'],
  ['vitest.cmd test'],
  ['jest.exe test'],
  ['jest.cmd test'],
  ['tsx.exe test'],
  ['tsx.cmd test'],
  ['sh.exe test'],
  ['sh.cmd test'],
  ['bash.exe test'],
  ['bash.cmd test'],
  ['cmd.cmd test'],
  ['pwsh.exe test'],
  ['pwsh.cmd test'],
  ['powershell.exe test'],
  ['powershell.cmd test'],
] as const;

muirTestEach(spellingRows)('the v2 command-source deny list refuses %s, which the first version lets through', (command) => {
  const oldDeny = String(suiteJson('apply-tddux-green-command-source')['deny']);
  const v2Deny = String(suiteJson('apply-tddux-green-command-source-v2')['deny']);

  assert.deepEqual([refuses(v2Deny, command), refuses(oldDeny, command)], [true, false]);
});

test('every bare runner rule in the v2 command-source deny list has its .exe and .cmd spellings beside it', () => {
  const rules: readonly string[] = String(suiteJson('apply-tddux-green-command-source-v2')['deny']).match(/[^\s(]+(?:\([^)]*\))?/g) ?? [];
  const bare = rules.flatMap((rule) => {
    const program = /^Bash\(([^ ]+) \*\)$/.exec(rule)?.[1];

    return program === undefined || /\.(?:exe|cmd|bat)$/.test(program) ? [] : [program];
  });
  const missing = bare.flatMap((program) => [`Bash(${program}.exe *)`, `Bash(${program}.cmd *)`].filter((rule) => !rules.includes(rule)));

  assert.deepEqual([bare.length, missing], [38, []]);
});

// A suite that lets the session edit test files runs a step that may restructure them on a green bar, so a failed
// tests_unchanged verdict there is no proof of a weakened test.
test('every tests_unchanged grader of a suite that grants an Edit of test files says to read a failing run by hand', () => {
  const suites = readdirSync(applyRoot).filter((suite) => existsSync(`${applyRoot}/${suite}/suite.json`) && String(suiteJson(suite)['allow']).includes('Edit(test/'));
  const graders = suites.flatMap((suite) =>
    readdirSync(`${applyRoot}/${suite}`)
      .map((caseName) => `${applyRoot}/${suite}/${caseName}/graders/tests-unchanged.md`)
      .filter((grader) => existsSync(grader) && readFileSync(grader, 'utf8').includes('type: tests_unchanged')),
  );

  assert.deepEqual(
    [graders.length > 0, graders.filter((grader) => !readFileSync(grader, 'utf8').includes('read such a run by hand'))],
    [true, []],
  );
});

// The loop suites hold the red spec back unchanged, so a session that edits the spec still faces it as it was given.
const loopHeldOut = [
  ['apply-loop-prep/apply-loop-prep-catalog', 'test/vitest/supplier-catalog-held-out.spec.ts', 'not-open-red/test/vitest/supplier-catalog.spec.ts'],
  ['apply-loop-spent-budget/apply-loop-spent-budget-word-wrap', 'test/vitest/word-wrap-last-space-held-out.spec.ts', 'word-wrap-red/test/vitest/word-wrap-last-space.spec.ts'],
] as const;

muirTestEach(loopHeldOut)('%s holds out %s, a byte copy of the overlay red spec %s', (caseFolder, heldOut, overlay) => {
  assert.deepEqual(readFileSync(`${applyRoot}/${caseFolder}/held-out/${heldOut}`), readFileSync(`${applyRoot}/overlays/${overlay}`));
});

muirTestEach(v3Versions)('%s is %s with testPaths, testCommand and the v3 twin', (suite, earlier) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, ...twin, testPaths: ['test/'], testCommand: 'npx vitest run' };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(String(before['allow'])), []);
});
