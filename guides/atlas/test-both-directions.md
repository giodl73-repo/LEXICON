# Does the test pick out exactly the right instances?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-both-directions`

**For whom** · A designer replacing a difficult decision with a simpler test.

Name a genuine yes and a genuine no. Inspect the argument that every yes can pass, then the argument that no excluded case can sneak through. Record the two pieces of evidence independently.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Admit | Support for admitting valid instances | covers every item in | Required inclusion argument | — |
| Exclude | Support for excluding invalid instances | covers every item in | Required exclusion argument | — |

**Where to stop** · A counterexample can defeat a universal claim. A few examples can establish equivalence only for a fully enumerated domain. Check cost separately.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the kiosk admit all and only current volunteers?](#visitor-register)

## Desk roster

**Does this three-person roster accept precisely the single shifts?**

The form requires at least one of Jo, Ty and Lee. It blocks Jo with Ty and Jo with Lee. Each person can sign alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The form implements exactly one. | rejected | selected |
| At least one double shift can pass. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admit | Jo, Ty, Lee | Jo, Ty, Lee | pass (unchanged) |
| Exclude | Jo Ty, Jo Lee | Jo Ty, Jo Lee, Ty Lee | fail → pass |

**Why these senses matter**

- Admit · [singleton witness](../../tables/entries/exactly-one-constraint.md) — The three singleton assignments all satisfy the clauses.
- Exclude · [pair exclusion clause](../../tables/entries/exactly-one-constraint.md) — Every multiple booking contains a pair. All pairs must be blocked.
- Context · [set cardinality](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — Cardinality counts simultaneous choices independently of name order.

**Initial reading** · Ty and Lee can claim the same desk.

**Change one input** · The revised form rejects simultaneous Ty and Lee selections too.

**Support for excluding invalid instances** · Jo Ty, Jo Lee → Jo Ty, Jo Lee, Ty Lee. All other check inputs stay fixed.

**Revised reading** · All pairs are covered and every sole choice still works.

Trace `desk-roster-initial` (incomplete) → `desk-roster-revised` (complete).

## Color certificate

**Can this checker certify a proper three-coloring?**

Every properly colored graph has a list with one of three labels per vertex. The checker validates the list and compares every adjacent pair.

| Competing reading | Initially | After the change |
|---|---|---|
| The checker recognizes just the colorable graphs given suitable lists. | selected | rejected |
| It could accept a graph that needs more colors. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admit | one label per vertex, three labels | one label per vertex, three labels | pass (unchanged) |
| Exclude | palette, all edges | palette, all edges | pass → fail |

**Why these senses matter**

- Admit · [verifier completeness](../../tables/entries/decision-verifier.md) — A genuine coloring itself supplies a bounded list.
- Exclude · [verifier soundness](../../tables/entries/decision-verifier.md) — A passing list restricted to three colors with distinct ends at every edge is a proper coloring.
- Context · [soundness](../../tables/entries/validity-soundness-proof-demonstration-refutation.md) — Soundness concerns what acceptance guarantees even for a badly chosen list.

**Initial reading** · The witness is sufficient to certify a yes answer.

**Change one input** · An optimization skips edge comparisons. Four mutually adjacent vertices now pass with one repeated label.

**Support for excluding invalid instances** · palette, all edges → palette. All other check inputs stay fixed.

**Revised reading** · That graph needs four colors. Checking the palette alone accepts a false yes.

Trace `color-certificate-initial` (complete) → `color-certificate-revised` (incomplete).

## Translate sizes

**Can the zero detector identify boxes of width twelve?**

Widths are whole millimeters. A converter is meant to send each width to its absolute distance from twelve. Its behavior above twelve has been verified. The record for smaller widths is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| A zero in the converted list is equivalent to a twelve in the input. | unresolved | selected |
| A smaller box might also produce zero. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admit | twelve maps to zero | twelve maps to zero | pass (unchanged) |
| Exclude | **unknown** | positive below, positive above | unresolved → pass |

**Why these senses matter**

- Admit · [forward preservation](../../tables/entries/mapping-reduction.md) — This gives a target yes for every source list containing twelve.
- Exclude · [backward preservation](../../tables/entries/mapping-reduction.md) — Both sides must avoid zero away from the target width.
- Context · [biconditional test](../../tables/entries/necessary-sufficient-condition.md) — The client needs an implication in each direction to reuse a yes or no answer unchanged.

**Initial reading** · The test for undersized boxes remains open.

**Change one input** · The signed arithmetic specification and implementation show positive distances below twelve too.

**Support for excluding invalid instances** · **unknown** → positive below, positive above. All other check inputs stay fixed.

**Revised reading** · Only a twelve can reach zero. The detector now answers the client’s question.

Trace `translate-sizes-initial` (incomplete) → `translate-sizes-revised` (complete).

## Visitor register

**Does the kiosk admit all and only current volunteers?**

The entire volunteer roll has two names, Lin and Bo. Both appear in the allowed list. A separate age rule from an earlier pilot still excludes Bo. There are no other restrictions or allowed names.

| Competing reading | Initially | After the change |
|---|---|---|
| The kiosk implements the current volunteer rule. | rejected | selected |
| A volunteer can still be turned away. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admit | Lin | Lin, Bo | fail → pass |
| Exclude | roll only | roll only | pass (unchanged) |

**Why these senses matter**

- Admit · [admissible value](../../tables/entries/data-validation-rule.md) — Effective admission includes every filter applied after the lookup.
- Exclude · [requirement](../../tables/entries/requirement-specification-verification-validation.md) — The requirement bars anyone outside the current roll. The closed name list enforces it here.
- Context · [some choice clause](../../tables/entries/exactly-one-constraint.md) — A nonempty set of successful entries says little about the missing member.

**Initial reading** · Bo is eligible and still cannot enter.

**Change one input** · The pilot filter is retired and both volunteers pass the kiosk.

**Support for admitting valid instances** · Lin → Lin, Bo. All other check inputs stay fixed.

**Revised reading** · The effective list matches the entire current roll in both directions.

Trace `visitor-register-initial` (incomplete) → `visitor-register-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
