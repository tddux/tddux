# Oracle answer: TPP-like step guidance in Sandi Metz and Katrina Owen sources

Source: the OOdour session's oracle (own words, condensed by OOdour), 2026-12-13, for milestone v0.1.2, consulted at
Lars's suggestion. Lars 2026-12-13: "Consult the oracle on other sources looking for guidance on something like the
TPP transformations/steps". Five sources: 99 Bottles of OOP 2e JS (Ch.1-9, preface, introduction, afterword; 90/100),
POODR 2e (Ch.1, 2, 6, 7, 9; 85/100), Metz talks (13 of 30 read; 70/100), Metz articles and workshop repositories
(about 80/100), Owen talks (all three; 95/100). "Reading" marks inference. All entries are conversions or caption
transcripts. No source mentions TPP or a ranked transformation list; Martin appears only as SOLID's popularizer and in
Metz's Less (2011).

## Synthesis

- The green/refactor line splits differently from the other sources: 99 Bottles (Ch.2) counts a generalization forced
  by a new failing test as green when the abstraction is unambiguous (verse 3: the number into the template, not a
  branch; the second range test turns the fake into a real loop; each more specific test should push the code more
  general). The talks (All the Little Things 2014; Why Are Computers #3 2016) keep green concrete, and reject removing
  every repetition after each green. Generalizing by sameness under a green suite (Flocking Rules) is refactor in every
  source.
- Green may contain anything that gets there fast, after Beck: pasted output, a hard-coded branch per special case,
  duplication, Fake It, Obvious Implementation, Triangulate (99 Bottles Ch.2).
- Agrees with TPP (reading): constant to variable preferred over adding a conditional (a conditional adds a path);
  the method-extraction order (empty, constant, parameter, conditional) roughly follows nil, constant, variable, if.
- Diverges (reading): for ranges a loop at once over an if listing ranges (which TPP would rank first); for verse 2 a
  full duplicated branch over a compact conditional, decided by understandability and certainty of the abstraction,
  not transformation rank; candidate greens ranked by SLOC, ABC and cyclomatic complexity, admitting the simplest is
  often unclear.
- Complements: a green suite does not prove an abstraction right; cost-based rules say when to stop generalizing;
  duplication beats the wrong abstraction; a new requirement, not a new test, triggers refactoring toward an
  abstraction.

## 99 Bottles of OOP 2e JS

- Two hats (Ch.2): while writing code, act as if you know only what the current tests demand; half-seen abstractions,
  DRYing, naming hidden concepts and reshaping for change wait for refactor. Ch.3-6 refactor under green with no new
  tests, driven by a new requirement and smells. Never edit tests while refactoring (Ch.3). Open/Closed flow: rearrange
  until open, then back to TDD with a failing test (Ch.3, 6).
- Flocking Rules (Ch.3): the two most alike things, their smallest difference, the simplest change removing it; each
  change goes parse, execute ignoring the result, use the result, delete the dead; one line per step, tests each time,
  undo on red; Duplicated Code before Switch Statements; easy differences first. Method extraction from a difference
  (Ch.3-4): name the concept, empty method, return the default branch's value, send it from that branch, parameter with
  a temporary default, conditional, real argument, send from the other branch, delete the identical branch. Bigger
  steps once familiar, small again on red (Ch.4); Ch.8 relaxes to one undo per step. Horizontal before vertical (Ch.2,
  3, 5). Other recipes: remove an argument with a temporary guard (Ch.5); Replace Conditional with Polymorphism (Ch.6);
  change a return type by accepting both for a while (Ch.6, 8); isolate a variant by identify, name, extract, inject,
  forward (Ch.8).
- Next test (Ch.2): the first hardly matters; each next one cheap, useful, and showing the current code wrong; cover
  both ends of a range; follow song order so every kind of example exists before abstracting; a two-item sequence
  first; passing with minimum code forces better tests. Ch.9: provisional early test names; one range test suffices.
- Stopping (Ch.2): before DRYing ask whether it makes the code less clear, whether waiting costs, whether new
  information is coming. A copy earns its place only as a new distinct example. Shameless Green may ship; improve it
  when a real requirement arrives (Ch.1, 3). Ch.4 declines to widen an extracted method though tests would pass.
  Refactoring may worsen metrics while revealing concepts (Ch.4-5). Tests stay concrete (Ch.2).

## POODR 2e

- No red/green/refactor names, no fakes. Ch.9: reshape code so the feature fits, then add it; crude concrete code
  behind a sound interface while waiting for information. Ch.6: duplication between two concrete classes is an
  acceptable cost while waiting.
- Concrete to abstract (Ch.6): push all code down into a new subclass, lift shared behaviour up piece by piece, easiest
  first; turn hard-coded values into messages; Template Method with default hooks. Criterion: moves where a mistake is
  cheap; promote general code up rather than carve specific code down. Ch.7: working in one concrete class first, then
  extract a module. No red-to-green recipe.
- Criteria are cost and risk, not syntactic simplicity (reading: class and message structure after the behaviour
  exists; TPP works on statements before it does). Ch.2: postpone while waiting costs no more than acting; Ch.6: three
  cases make the abstraction much easier to find.

## Metz talks

- All the Little Things (2014): one failing test at a time, back to green by the quickest means with naive branches;
  no abstraction while a test fails; simplify only once all pass. Why Are Computers #3 (2016, with Owen): Shameless
  Green is the simplest code capturing what is known, no abstractions, no guesses; follow the Flocking Rules
  obediently -- a path you can always retreat along; near-similar pieces that refuse to become the same were separate
  concepts. Nothing is Something (2015): make variants match except the real difference, name it, extract a role, inject
  it. Go Ahead, Make a Mess (2012): Replace Conditional with Polymorphism, then a factory. Intermediate steps raise Flog
  before the final shape lowers it.
- Stopping: duplication is far cheaper than the wrong abstraction; finish the current path before a spotted similarity
  (2014); speculative generality is a smell (Get a Whiff of This 2016); an isolated mess can stay (2012); make the
  change easy, then make the easy change.

## Metz articles and repositories

- Workshops (spaconf_2014, workshop-cond-2-poly): green any way first, remove duplication as a separate phase; an early
  unnamed Flocking Rules with parse, run, use, delete; then Extract Class, Replace Conditional with Polymorphism, then
  the feature. Betting On Wrong (2014): wait for a real requirement, rearrange green, add behaviour. The Wrong
  Abstraction (2016): parameters and conditionals piling into shared code mean it is wrong -- inline it back. Make
  Everything The Same (2016): data transformations that make special cases vanish. Exercises enable pending tests in a
  fixed order: typical, another typical, edge cases, ranges, the whole (reading: typical, special, composition).
  Reading: preferring sameness over special-case conditionals cuts against reaching early for unconditional to if.

## Owen talks

- None covers green: all refactor passing code or code under characterization tests. Therapeutic Refactoring (2012):
  characterization tests; Replace Method with Method Object; extract largest to smallest. Overkill (2014): a long
  passing conditional is valid but specific-input matching is brittle; edge-case tests defeat hard-coded solutions;
  things that look alike may be unrelated -- restore duplication if stuck. Succession (2016): restructure first, then
  add the feature; Flocking Rules in substance (tiny single-fragment steps, separate fixed text from data, parallel
  implementation swapped in, a symmetrical rule-and-exception conditional named for the whole concept, repeat until the
  cases collapse, end with Replace Conditional with Polymorphism); delay extracting shared parts; refactor only along
  the direction a real requirement needs.

## Not covered anywhere

TPP; any ranked transformation list; choosing the next test so the next transformation stays low-priority.
