# Where in the textile did the pattern enter?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-thread`

**For whom** · A textile cataloger comparing a sample with a workshop description.

Locate the feature on the material or in the production sequence. Check for the physical traces that must accompany that account. Test different parts of a composite textile separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Material or stage examined | matches | Basis required for the account | — |
| Traces | Evidence on record | covers every item in | Evidence needed for the distinction | — |

**Where to stop** · A match on one sample cannot establish the history of the whole cloth, place of manufacture or identity of a maker.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the sample card support thirty percent wool by dry mass?](#fleece-fraction)

## Sixth pick

**Does the blue band change the crossing pattern?**

A swatch shows alternating red and blue bands. A chart claims a new repeat in blue. One thread path has been traced in blue. The red comparison is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The chart demonstrates a change in structure. | rejected | selected |
| The chart establishes only a color change so far. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | thread crossings | thread crossings | pass (unchanged) |
| Traces | blue path | blue path, red path | fail → pass |

**Why these senses matter**

- Basis · [interlacement](../../tables/entries/weave-structure.md) — Interlacement can change independently of hue.
- Traces · [weave repeat](../../tables/entries/weave-structure.md) — A claim of difference needs both paths.
- Context · [regularity](../../tables/entries/pattern-regularity-motif-template-pattern-formation.md) — A visible regularity can arise from several structures.

**Initial reading** · The blue path alone cannot establish a change.

**Change one input** · A matching trace shows single alternation in red and a repeated over-two sequence in blue.

**Evidence on record** · blue path → blue path, red path. All other check inputs stay fixed.

**Revised reading** · The differing sequences establish a structural change in the sampled bands.

Trace `sixth-pick-initial` (incomplete) → `sixth-pick-revised` (complete).

## Tied bundle

**Did the workshop protect the yarn before weaving the scarf?**

A bundle from the scarf batch shows tied yarn. The record names the yarn stage and includes the ties and a batch match.

| Competing reading | Initially | After the change |
|---|---|---|
| The records support yarn resist for this scarf. | selected | rejected |
| The recorded operation happened on finished cloth. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | yarn | yarn | pass → fail |
| Traces | ties, batch match | ties, batch match | pass (unchanged) |

**Why these senses matter**

- Basis · [resist stage](../../tables/entries/resist-dyeing.md) — The proposed sequence needs protection before weaving.
- Traces · [resist material](../../tables/entries/resist-dyeing.md) — The ties show a barrier and the number links it to this batch.
- Context · [workshop execution](../../tables/entries/workshop-production.md) — A workshop can apply different processes within the same design.

**Initial reading** · The dated bundle record supports protection at the yarn stage.

**Change one input** · The full description identifies the tied bundle as a folded finished scarf from that batch.

**Material or stage examined** · yarn → finished cloth. All other check inputs stay fixed.

**Revised reading** · The tie evidence survives. Its position in the sequence supports cloth resist.

Trace `tied-bundle-initial` (complete) → `tied-bundle-revised` (incomplete).

## Red petal

**Is the red petal an added stitched motif?**

A continuous ground runs beneath the petal. A reverse photograph shows red entry points. The cataloger asks for a return path as well.

| Competing reading | Initially | After the change |
|---|---|---|
| The recorded path supports added stitches. | rejected | selected |
| The path is only partly documented. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | existing ground | existing ground | pass (unchanged) |
| Traces | entry points | entry points, return path | fail → pass |

**Why these senses matter**

- Basis · [embroidery base](../../tables/entries/embroidery-ground.md) — The flower is being tested as an addition to a textile.
- Traces · [stitch path](../../tables/entries/embroidery-ground.md) — The reverse must connect the red marks as a stitch.
- Context · [intervention record](../../tables/entries/conservation-restoration.md) — Repairs can add stitches much later than the original design.

**Initial reading** · The ground is visible, but the marks are still disconnected.

**Change one input** · An adjoining image follows the same red thread back through the ground to the next petal.

**Evidence on record** · entry points → entry points, return path. All other check inputs stay fixed.

**Revised reading** · The connected path supports embroidery. A later repair remains possible.

Trace `red-petal-initial` (incomplete) → `red-petal-revised` (complete).

## Fleece fraction

**Does the sample card support thirty percent wool by dry mass?**

The numerator is 30 grams of dry wool. A scale records 100 grams for the whole damp swatch. Both readings are labeled and the tare was removed.

| Competing reading | Initially | After the change |
|---|---|---|
| The two masses support a dry fraction of thirty percent. | rejected | selected |
| The denominator includes moisture on a different basis. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | damp whole | dry whole | fail → pass |
| Traces | wool mass, total mass, tare | wool mass, total mass, tare | pass (unchanged) |

**Why these senses matter**

- Basis · [mass fraction](../../tables/entries/amount-concentration-composition.md) — The component and total must refer to the same material condition.
- Traces · [mass](../../tables/entries/matter-load-measure.md) — The fraction requires both net masses.
- Context · [resist stage](../../tables/entries/resist-dyeing.md) — The stage of measurement can matter even when the label follows the same sample.

**Initial reading** · Thirty divided by one hundred mixes dry and damp material.

**Change one input** · A log correction confirms the whole sample was already dry at the recorded 100 grams.

**Material or stage examined** · damp whole → dry whole. All other check inputs stay fixed.

**Revised reading** · The two dry masses now give 30 percent wool by mass for this sample.

Trace `fleece-fraction-initial` (incomplete) → `fleece-fraction-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
