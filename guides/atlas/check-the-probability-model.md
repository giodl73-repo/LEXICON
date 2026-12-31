# Does this calculation describe the experiment we actually ran?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-probability-model`

**For whom** · A reader deciding whether a familiar probability formula applies.

List the admissible values or events and the sampling conditions. Test a numerical implication of the proposed model under those assumptions, using a reference calculation that can be checked by hand.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Conditions | Assumptions verified | covers every item in | Assumptions the calculation needs | — |
| Consequence | Result implied by the proposed calculation | matches | Reference result for the stated experiment | — |

**Where to stop** · Matching one implication can rule out a specific mistake. Several models may still fit the same moments or a single observation.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does this forecast report estimate rain among alerted hours?](#station-forecast)

## Prior shapes

**Do shapes two and three meet the proposed beta moments?**

The model is on the unit interval. The requested mean is 0.4 and the requested variance is 0.04. An analyst proposes alpha two and beta three.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair has the requested moments. | selected | rejected |
| The proposed concentration produces the wrong variance. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | interior mean, positive variance, variance below 0.24 | interior mean, positive variance, variance below 0.24 | pass (unchanged) |
| Consequence | mean 0.4 variance 0.04 | mean 0.4 variance 0.04 | pass → fail |

**Why these senses matter**

- Conditions · [admissible beta variance](../../tables/entries/beta-moment-fit.md) — The moments admit two positive shape parameters.
- Consequence · [beta moment check](../../tables/entries/beta-moment-fit.md) — The pair has sum five, so divide the mean product 0.24 by six.
- Context · [variance](../../tables/entries/statistical-summary-interval.md) — Variance is a squared deviation measure. Its square root here is 0.2.

**Initial reading** · The proposed pair returns both requested moments.

**Change one input** · A replacement pair uses shapes six and nine. The mean stays fixed but the sum rises to fifteen.

**Result implied by the proposed calculation** · mean 0.4 variance 0.04 → mean 0.4 variance 0.015. All other check inputs stay fixed.

**Revised reading** · The variance falls to 0.015. Preserving the mean did not preserve the prior spread.

Trace `prior-shapes-initial` (complete) → `prior-shapes-revised` (incomplete).

## Die events

**Can the two event probabilities be multiplied for their intersection?**

The events are an even result and an odd result on one fair eight-sided die. Each has probability one half. The proposed independence calculation gives one quarter for both.

| Competing reading | Initially | After the change |
|---|---|---|
| The product gives the correct joint chance. | rejected | selected |
| The shared throw makes these two labels incompatible. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | one fair throw, positive marginals | one fair throw, positive marginals | pass (unchanged) |
| Consequence | one quarter | zero | fail → pass |

**Why these senses matter**

- Conditions · [outcome space](../../tables/entries/independent-versus-disjoint.md) — Both events use the same outcome and each has positive mass.
- Consequence · [marginal product](../../tables/entries/independent-versus-disjoint.md) — The product must equal the joint mass for independence to hold.
- Context · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — No face belongs to both sets.

**Initial reading** · The product fails because the intersection is empty.

**Change one input** · The second event becomes a result from one to four on the same single throw. Two of eight faces qualify for both.

**Reference result for the stated experiment** · zero → one quarter. All other check inputs stay fixed.

**Revised reading** · The product remains one quarter and now matches the intersection. Independence holds for the revised pair.

Trace `die-events-initial` (incomplete) → `die-events-revised` (complete).

## Tile drawer

**Is a red tile more likely marked than unmarked?**

The draw is uniform. Red tiles include eight marked ones and twelve unmarked ones. A note puts the chance of marked given red at 0.8.

| Competing reading | Initially | After the change |
|---|---|---|
| The note gives the correct conditional probability. | rejected | selected |
| The note uses the wrong fraction and reverses the majority. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | all red groups, uniform draw | all red groups, uniform draw | pass (unchanged) |
| Consequence | 0.8 | 0.4 | fail → pass |

**Why these senses matter**

- Conditions · [evidence total](../../tables/entries/bayes-reversal.md) — The denominator includes all ways to draw a red tile.
- Consequence · [posterior share](../../tables/entries/bayes-reversal.md) — Eight marked among twenty red gives 0.4, below half.
- Context · [background prevalence](../../tables/entries/base-rate-neglect.md) — The small number of marked tiles in the full drawer limits their contribution.

**Initial reading** · The red subset has an unmarked majority.

**Change one input** · The note is corrected to divide the eight marked red tiles by all twenty red tiles.

**Result implied by the proposed calculation** · 0.8 → 0.4. All other check inputs stay fixed.

**Revised reading** · The note now gives 0.4. The answer to the majority question is still no.

Trace `tile-drawer-initial` (incomplete) → `tile-drawer-revised` (complete).

## Counter urn

**Is the second red probability one quarter after the first red?**

Two red and three blue counters start in the bag. The first is red. The rule keeps it out. Each remaining counter has an equal chance.

| Competing reading | Initially | After the change |
|---|---|---|
| One quarter is the correct conditional chance. | selected | rejected |
| The proposed fraction starts from the wrong remaining pool. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | uniform draw, kept out | uniform draw, kept out | pass (unchanged) |
| Consequence | one quarter | one quarter | pass → fail |

**Why these senses matter**

- Conditions · [replacement rule](../../tables/entries/replacement-sampling.md) — The history specifies which counters may be selected.
- Consequence · [conditional composition](../../tables/entries/replacement-sampling.md) — One red among four remaining gives the stated fraction.
- Context · [sample](../../tables/entries/sampling-generalization.md) — The observed sample changes the available population when pieces stay out.

**Initial reading** · One quarter follows from the updated composition.

**Change one input** · The calculation is replaced by the original two-fifths proportion even though the first red remains out.

**Result implied by the proposed calculation** · one quarter → two fifths. All other check inputs stay fixed.

**Revised reading** · The replacement calculation counts an unavailable counter.

Trace `counter-urn-initial` (complete) → `counter-urn-revised` (incomplete).

## Station forecast

**Does this forecast report estimate rain among alerted hours?**

There were 25 alerts, of which ten coincided with rain. The archive holds 40 rainy hours in all. The analyst reports ten out of forty.

| Competing reading | Initially | After the change |
|---|---|---|
| The report gives the rain fraction among alerts. | rejected | selected |
| It gives the alert fraction among rainy hours. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | alerts identified, rain joined | alerts identified, rain joined | pass (unchanged) |
| Consequence | ten of forty | ten of twenty-five | fail → pass |

**Why these senses matter**

- Conditions · [bin support](../../tables/entries/reliability-diagram.md) — The matched records establish how many alerted hours had rain.
- Consequence · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — Conditioning on an alert fixes a denominator of 25.
- Context · [posterior share](../../tables/entries/bayes-reversal.md) — Reversing the conditional changes the comparison set while preserving the joint count.

**Initial reading** · The fraction addresses the reverse question.

**Change one input** · The analyst uses all 25 alert hours and counts ten with rain.

**Result implied by the proposed calculation** · ten of forty → ten of twenty-five. All other check inputs stay fixed.

**Revised reading** · The report now gives the desired fraction of 0.4.

Trace `station-forecast-initial` (incomplete) → `station-forecast-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
