# Which drawing could settle the question?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-drawing`

**For whom** · An exhibition designer comparing a model with drawings of a building.

Specify the frame in which the observation must hold. Check which relationships the representation retains there. Require a drawing that actually shows the feature at issue.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Frame | Frame of the supplied view | matches | Frame needed for the question | — |
| Features | Relationships represented | covers every item in | Relationships needed | — |

**Where to stop** · A drawing documents a representation. A measured survey or site inspection may be needed to confirm what was built.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the diagram support a measured change of position?](#orbit-view)
- [Does the proposal show all the market hall features in the heritage brief?](#saved-truss)

## Loft flight

**Does the slice show a stair passing under the loft?**

The sheet includes a stair and a loft. Its legend uses solid fill for cut material. The marked plane crosses the loft bay. Both features appear but only the loft is filled.

| Competing reading | Initially | After the change |
|---|---|---|
| Both intersections are documented in this slice. | rejected | selected |
| The stair may be behind the slice. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | loft bay | loft bay | pass (unchanged) |
| Features | loft | loft, stair | fail → pass |

**Why these senses matter**

- Frame · [section trace](../../tables/entries/building-section.md) — The question concerns the bay under the loft.
- Features · [section intersection](../../tables/entries/building-section.md) — Only filled elements count as intersecting this cut.
- Context · [design drawing](../../tables/entries/architectural-representation.md) — The sheet records the architect's intended arrangement.

**Initial reading** · The stair is visible. Its intersection with this plane is missing.

**Change one input** · A full resolution scan reveals the faint fill on the stair at this cut.

**Relationships represented** · loft → loft, stair. All other check inputs stay fixed.

**Revised reading** · The slice now shows both features at the specified bay. Clearance needs a separate dimension.

Trace `loft-flight-initial` (incomplete) → `loft-flight-revised` (complete).

## Clock window

**Are both clock windows at the same height above the square?**

Two elevation sheets show window centers six meters above a zero line. Both zeros are labeled plaza level. Each sheet identifies its center mark.

| Competing reading | Initially | After the change |
|---|---|---|
| The windows share a level above the square. | selected | rejected |
| The two zeros refer to different levels. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | plaza datum | plaza datum | pass → fail |
| Features | east center, west center | east center, west center | pass (unchanged) |

**Why these senses matter**

- Frame · [elevation datum](../../tables/entries/architectural-elevation.md) — A common height requires a common zero.
- Features · [facade alignment](../../tables/entries/architectural-elevation.md) — Each sheet must locate the same kind of point.
- Context · [picture plane](../../tables/entries/visual-viewpoint.md) — The vertical comparison takes place in the projected view.

**Initial reading** · Both centers are six meters above the same datum.

**Change one input** · A correction puts the west zero on a raised floor one meter above the plaza.

**Frame of the supplied view** · plaza datum → separate floor zeros. All other check inputs stay fixed.

**Revised reading** · The west center is seven meters above the plaza. Matching figures hid different origins.

Trace `clock-window-initial` (complete) → `clock-window-revised` (incomplete).

## Two beams

**Can the two beam lengths be compared from the pictorial sheet?**

The sheet identifies beams along axes U and V. The U legend gives a scale. A second legend is cut off. There is no declaration of equal scales.

| Competing reading | Initially | After the change |
|---|---|---|
| Both lengths can be recovered. | rejected | selected |
| An axis scale is missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | U and V | U and V | pass (unchanged) |
| Features | U scale | U scale, V scale | fail → pass |

**Why these senses matter**

- Frame · [axonometric axes](../../tables/entries/axonometric-drawing.md) — The two beams run in different directions.
- Features · [axis scale](../../tables/entries/axonometric-drawing.md) — Each direction requires a scale or an explicit equivalence.
- Context · [reference frame](../../tables/entries/geometric-reference-structure.md) — A reference frame fixes directions independently of lengths.

**Initial reading** · One beam is measurable. The other needs its own key.

**Change one input** · The foldout reveals a different V scale on the same sheet.

**Relationships represented** · U scale → U scale, V scale. All other check inputs stay fixed.

**Revised reading** · Convert each length with its own key before comparing them.

Trace `two-beams-initial` (incomplete) → `two-beams-revised` (complete).

## Orbit view

**Does the diagram support a measured change of position?**

Two dots occupy successive panels of a star chart. The axes rotate between panels. The legend gives the scale and the times. The comparison requires a fixed frame.

| Competing reading | Initially | After the change |
|---|---|---|
| The offsets can be compared as drawn. | rejected | selected |
| Rotation mixes the two coordinate frames. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | turning axes | fixed axes | fail → pass |
| Features | scale, times | scale, times | pass (unchanged) |

**Why these senses matter**

- Frame · [reference frame](../../tables/entries/geometric-reference-structure.md) — A coordinate difference needs the same directions at both times.
- Features · [representation](../../tables/entries/model-representation-simulation.md) — The chart labels both distance and observation time.
- Context · [axonometric axes](../../tables/entries/axonometric-drawing.md) — Projected axes tell a reader how to interpret displacement on the page.

**Initial reading** · Do not subtract the two offsets directly while the axes turn.

**Change one input** · A companion plot redraws both positions on one fixed grid at the same scale and times.

**Frame of the supplied view** · turning axes → fixed axes. All other check inputs stay fixed.

**Revised reading** · The two plotted offsets now support a displacement in the stated frame.

Trace `orbit-view-initial` (incomplete) → `orbit-view-revised` (complete).

## Saved truss

**Does the proposal show all the market hall features in the heritage brief?**

The community statement names the open span and exposed trusses. A reuse drawing shows the main hall with its full span. The roof space is cropped.

| Competing reading | Initially | After the change |
|---|---|---|
| Both features are present in the proposed hall. | rejected | selected |
| The visible span settles only part of the heritage question. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | main hall | main hall | pass (unchanged) |
| Features | open span | open span, exposed trusses | fail → pass |

**Why these senses matter**

- Frame · [character defining feature](../../tables/entries/adaptive-reuse.md) — The statement concerns the public hall itself.
- Features · [heritage](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — The community account values both the space and the visible structure.
- Context · [section intersection](../../tables/entries/building-section.md) — A cut through the roof can distinguish exposed structure from a hidden support.

**Initial reading** · The span survives on paper. The visibility of the trusses remains open.

**Change one input** · A roof section for the same proposal shows the trusses exposed over the open room.

**Relationships represented** · open span → open span, exposed trusses. All other check inputs stay fixed.

**Revised reading** · Both stated features appear in the proposal. The drawing cannot confirm the completed work.

Trace `saved-truss-initial` (incomplete) → `saved-truss-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
