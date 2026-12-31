# When does a resemblance warrant the label?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `recognize-a-pattern`

**For whom** · A critic testing a formal or intertextual reading.

Propose a pattern and name a plausible rival that would explain a superficial match. Count independent placements within the passage. Test for a feature that the rival would have difficulty explaining.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Recurrence | Distinct placements observed | is at least | Placements predicted here | placements |
| Signature | Diagnostic features present | includes | Feature separating the readings | — |

**Where to stop** · The recurrence threshold belongs to the proposed reading of this passage. No universal number of repetitions establishes meter, genre, parody or intention.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Broken fourth line

**Is the short fourth line a recurring break in the meter?**

In a four-stanza poem, three stanzas have a short fourth line on the page. A reader predicts a missing beat in that position at least three times. Line endings are clear but stress marks are absent.

| Competing reading | Initially | After the change |
|---|---|---|
| The repeated short line interrupts the beat. | unresolved | rejected |
| The same meter fits fewer syllables through a different stress pattern. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recurrence | 3 | 3 | pass (unchanged) |
| Signature | **unknown** | one fewer beat in each short line | unresolved → fail |

**Why these senses matter**

- Recurrence · [stanza grouping](../../tables/entries/stanza-form.md) — Count stanza positions separately from metrical beats.
- Signature · [scansion](../../tables/entries/meter-rhythm.md) — A scansion is needed to distinguish length on the page from meter.

**Initial reading** · The layout recurs. Mark the stresses before calling it a metrical interruption.

**Change one input** · Two plausible scansions of all three short lines retain the full beat count. Each accommodates the shorter text by varying the pattern of stresses.

**Diagnostic features present** · **unknown** → same beat count. All other check inputs stay fixed.

**Revised reading** · The proposed break lacks support under either scan. The repeated visual shortening remains a feature worth interpreting.

Trace `broken-fourth-line-initial` (incomplete) → `broken-fourth-line-revised` (incomplete).

## Mock catalog

**Is the travel chapter parodying a museum catalog?**

The chapter has four numbered objects, each with a date and a provenance note. The proposed parody reading predicts at least three entries and a deliberate reversal of valuation. The ending values each empty crate above its contents.

| Competing reading | Initially | After the change |
|---|---|---|
| The repeated form and reversal parody catalog valuation. | selected | rejected |
| The author may simply borrow the organization of a catalog. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recurrence | 4 | 3 | pass (unchanged) |
| Signature | reversed valuation | reversed valuation | pass → fail |

**Why these senses matter**

- Recurrence · [generic signal](../../tables/entries/literary-genre-mode.md) — A sequence of entries supplies a sustained genre signal.
- Signature · [parodic transformation](../../tables/entries/pastiche-parody-satire.md) — The reversal supplies a transformation beyond formal imitation.
- Context · [art genre](../../tables/entries/artwork-medium-form-composition-style-genre.md) — A familiar genre supplies cues for recognition even if the new use changes their effect.

**Initial reading** · The final text gives the parody reading a specific mechanism. The target of any wider satire remains open.

**Change one input** · Compare a draft whose final table values only the contents and uses conventional estimates.

**Diagnostic features present** · reversed valuation → ordinary valuation. All other check inputs stay fixed.

**Revised reading** · The draft supports imitation more readily. Entry numbers alone cannot carry the same parody argument.

Trace `mock-catalog-initial` (complete) → `mock-catalog-revised` (incomplete).

## Three keys

**Do recurring keys point to a particular earlier tale?**

A novella mentions three keys, each beside a different gate. A critic expects three such placements plus the earlier tale’s peculiar reversed order of colors. The novella lists the keys in a common sequence.

| Competing reading | Initially | After the change |
|---|---|---|
| The keys specifically recall the earlier tale. | retained-option | selected |
| Both works draw on a familiar gate-and-key convention. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recurrence | 3 | 3 | pass (unchanged) |
| Signature | ordinary color order | reversed color order | fail → pass |

**Why these senses matter**

- Recurrence · [formal pattern](../../tables/entries/close-reading.md) — The three encounters meet the proposed structural prediction.
- Signature · [shared convention](../../tables/entries/intertextuality.md) — A rarer pattern would separate the candidate allusion from convention.
- Context · [motif](../../tables/entries/pattern-regularity-motif-template-pattern-formation.md) — A recurring motif can organize a single text without a specific earlier source.

**Initial reading** · The repetition is real. Generic convention explains it without requiring a particular source.

**Change one input** · A manuscript preserves the reversed order at all three gates.

**Diagnostic features present** · ordinary color order → reversed color order. All other check inputs stay fixed.

**Revised reading** · The manuscript gives the specific echo a stronger basis. Check dates and access before turning that resemblance into a borrowing claim.

Trace `three-keys-initial` (incomplete) → `three-keys-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
