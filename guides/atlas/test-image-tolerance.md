# Does the photograph pass the agreed image test?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-image-tolerance`

**For whom** · A photographer selecting frames for a measurement archive.

Fix the output scale and the test region. Measure the extent of the specified defect in pixels under the stated test. Compare with the agreed inclusive maximum before changing any setting.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Measurement basis | matches | Basis in the brief | — |
| Span | Measured span | is at most | Largest acceptable span | pixels |

**Where to stop** · The limit belongs to this brief. An expressive image may deliberately preserve the very effect that the test excludes.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can a screen animation tick serve as a single position sample?](#moving-pointer)

## White arch

**Can the archive accept the bright arch on the capture test?**

The archive allows a saturated run of at most four pixels in a specified row of the capture. A technician measures four in the thumbnail.

| Competing reading | Initially | After the change |
|---|---|---|
| The measurement clears the capture test. | rejected | selected |
| The technician measured the wrong file. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | thumbnail | capture | fail → pass |
| Span | 4 | 4 | pass (unchanged) |

**Why these senses matter**

- Basis · [capture level](../../tables/entries/camera-exposure.md) — Thumbnail processing can change both clipping and scale.
- Span · [highlight clipping](../../tables/entries/camera-exposure.md) — Four is the inclusive limit in the specified row.
- Context · [access derivative](../../tables/entries/preservation-surrogate.md) — An access copy may have different values from the original.

**Initial reading** · The number fits. The file does not supply the requested evidence.

**Change one input** · The technician checks the same row in the capture and finds the same run of four.

**Measurement basis** · thumbnail → capture. All other check inputs stay fixed.

**Revised reading** · The capture passes at the limit. This says nothing about clipping outside the row.

Trace `white-arch-initial` (incomplete) → `white-arch-revised` (complete).

## Back row

**Does the rear row still pass at poster size?**

A poster test measures a point target at the rear row. Its blur disk spans three pixels. The poster brief allows three. The front row has already passed.

| Competing reading | Initially | After the change |
|---|---|---|
| The rear row meets the poster brief. | selected | rejected |
| The blur exceeds the agreed diameter. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | poster | poster | pass (unchanged) |
| Span | 3 | 3 | pass → fail |

**Why these senses matter**

- Basis · [sharpness condition](../../tables/entries/depth-of-field.md) — A small proof would hide some of the spread.
- Span · [defocus diameter](../../tables/entries/depth-of-field.md) — The test uses diameter, including both edges of the spot.
- Context · [instrument resolution](../../tables/entries/measurement-quality.md) — The target must resolve the difference the brief specifies.

**Initial reading** · The three-pixel disk is exactly at the limit.

**Change one input** · A new version of the poster brief sets the maximum at two pixels.

**Largest acceptable span** · 3 → 2. All other check inputs stay fixed.

**Revised reading** · The same point target now fails. The camera setting has not changed.

Trace `back-row-initial` (complete) → `back-row-revised` (incomplete).

## Finish tape

**Is the lane number sharp enough for the finish strip?**

The editor allows two pixels of image travel relative to the sensor. A tracking overlay reports five for the painted number. The athlete is sharp.

| Competing reading | Initially | After the change |
|---|---|---|
| The number passes the motion requirement. | rejected | selected |
| The number exceeds the streak limit. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | sensor | sensor | pass (unchanged) |
| Span | 5 | 2 | fail → pass |

**Why these senses matter**

- Basis · [streak reference](../../tables/entries/motion-blur.md) — The camera follows the runner while the number stays on the track.
- Span · [image travel](../../tables/entries/motion-blur.md) — The test concerns travel of the number alone.
- Context · [displacement](../../tables/entries/motion-measure.md) — Displacement needs a reference frame even when the object is painted on the ground.

**Initial reading** · The number fails despite the sharp runner.

**Change one input** · A second exposure of the same scene reduces the measured travel to two pixels.

**Measured span** · 5 → 2. All other check inputs stay fixed.

**Revised reading** · The second strip passes this test. Reading the digits may also depend on contrast.

Trace `finish-tape-initial` (incomplete) → `finish-tape-revised` (complete).

## Moving pointer

**Can a screen animation tick serve as a single position sample?**

The recorder integrates for one tick. Its rule allows one pixel between pointer endpoints in that interval. A technician reports one pixel over half a tick.

| Competing reading | Initially | After the change |
|---|---|---|
| The sample meets the endpoint rule. | rejected | selected |
| The reported interval is too short. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | half tick | one tick | fail → pass |
| Span | 1 | 1 | pass (unchanged) |

**Why these senses matter**

- Basis · [duration](../../tables/entries/temporal-organization.md) — The record integrates over the entire tick.
- Span · [displacement](../../tables/entries/motion-measure.md) — The rule measures separation of endpoints on the screen.
- Context · [shutter window](../../tables/entries/motion-blur.md) — The full recording window determines what movement can enter a sample.

**Initial reading** · Endpoint separation over half the window cannot settle the rule.

**Change one input** · The complete tick also shows one pixel between endpoints.

**Measurement basis** · half tick → one tick. All other check inputs stay fixed.

**Revised reading** · The sample passes the endpoint rule. A loop within the tick could still be hidden.

Trace `moving-pointer-initial` (incomplete) → `moving-pointer-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
