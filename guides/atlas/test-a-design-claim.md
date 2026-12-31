# What can this drawing or prototype establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-a-design-claim`

**For whom** · A designer deciding whether a representation answers a physical fit question.

Choose the physical interface and a tolerance for this decision. Verify that the representation includes the controlling features, then compare the largest unresolved dimensional error with the tolerance. Use full-size equivalents throughout.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Features | Features represented | covers every item in | Features that control fit | — |
| Error | Maximum error at full size | is at most | Largest error allowed | millimeters |

**Where to stop** · The tolerance is an editorial requirement of each fictional brief. Passing means that the model is detailed enough for that question. Final fit still requires checking the measured clearance against the intended object.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Folding stage

**Can the new stage pass through the old doorway?**

A design drawing shows an opening of 940 mm for a 925 mm stage. The study requires error no greater than 5 mm. The drawing includes the frame and stops. Field notes allow 25 mm of deviation.

| Competing reading | Initially | After the change |
|---|---|---|
| The measurement establishes a positive gap to the requested precision. | rejected | selected |
| The built opening could be smaller than the stage. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Features | frame, stops | frame, stops | pass (unchanged) |
| Error | 25 | 5 | fail → pass |

**Why these senses matter**

- Features · [construction detail](../../tables/entries/architectural-representation.md) — Measure between the projections that constrain passage.
- Error · [design deviation](../../tables/entries/architectural-representation.md) — A large error band can consume the apparent clearance.
- Context · [tolerance](../../tables/entries/evaluation-measure-scale-criterion.md) — The 5 mm tolerance constrains the measurement, while the gap decides physical fit.

**Initial reading** · The nominal gap is 15 mm but could become a 10 mm shortfall. Survey the opening before relying on the drawing.

**Change one input** · An as-built survey confirms 940 mm with a 3 mm maximum error.

**Maximum error at full size** · 25 → 3. All other check inputs stay fixed.

**Revised reading** · The smallest supported width is 937 mm, leaving 12 mm against the stated stage width. The turn beyond the door needs its own check.

Trace `folding-stage-initial` (incomplete) → `folding-stage-revised` (complete).

## Cardboard shelf

**Can a cardboard model settle whether two display cases fit side by side?**

The trial represents the alcove and both cases at scale. The brief allows 10 mm uncertainty at full size. The model maker recorded no conversion or cutting tolerance. The projected spare space is 18 mm.

| Competing reading | Initially | After the change |
|---|---|---|
| The model establishes enough shelf width within the brief’s tolerance. | unresolved | selected |
| A small cutting error could swallow the apparent gap. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Features | alcove, both cases | alcove, both cases | pass (unchanged) |
| Error | **unknown** | 10 | unresolved → pass |

**Why these senses matter**

- Features · [prototype question](../../tables/entries/design-prototype.md) — The model tests width, leaving surface finish aside.
- Error · [prototype fidelity](../../tables/entries/design-prototype.md) — The full-size equivalent of the combined error matters.
- Context · [representation](../../tables/entries/model-representation-simulation.md) — A scale model selects some properties of the design. Here only dimensions matter.

**Initial reading** · The geometry makes the trial relevant. Calibrate the model before comparing millimeters.

**Change one input** · A calibrated check bounds the combined full-size error at 8 mm.

**Maximum error at full size** · **unknown** → 8. All other check inputs stay fixed.

**Revised reading** · The model now supports at least 10 mm of spare width. This tells us nothing about how the cases look together.

Trace `cardboard-shelf-initial` (incomplete) → `cardboard-shelf-revised` (complete).

## Mill loft

**Can the standard mill plan establish usable height in the converted loft?**

A typical mill section shows 2400 mm clearance for a 2350 mm display. Its scale error is within the 10 mm brief. This building retains an unusual tie beam absent from the typical section.

| Competing reading | Initially | After the change |
|---|---|---|
| The type drawing settles clearance for the loft. | rejected | rejected |
| The preserved beam may be the lowest obstruction. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Features | roof, floor | roof, floor, tie beam | fail → pass |
| Error | 10 | 10 | pass (unchanged) |

**Why these senses matter**

- Features · [context mismatch](../../tables/entries/architectural-typology.md) — A local deviation can control the limiting section.
- Error · [design drawing](../../tables/entries/architectural-representation.md) — The scale precision is adequate for features actually drawn.
- Context · [character defining feature](../../tables/entries/adaptive-reuse.md) — The reuse brief identifies the beam as a feature to retain.

**Initial reading** · The missing beam defeats the proposed use of the standard plan. Measure the local section.

**Change one input** · A measured section at the same precision shows only 2300 mm beneath the beam.

**Features represented** · roof, floor → roof, floor, tie beam. All other check inputs stay fixed.

**Revised reading** · Even the upper bound of 2310 mm is too low for 2350 mm. Reconsider the location while keeping the retained beam in the design.

Trace `mill-loft-initial` (incomplete) → `mill-loft-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
