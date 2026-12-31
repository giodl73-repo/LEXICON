# When did this feature enter the work?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `place-the-layer`

**For whom** · A curator separating evidence of making from later change.

Locate the feature in the sequence of layers. Check for a second observation that distinguishes the proposed cause from another event at that depth. Report location and attribution separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Position | Observed position | matches | Position the account requires | — |
| Evidence | Discriminating observations | covers every item in | Evidence needed for attribution | — |

**Where to stop** · A position in a sequence gives relative order. Dating an intervention or naming a maker may require other records.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the scorch mark enter the ledger in the warehouse fire?](#margin-smoke)

## Second sleeve

**Is the line beside the sleeve part of the first layout?**

An infrared image shows a faint arc aligned with the cuff. A layer note places it over the final paint. The arc follows the sleeve for its full length.

| Competing reading | Initially | After the change |
|---|---|---|
| The arc guided the first painted cuff. | rejected | selected |
| The recorded position places it too late. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Position | over paint | below paint | fail → pass |
| Evidence | arc alignment, full contour | arc alignment, full contour | pass (unchanged) |

**Why these senses matter**

- Position · [drawing stratum](../../tables/entries/underdrawing.md) — A line placed over the finished cuff cannot have guided its first layer.
- Evidence · [layout registration](../../tables/entries/underdrawing.md) — The long match makes a layout function plausible if the order fits.
- Context · [examination scope](../../tables/entries/painting-condition-report.md) — A technical image records only the features its method can reveal.

**Initial reading** · The position rules out the proposed order even with close alignment.

**Change one input** · A corrected key places the aligned arc below the first paint layer.

**Observed position** · over paint → below paint. All other check inputs stay fixed.

**Revised reading** · The order and fit support a layout line. The identity of the drafter remains open.

Trace `second-sleeve-initial` (incomplete) → `second-sleeve-revised` (complete).

## Shifting hand

**Did the hand move while the portrait was being painted?**

A finished hand covers an earlier position. The report puts both passages in one campaign and shows a shared sleeve and continuous brushwork.

| Competing reading | Initially | After the change |
|---|---|---|
| The painter revised the hand in progress. | selected | rejected |
| The second hand belongs to later treatment. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Position | first campaign | first campaign | pass → fail |
| Evidence | shared sleeve, continuous strokes | shared sleeve, continuous strokes | pass (unchanged) |

**Why these senses matter**

- Position · [working sequence](../../tables/entries/pentimento.md) — The change must belong to the making of this portrait.
- Evidence · [revision continuity](../../tables/entries/pentimento.md) — Both observations tie the two positions to the same figure.
- Context · [intervention record](../../tables/entries/conservation-restoration.md) — A dated intervention can change the interpretation of a hidden feature.

**Initial reading** · The two positions support a revision in progress.

**Change one input** · A treatment ledger identifies the upper hand as a replacement painted decades later.

**Observed position** · first campaign → later treatment. All other check inputs stay fixed.

**Revised reading** · The hidden hand predates a repair. This pair no longer establishes a pentimento.

Trace `shifting-hand-initial` (complete) → `shifting-hand-revised` (incomplete).

## Amber film

**Does the amber film belong to the original painted shadows?**

The film sits above the shaded paint. The report calls for a colorant record and a boundary following the folds. It documents the first and leaves the second unrecorded. The date of the film is unknown.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports an original glaze. | unresolved | rejected |
| The film is a later coating. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Position | **unknown** | first campaign | unresolved → fail |
| Evidence | colorant | colorant, fold boundary | fail (unchanged) |

**Why these senses matter**

- Position · [glaze position](../../tables/entries/painting-glaze.md) — Both original paint and later coatings can sit over the shadow.
- Evidence · [glaze pigment](../../tables/entries/painting-glaze.md) — A selective edge would distinguish the shadow from a general discoloration.
- Context · [art medium](../../tables/entries/artwork-medium-form-composition-style-genre.md) — A material description can separate paint from finish.

**Initial reading** · The colorant fits either date. Without the boundary or the timing, leave both readings open.

**Change one input** · A dated coating record assigns the film to a later varnishing campaign.

**Observed position** · **unknown** → later finish. All other check inputs stay fixed.

**Revised reading** · The later finish explains the amber cast. The missing edge record still limits reconstruction of the shadows.

Trace `amber-film-initial` (incomplete) → `amber-film-revised` (incomplete).

## Margin smoke

**Did the scorch mark enter the ledger in the warehouse fire?**

A chain of custody places the book in the warehouse during the fire. A scorch crosses an earlier repair. No one has checked whether it also crosses the new binding fitted after the fire.

| Competing reading | Initially | After the change |
|---|---|---|
| The fire is the best explanation in this file. | rejected | selected |
| The file still lacks a way to separate the fire from later damage. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Position | warehouse at fire | warehouse at fire | pass (unchanged) |
| Evidence | earlier repair | earlier repair, later binding | fail → pass |

**Why these senses matter**

- Position · [provenance](../../tables/entries/claim-evidence.md) — The proposed event requires the ledger to be present.
- Evidence · [abduction](../../tables/entries/inference-deduction-induction-abduction-analogy.md) — An observation at each boundary would narrow the interval around the fire.
- Context · [working sequence](../../tables/entries/pentimento.md) — The same sequence test distinguishes a working revision from a later addition.

**Initial reading** · The repair supplies only an earliest bound. The fire remains one possible cause.

**Change one input** · The later binding covers the scorch. The warehouse fire is the only recorded heat event in the interval.

**Discriminating observations** · earlier repair → earlier repair, later binding. All other check inputs stay fixed.

**Revised reading** · The fire is now the best documented explanation. An unrecorded incident remains possible.

Trace `margin-smoke-initial` (incomplete) → `margin-smoke-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
