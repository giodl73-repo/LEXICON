# Whose words are these at the front of the book?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-title-leaf`

**For whom** · A cataloger preparing a note for a particular edition.

Distinguish the role indicated by the words from a name printed near them. Tie the claim to the exact edition and the records needed to establish that role. Allow a different hand in later printings.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Role | Role established in the source | matches | Role claimed | — |
| Record | Evidence for this edition | covers every item in | Evidence required for attribution | — |

**Where to stop** · A name can identify a role in the book while leaving the person's legal identity, motives or endorsement uncertain.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the program name the household as this year's feast host?](#feast-host)

## Traveler heading

**Can this edition credit the opening words to the traveler?**

The chapter begins with a separate statement signed by a traveler. The source comparison calls for a matching edition and a dated notebook. Only the edition is available.

| Competing reading | Initially | After the change |
|---|---|---|
| The attribution has supporting evidence outside the novel. | rejected | selected |
| Only the internal credit is established. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | quoted speaker | quoted speaker | pass (unchanged) |
| Record | edition | edition, notebook | fail → pass |

**Why these senses matter**

- Role · [epigraph voice](../../tables/entries/literary-epigraph.md) — The edition presents the traveler in the role of quoted speaker.
- Record · [epigraph source](../../tables/entries/literary-epigraph.md) — The notebook would provide a separate textual witness.
- Context · [source access](../../tables/entries/intertextuality.md) — Access to a source is relevant to attribution but cannot prove a writer used it.

**Initial reading** · The signature supplies a proposed source without a second witness.

**Change one input** · A dated notebook by the traveler contains the wording before publication.

**Evidence for this edition** · edition → edition, notebook. All other check inputs stay fixed.

**Revised reading** · The notebook supports the credit. The novelist's reason for using the words remains open.

Trace `traveler-heading-initial` (incomplete) → `traveler-heading-revised` (complete).

## Guild letter

**Was the harbor guild a funder of this edition?**

An account names the guild as a contributor. A linked invoice and payment identify the printing. The dedication also addresses the guild.

| Competing reading | Initially | After the change |
|---|---|---|
| The guild financed part of this edition. | selected | rejected |
| The guild is documented as dedicatee alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | funder | funder | pass → fail |
| Record | invoice, payment | invoice, payment | pass (unchanged) |

**Why these senses matter**

- Role · [patronage claim](../../tables/entries/book-dedication.md) — The role under review is material support.
- Record · [funding record](../../tables/entries/book-dedication.md) — Both records tie funds to the edition.
- Context · [commissioning purpose](../../tables/entries/art-commission.md) — A commission can specify who initiated a work independently of later praise.

**Initial reading** · The account and payment support a contribution to this printing.

**Change one input** · The corrected account key puts the guild in the dedication column. The invoice and payment name the printer's society as payer.

**Role established in the source** · funder → dedicatee. All other check inputs stay fixed.

**Revised reading** · The records still document funding of the edition. They no longer identify the guild as funder.

Trace `guild-letter-initial` (complete) → `guild-letter-revised` (incomplete).

## Shared north

**Can the catalog record joint use of North for this book?**

The printing carries the byline North. An archive identifies North as a shared pen name. Its partnership agreement is dated, but the book list is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The partners are linked to this particular book. | rejected | selected |
| The archive establishes only joint use of the name. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | shared pen name | shared pen name | pass (unchanged) |
| Record | agreement | agreement, book list | fail → pass |

**Why these senses matter**

- Role · [pen name role](../../tables/entries/literary-pseudonym.md) — The agreement attributes the public identity to two collaborators.
- Record · [author link](../../tables/entries/literary-pseudonym.md) — The list must connect this title to the period of joint work.
- Context · [alias](../../tables/entries/identity-naming-classification-versioning.md) — An alias record can link names while leaving authorship open.

**Initial reading** · The byline and agreement leave a gap at the title level.

**Change one input** · The agreement's appendix names this edition as a joint work.

**Evidence for this edition** · agreement → agreement, book list. All other check inputs stay fixed.

**Revised reading** · The title now has support for joint attribution. The division of labor remains unknown.

Trace `shared-north-initial` (incomplete) → `shared-north-revised` (complete).

## Feast host

**Can the program name the household as this year's feast host?**

An old program calls the household an honored guest. The current program is missing. Local custom asks the host to issue a dated invitation, which the archive also lacks.

| Competing reading | Initially | After the change |
|---|---|---|
| The household is documented as this year's host. | rejected | rejected |
| The present host cannot be confirmed from this record. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | guest | host | fail → pass |
| Record | old program | current program, invitation | fail (unchanged) |

**Why these senses matter**

- Role · [cultural practice](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — An honored place in this practice differs from organizing the event.
- Record · [custom](../../tables/entries/norm-convention-custom-practice-tradition.md) — The local practice gives the invitation evidential weight for a particular year.
- Context · [dedicatee](../../tables/entries/book-dedication.md) — A named recipient is easy to confuse with the person making an offering.

**Initial reading** · The old guest label and missing current records both weaken the claim.

**Change one input** · A correction to the old program names the household as host that year.

**Role established in the source** · guest → host. All other check inputs stay fixed.

**Revised reading** · Hosting in the earlier year is now supported. The present year remains undocumented.

Trace `feast-host-initial` (incomplete) → `feast-host-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
