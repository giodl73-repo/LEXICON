# Which stage of growth does the record establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-growth-stage`

**For whom** · A field observer comparing a plant response across seasons or sites.

State the event that would count as progress. Match the part of the plant or population at issue and locate the observations on either side of that event. Leave an unobserved interval open.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Event or structure observed | matches | Event or structure in the claim | — |
| Record | Available observations | covers every item in | Evidence needed to locate the transition | — |

**Where to stop** · The comparison locates a transition. Weather, damage or seed supply can each matter without being established as its cause.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two orchards

**Do both orchards bracket first open flower within the same week?**

The warm plot has closed buds Monday and open flowers Thursday. The cooler plot has closed buds Monday and a Thursday photograph filed under swollen buds. Both plots have one visit on each date.

| Competing reading | Initially | After the change |
|---|---|---|
| Both plots document the same transition during the week. | rejected | selected |
| The cooler plot documents an earlier phase only. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | bud swelling | open flower | fail → pass |
| Record | monday, thursday | monday, thursday | pass (unchanged) |

**Why these senses matter**

- Target · [phenophase definition](../../tables/entries/plant-phenophase.md) — The cooler plot determines whether both records use the flowering criterion.
- Record · [onset bracket](../../tables/entries/plant-phenophase.md) — The two visits bound the comparison in time.
- Context · [seasonal reference](../../tables/entries/climate-anomaly.md) — The common week anchors the seasonal comparison despite different temperatures.

**Initial reading** · The dates align, but the cooler plot lacks a recorded open flower.

**Change one input** · An uncropped copy shows open petals on the cooler tree. The recorder corrects the Thursday classification.

**Event or structure observed** · bud swelling → open flower. All other check inputs stay fixed.

**Revised reading** · Both plots bracket first bloom within the week. Neither record resolves which tree opened first.

Trace `two-orchards-initial` (incomplete) → `two-orchards-revised` (complete).

## Storm branch

**Did a marked lateral bud supply the new leader?**

A before image marks a bud at the third node. A later image appears to trace the new upright shoot to that node. The original tip snapped off during the storm.

| Competing reading | Initially | After the change |
|---|---|---|
| A surviving lateral bud supplied the leader. | selected | unresolved |
| The visible leader may belong to a neighboring stem. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | third node | third node | pass (unchanged) |
| Record | before, attachment | before, attachment | pass → fail |

**Why these senses matter**

- Target · [axillary bud](../../tables/entries/plant-regrowth.md) — The marked bud fixes the proposed point of origin.
- Record · [regrowth origin](../../tables/entries/plant-regrowth.md) — An attachment view links the later shoot with the earlier plant.
- Context · [biological development](../../tables/entries/organism-cell-gene-development-metabolism-disease-mechanism.md) — The question concerns development within this shrub.

**Initial reading** · The two views support the lateral origin if the apparent attachment is continuous.

**Change one input** · A side view reveals crossed stems and a hidden attachment under leaves.

**Available observations** · before, attachment → before. All other check inputs stay fixed.

**Revised reading** · The original bud is documented. The leader cannot yet be assigned to it or to the neighboring stem.

Trace `storm-branch-initial` (complete) → `storm-branch-revised` (incomplete).

## Clearing register

**Can the decline be located after germination in the north clearing?**

The north register starts with 60 seeds and ends with six established seedlings. A sheet with 48 germinations lacks a plot label. The south clearing was monitored in the same week.

| Competing reading | Initially | After the change |
|---|---|---|
| Most losses in the north occurred after germination. | unresolved | rejected |
| The intermediate count may describe a different clearing. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | **unknown** | north | unresolved → fail |
| Record | seed, intermediate, census | seed, intermediate, census | pass (unchanged) |

**Why these senses matter**

- Target · [germination event](../../tables/entries/seedling-recruitment.md) — The germination tally must belong to the cohort in question.
- Record · [seedling establishment](../../tables/entries/seedling-recruitment.md) — The three records could separate the two phases once linked.
- Context · [observation grain](../../tables/entries/ecological-disturbance.md) — A plot is the spatial unit of the claim.

**Initial reading** · The timing of the north losses remains open until the middle sheet is linked.

**Change one input** · The field notebook pairs the 48 germinations with a south plot label.

**Event or structure observed** · **unknown** → south. All other check inputs stay fixed.

**Revised reading** · Exclude that tally from the north comparison. North losses could have occurred on either side of germination.

Trace `clearing-register-initial` (incomplete) → `clearing-register-revised` (incomplete).

## Heat ledgers

**Do the two field ledgers permit direct comparison from emergence?**

Both use the same temperature series and formula. Field A starts at emergence. Field B starts at sowing. The checklist requires emergence dates and daily contributions for each field.

| Competing reading | Initially | After the change |
|---|---|---|
| The existing totals can be compared directly. | rejected | rejected |
| The totals include different stages. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | sowing | emergence | fail (unchanged) |
| Record | daily contributions | daily contributions, emergence dates | fail → pass |

**Why these senses matter**

- Target · [accumulation origin](../../tables/entries/thermal-time.md) — The start in field B must match the event used in A.
- Record · [daily heat contribution](../../tables/entries/thermal-time.md) — Daily values alone cannot locate the common start.
- Context · [time interval](../../tables/entries/temporal-organization.md) — A cumulative measure has a beginning as well as an endpoint.

**Initial reading** · Both the starting convention and missing dates prevent direct comparison.

**Change one input** · A field note supplies both emergence dates without altering the reported totals.

**Available observations** · daily contributions → daily contributions, emergence dates. All other check inputs stay fixed.

**Revised reading** · The dates now allow a recalculation. The existing field B total still includes time before emergence.

Trace `heat-ledgers-initial` (incomplete) → `heat-ledgers-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
