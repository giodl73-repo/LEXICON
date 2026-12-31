# What did the photographic record leave out?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `account-for-the-frame`

**For whom** · A picture editor tracing a published image to its source.

Name the generation under inspection. Compare the surviving frame evidence with what a claim of completeness requires. Locate omissions at the earliest stage the records support.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Stage | Inspected record | matches | Record needed by the claim | — |
| Extent | Details that survive | covers every item in | Details needed for comparison | — |

**Where to stop** · A complete record at one stage cannot establish what stood outside the camera's field of view.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can a scan prove that the correspondence file has every enclosure?](#torn-envelope)

## Missing leap

**Does the contact sheet show all three attempts at the leap?**

The camera log lists frames 16, 17 and 18. The editor has the sheet used for selection. A folded edge hides the last position.

| Competing reading | Initially | After the change |
|---|---|---|
| All three positions can be inspected. | rejected | selected |
| Only the first two can be checked. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | selection sheet | selection sheet | pass (unchanged) |
| Extent | 16, 17 | 16, 17, 18 | fail → pass |

**Why these senses matter**

- Stage · [contact generation](../../tables/entries/contact-sheet.md) — A later exhibition print cannot show the original set of choices.
- Extent · [frame run](../../tables/entries/contact-sheet.md) — The log specifies three distinct frames.
- Context · [collection completeness](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — Completeness depends on which items belong to the expected group.

**Initial reading** · Only two frames are visible. The fold may hide the third.

**Change one input** · A complete scan of the same sheet shows frame 18 inside the folded margin.

**Details that survive** · 16, 17 → 16, 17, 18. All other check inputs stay fixed.

**Revised reading** · The sheet supplies all three attempts in the log. Which one the editor preferred is a separate question.

Trace `missing-leap-initial` (incomplete) → `missing-leap-revised` (complete).

## Vanished drummer

**Can the editor place the drummer outside the printed crop?**

The book image and a source image share a cracked step and lamp. The drummer appears beyond the book edge. The source is cataloged as a full scan of the same negative.

| Competing reading | Initially | After the change |
|---|---|---|
| The printing boundary removed the drummer. | selected | rejected |
| The comparison uses a different exposure. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | same negative | same negative | pass → fail |
| Extent | step, lamp | step, lamp | pass (unchanged) |

**Why these senses matter**

- Stage · [camera frame](../../tables/entries/photographic-crop.md) — A different moment could move the drummer.
- Extent · [crop anchor](../../tables/entries/photographic-crop.md) — Two shared marks let the editor place the book edge.
- Context · [picture plane](../../tables/entries/visual-viewpoint.md) — The image plane fixes the space in which two borders can be compared.

**Initial reading** · The scan shows the drummer just outside the printed rectangle.

**Change one input** · An edge number identifies the source as the next frame, taken seconds later.

**Inspected record** · same negative → next negative. All other check inputs stay fixed.

**Revised reading** · The landmarks align the scene. The second exposure cannot locate the drummer in the first.

Trace `vanished-drummer-initial` (complete) → `vanished-drummer-revised` (incomplete).

## Snow card

**Does the archive have enough evidence to label the film as a negative?**

A white card looks dark beside a black glove that appears pale. The archivist has a viewing copy with no processing notes. Both reference objects are identified.

| Competing reading | Initially | After the change |
|---|---|---|
| The records establish reversed tones on the film. | rejected | selected |
| Only the viewing copy is known to be inverted. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | viewing copy | direct film inspection | fail → pass |
| Extent | white card, black glove | white card, black glove | pass (unchanged) |

**Why these senses matter**

- Stage · [polarity carrier](../../tables/entries/photographic-polarity.md) — The label concerns the physical negative.
- Extent · [tonal anchor](../../tables/entries/photographic-polarity.md) — The pair supplies a known order in the scene.
- Context · [access derivative](../../tables/entries/preservation-surrogate.md) — An access copy may change polarity for convenient viewing.

**Initial reading** · The screen shows reversed tones. The film itself remains unchecked.

**Change one input** · A light box inspection finds the same order on the film.

**Inspected record** · viewing copy → direct film inspection. All other check inputs stay fixed.

**Revised reading** · The identified patches establish negative polarity on the film as well.

Trace `snow-card-initial` (incomplete) → `snow-card-revised` (complete).

## Torn envelope

**Can a scan prove that the correspondence file has every enclosure?**

A donor lists a letter, a sketch and a map. An online record shows the letter and sketch only. The cataloger needs the intake record to judge completeness at donation.

| Competing reading | Initially | After the change |
|---|---|---|
| The accession evidence accounts for the entire gift. | rejected | rejected |
| An enclosure remains unaccounted for in the evidence. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | public record | intake record | fail → pass |
| Extent | letter, sketch | letter, sketch, map | fail (unchanged) |

**Why these senses matter**

- Stage · [record](../../tables/entries/information-data-signal-noise.md) — The public record can omit items at the display stage.
- Extent · [collection completeness](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — The expected set comes from the donor's list.
- Context · [contact omission](../../tables/entries/contact-sheet.md) — A gap in a copy can be introduced when the copy is assembled.

**Initial reading** · The display omits the map and cannot settle what arrived.

**Change one input** · The original intake record is located. It lists exactly the same two objects.

**Inspected record** · public record → intake record. All other check inputs stay fixed.

**Revised reading** · There is now a documented discrepancy at intake. Whether the map was sent remains unknown.

Trace `torn-envelope-initial` (incomplete) → `torn-envelope-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
