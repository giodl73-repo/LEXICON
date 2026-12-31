# Does this household meet the stated comparison threshold?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `resources-and-thresholds`

**For whom** · A reader reconstructing a household indicator in a fictional social survey.

Identify whose resources or score the rule uses. Verify the calculation basis, then compare the recorded number with the stated inclusive floor in that scale's units. Keep the source amount, household adjustment and threshold separate.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis of reported value | matches | Basis required by the rule | — |
| Minimum | Reported value | is at least | Inclusive comparison floor | scale units |

**Where to stop** · The floors in these exercises serve only the specified comparisons. A result cannot establish benefit eligibility, living conditions or an individual's well-being beyond the stated measure.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Shared kitchen

**Does this household reach a disposable income floor of 100 units?**

The study adds earnings and cash transfers and subtracts specified deductions. The household reports 90 earnings, 20 transfers and 15 deductions in the month.

| Competing reading | Initially | After the change |
|---|---|---|
| The household reaches the floor. | rejected | selected |
| The disposable balance falls short. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | household disposable | household disposable | pass (unchanged) |
| Minimum | 95 | 100 | fail → pass |

**Why these senses matter**

- Basis · [disposable balance](../../tables/entries/household-disposable-income.md) — This rule concerns all included flows for the group.
- Minimum · [income deductions](../../tables/entries/household-disposable-income.md) — The balance after the fifteen-unit deduction is ninety-five.
- Context · [housekeeping unit](../../tables/entries/household-dwelling.md) — The study defines the two people sharing expenses as one unit.

**Initial reading** · The household is five units short on the reported balance.

**Change one input** · A correction reduces the deduction to five and raises the balance to 105.

**Reported value** · 95 → 105. All other check inputs stay fixed.

**Revised reading** · The corrected amount reaches the floor. The balance gives no breakdown of spending within the household.

Trace `shared-kitchen-initial` (incomplete) → `shared-kitchen-revised` (complete).

## Second adult

**Does the two-adult household reach 90 on the course scale?**

The exercise assigns the first adult a weight of 1 and the second a weight of 0.5. The analyst divides the household's 150 units by their sum of 1.5 and reports 100.

| Competing reading | Initially | After the change |
|---|---|---|
| The household meets the course floor. | selected | rejected |
| The current comparison may require another scale. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | course weights | course weights | pass → fail |
| Minimum | 100 | 90 | pass (unchanged) |

**Why these senses matter**

- Basis · [equivalence scale](../../tables/entries/equivalised-income.md) — The stated divisor belongs to the required scale.
- Minimum · [equivalised amount](../../tables/entries/equivalised-income.md) — Dividing 150 by 1.5 yields 100.
- Context · [ratio](../../tables/entries/comparative-quantity.md) — The result is a ratio of income to equivalent size.

**Initial reading** · The household is above the inclusive floor under this scale.

**Change one input** · The comparison is changed to a per-person floor of 90 while the analyst's reported value remains on the original basis.

**Basis required by the rule** · course weights → headcount. All other check inputs stay fixed.

**Revised reading** · The original 100 cannot be used for the new comparison. Recomputing per person gives 75, below 90.

Trace `second-adult-initial` (complete) → `second-adult-revised` (incomplete).

## Moving line

**Is a resource value of 100 on or above this year's line?**

This fictional indicator sets the line at half the current median. The report gives the correct resource measure and a median of 200. Values equal to the line count as reaching it.

| Competing reading | Initially | After the change |
|---|---|---|
| The household reaches the line. | selected | rejected |
| The revised line may exceed the household's resources. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | survey resource value | survey resource value | pass (unchanged) |
| Minimum | 100 | 100 | pass → fail |

**Why these senses matter**

- Basis · [poverty resource measure](../../tables/entries/poverty-threshold.md) — The same resource definition supplies the household result and the median.
- Minimum · [relative poverty line](../../tables/entries/poverty-threshold.md) — Half the median equals the household value.
- Context · [median](../../tables/entries/statistical-summary-interval.md) — The reference is the middle of the current distribution.

**Initial reading** · The value is exactly on the line under the stated convention.

**Change one input** · A corrected median of 220 raises the line to 110. The household's recorded value is unchanged.

**Inclusive comparison floor** · 100 → 110. All other check inputs stay fixed.

**Revised reading** · The household falls below the corrected line by ten. Its recorded resources did not fall.

Trace `moving-line-initial` (complete) → `moving-line-revised` (incomplete).

## Wellbeing scale

**Does the published result meet the study's floor for self-reported well-being?**

The exercise requires a self-report about health-related well-being and a score of at least 60. The table gives 74 on an index of shared household resources.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported indicator meets the study's well-being criterion. | rejected | selected |
| The result measures resources on another scale. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | resource index | self reported well being | fail → pass |
| Minimum | 74 | 60 | pass (unchanged) |

**Why these senses matter**

- Basis · [health related well being](../../tables/entries/health-disease-disorder-condition-well-being.md) — The requested outcome is the participant's own account.
- Minimum · [welfare](../../tables/entries/good-benefit-welfare-harm-flourishing.md) — The numeric floor has meaning only for the stipulated welfare indicator.
- Context · [income attribution unit](../../tables/entries/equivalised-income.md) — A household value assigned to each member still describes household resources.

**Initial reading** · The number exceeds sixty on a different scale. Withhold the well-being classification.

**Change one input** · The original survey row supplies the participant's well-being score. It also happens to be 74.

**Basis of reported value** · resource index → self reported well being. All other check inputs stay fixed.

**Revised reading** · The score meets the study's reporting floor. It supplies no clinical assessment or causal link to resources.

Trace `wellbeing-scale-initial` (incomplete) → `wellbeing-scale-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
