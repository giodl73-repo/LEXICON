# What would undermine this claim to knowledge?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `try-to-defeat-the-warrant`

**For whom** · A seminar reader deciding how much weight a successful explanation deserves.

Write the standard being invoked. Ask what evidence actually supports this instance and what specific defect could sever that support. Check both without assuming that a true conclusion validates its route.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Grounds | Support documented | covers every item in | Support called for | — |
| Defect | Complications present | shares nothing with | Defects defeating this particular warrant | — |

**Where to stop** · A defective argument can have a true conclusion. A claim surviving one challenge may still fail a different one.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Rule about rules

**Does the record-only standard meet its own requirement?**

A club claims to know that every rule in force must appear in its register. The standard is itself a club rule. It has an entry, but the edition date is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The club can establish the standard by its own record test. | rejected | selected |
| The register leaves the standard short of its own test. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Grounds | entry | entry, current edition | fail → pass |
| Defect | ordinary rule | self exemption | pass (unchanged) |

**Why these senses matter**

- Grounds · [self support test](../../tables/entries/self-application-test.md) — The test requires an entry in the edition in force.
- Defect · [criterion reach](../../tables/entries/self-application-test.md) — Applying the test without a special exemption keeps the argument consistent.
- Context · [epistemic justification](../../tables/entries/knowledge-belief-justification-doubt-ignorance-understanding.md) — Justification concerns the grounds offered for knowing the rule.

**Initial reading** · A page without its edition cannot establish current standing by this test.

**Change one input** · A certified copy locates the same entry in the edition in force.

**Support documented** · entry → entry, current edition. All other check inputs stay fixed.

**Revised reading** · The rule now passes its own documentation test. Its wisdom is a separate question.

Trace `rule-about-rules-initial` (incomplete) → `rule-about-rules-revised` (complete).

## Station clock

**Does a correct time reading escape the stopped-clock objection?**

A visitor reads noon. The time is indeed noon. The station clock has stopped at noon and appears ordinary to the visitor.

| Competing reading | Initially | After the change |
|---|---|---|
| The reading escapes the stopped-clock objection. | rejected | selected |
| The belief is true through a coincidence. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Grounds | visible display, correct time | visible display, correct time | pass (unchanged) |
| Defect | stopped mechanism | stopped mechanism | fail → pass |

**Why these senses matter**

- Grounds · [apparent warrant](../../tables/entries/epistemic-luck.md) — The person has a readable display and the belief happens to be true.
- Defect · [accidental match](../../tables/entries/epistemic-luck.md) — A frozen indication cannot track changes in the current time.
- Context · [counterfactual consequent](../../tables/entries/counterfactual-dependence.md) — The same display a minute later would support the wrong conclusion.

**Initial reading** · Apparent justification and truth coincide by accident.

**Change one input** · Maintenance evidence instead establishes that the hands advanced normally throughout the visit.

**Complications present** · stopped mechanism → working mechanism. All other check inputs stay fixed.

**Revised reading** · The specific stopped-clock objection falls away. Other sources of error remain possible.

Trace `station-clock-initial` (incomplete) → `station-clock-revised` (complete).

## Sorting model

**Can the preference study expose the grouping model to failure?**

The model predicts that group P will choose charts more often than group Q. A tie counts against the prediction. Researchers sort participants into groups after seeing those choices.

| Competing reading | Initially | After the change |
|---|---|---|
| This setup gives the prediction an independent test. | rejected | selected |
| The classification procedure protects the expected result. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Grounds | tie counts, group comparison | tie counts, group comparison | pass (unchanged) |
| Defect | sorting by outcome | sorting by outcome | fail → pass |

**Why these senses matter**

- Grounds · [forbidden outcome](../../tables/entries/empirical-testability.md) — The design names a comparison and a possible adverse observation.
- Defect · [posthoc adjustment](../../tables/entries/empirical-testability.md) — Using the outcome to assign groups can manufacture the contrast.
- Context · [discriminating prediction](../../tables/entries/empirical-underdetermination.md) — A discriminating prediction requires outcomes that can genuinely differ across accounts.

**Initial reading** · The named failure is undermined by outcome-based grouping.

**Change one input** · A fresh trial groups participants using the locked questionnaire before chart choices are recorded.

**Complications present** · sorting by outcome → independent assignment. All other check inputs stay fixed.

**Revised reading** · A tie can now count against the forecast under the stated design.

Trace `sorting-model-initial` (incomplete) → `sorting-model-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
