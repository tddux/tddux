# Phase 30 mutation round fixes cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | M1: removing an "is (x)" reference never joins the text around it into a lettered reference ("(is (a)b)" routes to branch 1a's owner) | red: # fail 1 / Expected values to be strictly deep-equal: (actual { branchId: '1d', unread: 'b' }, expected { branchId: '1d', owner: 'tddux-red' }) | green: 4 (constant -> constant: the replacement string "" becomes " "), so the removal leaves "( b)", which holds no lettered reference | refactor: none (a one-line comment says why the replacement is a space)
test-after | M2: two edits to one file are undone last first, so the file is restored byte for byte (and no RESTORE line is printed) | survivor `restores.splice(0)` -> `restores.splice(-1)` at tools/evasions/run.ts:75. The test passed on the real code (# fail 0); with splice(-1) applied by hand it failed: # fail 1 / Expected values to be strictly deep-equal: (actual file 'x1.md new text\n', expected 'x1.md old text\n'); splice(0) restored and the run file's diff checked empty before the commit
