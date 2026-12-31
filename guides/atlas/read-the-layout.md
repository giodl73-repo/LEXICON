# Does the layout show what the designer says it shows?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-layout`

**For whom** · A design critic comparing a proposed reading with a viewer's report.

Name the relation the design should convey. Check the visible cue in the final format, then compare a recorded response with that prediction. Distinguish the designer's goal from the reader's experience.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Cue | Cues visible in the reproduction | includes | Cue proposed as operative | — |
| Response | Reported organization | matches | Predicted organization | — |

**Where to stop** · A single response can contradict a universal claim. It supplies little evidence for how often a reading occurs in a larger audience.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the critic attribute a judgment of calm to muted contrast?](#quiet-room)

## Black birds

**Did the reader assign the border to the white leaf?**

A printed mark has black birds around a white leaf. The critic predicts that the shared outline will appear to belong to the leaf at first glance. The reader first assigns the edge to a bird.

| Competing reading | Initially | After the change |
|---|---|---|
| The predicted first reading occurred. | rejected | selected |
| The first report gives the edge to the birds. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | shared outline, contrast | shared outline | pass (unchanged) |
| Response | birds | leaf | fail → pass |

**Why these senses matter**

- Cue · [shared contour](../../tables/entries/figure-ground.md) — The proposed cue survives in print.
- Response · [border ownership](../../tables/entries/figure-ground.md) — The question concerns the reader's first organization of the border.
- Context · [perceptual organization](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — A single stimulus can support several organizations.

**Initial reading** · The cue is present but the first report favors the birds.

**Change one input** · A corrected transcript puts the edge with the leaf initially. The reader assigns it to the birds after a pause.

**Reported organization** · birds → leaf. All other check inputs stay fixed.

**Revised reading** · This report matches the prediction. The later switch still matters.

Trace `black-birds-initial` (incomplete) → `black-birds-revised` (complete).

## Small door

**Does the copy support a size explanation for noticing the room number first?**

A full poster puts the room number in larger type than the event name. A visitor shown that poster reports the room first. The designer attributes the result to size.

| Competing reading | Initially | After the change |
|---|---|---|
| The report and layout fit the proposed size cue. | selected | rejected |
| The copy lacks the difference in size needed for that explanation. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | larger number, red ink | larger number | pass → fail |
| Response | room | room | pass (unchanged) |

**Why these senses matter**

- Cue · [prominence cue](../../tables/entries/visual-hierarchy.md) — Relative type size is the cue under review.
- Response · [first notice](../../tables/entries/visual-hierarchy.md) — The first notice is the outcome claimed.
- Context · [orienting cue](../../tables/entries/selective-attention.md) — A cue can orient attention without explaining the whole response.

**Initial reading** · This report fits the suggestion. Color would also be worth testing before attributing the effect to size.

**Change one input** · The test copy turns out to have equalized type sizes while retaining red ink on the room number.

**Cues visible in the reproduction** · larger number, red ink → red ink. All other check inputs stay fixed.

**Revised reading** · The visitor still noticed the room. Relative size cannot explain this copy.

Trace `small-door-initial` (complete) → `small-door-revised` (incomplete).

## Pair prices

**Did a reader group each price with the item to its left?**

The proof leaves tight horizontal gaps and larger vertical gaps. The tester records row pairs. A second note describes the colors without discussing grouping.

| Competing reading | Initially | After the change |
|---|---|---|
| The first report confirms row grouping. | selected | unresolved |
| The first report confirms column grouping. | rejected | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | small horizontal gap, alternating colors | small horizontal gap | pass (unchanged) |
| Response | rows | rows | pass → unresolved |

**Why these senses matter**

- Cue · [proximity cue](../../tables/entries/visual-grouping.md) — Proximity favors pairs along a row in this layout.
- Response · [reported group](../../tables/entries/visual-grouping.md) — The test asks what the reader grouped.
- Context · [palette discriminability](../../tables/entries/color-scale.md) — Color differences may supply a competing signal.

**Initial reading** · The recorded pairs agree with the row prediction.

**Change one input** · The tester withdraws the pairing note as a copy from another trial. Only the color note survives.

**Reported organization** · rows → **unknown**. All other check inputs stay fixed.

**Revised reading** · Spacing still suggests rows. The actual grouping in this trial is unknown.

Trace `pair-prices-initial` (complete) → `pair-prices-revised` (incomplete).

## Quiet room

**Can the critic attribute a judgment of calm to muted contrast?**

A reviewer calls an interior calm. The proposed explanation invokes muted contrast. The reviewer's description mentions a bright checkerboard and sharp boundaries.

| Competing reading | Initially | After the change |
|---|---|---|
| The described appearance and the judgment fit the explanation. | rejected | selected |
| The judgment is recorded without the proposed visual basis. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | sharp edges, checkerboard | muted contrast | fail → pass |
| Response | calm | calm | pass (unchanged) |

**Why these senses matter**

- Cue · [appearance](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — The account requires a particular appearance in the reviewed room.
- Response · [aesthetic judgment](../../tables/entries/aesthetic-property-experience-judgment-taste-value.md) — The response concerns the quality attributed to the room.
- Context · [prominence cue](../../tables/entries/visual-hierarchy.md) — A proposed emphasis needs an observable cue to support it.

**Initial reading** · The judgment stands. The reported contrast does not fit the explanation.

**Change one input** · A transcription correction assigns the checkerboard to the lobby. The reviewer describes muted contrast in the room itself.

**Cues visible in the reproduction** · sharp edges, checkerboard → muted contrast. All other check inputs stay fixed.

**Revised reading** · Appearance and judgment now agree with the explanation. The report cannot establish causation.

Trace `quiet-room-initial` (incomplete) → `quiet-room-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
