# Which feature of the display could explain the percept?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `isolate-the-perceptual-cue`

**For whom** · An observer comparing two displays that seem to show different objects.

Identify the cue that changed. List the features that had to stay fixed and compare the perceptual report under that controlled alteration. Treat the report separately from the physical measurement.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Held | Features held constant | covers every item in | Controls needed | — |
| Cue | Feature changed | matches | Cue under test | — |

**Where to stop** · One isolated cue need not dominate a natural scene. A controlled difference supports a local attribution under the tested conditions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Could the changed cue explain why the viewers found the hidden gate?](#photograph-comparison)

## Alternating tones

**Can the comparison isolate the effect of tempo on hearing two lines?**

The second sequence plays faster. More listeners hear two lines. Both use the same keyboard sound and exposure duration, but the pitch gap is wider in the faster sequence.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison isolates the change of pace. | rejected | selected |
| The pitch difference offers a competing cue. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Held | timbre, duration | timbre, duration, pitch gap | fail → pass |
| Cue | faster pace | faster pace | pass (unchanged) |

**Why these senses matter**

- Held · [tone sequence](../../tables/entries/auditory-streaming.md) — The alternating pattern must keep its tone separation while pace varies.
- Cue · [presentation pace](../../tables/entries/auditory-streaming.md) — The proposed explanation concerns the shorter interval between tones.
- Context · [frequency](../../tables/entries/periodic-wave-quantity.md) — Frequency separates the pitch groups independently of the onset schedule.

**Initial reading** · Both cues changed. The extra reports could reflect either one.

**Change one input** · A repeat keeps the same two pitches, timbre and duration. More listeners again report two lines at the faster pace.

**Features held constant** · timbre, duration → timbre, duration, pitch gap. All other check inputs stay fixed.

**Revised reading** · The repeat supports a contribution from pace for this pattern.

Trace `alternating-tones-initial` (incomplete) → `alternating-tones-revised` (complete).

## Fabric card

**Does the demonstration test constancy across lighting?**

A viewer matches the screen image of a fabric to the same reference chip in two presentations. The fabric and instructions stay fixed. A screen profile changed between presentations but the lamps delivered identical light to the scene.

| Competing reading | Initially | After the change |
|---|---|---|
| The display isolates a change of scene illumination. | rejected | selected |
| The comparison changed a different part of the viewing system. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Held | same fabric, same instructions | same fabric, same instructions | pass (unchanged) |
| Cue | display profile | scene illumination | fail → pass |

**Why these senses matter**

- Held · [surface sample](../../tables/entries/color-constancy.md) — The surface and requested match must be comparable.
- Cue · [scene illuminant](../../tables/entries/color-constancy.md) — The target manipulation is the light on the fabric.
- Context · [light chromaticity](../../tables/entries/correlated-color-temperature.md) — Light chromaticity describes the lighting stimulus separately from the reported surface match.

**Initial reading** · The current demonstration changes display processing alone.

**Change one input** · A repeat keeps the profile fixed and changes the lamp spectrum over the same fabric. The viewer again chooses the same chip.

**Feature changed** · display profile → scene illumination. All other check inputs stay fixed.

**Revised reading** · This repeat supplies evidence of a stable surface choice across the tested lights.

Trace `fabric-card-initial` (incomplete) → `fabric-card-revised` (complete).

## Moving window

**Does the demonstration isolate motion parallax from binocular vision?**

The viewer uses one eye throughout and sees the same two posts. In the second trial the viewer moves sideways. The near post shifts against the other and depth-order judgments improve.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast favors a motion cue with monocular viewing. | selected | rejected |
| The contrast also introduced binocular information. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Held | one eye, same posts | one eye, same posts | pass → fail |
| Cue | sideways motion | sideways motion | pass (unchanged) |

**Why these senses matter**

- Held · [viewpoint geometry](../../tables/entries/depth-cues.md) — Both conditions must exclude a second simultaneous viewpoint from the other eye.
- Cue · [motion parallax](../../tables/entries/depth-cues.md) — The comparison introduces relative displacement over time.
- Context · [reference frame](../../tables/entries/geometric-reference-structure.md) — The observer’s changing reference frame matters to the relative shift.

**Initial reading** · The motion contrast is available with one eye alone.

**Change one input** · A review of the video shows that the viewer opened the other eye on the moving trial.

**Features held constant** · one eye, same posts → same posts. All other check inputs stay fixed.

**Revised reading** · Disparity became available as well. The observed gain no longer isolates motion.

Trace `moving-window-initial` (complete) → `moving-window-revised` (incomplete).

## Photograph comparison

**Could the changed cue explain why the viewers found the hidden gate?**

The second group sees the same photograph at the same size for the same duration. An arrow appears before the image pointing toward the gate. More viewers find it.

| Competing reading | Initially | After the change |
|---|---|---|
| This contrast isolates the added directional cue. | selected | rejected |
| The display itself also changed. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Held | same image, same duration, same size | same image, same duration, same size | pass → fail |
| Cue | advance arrow | advance arrow | pass (unchanged) |

**Why these senses matter**

- Held · [stimulus](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — The physical stimulus and exposure must remain comparable.
- Cue · [orienting cue](../../tables/entries/selective-attention.md) — The proposed cue directs attention before the search.
- Context · [pictorial depth](../../tables/entries/depth-cues.md) — A still image already contains perspective cues that could change with a new crop.

**Initial reading** · The comparison supports an effect of the advance arrow for these matched displays.

**Change one input** · The editor discovers that the second photograph was cropped closer to the gate before being resized.

**Features held constant** · same image, same duration, same size → same duration, same size. All other check inputs stay fixed.

**Revised reading** · The crop supplies a rival change to the scene. Repeat with identical images.

Trace `photograph-comparison-initial` (complete) → `photograph-comparison-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
