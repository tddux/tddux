# Plan 30-01 cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | the shipped tree has four skill folders, sorted | red: # fail 1 / skillFoldersIn(<root>) is not implemented | green: 2 (nil -> constant) | refactor: none
2 | the exemption map names tddux-coach once, with its reason | red: # fail 1 / Expected values to be strictly deep-equal: (actual []) | green: 3 (constant -> constant+) | refactor: none
3 | a list that matches the folders minus the exemptions has no finding | red: # fail 1 / skillListFindings(skillNames, 3, 4, 1) is not implemented | green: 1 ({} -> nil) | refactor: none
4 | a list entry with no folder is reported | red: # fail 1 / Expected values to be strictly deep-equal: (actual []) | green: 8 (array -> container) | refactor: none
5 | a step-skill folder the list lacks is reported | red: # fail 1 / Expected values to be strictly deep-equal: (actual []) | green: 5 (statement -> statements) | refactor: none
test-after | an exempt folder in the list is reported | an exempt name is outside the step-skill set, so a list holding it is reported
6 | a folder without a SKILL.md is not a step skill | red: # fail 1 / Expected values to be strictly deep-equal: (actual the four shipped names) | green: 12 (expression -> function) | refactor: none
test-after | the list and the folders compare as sets, in any order | reversed list and reversed folders give no finding
7 | the findings in each group come out sorted | red: # fail 1 / Expected values to be strictly deep-equal: (actual in input order) | green: 5 (statement -> statements) | refactor: Extract Function (absentFrom)
8 | an unreadable skills folder reads as no folders, so every list entry is reported | red: # fail 1 / ENOENT: no such file or directory, scandir '<tmp>/no-plugins/plugins/tddux/skills' | green: 6 (unconditional -> if) | refactor: none
9 | readContext reads the skill folders that hold a SKILL.md under the root it is given | red: # fail 1 / Expected values to be strictly deep-equal: (actual [undefined, undefined]) | green: 12 (expression -> function), the required field with every buildContext caller passing it | refactor: none
test-after | readContext on the real tree carries the four skill folders | the shipped tree reads as tddux-coach, tddux-red, tddux-refactor, tddux-tpp
10 | the real tree passes the skill list row | red: # fail 1 / skillList over 4 folders is not implemented | green: 3 (constant -> constant+) | refactor: none
11 | a skillNames entry with no folder fails the row naming the entry | red: # fail 1 / Expected values to be strictly deep-equal: (actual the PASS row) | green: 12 (expression -> function) | refactor: none
test-after | the passing row names the list and the exempt folders, under its header line | the header line, the PASS detail and the trailing blank line
test-after | a folder missing from skillNames fails the row naming the folder | the reverse direction reaches the row through skillListFindings
12 | the rule families pass on the real tree with 216 rows, the header first | red: # fail 1 / Expected values to be strictly deep-equal: (actual 215) | green: 5 (statement -> statements), runGate joins the skill-list rows | refactor: none
