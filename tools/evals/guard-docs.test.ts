// README.md tells users what the git-undo guard gets wrong, so each phrase of the guard's own lists must be in there.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
