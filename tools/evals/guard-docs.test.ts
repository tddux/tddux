// README.md tells users what the git-undo guard gets wrong, so each phrase of the guard's own lists must be in there.
// The guards' own tests run by glob, and a glob that matches no file passes, so each glob is checked here too.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { z } from 'zod';

const rows = z.array(z.object({ phrase: z.string().min(1) })).min(1);

// Parsed, since a static import would type-check the plugin's folder under this folder's module settings.
const { missRows, falseCatchRows } = z
  .object({ missRows: rows, falseCatchRows: rows })
  .parse(await import(new URL('../../plugins/tddux/hooks/known-misses.ts', import.meta.url).href));

const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const [, afterHeading = ''] = readme.split(/^## The git-undo guard$/m);
const [section = ''] = afterHeading.split(/^## /m);
// A phrase may run over the end of a line.
const text = section.replace(/\s+/g, ' ');

const { scripts } = z
  .object({ scripts: z.object({ 'check:guards': z.string() }) })
  .parse(JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8')));

['../../plugins/tddux/hooks/', '../../.claude/mods/oracle-firewall/hooks/'].forEach((folder) => {
  test(`check:guards runs the tests of ${folder}, and there are some`, () => {
    assert.ok(scripts['check:guards'].includes(`"${folder}*.test.ts"`));
    assert.ok(readdirSync(new URL(folder, import.meta.url)).some((file) => file.endsWith('.test.ts')));
  });
});

test("this repository's settings turn the read ban on", () => {
  const settings = z
    .object({
      extraKnownMarketplaces: z.object({ 'tddux-dev': z.object({ source: z.object({ path: z.string() }) }) }),
      enabledPlugins: z.object({ 'oracle-firewall@tddux-dev': z.literal(true) }),
    })
    .parse(JSON.parse(readFileSync(new URL('../../.claude/settings.json', import.meta.url), 'utf8')));
  const { path } = settings.extraKnownMarketplaces['tddux-dev'].source;
  const { plugins } = z
    .object({ plugins: z.array(z.object({ name: z.string(), source: z.string() })) })
    .parse(
      JSON.parse(readFileSync(new URL(`../../${path}/.claude-plugin/marketplace.json`, import.meta.url), 'utf8')),
    );
  const source = plugins.find(({ name }) => name === 'oracle-firewall')?.source;

  assert.ok(source);
  assert.ok(readdirSync(new URL(`../../${path}/${source}/hooks/`, import.meta.url)).includes('register.ts'));
});

test('README.md no longer says the plugin does not enforce the undo rule', () => {
  assert.doesNotMatch(readme.replace(/\s+/g, ' '), /not a guard the plugin enforces/);
});

test('the undo section of run-rules.md names every git subcommand the guard refuses, and no other', async () => {
  const { undoSubcommands } = z
    .object({ undoSubcommands: z.array(z.string()).min(1) })
    .parse(await import(new URL('../../plugins/tddux/hooks/git-undo-rules.ts', import.meta.url).href));
  const runRules = readFileSync(new URL('../../plugins/tddux/references/run-rules.md', import.meta.url), 'utf8');
  const [, afterUndoHeading = ''] = runRules.split(/^## Undoing an edit$/m);
  const [undoSection = ''] = afterUndoHeading.split(/^## /m);
  const named = new Set([...undoSection.matchAll(/\bgit\s+([a-z][a-z-]*)/g)].map(([, subcommand]) => subcommand));

  assert.deepEqual([...named].sort(), [...undoSubcommands].sort());
});

[
  { list: 'known miss', phrases: missRows },
  { list: 'known false catch', phrases: falseCatchRows },
].forEach(({ list, phrases }) => {
  test(`README.md names every ${list} of the git-undo guard`, () => {
    assert.deepEqual(
      phrases.map(({ phrase }) => phrase).filter((phrase) => !text.includes(phrase)),
      [],
    );
  });
});
