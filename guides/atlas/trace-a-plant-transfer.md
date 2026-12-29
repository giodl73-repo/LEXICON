# What moved between the two observations?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-a-plant-transfer`

**For whom** · A reader interpreting a diagram of movement or development in a plant.

Identify the item or cohort that left the starting point, then the evidence for its arrival or subsequent fate. Require a link between records and separate the immediate event from later development.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Link | Unit followed at the second observation | matches | Unit named in the first observation | — |
| Destination | Events supported by the destination record | includes | Event required by the claim | — |

**Where to stop** · Joining observations does not identify the cause of failure at an unobserved step. A material balance and a reproductive history need different evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Orchard visit

**Does the photograph establish delivery to the tagged stigma?**

A bee visits blossom F. A second image of blossom F shows loose pollen on a petal. The caption claims deposition on the stigma.

| Competing reading | Initially | After the change |
|---|---|---|
| The images document delivery to the target surface. | rejected | selected |
| The pollen may only be visible on a petal. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Link | blossom f | blossom f | pass (unchanged) |
| Destination | petal | stigma | fail → pass |

**Why these senses matter**

- Link · [flower visit](../../tables/entries/pollen-transfer.md) — The later image must show the blossom that was visited.
- Destination · [pollen deposition](../../tables/entries/pollen-transfer.md) — Where pollen lands is decisive for this claim.
- Context · [biological species interaction](../../tables/entries/ecosystem-habitat-niche-food-web-interdependence.md) — The encounter supplies a possible transfer mechanism.

**Initial reading** · The visit is linked, but the pictured petal does not establish deposition on the stigma.

**Change one input** · A second angle from the same visit clearly shows pollen on the stigma as well.

**Events supported by the destination record** · petal → petal, stigma. All other check inputs stay fixed.

**Revised reading** · The photographs now support deposition there. Fertilization remains a separate question.

Trace `orchard-visit-initial` (incomplete) → `orchard-visit-revised` (complete).

## Spring root

**Can the spring arrow be assigned to the storage root as a source?**

An allocation chart identifies root R in spring. A linked transport summary reports net export from R for that period. A second root S shares the same shoot.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports a source role for R. | selected | rejected |
| The export may have come from S. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Link | root r | root r | pass → fail |
| Destination | spring export | spring export | pass (unchanged) |

**Why these senses matter**

- Link · [source organ](../../tables/entries/plant-source-sink.md) — The organ supplying the reported flow determines the role.
- Destination · [source sink reversal](../../tables/entries/plant-source-sink.md) — A previous season's storage cannot establish a spring reversal.
- Context · [flow](../../tables/entries/stock-flow-balance.md) — Net movement across the root boundary is the relevant quantity.

**Initial reading** · The labeled spring transfer supports R as a source during that period.

**Change one input** · The chart key was transposed. The linked export record actually names S.

**Unit followed at the second observation** · root r → root s. All other check inputs stay fixed.

**Revised reading** · Assign the recorded export to S. The spring role of R requires separate evidence.

Trace `spring-root-initial` (complete) → `spring-root-revised` (incomplete).

## East pine

**Does the far tray establish that seeds from the east pine reached the ridge?**

A tray on the ridge contains a pine seed. The map identifies an east pine and a second pine west of the tray. The deposition log has no source label.

| Competing reading | Initially | After the change |
|---|---|---|
| The east pine contributed a seed at ridge distance. | unresolved | rejected |
| The seed could have arrived from the west. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Link | **unknown** | east pine | unresolved → fail |
| Destination | ridge deposition | ridge deposition | pass (unchanged) |

**Why these senses matter**

- Link · [seed origin](../../tables/entries/seed-dispersal.md) — Distance from a parent requires identification of the source.
- Destination · [primary deposition](../../tables/entries/seed-dispersal.md) — The tray directly records arrival at the ridge.
- Context · [displacement](../../tables/entries/motion-measure.md) — Displacement is measured from a defined starting location.

**Initial reading** · Arrival is documented. Its displacement from the east pine remains unresolved.

**Change one input** · A recovered field label links this tracked seed to the west pine.

**Unit followed at the second observation** · **unknown** → west pine. All other check inputs stay fixed.

**Revised reading** · This seed supports a west-to-ridge transfer. Its arrival supplies no east-pine distance.

Trace `east-pine-initial` (incomplete) → `east-pine-revised` (incomplete).

## Tagged spur

**Can the ledger report retention of six fruit from the original sixty blossoms?**

Sixty blossoms were recorded on spur group A. A count of six young fruit on group B precedes thinning. The requested measure concerns group A after thinning.

| Competing reading | Initially | After the change |
|---|---|---|
| The six support a ten percent retained fraction. | rejected | rejected |
| The count belongs to a different group and stage. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Link | group b | group a | fail → pass |
| Destination | young fruit | post-thinning count | fail (unchanged) |

**Why these senses matter**

- Link · [flower denominator](../../tables/entries/orchard-fruit-set.md) — The blossom denominator fixes the marked group.
- Destination · [retained crop](../../tables/entries/orchard-fruit-set.md) — The retention date falls after a known removal.
- Context · [fraction](../../tables/entries/comparative-quantity.md) — The numerator must describe a subset of the stated cohort.

**Initial reading** · Neither the group nor the counting stage matches the proposed fraction.

**Change one input** · A duplicate tag register assigns the early six to A. The timing of the count stands.

**Unit followed at the second observation** · group b → group a. All other check inputs stay fixed.

**Revised reading** · The six now support a ten percent early set. A retained fraction still needs the later count.

Trace `tagged-spur-initial` (incomplete) → `tagged-spur-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
