# Does a workshop result address the specification?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `match-the-specification`

**For whom** · A model maker comparing a measurement with the limits for a mock-up.

Name the exact characteristic on the inspection sheet. Express its reported value in micrometers. Compare only with a maximum for that same characteristic.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Characteristic | Reported characteristic | matches | Characteristic in the limit | — |
| Value | Reported value | is at most | Maximum for this exercise | micrometers |

**Where to stop** · This screen compares reported values. It leaves measurement uncertainty, function, lower limits and any formal acceptance decision to the project's own rules.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Is the microscope scale fine enough for the demonstration?](#scale-division)

## Loose hinge

**Does the hinge study bound the largest possible clearance?**

The mock-up limit is 60 micrometers of diametral clearance. A report lists 48 for a test pair. The editor needs the largest difference over all permitted pairs.

| Competing reading | Initially | After the change |
|---|---|---|
| The result supports the upper bound on the whole set. | rejected | selected |
| The result describes only a trial pair. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Characteristic | trial pair | extreme pair | fail → pass |
| Value | 48 | 60 | pass (unchanged) |

**Why these senses matter**

- Characteristic · [mating surfaces](../../tables/entries/clearance-fit.md) — The report needs the largest allowed hole paired with the smallest allowed pin.
- Value · [loosest pair](../../tables/entries/clearance-fit.md) — The number must describe the largest possible difference.
- Context · [design trial](../../tables/entries/design-prototype.md) — A trial establishes something about the parts actually assembled.

**Initial reading** · The sample is below sixty. The largest possible gap remains open.

**Change one input** · An attached limit table identifies 48 as the largest allowed hole minus the smallest allowed pin as well.

**Reported characteristic** · trial pair → extreme pair. All other check inputs stay fixed.

**Revised reading** · The upper bound holds for the specified sizes. The tightest pair still needs a separate check.

Trace `loose-hinge-initial` (incomplete) → `loose-hinge-revised` (complete).

## Matte rim

**Does the rim pass the workshop's arithmetic roughness screen?**

The drawing caps arithmetic mean roughness at 3 micrometers. The inspection sheet reports 2 for that parameter with the requested trace settings.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported number meets the stated screen. | selected | rejected |
| The inspector reported another statistic. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Characteristic | arithmetic mean | arithmetic mean | pass → fail |
| Value | 2 | 3 | pass (unchanged) |

**Why these senses matter**

- Characteristic · [roughness parameter](../../tables/entries/surface-roughness.md) — The limit concerns the mean of absolute profile deviations.
- Value · [roughness value](../../tables/entries/surface-roughness.md) — A value of two lies below the specified three.
- Context · [instrument resolution](../../tables/entries/measurement-quality.md) — Resolution still matters when two summaries are close.

**Initial reading** · The report fits both the named parameter and the limit.

**Change one input** · A correction identifies the value as root mean square roughness.

**Reported characteristic** · arithmetic mean → root mean square. All other check inputs stay fixed.

**Revised reading** · The sheet no longer provides the statistic requested. Obtain the arithmetic result for the record.

Trace `matte-rim-initial` (complete) → `matte-rim-revised` (incomplete).

## Unequal slot

**Does the slot drawing keep its entire tolerance within a 70 micrometer budget?**

The budget applies to total width. A slot permits 20 micrometers below nominal and 60 above. The drafter reports the full interval as 80.

| Competing reading | Initially | After the change |
|---|---|---|
| The width fits the budget. | rejected | selected |
| The interval is wider than allowed. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Characteristic | full interval | full interval | pass (unchanged) |
| Value | 80 | 70 | fail → pass |

**Why these senses matter**

- Characteristic · [upper deviation](../../tables/entries/dimensional-tolerance.md) — Both offsets enter the width even when they differ.
- Value · [tolerance width](../../tables/entries/dimensional-tolerance.md) — The span between the two limits is eighty.
- Context · [requirement](../../tables/entries/requirement-specification-verification-validation.md) — The design requirement concerns variation across permitted parts.

**Initial reading** · The proposed interval exceeds the budget by ten.

**Change one input** · The drawing reduces the upper offset to 50 micrometers and keeps the lower offset unchanged.

**Reported value** · 80 → 70. All other check inputs stay fixed.

**Revised reading** · The total is now seventy, exactly the allowed width.

Trace `unequal-slot-initial` (incomplete) → `unequal-slot-revised` (complete).

## Scale division

**Is the microscope scale fine enough for the demonstration?**

A teacher asks for a display step of at most 5 micrometers. A brochure reports accuracy of 3 micrometers. The screen advances in unmarked steps.

| Competing reading | Initially | After the change |
|---|---|---|
| The brochure supplies the required resolution. | rejected | selected |
| The cited figure describes a different characteristic. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Characteristic | accuracy | display step | fail → pass |
| Value | 3 | 5 | pass (unchanged) |

**Why these senses matter**

- Characteristic · [instrument resolution](../../tables/entries/measurement-quality.md) — The smallest display increment and accuracy describe different properties.
- Value · [tolerance](../../tables/entries/evaluation-measure-scale-criterion.md) — The teacher's tolerance applies to the step size.
- Context · [tolerance width](../../tables/entries/dimensional-tolerance.md) — The allowed interval on a part also has to be distinguished from an instrument property.

**Initial reading** · Three is small enough as a number. Its label does not answer the teacher's question.

**Change one input** · A separate display specification gives a step of 3 micrometers.

**Reported characteristic** · accuracy → display step. All other check inputs stay fixed.

**Revised reading** · The display meets the classroom criterion. Its accuracy still has a separate basis.

Trace `scale-division-initial` (incomplete) → `scale-division-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
