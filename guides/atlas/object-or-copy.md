# Which features survive copying or repair?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `object-or-copy`

**For whom** · A reader deciding whether one object can stand in for another for a particular study.

Specify which historical state the question concerns. Identify the state represented by the item in hand, then test the smallest set of properties needed for that use. Separate likeness from material continuity.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| State | State represented | matches | State under study | — |
| Retained | Properties retained | covers every item in | Properties needed | — |

**Where to stop** · A useful surrogate for one question can be poor for another. A record of shared properties does not establish that two objects are identical or that a treatment is reversible.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Trimmed impression

**Can this impression establish the original size of the printed border?**

A proof and a later impression come from the unchanged plate. The later sheet is trimmed through the bottom border. The top and both sides survive.

| Competing reading | Initially | After the change |
|---|---|---|
| The available impression preserves enough to measure the whole border. | rejected | selected |
| The trimming removes part of the needed evidence. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| State | first plate state | first plate state | pass (unchanged) |
| Retained | top, left, right | top, left, right, bottom | fail → pass |

**Why these senses matter**

- State · [print state](../../tables/entries/edition-impression.md) — A plate change would make comparison harder.
- Retained · [print impression](../../tables/entries/edition-impression.md) — A full measurement needs all four boundaries.
- Context · [token instantiation](../../tables/entries/type-token-instantiation-realization-embodiment.md) — A common plate can produce distinct sheets with different trimming histories.

**Initial reading** · The shared state supports comparison of surviving detail. Use a complete impression for the outline.

**Change one input** · An untrimmed impression from that state turns up with all four edges intact.

**Properties retained** · top, left, right → top, left, right, bottom. All other check inputs stay fixed.

**Revised reading** · All four plate boundaries are now measurable on this impression. Report the measured copy and its condition when discussing original dimensions.

Trace `trimmed-impression-initial` (incomplete) → `trimmed-impression-revised` (complete).

## Foldout map

**Can a digital facsimile settle the distance between two marks on the folded sheet?**

The image includes a scale ruler and both marks. The description omits whether the source was the mounted revision or the original foldout. The request concerns the foldout before mounting.

| Competing reading | Initially | After the change |
|---|---|---|
| The scale and photographed surface support the original spacing. | unresolved | rejected |
| Mounting may have altered the distances. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| State | **unknown** | unmounted foldout | unresolved → fail |
| Retained | ruler, both marks | ruler, both marks | pass (unchanged) |

**Why these senses matter**

- State · [source exemplar](../../tables/entries/facsimile-reproduction.md) — A scale cannot identify which exemplar lay under the camera.
- Retained · [scale fidelity](../../tables/entries/facsimile-reproduction.md) — The recorded scale applies to the photographed surface.

**Initial reading** · Ask for the capture log. Measure the image only as a representation of its unidentified source.

**Change one input** · A capture log identifies the source as the later mounted sheet.

**State represented** · **unknown** → mounted revision. All other check inputs stay fixed.

**Revised reading** · The measurement now belongs to the mounted revision. Seek a calibrated pre-mount image to recover the earlier spacing.

Trace `foldout-map-initial` (incomplete) → `foldout-map-revised` (incomplete).

## Cleaned sky

**Can a photograph after treatment document the color of a later overpaint?**

An intervention report identifies a gray wash that was removed. The photograph shows the exposed blue sky with a color card. The study concerns the removed gray layer.

| Competing reading | Initially | After the change |
|---|---|---|
| The image documents the overpaint’s color. | rejected | selected |
| The gray layer was already gone in the photographed state. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| State | exposed sky | gray wash | fail → pass |
| Retained | calibrated color, sky detail | calibrated color, sky detail | pass (unchanged) |

**Why these senses matter**

- State · [historical layer](../../tables/entries/conservation-restoration.md) — The layers belong to different histories of the same object.
- Retained · [surrogate fidelity](../../tables/entries/preservation-surrogate.md) — Color comparison is possible for the layer actually shown.
- Context · [continuity evidence](../../tables/entries/persistence-endurance-perdurance-continuity-replacement.md) — The identity of the painting can persist even as a particular surface disappears.

**Initial reading** · The current image is evidence for the exposed sky. Ask for pre-treatment documentation of the wash.

**Change one input** · A calibrated pre-treatment image at the same scale records the wash before removal.

**State represented** · exposed sky → gray wash. All other check inputs stay fixed.

**Revised reading** · The earlier image supports a color estimate for the gray surface under the recorded lighting. The two images now document the change.

Trace `cleaned-sky-initial` (incomplete) → `cleaned-sky-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
