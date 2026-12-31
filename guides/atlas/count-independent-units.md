# How many independent comparisons did the design buy?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `count-independent-units`

**For whom** · An analyst reviewing a claim about the size of a study.

Identify the unit that received a condition or entered a sample independently. Compare that unit with the analysis unit. Count distinct contributing units at the relevant level and compare the count with the study's own minimum.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Level | Unit used in the proposed count | matches | Unit specified by the design | — |
| Count | Distinct contributing units at that level | is at least | Minimum in the study plan | units |

**Where to stop** · A declared minimum is a local design requirement. Passing it does not establish adequate statistical power. Dependence, losses and the allocation procedure still matter.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Kiln tiles

**Did the trial reach its six independent units for the firing comparison?**

Six kiln loads each received a separately assigned firing schedule. The trial measured twenty tiles in each load. The analyst reports 120 units for a plan that requires six independently assigned loads in total.

| Competing reading | Initially | After the change |
|---|---|---|
| The report counts the right unit. | rejected | selected |
| The report promotes tile subsamples to independent assignments. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | tile | kiln load | fail → pass |
| Count | 6 | 6 | pass (unchanged) |

**Why these senses matter**

- Level · [treatment delivery unit](../../tables/entries/pseudoreplication.md) — The schedule can change between loads and is common to the tiles inside one.
- Count · [replication count](../../tables/entries/pseudoreplication.md) — Six loads carry distinct schedule assignments.
- Context · [experimental unit](../../tables/entries/experimental-comparison.md) — The experimental unit follows the firing schedule.

**Initial reading** · The study has six loads, enough for its stated count. The analysis mislabels the 120 tiles as the assigned units.

**Change one input** · The revised analysis reports one load mean for each independently fired batch.

**Unit used in the proposed count** · tile → kiln load. All other check inputs stay fixed.

**Revised reading** · The six means match the design level and the declared minimum. Retain the tile readings to describe variation within each load.

Trace `kiln-tiles-initial` (incomplete) → `kiln-tiles-revised` (complete).

## Two weighings

**Are there twelve usable before-and-after weights for the parcels?**

The clerk requires twelve complete parcel pairs. Twelve arrival slips and twelve departure slips exist. One arrival key has no departure match and a new parcel appears at departure.

| Competing reading | Initially | After the change |
|---|---|---|
| The matched file reaches the planned size. | rejected | selected |
| Two slips belong to different parcels and leave the file one pair short. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | parcel pair | parcel pair | pass (unchanged) |
| Count | 11 | 12 | fail → pass |

**Why these senses matter**

- Level · [pairing key](../../tables/entries/paired-comparison.md) — A persistent parcel identifier links readings.
- Count · [complete pair](../../tables/entries/paired-comparison.md) — Only complete matches provide the required differences.
- Context · [match](../../tables/entries/similarity-difference-analogy-equivalence-match.md) — An equal weight cannot substitute for parcel identity.

**Initial reading** · The paired file has eleven differences. Expose the two unmatched slips.

**Change one input** · A custody ledger shows the unmatched departure used a replacement label for the unmatched arrival. Both labels refer uniquely to one parcel.

**Distinct contributing units at that level** · 11 → 12. All other check inputs stay fixed.

**Revised reading** · The verified link supplies the twelfth pair. Compare departure minus arrival in every pair.

Trace `two-weighings-initial` (incomplete) → `two-weighings-revised` (complete).

## Oven runs

**Do the surviving runs meet the plan for comparing oven temperature?**

The plan asks for eight independent oven runs. Temperature is set by run and surface finish by panel. Eight runs initially have complete summaries, each based on four panels.

| Competing reading | Initially | After the change |
|---|---|---|
| The temperature summaries meet the run-count rule. | selected | rejected |
| A run may be unusable even if some panels still have readings. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | oven run | oven run | pass (unchanged) |
| Count | 8 | 8 | pass → fail |

**Why these senses matter**

- Level · [whole plot assignment](../../tables/entries/split-plot-design.md) — The temperature setting belongs to the entire run.
- Count · [whole plot error](../../tables/entries/split-plot-design.md) — The plan counts usable run summaries in its temperature comparison.
- Context · [allocation implementation](../../tables/entries/random-allocation.md) — The actual assignments establish which panels share a setting.

**Initial reading** · Eight summaries meet the declared count. Panel numbers do not enlarge it.

**Change one input** · An audit excludes one run after discovering its temperature record belongs to the preceding run.

**Distinct contributing units at that level** · 8 → 7. All other check inputs stay fixed.

**Revised reading** · Seven usable runs remain. The thirty-two original panel observations cannot restore the missing assignment record.

Trace `oven-runs-initial` (complete) → `oven-runs-revised` (incomplete).

## Library branches

**Does the reading survey cover the ten independently drawn branches the protocol requires?**

A city selected twelve branches and received forms marked with individual desk codes. The analyst uses desks as the first-stage unit. The directory connecting desks to branches is unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The desk file demonstrates the planned branch coverage. | rejected | rejected |
| Several desks could come from one branch. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | desk | branch | fail (unchanged) |
| Count | **unknown** | 10 | unresolved → fail |

**Why these senses matter**

- Level · [primary sampling unit](../../tables/entries/cluster-sampling.md) — The city selected branches in the first draw.
- Count · [contributing cluster](../../tables/entries/cluster-sampling.md) — Branch-level response requires an authenticated mapping from desks.
- Context · [sampling frame](../../tables/entries/sampling-generalization.md) — The original list enumerates branches eligible for selection.

**Initial reading** · The desk count uses the wrong level. The number of distinct responding branches is still open.

**Change one input** · The directory ties all returned forms to nine branches.

**Distinct contributing units at that level** · **unknown** → 9. All other check inputs stay fixed.

**Revised reading** · The response count falls one branch short. Correcting the unit label afterwards would still leave the missing coverage.

Trace `library-branches-initial` (incomplete) → `library-branches-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
