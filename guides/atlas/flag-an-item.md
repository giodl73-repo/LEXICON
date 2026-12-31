# Which items deserve a second look under this screening rule?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `flag-an-item`

**For whom** · An item writer reviewing a small fictional assessment.

State the comparison group and unit. Confirm that the computation uses that group, then compare the relevant count with the local screening threshold. Name the feature that triggered review and one rival explanation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Comparison | Population or comparison used | matches | Required comparison | — |
| Trigger | Screening count | is at least | Minimum to flag | observations |

**Where to stop** · A screen prioritizes inspection. It cannot establish bias, diagnose an individual misconception or justify dropping an item by itself.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Three bands

**Should the map item enter the local matched-gap review?**

Reviewers flag two or more bands meeting a preset gap rule after matching on map skill. Three bands meet it in a report grouped by age alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The item triggers this matched review. | rejected | selected |
| The count comes from the wrong comparison. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | age bands | map skill bands | fail → pass |
| Trigger | 3 | 2 | pass (unchanged) |

**Why these senses matter**

- Comparison · [matching measure](../../tables/entries/differential-item-functioning.md) — Matching on age need not hold map proficiency comparable.
- Trigger · [conditional response gap](../../tables/entries/differential-item-functioning.md) — Three bands exceed the numeric screen in the available report.
- Context · [limitation](../../tables/entries/claim-evidence.md) — A limitation of the matching design restricts interpretation of the count.

**Initial reading** · The count clears the threshold but the required comparison is missing.

**Change one input** · The analyst reruns the screen by map skill and again finds three qualifying bands.

**Population or comparison used** · age bands → map skill bands. All other check inputs stay fixed.

**Revised reading** · Send the item for substantive review. A flag leaves the source of the gap unexplained.

Trace `three-bands-initial` (incomplete) → `three-bands-revised` (complete).

## Blank answers

**Should the class review the item for low success?**

The teacher screens for at least eight noncorrect outcomes among twenty assigned learners, including blanks. The file records three errors and five blanks in the assigned class.

| Competing reading | Initially | After the change |
|---|---|---|
| The item's success rate triggers review. | selected | rejected |
| The count may fall short once the responses are reconciled. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | assigned class | assigned class | pass (unchanged) |
| Trigger | 8 | 8 | pass → fail |

**Why these senses matter**

- Comparison · [item denominator](../../tables/entries/item-difficulty.md) — All twenty learners enter the denominator.
- Trigger · [omitted answer](../../tables/entries/item-difficulty.md) — The rule counts five blanks with three incorrect responses.
- Context · [set cardinality](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — The counts concern distinct learners for this one item.

**Initial reading** · Flag the item. Twelve of twenty responses count as correct.

**Change one input** · One apparent blank is a correct response on the back of the sheet.

**Screening count** · 8 → 7. All other check inputs stay fixed.

**Revised reading** · Thirteen of twenty now count as correct. Seven noncorrect outcomes fall below this screen.

Trace `blank-answers-initial` (complete) → `blank-answers-revised` (incomplete).

## Wrong ferry

**Should option C receive a wording review?**

The team flags a distractor chosen by six or more members of the top band. Seven top-band learners chose C according to a preliminary table.

| Competing reading | Initially | After the change |
|---|---|---|
| C triggers the team's screen. | selected | rejected |
| The concentration may lie outside the top band. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | top band | top band | pass → fail |
| Trigger | 7 | 6 | pass (unchanged) |

**Why these senses matter**

- Comparison · [distractor profile](../../tables/entries/distractor-analysis.md) — The rule targets a specified performance group.
- Trigger · [alternative appeal](../../tables/entries/distractor-analysis.md) — The choice count clears the local trigger.
- Context · [assessment](../../tables/entries/assurance-assessment-audit-certification.md) — The scoring used to form bands is an assessment of performance elsewhere on the test.

**Initial reading** · Review C and its rivals. The count supplies no explanation of the choices.

**Change one input** · The header was reversed. The seven responses belong to the middle band.

**Population or comparison used** · top band → middle band. All other check inputs stay fixed.

**Revised reading** · This count no longer establishes the top-band trigger. Obtain that row before closing the review.

Trace `wrong-ferry-initial` (complete) → `wrong-ferry-revised` (incomplete).

## Root picker

**Does the algebra item meet the review trigger for extra selections?**

The item asks for all roots from a printed set. Review starts when four learners include a nonroot. The worksheet records four learners who omitted a root instead.

| Competing reading | Initially | After the change |
|---|---|---|
| The review of extra selections should open. | rejected | selected |
| The sheet is counting omissions. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | missing member | extra member | fail → pass |
| Trigger | 4 | 4 | pass (unchanged) |

**Why these senses matter**

- Comparison · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — The direction of the membership error matters.
- Trigger · [root](../../tables/entries/mathematical-relation-solving.md) — Each comparison uses the set of roots as the answer key.
- Context · [item fairness review](../../tables/entries/differential-item-functioning.md) — The kind of discrepancy determines what the item writer examines next.

**Initial reading** · The count meets the threshold for a different event. Inspect the original selections.

**Change one input** · The coder corrects the heading. Each of the four learners selected a value that fails the equation.

**Population or comparison used** · missing member → extra member. All other check inputs stay fixed.

**Revised reading** · Open the review of extra selections. Errors in constructing the equation remain a separate possibility.

Trace `root-picker-initial` (incomplete) → `root-picker-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
