# Can we issue this drawing without changing the design?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `prove-the-drawing-output`

**For whom** · A drawing coordinator checking a multi-sheet export.

Separate the model, sheet settings and published artifact. Identify which layer controls the request and test a feature on the finished output that would reveal an incorrect setting.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Layer | Layer controlling the change | matches | Layer allowed to change | — |
| Proof | Features verified in the delivery | covers every item in | Diagnostic features required | — |

**Where to stop** · A successful preview covers a particular sheet and environment. Check each distinct page setup, drawing dependency and delivery format in the batch.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Black issue

**Can the black-only issue pass without saving model edits?**

The publisher uses a named override for the selected sheets. A check of the PDF finds black linework but a colored logo. The issue requires both in black.

| Competing reading | Initially | After the change |
|---|---|---|
| The current issue meets the publication request. | rejected | selected |
| An exception remains in the output. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Layer | publication settings | publication settings | pass (unchanged) |
| Proof | black linework | black linework, black logo | fail → pass |

**Why these senses matter**

- Layer · [sheet override](../../tables/entries/batch-plot-override.md) — The permitted change is confined to the delivered rendition.
- Proof · [monochrome proof](../../tables/entries/batch-plot-override.md) — The test includes the logo because it can bypass the line-color table.
- Context · [document rendition](../../tables/entries/document-revision-lineage.md) — A new rendition need not create a new design revision.

**Initial reading** · The override preserves the model but the logo still fails the output brief.

**Change one input** · A separate monochrome export of the issue PDF retains both features in black without touching the DWGs.

**Features verified in the delivery** · black linework → black linework, black logo. All other check inputs stay fixed.

**Revised reading** · The tested output now satisfies both conditions.

Trace `black-issue-initial` (incomplete) → `black-issue-revised` (complete).

## Wall proof

**Did the layout adjustment restore the required scale?**

The model contains a four-meter wall. The approved drawing ratio requires a 40-millimeter wall on this sheet. The operator changes only the viewport and the final print measures 40 millimeters.

| Competing reading | Initially | After the change |
|---|---|---|
| The adjustment preserves the model and fixes this output check. | selected | rejected |
| The size was obtained by editing the design. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Layer | viewport | viewport | pass → fail |
| Proof | forty millimeters, correct sheet | forty millimeters, correct sheet | pass (unchanged) |

**Why these senses matter**

- Layer · [viewport ratio](../../tables/entries/layout-viewport-scale.md) — The approved repair changes the layout view only.
- Proof · [proof dimension](../../tables/entries/layout-viewport-scale.md) — The measured endpoint length on the intended sheet tests the delivered ratio.
- Context · [scale residual](../../tables/entries/drawing-scale.md) — A residual compares measured scale with the intended ratio after reproduction.

**Initial reading** · The printed size and recorded change are both acceptable.

**Change one input** · The change log is corrected. The operator shortened the actual wall in model space to produce the same print.

**Layer controlling the change** · viewport → model geometry. All other check inputs stay fixed.

**Revised reading** · The paper length passes while the design itself is altered. Reject this repair.

Trace `wall-proof-initial` (complete) → `wall-proof-revised` (incomplete).

## Survey host

**Will the issued site copy display the survey on a second workstation?**

The sender changes a nested overlay to an attachment in the issue copy. The receiving test finds the plan but the survey path points to an unavailable local folder.

| Competing reading | Initially | After the change |
|---|---|---|
| The issue copy carries the required visible survey. | rejected | selected |
| A receiver dependency is still broken. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Layer | issue copy | issue copy | pass (unchanged) |
| Proof | host resolves | host resolves, survey resolves | fail → pass |

**Why these senses matter**

- Layer · [reference mode](../../tables/entries/nested-drawing-reference.md) — The attachment change is allowed in this delivery, while the master stays fixed.
- Proof · [file resolution](../../tables/entries/nested-drawing-reference.md) — The nested survey must be accessible as well as eligible to propagate.
- Context · [dependency](../../tables/entries/system-composition-dependency.md) — A dependency can be present by name yet unavailable at its destination.

**Initial reading** · The attachment is appropriate, but the survey itself is missing at the receiving path.

**Change one input** · The package adds the survey with a working relative path and the receiving machine resolves both links.

**Features verified in the delivery** · host resolves → host resolves, survey resolves. All other check inputs stay fixed.

**Revised reading** · The site copy now shows the intended background without editing the master.

Trace `survey-host-initial` (incomplete) → `survey-host-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
