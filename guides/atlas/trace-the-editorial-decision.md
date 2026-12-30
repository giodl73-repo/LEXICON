# What did the journal actually decide?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-the-editorial-decision`

**For whom** · An author reconciling reports, notices and a submission history.

Identify the act the claim concerns. Match the issuer or comparison unit, then look for the documentary conditions that give the act that meaning. Read every notice against the version it names.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Authority | Source or unit documented | matches | Source or unit needed | — |
| Record | Details established | covers every item in | Details needed for this reading | — |

**Where to stop** · A decision record shows what the venue did. It cannot alone settle the merit of the research or the intent of a reviewer.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the school board remove the book?](#textbook-ballot)

## Two green reports

**Does the note saying accept close this round?**

At this journal the handling editor issues decisions. A note on version two says accept with no further changes. It is signed by the second referee.

| Competing reading | Initially | After the change |
|---|---|---|
| The note records final acceptance by the venue. | rejected | selected |
| The note is advice about the submission. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | referee | handling editor | fail → pass |
| Record | version two, no conditions | version two, no conditions | pass (unchanged) |

**Why these senses matter**

- Authority · [editorial disposition](../../tables/entries/referee-recommendation.md) — This venue reserves the disposition to the editor.
- Record · [revision condition](../../tables/entries/referee-recommendation.md) — An unqualified acceptance must refer to this version with no required changes.
- Context · [recommendation stage](../../tables/entries/reserved-decisions.md) — A recommendation can precede a distinct approval step.

**Initial reading** · The wording is favorable, but a referee cannot close this round.

**Change one input** · The signed decision letter from the handling editor gives the same unconditional wording for version two.

**Source or unit documented** · referee → handling editor. All other check inputs stay fixed.

**Revised reading** · The venue has now accepted this version.

Trace `two-green-reports-initial` (incomplete) → `two-green-reports-revised` (complete).

## Panel replay

**Do these two reports measure independent review of the same paper?**

Two panels read the same manuscript file under the same rubric. The chair cannot yet tell whether the second saw the first panel’s scores.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair can illustrate independent review variation. | unresolved | rejected |
| The second review depended on the earlier decision. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | same manuscript | same manuscript | pass (unchanged) |
| Record | **unknown** | separate panels, hidden scores | unresolved → fail |

**Why these senses matter**

- Authority · [repeat submission unit](../../tables/entries/review-variability.md) — A revised paper would change the object of comparison.
- Record · [panel independence](../../tables/entries/review-variability.md) — Separate membership is insufficient if a prior score anchors the second panel.
- Context · [paired ratings](../../tables/entries/interrater-agreement.md) — Paired ratings compare outcomes for the same item.

**Initial reading** · The object matches. Information sharing remains unresolved.

**Change one input** · Minutes show the second panel discussed the first panel’s score before voting.

**Details established** · **unknown** → separate panels. All other check inputs stay fixed.

**Revised reading** · Treat the pair as deliberation in stages, with possible dependence.

Trace `panel-replay-initial` (incomplete) → `panel-replay-revised` (incomplete).

## Portal reversal

**Has the editor confirmed that the later rejection governs?**

The two messages name revision three. The office confirms that the later notice came from its own system. Staff have yet to identify which message was sent in error.

| Competing reading | Initially | After the change |
|---|---|---|
| The later rejection supersedes the acceptance. | rejected | selected |
| The office has yet to resolve the conflict. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | editorial office | editorial office | pass (unchanged) |
| Record | revision three | revision three, explicit correction | fail → pass |

**Why these senses matter**

- Authority · [notice issuer](../../tables/entries/conflicting-editorial-notices.md) — Only that office is authorized to settle this record.
- Record · [superseding notice](../../tables/entries/conflicting-editorial-notices.md) — The same identifier ties the records together but leaves their precedence undecided.
- Context · [version citation](../../tables/entries/document-revision-lineage.md) — The reference to a particular revision prevents confusion with the original submission.

**Initial reading** · The office has confirmed origin alone. Ask for a written determination.

**Change one input** · A signed clarification identifies the acceptance as the mistaken notice and confirms the rejection.

**Details established** · revision three → revision three, explicit correction. All other check inputs stay fixed.

**Revised reading** · Use the corrected status and consult the appeal procedure if the grounds appear mistaken.

Trace `portal-reversal-initial` (incomplete) → `portal-reversal-revised` (complete).

## Textbook ballot

**Did the school board remove the book?**

A review committee voted for removal under a local policy requiring a recorded board decision. The packet contains a signed vote and an effective date, both from the committee.

| Competing reading | Initially | After the change |
|---|---|---|
| The required decision has been made. | rejected | selected |
| The packet shows a recommendation only. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | committee | board | fail → pass |
| Record | recorded vote, effective date | recorded vote, effective date | pass (unchanged) |

**Why these senses matter**

- Authority · [review recommendation](../../tables/entries/school-materials-review.md) — The materials review step produces advice for the board.
- Record · [rule](../../tables/entries/policy-rule-constraint-decision-exception.md) — The local rule calls for a recorded vote with a date of effect.
- Context · [editorial disposition](../../tables/entries/referee-recommendation.md) — Editorial and school review both separate reports from the authority to dispose of a matter.

**Initial reading** · The committee record alone cannot establish removal.

**Change one input** · The clerk supplies the board’s own recorded vote for removal with that effective date.

**Source or unit documented** · committee → board. All other check inputs stay fixed.

**Revised reading** · The required authority and the record now agree.

Trace `textbook-ballot-initial` (incomplete) → `textbook-ballot-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
