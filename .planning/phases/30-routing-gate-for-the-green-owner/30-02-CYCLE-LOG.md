# Plan 30-02 cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | the command line prints each problem on its own line and exits 1 (expected output now ends with the doing-list finding for the folder that lost its SKILL.md) | red: # fail 1 / Expected values to be strictly deep-equal: (actual without 'doingSkills names tddux-tpp, which is not a step-skill folder') | green: 6 (unconditional -> if), after 5 (statement -> statements) broke 'a missing doing SKILL.md gives one problem instead of a crash' under a skill filter | refactor: none
test-after | a full run reports a step-skill folder that doingSkills lacks | an added folder with a SKILL.md is named as missing from the doing list
test-after | a full run reports a doingSkills entry whose folder was renamed | a renamed folder gives both the lacks finding and the not-a-folder finding
test-after | a run filtered to named skills does not compare the lists | an extra folder changes nothing when skills are named
test-after | the doing list compares with the folders in any order | folders recreated in reverse order give no doing-list finding
test-after | coachSkill is the one exemption the step-skill lists leave out | the exemption map's keys are exactly coachSkill (export added first to clear the import error)
2 | the checked-out public surface is clean on every axis, and the narrower set leaves out LICENSE and the manifests (now with the skill-trees PASS row after the scope-floor row) | red: # fail 1 / Expected values to be strictly deep-equal: (actual without the skill-trees row) | green: 3 (constant -> constant+) | refactor: none
3 | the checked-out tree holds at least the floor of files in each scan set (floor now 200/197) | red: # fail 1 / Expected values to be strictly deep-equal: (actual wide 199, verbatim 196) | green: 3 (constant -> constant+), the floor and the literal scan list with tddux-coach added | refactor: none
4 | missing anchors fail the scan floor; the plugin-wide reference was the only file in its scope-floor folder (now also the skill-trees row naming tddux-refactor, whose SKILL.md is gone) | red: # fail 1 / Expected values to be strictly deep-equal: (actual without the failing skill-trees row) | green: 12 (expression -> function), the row reads skillListFindings over skillFoldersIn; stageScript copies step-skills.ts beside is-main.ts | refactor: none
test-after | a copy with a skill folder the scan list lacks fails the skill-trees row | an added folder with a SKILL.md fails the row naming it
test-after | a copy with a renamed skill folder fails the skill-trees row naming both names | renaming tddux-coach fails the row with both findings and drops the counts below the floor
test-after | a folder without a SKILL.md does not join the skill-trees comparison | a notes folder holding only README.md keeps the row PASS
