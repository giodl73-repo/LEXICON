# Does this hit answer the question?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `retrieve-the-right-record`

**For whom** · A reader moving from a search result to a citation.

Restate the intended use without the search terms. Pick the smallest unit on which the claim can be true. Open the containing record and list the properties carried by the version in hand.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit actually described | matches | Unit of the claim | — |
| Features | Features inspected | covers every item in | Features needed for this use | — |

**Where to stop** · A keyword match can suggest a place to look. It cannot move metadata from a collection to each item, or recover a feature lost in reproduction.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Indexed exception

**Does the archive permit every reader to copy its photographs?**

The top result reads copying permitted. Its thumbnail shows a handbook paragraph with a footnote mark and no footnote. The handbook contains different permissions by collection.

| Competing reading | Initially | After the change |
|---|---|---|
| The highlighted words settle the request. | unresolved | rejected |
| An exception below the search window may narrow the permission. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | handbook paragraph | handbook paragraph | pass (unchanged) |
| Features | permission | permission, footnote | fail → pass |

**Why these senses matter**

- Unit · [passage window](../../tables/entries/indexing-retrieval-unit.md) — The fragment belongs to the relevant paragraph.
- Features · [situational relevance](../../tables/entries/search-relevance.md) — The reader needs the conditions on this permission.
- Context · [permission](../../tables/entries/access-permission-authorization-entitlement.md) — The requested permission attaches to copying a particular item under the handbook’s terms.

**Initial reading** · Keep the hit as a lead. Before promising copies, read the footnote and check the status of the print.

**Change one input** · The full page supplies a footnote excluding loaned prints.

**Features inspected** · permission → permission, footnote. All other check inputs stay fixed.

**Revised reading** · The page answers the question in the negative. A search hit can become more useful while weakening the original claim.

Trace `indexed-exception-initial` (incomplete) → `indexed-exception-revised` (complete).

## Borrowed date

**Was this photograph made in 1924?**

An envelope in a family file has 1924 handwritten on the flap. The catalog repeats that date on the photograph screen. A scan shows both the inscription and the catalog field.

| Competing reading | Initially | After the change |
|---|---|---|
| The print itself bears a maker’s mark dating the exposure to 1924. | unresolved | selected |
| An archivist carried a filing date down to the item. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | envelope | print | fail → pass |
| Features | inscription, field source | inscription, field source | pass (unchanged) |

**Why these senses matter**

- Unit · [description target](../../tables/entries/metadata-scope.md) — The date belongs to the marked object.
- Features · [significant property](../../tables/entries/preservation-surrogate.md) — Visible lettering and its catalog origin let us trace the date.

**Initial reading** · The envelope date supports filing history. Look for an item-specific statement that dates the exposure.

**Change one input** · A second scan reveals a maker stamp on the back of the print reading exposed in 1924.

**Unit actually described** · envelope → print. All other check inputs stay fixed.

**Revised reading** · The stamp supplies just such a statement. Cite the print as evidence for exposure, leaving the date of printing open.

Trace `borrowed-date-initial` (incomplete) → `borrowed-date-revised` (complete).

## Blank code

**Can a blank in the older release be counted as zero visits?**

The downloadable field guide defines zero and a missing code. Its cover is cropped. A later release reuses the column name.

| Competing reading | Initially | After the change |
|---|---|---|
| This guide supplies the earlier coding rule. | unresolved | selected |
| The releases used different encodings for an unasked question. | retained-option | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | **unknown** | release two | unresolved → pass |
| Features | zero, missing | zero, missing | pass (unchanged) |

**Why these senses matter**

- Unit · [version citation](../../tables/entries/document-revision-lineage.md) — The citation must resolve to the data release in use.
- Features · [missing value convention](../../tables/entries/dataset-documentation.md) — Both categories are needed to interpret an apparent absence.
- Context · [field](../../tables/entries/information-data-signal-noise.md) — A column name locates a field. Its codebook determines how to interpret the stored values.

**Initial reading** · Retrieve the release-specific guide before recoding. A familiar column label leaves the convention unresolved.

**Change one input** · The repository pairs the guide with release two and gives its uncropped title page. It states that blanks mean unasked.

**Unit actually described** · **unknown** → release two. All other check inputs stay fixed.

**Revised reading** · Preserve unasked as missing. A count of people reporting no visits must exclude these rows or discuss their treatment explicitly.

Trace `blank-code-initial` (incomplete) → `blank-code-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
