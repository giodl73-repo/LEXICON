# Which reading survives this combination of facts?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `try-the-deciding-row`

**For whom** · A reader translating an everyday rule into a truth condition.

Choose a valuation on which the readings differ. Verify the component truth values and evaluate the proposed translation under the declared convention. Compare with the outcome the rule writer intends.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Facts | Assignments established | covers every item in | Assignments needed for the test row | — |
| Value | Proposed formula on this row | matches | Intended truth value | — |

**Where to stop** · A distinguishing row can eliminate a candidate. Check all rows before claiming two arbitrary formulas equivalent. Preserve any causal or practical implications separately.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does this eligibility test allow a student with a portfolio alone?](#eligibility-example)

## Unused invitation

**Does “registered implies entered” capture the restriction on this guest?**

The stated condition is entry only if registered. One registered guest stayed home. The venue treats this as compliant.

| Competing reading | Initially | After the change |
|---|---|---|
| The proposed direction fits this example. | rejected | selected |
| The direction reverses the rule on this row. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Facts | registered, stayed home | registered, stayed home | pass (unchanged) |
| Value | false | true | fail → pass |

**Why these senses matter**

- Facts · [truth antecedent](../../tables/entries/material-conditional.md) — The proposed antecedent is true and its consequent false.
- Value · [vacuous conditional](../../tables/entries/material-conditional.md) — The proposed conditional fails, while the intended entry condition is vacuously satisfied.
- Context · [implication direction](../../tables/entries/necessary-sufficient-condition.md) — Reversing the implication swaps which combination is forbidden.

**Initial reading** · The converse would force a registered guest to enter.

**Change one input** · The editor changes the formula to entered implies registered. On this row the antecedent is false.

**Proposed formula on this row** · false → true. All other check inputs stay fixed.

**Revised reading** · The corrected formula permits the unused invitation.

Trace `unused-invitation-initial` (incomplete) → `unused-invitation-revised` (complete).

## Dual contact

**Does the exclusive reading fit this form?**

The form accepts both contact methods. A test record has an email address. Its phone field is hidden in the preview. The proposed rule gives false for the overlap row.

| Competing reading | Initially | After the change |
|---|---|---|
| The exclusive reading fits the test record. | unresolved | rejected |
| The exclusive reading would reject a permitted overlap. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Facts | **unknown** | email, phone | unresolved → pass |
| Value | false | true | fail (unchanged) |

**Why these senses matter**

- Facts · [first disjunct](../../tables/entries/inclusive-disjunction.md) — Seeing both values establishes the deciding row.
- Value · [both true row](../../tables/entries/inclusive-disjunction.md) — The proposed overlap result differs from the accepted outcome if both were supplied.
- Context · [offered alternatives](../../tables/entries/false-dilemma.md) — The listed alternatives can both be available at once.

**Initial reading** · We need to know whether this record supplies the overlap that would distinguish the readings.

**Change one input** · The original test record confirms that both entries are present.

**Assignments established** · **unknown** → email, phone. All other check inputs stay fixed.

**Revised reading** · The overlap explains the conflict. Use inclusive or for this form.

Trace `dual-contact-initial` (incomplete) → `dual-contact-revised` (incomplete).

## Hall repair

**Does banning both closures let the hall close alone?**

The hall closes and the stage stays open. The manager permits it. The translator writes the negation over the complete conjunction of closures.

| Competing reading | Initially | After the change |
|---|---|---|
| The translation permits this repair. | selected | rejected |
| The translation wrongly forbids a single closure. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Facts | hall closed, stage open | hall closed, stage open | pass (unchanged) |
| Value | true | true | pass → fail |

**Why these senses matter**

- Facts · [mixed row](../../tables/entries/negation-scope.md) — A mixed assignment distinguishes the scope choices.
- Value · [negated conjunction](../../tables/entries/negation-scope.md) — The conjunction of closures is false. Its negation is true.
- Context · [structural ambiguity](../../tables/entries/ambiguity-vagueness.md) — Structural ambiguity concerns which part of the sentence the negative modifies.

**Initial reading** · The repair respects the ban on simultaneous closures.

**Change one input** · The translator replaces the conjunction inside the negative with inclusive or.

**Proposed formula on this row** · true → false. All other check inputs stay fixed.

**Revised reading** · The new formula forbids either closure. It is too strong.

Trace `hall-repair-initial` (complete) → `hall-repair-revised` (incomplete).

## Eligibility example

**Does this eligibility test allow a student with a portfolio alone?**

The commission accepts an audition or a portfolio or both. An applicant has a portfolio and no audition. The software requires an audition whenever a portfolio is present.

| Competing reading | Initially | After the change |
|---|---|---|
| The test implements the eligibility rule on this application. | rejected | selected |
| The application is a counterexample. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Facts | portfolio, no audition | portfolio, no audition | pass (unchanged) |
| Value | false | true | fail → pass |

**Why these senses matter**

- Facts · [requirement](../../tables/entries/requirement-specification-verification-validation.md) — These are the requirement facts that distinguish the readings.
- Value · [implication countermodel](../../tables/entries/necessary-sufficient-condition.md) — A portfolio without an audition defeats the software implication but meets the commission rule.
- Context · [mixed row](../../tables/entries/negation-scope.md) — Exactly one component holds, a useful row for distinguishing compound conditions.

**Initial reading** · The test excludes an applicant whom the commission accepts.

**Change one input** · The test now accepts either credential without requiring the other.

**Proposed formula on this row** · false → true. All other check inputs stay fixed.

**Revised reading** · This counterexample is repaired. Test the remaining combinations as well.

Trace `eligibility-example-initial` (incomplete) → `eligibility-example-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
