# Which text actually contains this reading?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-reading`

**For whom** · An editor checking quotations against versions, witnesses and translations.

Identify the exact passage by neighboring text or a stable locator. Locate the words within the layers of the edition. Check whether the evidence comes from the layer to which the quotation is attributed.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Passage | Located passage | matches | Passage being cited | — |
| Layer | Where the words occur | matches | Where the claim places them | — |

**Where to stop** · Attestation establishes a reading in a particular source. Deciding precedence, authorial intent or the best text requires further editorial argument.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## North or south

**Does manuscript B say that the wind came from the north?**

The reading text prints north at the harbor scene. The apparatus marks the word as an editorial restoration. A tear interrupts manuscript B at precisely that point.

| Competing reading | Initially | After the change |
|---|---|---|
| An image of manuscript B attests the word north. | rejected | selected |
| Only the editor’s supplied reading is available for this gap. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Passage | harbor wind | harbor wind | pass (unchanged) |
| Layer | editorial restoration | manuscript B | fail → pass |

**Why these senses matter**

- Passage · [variant locus](../../tables/entries/textual-variant.md) — The adjacent words locate the same gap.
- Layer · [conjectural emendation](../../tables/entries/critical-edition.md) — A restoration needs to be marked as supplied.

**Initial reading** · Cite the editor’s restoration as such. A transcription of B must mark the lacuna.

**Change one input** · A pre-damage photograph of B clearly shows north between the same words.

**Where the words occur** · editorial restoration → manuscript B. All other check inputs stay fixed.

**Revised reading** · The photograph now attests north in B before damage. Retain a note about the present physical gap.

Trace `north-or-south-initial` (incomplete) → `north-or-south-revised` (complete).

## Two farewells

**Was the final farewell shorter in the serial?**

The monthly issue has a two-line goodbye at a station. The collected version has a long goodbye at the quay. Two departures occur under the same chapter heading.

| Competing reading | Initially | After the change |
|---|---|---|
| The same final scene is longer in the collected book. | unresolved | selected |
| The compared passages concern different departures. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Passage | station farewell | quay farewell | fail → pass |
| Layer | serial issue | serial issue | pass (unchanged) |

**Why these senses matter**

- Passage · [variant locus](../../tables/entries/textual-variant.md) — The surrounding scene distinguishes repeated formulas.
- Layer · [publication installment](../../tables/entries/serialization.md) — The two-line passage comes from the monthly issue. Its place in the story must still be established.
- Context · [version](../../tables/entries/identity-naming-classification-versioning.md) — The version label picks the edition. Matching the passage is a further step.

**Initial reading** · The short station passage cannot establish expansion of the quay scene. Locate the second farewell in the issue.

**Change one input** · The next serial page contains the quay scene, also in two lines, with the same preceding departure as the book.

**Located passage** · station farewell → quay farewell. All other check inputs stay fixed.

**Revised reading** · The matched quay passages now support a longer collected version. Their difference does not identify who revised it.

Trace `two-farewells-initial` (incomplete) → `two-farewells-revised` (complete).

## Foreword voice

**Did the translator add a warning to the opening paragraph?**

A review quotes a warning on the first page of a translated volume. The scan crops the heading. The source paragraph contains no warning. The page includes a translated opening and publisher material.

| Competing reading | Initially | After the change |
|---|---|---|
| The translator inserted a caution into the narrative. | unresolved | rejected |
| An editorial foreword frames the translation. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Passage | opening page | opening page | pass (unchanged) |
| Layer | **unknown** | translated narrative | unresolved → fail |

**Why these senses matter**

- Passage · [source passage](../../tables/entries/literary-translation-reception.md) — The comparison starts at the same opening.
- Layer · [paratextual framing](../../tables/entries/literary-translation-reception.md) — Page position cannot establish whether a line is paratext.
- Context · [translation](../../tables/entries/translation-paraphrase-equivalence-adaptation-transcreation.md) — A translation claim needs material in the translated passage itself.

**Initial reading** · Ask for the uncut page before recording a translation shift.

**Change one input** · A full image places the sentence under a signed publisher’s foreword above a rule.

**Where the words occur** · **unknown** → publisher foreword. All other check inputs stay fixed.

**Revised reading** · Attribute the warning to the publisher’s framing. Readers may encounter it before the story without finding it in the translated paragraph.

Trace `foreword-voice-initial` (incomplete) → `foreword-voice-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
