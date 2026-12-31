# Which part of the camera changed the result?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-the-camera-setting`

**For whom** · A photographer evaluating a claim made from a set of images or a camera log.

Identify the stage that the setting can affect. Recover the exposure, capture mode or reference evidence that makes the claimed effect distinguishable from a change elsewhere in the pipeline.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Stage | Stage documented | matches | Stage the claim concerns | — |
| Controls | Conditions or records available | covers every item in | Controls needed to distinguish this explanation | — |

**Where to stop** · Implementation and available controls vary by model. A rendered image alone can conceal choices made at capture, during processing and at export.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the comparison attribute a shorter streak to a briefer exposure?](#motion-pair)

## Blue wall

**Can the gray card check the camera’s global white-balance gains?**

The developer uses the same processing stage as the camera comparison. A known gray card appears near a window. The wall is lit by a different lamp.

| Competing reading | Initially | After the change |
|---|---|---|
| The card checks the light falling on the wall. | rejected | selected |
| The card describes a different illuminant. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | channel correction | channel correction | pass (unchanged) |
| Controls | neutral card | neutral card, same illumination | fail → pass |

**Why these senses matter**

- Stage · [channel gain](../../tables/entries/illuminant-estimation.md) — The comparison must address the color gains. Brightness alone leaves the channel balance open.
- Controls · [neutral anchor](../../tables/entries/illuminant-estimation.md) — A neutral surface needs the subject’s light to provide a reference for that subject.
- Context · [light chromaticity](../../tables/entries/correlated-color-temperature.md) — A measured light chromaticity belongs to the local source or mixture.

**Initial reading** · The patch is neutral but does not sample the wall lighting.

**Change one input** · The photographer moves the card alongside the wall under the lamp and repeats the comparison.

**Conditions or records available** · neutral card → neutral card, same illumination. All other check inputs stay fixed.

**Revised reading** · The card now supplies a reference for the subject light. Other parts of the room may still differ.

Trace `blue-wall-initial` (incomplete) → `blue-wall-revised` (complete).

## Sensor patch

**Does this fourfold increase imply twice the shot-noise-limited ratio?**

Matched unsaturated trials use a steady patch. Raw collected charge rises from 100 to 400 electrons. Read noise is negligible at both settings.

| Competing reading | Initially | After the change |
|---|---|---|
| The count model predicts twice the ratio. | selected | rejected |
| The change involves only output gain. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | collected charge | collected charge | pass → fail |
| Controls | linear range, shot noise dominant, steady patch | linear range, shot noise dominant, steady patch | pass (unchanged) |

**Why these senses matter**

- Stage · [collected signal](../../tables/entries/image-sensor-noise.md) — The square-root law concerns detected counts before a display multiplier.
- Controls · [photon variation](../../tables/entries/image-sensor-noise.md) — Other limits or changing subject texture could invalidate this comparison.
- Context · [highlight clipping](../../tables/entries/camera-exposure.md) — Highlight clipping would break the simple count comparison.

**Initial reading** · Four times the charge gives twice the shot-noise-limited ratio.

**Change one input** · The numbers are corrected to rendered brightness codes from one exposure with a fourfold processing gain.

**Stage documented** · collected charge → display values. All other check inputs stay fixed.

**Revised reading** · The captured signal has not changed. A display multiplier cannot improve the original ratio.

Trace `sensor-patch-initial` (complete) → `sensor-patch-revised` (incomplete).

## Night sequence

**Can the log support a count of 600 mechanical exposures?**

The session completed 600 intervals with one still per interval. The archive shows a time-lapse movie and a mode log. The log’s shutter field is obscured.

| Competing reading | Initially | After the change |
|---|---|---|
| The session added 600 ordinary mechanical captures. | unresolved | rejected |
| The sequence used a fully electronic shutter. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | **unknown** | mechanical | unresolved → fail |
| Controls | six hundred completed, one per interval | six hundred completed, one per interval | pass (unchanged) |

**Why these senses matter**

- Stage · [curtain mode](../../tables/entries/shutter-actuation.md) — The mechanism determines whether this camera moves the curtains for each still.
- Controls · [completed exposures](../../tables/entries/shutter-actuation.md) — Scheduled intervals alone could include missed frames.
- Context · [cycle count](../../tables/entries/fatigue-loading.md) — Cycle counts apply to the component that moved during the load history.

**Initial reading** · The capture count is known. Mechanical use remains open.

**Change one input** · The camera’s original log confirms a fully electronic mode for every exposure.

**Stage documented** · **unknown** → fully electronic. All other check inputs stay fixed.

**Revised reading** · The 600 captures do not imply 600 mechanical curtain cycles for this sequence.

Trace `night-sequence-initial` (incomplete) → `night-sequence-revised` (incomplete).

## Motion pair

**Can the comparison attribute a shorter streak to a briefer exposure?**

Two photographs use the same moving target, camera position and display scale. The test shortens the actual interval of light collection and the streak becomes shorter.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison supports an exposure-time explanation. | selected | rejected |
| The difference was introduced after capture. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | light collection | light collection | pass → fail |
| Controls | same motion, same camera, same scale | same motion, same camera, same scale | pass (unchanged) |

**Why these senses matter**

- Stage · [shutter window](../../tables/entries/motion-blur.md) — Streak length depends on image travel during the actual exposure window.
- Controls · [experimental manipulation](../../tables/entries/experimental-comparison.md) — The comparison is designed to isolate exposure duration from target movement and display size.
- Context · [rendering gain](../../tables/entries/image-sensor-noise.md) — A rendering change can alter appearance while leaving the recorded exposure intact.

**Initial reading** · With the motion held fixed, the briefer interval supports a shorter streak.

**Change one input** · An audit finds a single exposure and an edited copy with the streak shortened in processing.

**Stage documented** · light collection → editing. All other check inputs stay fixed.

**Revised reading** · The images cannot establish the effect of capture duration. The difference arose in editing.

Trace `motion-pair-initial` (complete) → `motion-pair-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
