# Oracle answer: TPP-like step guidance in the talks library

Source: the `oracle` agent over `.oracle/videos/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". No talk by Robert C. Martin or J.B. Rainsberger is in the library. Read in full (11): Ian
Cooper's two TDD talks; Sandi Metz, Polly Want a Message and All the Little Things; Katrina Owen, Overkill and
Therapeutic Refactoring; Kent Beck, TDD Theme & Variations, Developer Testing (2004), Tidy First?, the Pragmatic
Engineer podcast; the index. 32 transcripts and three sets not read; "TPP not discussed" holds for those 11 only.
Self-rated 70/100.

## 1. Lists and recipes; TPP

- No ordered red-to-green catalog; TPP not named. Closest:
- Metz, All the Little Things (RailsConf 2014): a procedure -- add a seam (a branch catching one case, sent to a new
  method); check the expected tests fail; pass one test at a time with deliberately unclever code; refactor once all
  pass. Then each case to its own class, forwarding, a factory, a superclass with a do-nothing default, the mapping
  pulled out as data. Criteria: open/closed, a complexity metric (Flog), the squint test, keep duplication rather than
  a possibly wrong abstraction.
- Owen, Overkill (Ancient City Ruby 2014): about 16 rewrites of a toy exercise; the clearest specific-to-general step
  replaces a list of specific inputs with the underlying rules plus a default -- presented as refactoring and design
  judgment.
- Metz, Polly Want a Message (Explore DDD 2019), a refactoring recipe: find what varies; name its role; turn each
  conditional branch into a role-playing object (a do-nothing object too); inject them; push remaining conditionals
  into factories.
- Owen, Therapeutic Refactoring (Cascadia Ruby 2012): characterization tests, Replace Method with Method Object,
  extract methods biggest to smallest, remove noise -- all refactoring.

## 2. Which step

- Consistent: green is fast, ugly and unprincipled; generalization, abstraction and patterns belong to refactor.
- Cooper ("TDD, Where Did It All Go Wrong", about 2013; "TDD Revisited", NDC Porto 2023): in green do whatever
  passes fastest, even copied code; design comes in refactor; understanding and engineering are two jobs. Refactoring
  must not add new conditionals or behaviour, which need new tests -- so a TPP move that adds a branch belongs in green
  (oracle's inference).
- Metz, Gilded Rose: red is for scrambling to green, not abstractions; refactor once green.
- Beck, Pragmatic Engineer podcast (about 2025): reach green fast; only then generalize the code for other cases or
  rearrange it for expected tests. Beck, TDD Theme & Variations (about 2023/24): refactoring may come after green or
  before the next test, indistinguishable from outside.

## 3. Ranking and comparison with TPP

- No talk ranks code changes; simplicity is measured over whole designs (Metz's metric and squint test, Owen's simple
  versus easy).
- Agreements: green minimal (Beck's bare-minimum stack); specific gives way to general (Owen's inputs-to-rules; Beck
  angry at an agent's hard-coded input-output table).
- Differences: Metz shows intermediate refactorings raise complexity before the final design lowers it, against always
  taking the locally simplest step; Cooper's green allows any shortcut, unordered.
- Moves TPP lacks (structural): extract method, method object, move method, replace conditional with polymorphism via
  factories, a do-nothing object, configuration pulled out as data, removing noise, putting duplication back when
  stuck.
- Unconditional to if is treated differently: Metz sees growing conditionals as rot (paths double with each), and her
  refactorings remove them; Metz and Cooper add a branch in green only as a temporary measure.

## 4. Choosing the next test

- Cooper: the smallest increment of behaviour you can think of, so a failure points at the last edit; bigger gears
  only when confident. Beck, Canon TDD: a scenario list, one test at a time, known toward unknown; the succession
  problem as a core skill; no ordering criteria. Owen, Overkill: more edge-case tests pushed solutions to the general
  rules (not framed as a method).

## 5. Contradicts or complements TPP

- Complements: separate structure from behaviour and take big changes in small safe steps (Beck, Tidy First?, about
  2022-23); duplication over the wrong abstraction; do not over-dry (Owen); a hard-coded answer table is not an
  acceptable final green (Beck).
- Tension: Cooper's any-shortcut green against TPP's prioritized green; Metz's worse-before-better steps against the
  locally simplest step.
- Oracle's inference: the talks support a minimal, design-agnostic make-it-pass step with de-duplication and
  abstraction in refactor; TPP's real addition is an ordering inside green, which no talk endorses or opposes.
