# Is the same unit still in view at the second count?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-counted-unit`

**For whom** · A reader tracing persistence through a change in the census or observation interval.

Name the unit that can survive or continue, establish how it can be recognized again, and inspect what else could remove it from view. Separate unknown outcomes from confirmed exits.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit represented in the follow-up | matches | Unit tracked from the first record | — |
| Loss | Unresolved ways to disappear from the record | shares nothing with | Losses that would confound the inference | — |

**Where to stop** · A repeated survey can describe turnover in observed units. Survival, demographic change and organizational continuity each need their own account of loss.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Late nests

**Can these nest histories be used as complete records from initiation?**

The histories follow individual nesting attempts. A subset appears for the first time near fledging. All have documented outcomes once found.

| Competing reading | Initially | After the change |
|---|---|---|
| The register contains complete attempts. | rejected | selected |
| Late entry hides the beginning of some attempts. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | nest attempt | nest attempt | pass (unchanged) |
| Loss | late entry | late entry, unknown fate | fail → pass |

**Why these senses matter**

- Unit · [nest discovery](../../tables/entries/nest-survival.md) — The follow-up continues to refer to the original nesting attempt.
- Loss · [nest exposure](../../tables/entries/nest-survival.md) — A full-history review needs the earlier exposure as well as the outcome.
- Context · [duration](../../tables/entries/temporal-organization.md) — Observed exposure can be shorter than total nesting duration.

**Initial reading** · Keep the late discoveries as partial histories. Their successful outcomes do not restore missing exposure.

**Change one input** · Archived observations supply the initiation and uninterrupted histories of every late discovery in this register.

**Unresolved ways to disappear from the record** · late entry → none found. All other check inputs stay fixed.

**Revised reading** · The linked histories now cover each registered attempt from initiation. Unfound nests remain outside this conclusion.

Trace `late-nests-initial` (incomplete) → `late-nests-revised` (complete).

## Headland returns

**Can a fall in local returns be attributed solely to mortality?**

The register tracks the same marked birds each year. Complete local detection is assumed in this exercise. The reviewer lacks a report on movement beyond the headland.

| Competing reading | Initially | After the change |
|---|---|---|
| Mortality accounts for every missing bird. | unresolved | rejected |
| Some birds may have left permanently. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | marked birds | marked birds | pass (unchanged) |
| Loss | **unknown** | permanent departures, missed local birds | unresolved → fail |

**Why these senses matter**

- Unit · [local retention](../../tables/entries/apparent-survival.md) — The returns refer to the initial set of individuals.
- Loss · [permanent emigration](../../tables/entries/apparent-survival.md) — Mortality alone requires the competing routes out of view to be excluded.
- Context · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — Encounter probability depends on being available in the local area.

**Initial reading** · The mortality reading is unresolved even under the assumed local detection rule.

**Change one input** · Verified encounters show two missing birds breeding permanently in another colony.

**Unresolved ways to disappear from the record** · **unknown** → permanent departures. All other check inputs stay fixed.

**Revised reading** · Departure accounts for at least two local losses. The remaining losses need their own evidence.

Trace `headland-returns-initial` (incomplete) → `headland-returns-revised` (incomplete).

## Island yearlings

**Does the second tally follow the island's original yearlings?**

The first census records the spring 2021 birth group in spring 2022. The second table selects yearlings in spring 2023. The island group is closed in this exercise and ages are verified.

| Competing reading | Initially | After the change |
|---|---|---|
| The later tally follows the original birth group. | rejected | selected |
| It describes a new generation of yearlings. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | born 2022 | born 2021 | fail → pass |
| Loss | none found | age uncertainty, untracked migration | pass (unchanged) |

**Why these senses matter**

- Unit · [cohort progression](../../tables/entries/population-age-structure.md) — Birth year fixes the unit across census dates.
- Loss · [age assignment error](../../tables/entries/population-age-structure.md) — The exercise removes the two listed sources of ambiguity.
- Context · [stratifying variable](../../tables/entries/stratification-aggregation.md) — Age at a date is a changing grouping variable.

**Initial reading** · The second yearling count describes a later birth cohort.

**Change one input** · The analyst selects the two-year-olds in the spring 2023 census.

**Unit represented in the follow-up** · born 2022 → born 2021. All other check inputs stay fixed.

**Revised reading** · The revised tally follows the original birth cohort under the stated assumptions.

Trace `island-yearlings-initial` (incomplete) → `island-yearlings-revised` (complete).

## Three parcels

**Does the follow-up identify one continuing operation?**

Both census files group three parcels under one operating unit. A reviewed management register originally shows no split or transfer. The comparison requires continuity of management.

| Competing reading | Initially | After the change |
|---|---|---|
| The three parcels belong to one continuing operation. | selected | rejected |
| A management split may be hidden by the land record. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | operation | operation | pass (unchanged) |
| Loss | none found | management split, unlinked transfer | pass → fail |

**Why these senses matter**

- Unit · [operating unit](../../tables/entries/farm-census-unit.md) — Both files use management as the counting unit.
- Loss · [operation continuity](../../tables/entries/farm-census-unit.md) — A split would break the assumption of one continuing operation.
- Context · [census universe](../../tables/entries/census-coverage.md) — Both years apply the same eligibility definition.

**Initial reading** · The register supports continuity under the stated management rule.

**Change one input** · An amendment shows that a tenant began to manage one tract independently before the second census.

**Unresolved ways to disappear from the record** · none found → management split. All other check inputs stay fixed.

**Revised reading** · Reconcile the operation records with the split. Unchanged parcel boundaries cannot settle continuity.

Trace `three-parcels-initial` (complete) → `three-parcels-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
