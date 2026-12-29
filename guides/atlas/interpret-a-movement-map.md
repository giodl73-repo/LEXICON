# Which movements does a wildlife map support?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `interpret-a-movement-map`

**For whom** · A conservation planner comparing a proposed route with observations of moving animals.

Fix the spatial and temporal extent of the claim. Identify the locations available to the animal, the tracks that connect them and gaps in observation. Decide whether a narrower map would support the conclusion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Scope | Extent of the movement evidence | matches | Extent of the claim | — |
| Support | Documented pieces of the movement account | covers every item in | Pieces needed for the interpretation | — |

**Where to stop** · A path can establish use by a tracked animal. A population preference or durable connection requires a broader sampling argument.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## April lake

**Is the lake a documented stopover on the spring trip?**

A spring track shows arrival at the lake and a cluster of fixes over three days. The file ends on the third day. The destination lies farther north.

| Competing reading | Initially | After the change |
|---|---|---|
| The track documents a temporary stop on a longer trip. | unresolved | selected |
| The record may end during a longer residence. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | spring trip | spring trip | pass (unchanged) |
| Support | arrival, pause | arrival, pause, onward travel | fail → pass |

**Why these senses matter**

- Scope · [seasonal range](../../tables/entries/animal-migration.md) — The seasonal movement under review is the spring journey.
- Support · [stopover use](../../tables/entries/animal-migration.md) — A pause needs a subsequent movement to be identifiable as a stopover here.
- Context · [position](../../tables/entries/motion-measure.md) — Each fix supplies a position, with time and sequence establishing movement.

**Initial reading** · The cluster supports a stay. Its role in the journey remains uncertain.

**Change one input** · A later segment from the same transmitter shows departure north on day four and arrival at the summer range.

**Documented pieces of the movement account** · arrival, pause → arrival, pause, onward travel. All other check inputs stay fixed.

**Revised reading** · The continued journey supports a stopover interpretation for this animal and season.

Trace `april-lake-initial` (incomplete) → `april-lake-revised` (complete).

## Fenced pasture

**Does the pasture comparison use the accessible land for this herd?**

The location sample comes from a fenced valley. A land inventory supplies meadow and scrub shares for the entire watershed. Both files identify the same classes.

| Competing reading | Initially | After the change |
|---|---|---|
| The inventory gives an appropriate availability denominator. | rejected | selected |
| Land across the fence can distort the contrast. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | watershed | fenced valley | fail → pass |
| Support | meadow, scrub | meadow, scrub | pass (unchanged) |

**Why these senses matter**

- Scope · [available habitat](../../tables/entries/resource-selection.md) — The herd's opportunity set is bounded by the valley fence.
- Support · [recorded use](../../tables/entries/resource-selection.md) — Both used habitat categories must have comparable inventory classes.
- Context · [habitat](../../tables/entries/ecosystem-habitat-niche-food-web-interdependence.md) — The habitat labels must describe environments the herd could reach.

**Initial reading** · The categories align but the watershed inventory includes inaccessible alternatives.

**Change one input** · A new tabulation restricts both available shares to the fenced valley.

**Extent of the movement evidence** · watershed → fenced valley. All other check inputs stay fixed.

**Revised reading** · The availability set now matches the herd's extent. Compare observed use with those revised shares.

Trace `fenced-pasture-initial` (incomplete) → `fenced-pasture-revised` (complete).

## Fox season

**Can the atlas label this contour as a full-year estimate?**

The file lists monthly fixes throughout the year, a recorded contour level and a named estimator. Review requires a full year of observations with both method details.

| Competing reading | Initially | After the change |
|---|---|---|
| The annual label meets the atlas rule. | selected | rejected |
| The sample may represent a single season. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | full year | full year | pass → fail |
| Support | estimator, level | estimator, level | pass (unchanged) |

**Why these senses matter**

- Scope · [relocation sample](../../tables/entries/animal-home-range.md) — A seasonal sample would narrow the scope of the label.
- Support · [range contour](../../tables/entries/animal-home-range.md) — The contour is interpretable only with both its method and level.
- Context · [study extent](../../tables/entries/ecological-disturbance.md) — The study extent constrains which period the mapped activity represents.

**Initial reading** · The file supports the requested full-year label under the stated metadata rule.

**Change one input** · The apparent monthly sequence consists of repeated exports of the same summer fixes.

**Extent of the movement evidence** · full year → summer. All other check inputs stay fixed.

**Revised reading** · Relabel the contour for summer. The method description remains usable.

Trace `fox-season-initial` (complete) → `fox-season-revised` (incomplete).

## Rail gap

**Does the greenway map establish movement between both woods?**

The corridor model spans the western and eastern woods. Track data cover the western approach only. The map shows an unobserved rail crossing between them.

| Competing reading | Initially | After the change |
|---|---|---|
| Observed movement supports the entire proposed link. | rejected | rejected |
| The eastern approach and the crossing remain undocumented. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | west approach | both woods | fail → pass |
| Support | approach | approach, completed crossing | fail (unchanged) |

**Why these senses matter**

- Scope · [landscape patch](../../tables/entries/wildlife-connectivity.md) — The two endpoints define the geographic span of the claim.
- Support · [functional connectivity](../../tables/entries/wildlife-connectivity.md) — Movement evidence must connect the approaches through the rail gap.
- Context · [regional delineation](../../tables/entries/regionalization.md) — The endpoints fix the boundary of the proposed connection.

**Initial reading** · The modeled link extends beyond the observations on both counts.

**Change one input** · A second survey supplies positions throughout both woods. The rail gap still has no through-track.

**Extent of the movement evidence** · west approach → both woods. All other check inputs stay fixed.

**Revised reading** · The spatial coverage now spans both woods. Separate observations on either side leave a completed passage unproven.

Trace `rail-gap-initial` (incomplete) → `rail-gap-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
