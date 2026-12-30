# Will two tools agree about this piece of text?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `name-the-text-unit`

**For whom** · An editor checking a count, comparison or cut across applications.

Specify the unit that can be counted or compared. Then verify the conversion, normalization or boundary rules both tools use before interpreting their output.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit actually used | matches | Unit promised to the reader | — |
| Policy | Documented behavior | covers every item in | Required handling | — |

**Where to stop** · Two rules can agree on plain English letters and disagree on other text. Include a distinguishing example before extending the result.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Will a second spelling of a family name reach the same catalog entry?](#index-names)

## Caption budget

**Does this caption meter enforce the payload limit?**

A server limits raw caption text to four UTF-8 bytes with no wrapper. The editor counts UTF-16 units although it can encode the text for upload.

| Competing reading | Initially | After the change |
|---|---|---|
| The meter applies the server limit correctly. | rejected | selected |
| The meter can approve a payload that is too long. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | UTF-16 units | bytes | fail → pass |
| Policy | UTF-8 upload | UTF-8 upload | pass (unchanged) |

**Why these senses matter**

- Unit · [encoded length](../../tables/entries/unicode-encoding-length.md) — The test string with A and a musical clef uses three units but five bytes.
- Policy · [encoding form](../../tables/entries/unicode-encoding-length.md) — The bytes must come from the same transformation used for the upload.
- Context · [measurement unit](../../tables/entries/quantity-value-unit-conversion.md) — The number four is meaningful only with its unit.

**Initial reading** · The editor would approve the five-byte caption.

**Change one input** · The counter now uses the length of the encoded upload buffer.

**Unit actually used** · UTF-16 units → bytes. All other check inputs stay fixed.

**Revised reading** · The meter rejects this caption and measures the same unframed payload as the server.

Trace `caption-budget-initial` (incomplete) → `caption-budget-revised` (complete).

## Name accent

**Can this comparison equate the two encodings of é?**

A directory promises canonical comparison of name strings. Stored names are in NFC. The input path may bypass normalization. The final test compares code-point sequences exactly.

| Competing reading | Initially | After the change |
|---|---|---|
| The directory reliably equates the two spellings. | unresolved | rejected |
| One path can leave equivalent strings unequal. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | canonical text | canonical text | pass (unchanged) |
| Policy | **unknown** | index NFC, input NFC | unresolved → fail |

**Why these senses matter**

- Unit · [canonical equivalence](../../tables/entries/unicode-normalization.md) — The two sequences differ only in canonical representation.
- Policy · [comparison inputs](../../tables/entries/unicode-normalization.md) — An exact sequence comparison requires the same normalization on each path here.
- Context · [ocr normalization](../../tables/entries/ocr-accuracy.md) — The normalization convention determines what an apparent transcription difference means.

**Initial reading** · The input transform remains unverified.

**Change one input** · A trace shows a decomposed query going straight into the comparator.

**Documented behavior** · **unknown** → index NFC. All other check inputs stay fixed.

**Revised reading** · The precomposed record can be missed even though its accent agrees.

Trace `name-accent-initial` (incomplete) → `name-accent-revised` (incomplete).

## Cursor step

**Does one movement pass the whole accented letter?**

The editor promises default extended clusters. Its movement routine uses cluster offsets and groups the acute with its base.

| Competing reading | Initially | After the change |
|---|---|---|
| One step moves over the accented unit. | selected | rejected |
| The routine can leave the cursor inside the unit. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | extended cluster | extended cluster | pass (unchanged) |
| Policy | attach acute | attach acute | pass → fail |

**Why these senses matter**

- Unit · [cluster extent](../../tables/entries/grapheme-boundary.md) — The requested action consumes one editing unit.
- Policy · [grapheme rule](../../tables/entries/grapheme-boundary.md) — The base and combining mark belong to this cluster together.
- Context · [passage window](../../tables/entries/indexing-retrieval-unit.md) — A short window must include the adjoining base to interpret the accent.

**Initial reading** · The movement passes the base and its accent together.

**Change one input** · An override inserts a break at every combining mark.

**Documented behavior** · attach acute → split before acute. All other check inputs stay fixed.

**Revised reading** · That exception creates an internal stop and defeats the advertised behavior.

Trace `cursor-step-initial` (complete) → `cursor-step-revised` (incomplete).

## Index names

**Will a second spelling of a family name reach the same catalog entry?**

The exporter promises to include variant names. It sends them as alternate headings but strips accents. The destination requires the supplied accents and a link back to the main heading.

| Competing reading | Initially | After the change |
|---|---|---|
| The alternate heading survives in the form the destination needs. | rejected | selected |
| The transfer loses a required distinction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | variant heading | variant heading | pass (unchanged) |
| Policy | main link | main link, accents | fail → pass |

**Why these senses matter**

- Unit · [variant access point](../../tables/entries/name-authority-control.md) — The alternate spelling is the access point being tested.
- Policy · [value transformation](../../tables/entries/metadata-crosswalk.md) — Linking and retaining the diacritics are separate duties of the transform.
- Context · [comparison inputs](../../tables/entries/unicode-normalization.md) — Both sides of a string comparison depend on how text is prepared.

**Initial reading** · The heading points to the right record but its accent has disappeared.

**Change one input** · The revised export preserves accents along with the main-heading link.

**Documented behavior** · main link → main link, accents. All other check inputs stay fixed.

**Revised reading** · The recipient can index the supplied spelling and reach the main entry.

Trace `index-names-initial` (incomplete) → `index-names-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
