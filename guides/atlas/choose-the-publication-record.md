# Which record should a reader rely on for this claim?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-the-publication-record`

**For whom** · A bibliographer sorting out a paper with several dates, versions and notices.

Choose the event that answers the question, then verify that its record applies to the requested article, passage or version. Carry uncertainty forward if either link is missing.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Event | Documented event or state | matches | Event or state requested | — |
| Object | Object linked to the record | matches | Object under discussion | — |

**Where to stop** · A date or version label does not certify a scientific conclusion. Inspect the claim itself against any linked corrections.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Deposited table

**Can the archive label this scan as the version of record?**

The repository identifies the article through a publisher link. The deposit note calls the scan an accepted manuscript.

| Competing reading | Initially | After the change |
|---|---|---|
| The deposit is the formally published version. | rejected | selected |
| The deposit represents an earlier stage. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | accepted manuscript | version of record | fail → pass |
| Object | article seven | article seven | pass (unchanged) |

**Why these senses matter**

- Event · [version of record](../../tables/entries/article-version.md) — The venue distinguishes acceptance from its published record.
- Object · [article version link](../../tables/entries/article-version.md) — The publisher link identifies the right article independently of its version.
- Context · [release designation](../../tables/entries/data-version-citation.md) — A release designation names which issue of an object the reader can recover.

**Initial reading** · The link establishes the article, while the label identifies an earlier text.

**Change one input** · The librarian replaces the deposit with the publisher-designated published copy of the same article.

**Documented event or state** · accepted manuscript → version of record. All other check inputs stay fixed.

**Revised reading** · The replacement supports the requested version label.

Trace `deposited-table-initial` (incomplete) → `deposited-table-revised` (complete).

## Numbered fix

**Does this notice replace the reported value in table four?**

The notice gives a corrected value for item four. The page identifying the item as a table or figure is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The new value applies to table four. | unresolved | rejected |
| The correction belongs elsewhere. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | correction | correction | pass (unchanged) |
| Object | **unknown** | table four | unresolved → fail |

**Why these senses matter**

- Event · [notice kind](../../tables/entries/publication-notice.md) — The notice gives a replacement value for the identified error.
- Object · [affected passage](../../tables/entries/publication-notice.md) — The number alone could identify more than one object.
- Context · [provenance](../../tables/entries/claim-evidence.md) — Provenance includes the link from a correction back to its target.

**Initial reading** · The action is clear and the target is open.

**Change one input** · The publisher supplies the complete notice naming the fourth figure.

**Object linked to the record** · **unknown** → figure four. All other check inputs stay fixed.

**Revised reading** · Leave the table unchanged on this evidence.

Trace `numbered-fix-initial` (incomplete) → `numbered-fix-revised` (incomplete).

## Year end review

**Does the December date establish online publication before year end?**

A reviewer needs the first online date of the formal article. The registry records a December deposit for that article. No online publication field is visible.

| Competing reading | Initially | After the change |
|---|---|---|
| The supplied December date establishes eligibility. | rejected | selected |
| This date identifies another event. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | metadata deposit | online publication | fail → pass |
| Object | formal article | formal article | pass (unchanged) |

**Why these senses matter**

- Event · [online publication](../../tables/entries/publication-date.md) — The field records when the registry received the metadata.
- Object · [review date rule](../../tables/entries/publication-date.md) — The review date rule applies to the formal article, so the date must belong to that version.
- Context · [ingest timestamp](../../tables/entries/timestamp-semantics.md) — An ingest time says when the recipient processed information.

**Initial reading** · The deposit alone cannot establish the release date.

**Change one input** · The journal supplies a December first-online timestamp for the same formal article.

**Documented event or state** · metadata deposit → online publication. All other check inputs stay fixed.

**Revised reading** · The date now satisfies the review’s chosen event and cutoff.

Trace `year-end-review-initial` (incomplete) → `year-end-review-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
