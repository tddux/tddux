# Plan 30-03 cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | the allowed edges are the three forward steps of the loop and the two hand-backs from tddux-tpp | red: # fail 1 / Expected values to be strictly deep-equal: (actual []) | green: 3 (constant -> constant+) | refactor: Substitute Algorithm (forward rows read their targets from the forward edges), then Remove Dead Code (the single-target record and its pin)
2 | handBacksIn reads both phrase shapes across a line wrap and in any case, in order | red: # fail 1 / handBacksIn over 59 chars is not implemented | green: 12 (expression -> function) | refactor: Extract Function (slugsIn, shared by both phrase readers)
3 | the hand-back floor holds the hand-backs each skill carries today | red: # fail 1 / Expected values to be strictly deep-equal: (actual tddux-tpp 0) | green: 3 (constant -> constant+) | refactor: none
4 | the real tree passes: tddux-tpp hands back to tddux-red | red: # fail 1 / handBacks over 13 cases is not implemented | green: 4 (constant -> scalar) | refactor: none
5 | the rule families pass on the real tree with 219 rows, the header first | red: # fail 1 / Expected values to be strictly deep-equal: (actual 216) | green: 5 (statement -> statements), runGate joins the hand-back rows | refactor: none (header comments of handoffs.ts and check-rgr-routing.ts name the hand-back rule)
test-after | a forward handoff to a hand-back-only target fails the forward row | the forward rows read forward edges only, so tddux-tpp handing forward to tddux-red fails with "expected only tddux-refactor"
6 | a hand-back to a forward-only target fails the hand-back row | red: # fail 1 / Expected values to be strictly equal: (actual the PASS row "hands back to [tddux-tpp]") | green: 6 (unconditional -> if) | refactor: none
7 | a hand-back outside the allowed edges fails with the label, even beside an allowed one | red: # fail 1 / Expected values to be strictly equal: (actual "; allowed none") | green: 6 (unconditional -> if) | refactor: none
8 | a skill that loses the hand-back it carries today fails below its floor | red: # fail 1 / Expected values to be strictly equal: (actual the PASS row "hands back to []") | green: 6 (unconditional -> if) | refactor: Extract Function (handBackDetail)
9 | a skill whose hand-back floor is 0 passes with no hand-back | red: # fail 1 / Expected values to be strictly deep-equal: (actual "hands back to []" on the floor-0 rows) | green: 6 (unconditional -> if) | refactor: Substitute Algorithm (both kinds' rows test a slug with includes over the target list), after the two pins below; the test pins the header line and the trailing blank line whole
test-after | a hand-back slug in capitals is read lowercased and passes | "Hand back to TDDUX-RED" reads as tddux-red and passes the tddux-tpp row
test-after | hand-back wordings outside the phrase shape are not read | "hands back an impasse" and "hands the hard test back to" yield no slug
