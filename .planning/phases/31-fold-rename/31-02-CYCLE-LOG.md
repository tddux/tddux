# Plan 31-02 cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | a suite name given to writeArmSuites names both suite folders and every case in them | red: # fail 1 / Expected values to be strictly deep-equal: (actual folders routing-green-full-fold and routing-green-full-fold-ws, and no case.yaml under routing-x-ws) | green: 4 (constant -> scalar), the fixed `routing-green-<arm>` base name becomes a fourth parameter of writeArmSuites, defaulting to it, threaded through suiteName, armCases and nearMissCase | refactor: none (the parameter is the only change; no duplication or smell in the touched functions)
test-after | without the fourth argument the temp-dir tests that name `routing-green-<arm>` pass unchanged | the default base name: the 37 tests that call writeArmSuites with three arguments stayed green after the change
test-after | the generator writes the committed routing-tddux-green suites byte for byte | the drift test, now on the one pair: writeArmSuites(generated, 'full-fold', greenAsks, greenSuite) against the moved and regenerated evals/tddux/routing-tddux-green and routing-tddux-green-ws, no first difference
