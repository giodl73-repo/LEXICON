# How far back does this form or construction go?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-a-language-change`

**For whom** · A reader weighing a proposed account of how a usage came about.

Describe exactly what would count as the usage. Align the sample with the language community and period in the claim. Separate a plausible mechanism from a dated observation and test which of the two the claim requires.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Comparison | Unit in the evidence | matches | Unit of the claim | — |
| Record | Evidence in the record | covers every item in | Support needed at this level of precision | — |

**Where to stop** · An early example gives an upper bound on the date of first use. A plausible pattern or even a shift in measured frequency cannot identify an inventor.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do these references independently attest the phrase at the meeting?](#independent-citations)

## French clause sample

**Can the survey compare the rates of subject expression in these centuries?**

A student has two samples of finite main clauses from comparable narrative texts. The older sample counts only subjects before the verb. The newer one records both positions.

| Competing reading | Initially | After the change |
|---|---|---|
| The samples permit a comparison of overt subjects. | rejected | selected |
| The older coding conflates some inversion with omission. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | finite main clauses | finite main clauses | pass (unchanged) |
| Record | preverbal only | preverbal, postverbal | fail → pass |

**Why these senses matter**

- Comparison · [finite clause sample](../../tables/entries/french-subject-expression.md) — Both samples use the same clause boundary.
- Record · [subject realization](../../tables/entries/french-subject-expression.md) — Counting any expressed subject requires a search on both sides of the verb.
- Context · [implicit argument](../../tables/entries/argument-structure.md) — An understood participant can be present in the interpretation without a separate overt expression.

**Initial reading** · Recode the earlier sample before comparing rates.

**Change one input** · The student reads the earlier clauses through their ends and codes subjects in either position.

**Evidence in the record** · preverbal only → preverbal, postverbal. All other check inputs stay fixed.

**Revised reading** · A rate comparison is now meaningful within these two samples.

Trace `french-clause-sample-initial` (incomplete) → `french-clause-sample-revised` (complete).

## Linux short name

**Can the glossary illustrate a shortening with a conventional ending?**

The glossary pairs distribution and distro in an operating system article. It marks the retained fragment and gives ammo as a parallel shortened form.

| Competing reading | Initially | After the change |
|---|---|---|
| The example illustrates clipping with an added ending. | selected | rejected |
| The displayed example stops at the unaltered initial letters. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | fragment plus o | fragment plus o | pass → fail |
| Record | full form, parallel shortening | full form, parallel shortening | pass (unchanged) |

**Why these senses matter**

- Comparison · [retained fragment](../../tables/entries/expressive-clipping.md) — The final vowel is extra relative to the chosen fragment distr.
- Record · [analogous shortening](../../tables/entries/expressive-clipping.md) — The full form and comparison motivate the descriptive analysis.
- Context · [word formation process](../../tables/entries/morpheme-inflection-derivation-compounding-word-formation.md) — A formation process can combine more than one change to an expression.

**Initial reading** · The glossary can use this as an example of the shape without claiming a particular origin.

**Change one input** · A copy editor changes the example on the card to dist, preserving the source term and comparison note.

**Unit in the evidence** · fragment plus o → unchanged initial letters. All other check inputs stay fixed.

**Revised reading** · The replacement shows simple truncation and no longer illustrates the added vowel.

Trace `linux-short-name-initial` (complete) → `linux-short-name-revised` (incomplete).

## Morale caption

**Does the early cartoon document the wording about beatings?**

The exhibit lists a dated 1961 cartoon and a later published item with a verified date. Its label asks only for a witness to the beatings wording, ignoring punctuation.

| Competing reading | Initially | After the change |
|---|---|---|
| The selected witness has the requested words. | rejected | selected |
| It documents the related joke about loss of liberty. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | liberty variant | beatings variant | fail → pass |
| Record | date, publication | date, publication | pass (unchanged) |

**Why these senses matter**

- Comparison · [verbatim criterion](../../tables/entries/saying-attestation.md) — The cartoon names a different penalty.
- Record · [dated instance](../../tables/entries/saying-attestation.md) — Both candidates have dated publication records.
- Context · [quotation verification](../../tables/entries/reported-speech.md) — Checking a quotation includes comparing the wording against the actual text.

**Initial reading** · Cite the cartoon as a relative of the saying.

**Change one input** · The selected line is changed to the 1989 item in the same chronology, with its date and source already verified.

**Unit in the evidence** · liberty variant → beatings variant. All other check inputs stay fixed.

**Revised reading** · This item supports the wording by that date. It cannot identify the first speaker.

Trace `morale-caption-initial` (incomplete) → `morale-caption-revised` (complete).

## Independent citations

**Do these references independently attest the phrase at the meeting?**

Two reports describe the same meeting. Both are dated to that week and give the words in full. A production note says one paper reprinted the other’s dispatch.

| Competing reading | Initially | After the change |
|---|---|---|
| The two contemporary accounts are independent. | rejected | selected |
| The second repeats the first. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | shared dispatch | separate reporting | fail → pass |
| Record | dated reports, words in full | dated reports, words in full | pass (unchanged) |

**Why these senses matter**

- Comparison · [source dependency](../../tables/entries/historical-corroboration.md) — A reprint gives only one reporting chain.
- Record · [contemporary record](../../tables/entries/historical-source-role.md) — Both items preserve the relevant words and dates.
- Context · [attribution chain](../../tables/entries/saying-attestation.md) — A quotation can travel through several publications from one report of an event.

**Initial reading** · The dispatch supplies one line of testimony.

**Change one input** · The production note was for a neighboring story. The reporters’ separate notebooks document their own attendance and transcriptions.

**Unit in the evidence** · shared dispatch → separate reporting. All other check inputs stay fixed.

**Revised reading** · Treat the two as separate witnesses, while allowing the possibility of a shared mishearing.

Trace `independent-citations-initial` (incomplete) → `independent-citations-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
