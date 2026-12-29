# Could this person have known what the document says?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-the-letter`

**For whom** · A seminar reader comparing two accounts in a story told through documents.

Identify the person making the statement. Trace access to the claimed information through writing, delivery, copying or direct observation. Require every link needed at that point in the story.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Voice | Source of the statement | matches | Source named by the reading | — |
| Links | Documented access | covers every item in | Links needed at this point | — |

**Where to stop** · Access makes a report possible. Veracity, intention and historical existence remain separate questions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the file support a claim about the manager's reasoning at the time?](#late-reason)

## Unopened post

**Could Ada's Tuesday note answer the warning in the packet?**

The novel prints a warning before Ada's Tuesday note. A postmark shows dispatch on Monday. A delivery page is missing. The proposed reading needs receipt before the note.

| Competing reading | Initially | After the change |
|---|---|---|
| The surviving account establishes that Ada could reply. | rejected | selected |
| The packet's arrival is still undocumented. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Voice | Ada | Ada | pass (unchanged) |
| Links | dispatch | dispatch, early receipt | fail → pass |

**Why these senses matter**

- Voice · [fictional writer](../../tables/entries/epistolary-time.md) — The timing question belongs to the writer of the reply.
- Links · [letter delivery](../../tables/entries/epistolary-time.md) — The postmark records only the start of the transmission.
- Context · [story chronology](../../tables/entries/narrative-time.md) — A story can present events in an order different from their occurrence.

**Initial reading** · The printed order suggests a connection. The delivery link is missing.

**Change one input** · An inserted receipt signed by Ada records the packet's contents and an arrival before she wrote.

**Documented access** · dispatch → dispatch, early receipt. All other check inputs stay fixed.

**Revised reading** · The timing now permits a reply. It cannot prove she had the warning in mind.

Trace `unopened-post-initial` (incomplete) → `unopened-post-revised` (complete).

## Trunk claim

**Does the opening editor claim a continuous path from trunk to printer?**

The opening editor describes finding a notebook, copying it and delivering the copy. The volume also includes a fictional printer's note.

| Competing reading | Initially | After the change |
|---|---|---|
| The editor claims all three steps. | selected | rejected |
| Another voice makes the custody claim. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Voice | opening editor | opening editor | pass → fail |
| Links | finding, copying, delivery | finding, copying, delivery | pass (unchanged) |

**Why these senses matter**

- Voice · [finder voice](../../tables/entries/found-manuscript.md) — The question is about a claim made by one particular voice.
- Links · [editorial chain](../../tables/entries/found-manuscript.md) — A break would leave the editorial account incomplete.
- Context · [authorial persona](../../tables/entries/implied-author.md) — A speaking persona can be part of the fiction.

**Initial reading** · The sequence belongs to the editor's account. It remains a story about a source.

**Change one input** · An untrimmed heading assigns the whole passage to the fictional printer.

**Source of the statement** · opening editor → fictional printer. All other check inputs stay fixed.

**Revised reading** · The steps are present. The printer now claims them.

Trace `trunk-claim-initial` (complete) → `trunk-claim-revised` (incomplete).

## Roof report

**Does Len's letter add a second eyewitness to the departure?**

A first witness saw the coach leave. A separate letter signed by Len mentions the coach, but gives no place from which he watched.

| Competing reading | Initially | After the change |
|---|---|---|
| The second letter adds an eyewitness. | rejected | selected |
| The second signature alone leaves the source unclear. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Voice | Len | Len | pass (unchanged) |
| Links | departure | departure, own view | fail → pass |

**Why these senses matter**

- Voice · [correspondent identity](../../tables/entries/multiple-correspondents.md) — The letter must be attributable to a writer distinct from the first.
- Links · [witness position](../../tables/entries/multiple-correspondents.md) — The event must be linked to the writer's own position.
- Context · [transmission chain](../../tables/entries/testimony-dependence.md) — A report can travel through several people while retaining one origin.

**Initial reading** · The signature separates the accounts. It supplies no vantage point.

**Change one input** · An omitted sentence puts Len at the south window watching the departing coach himself.

**Documented access** · departure → departure, own view. All other check inputs stay fixed.

**Revised reading** · The narrative now gives Len a separate view. The two accounts can still disagree.

Trace `roof-report-initial` (incomplete) → `roof-report-revised` (complete).

## Late reason

**Does the file support a claim about the manager's reasoning at the time?**

A later biography attributes a delay to a shortage. The decision date is known. The historian wants the manager's own account and evidence that the manager had a shortage report before deciding.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports a contemporaneous rationale by the manager. | rejected | rejected |
| There is only a retrospective basis for the attribution. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Voice | biographer | manager | fail → pass |
| Links | decision date | decision date, early report | fail (unchanged) |

**Why these senses matter**

- Voice · [credibility](../../tables/entries/trust-credibility-reputation-legitimacy-reliance.md) — An attributed reconstruction has a different basis from the decision maker's own words.
- Links · [rationale](../../tables/entries/motive-desire-intention-rationale.md) — A reason offered later may draw on information unavailable at the time.
- Context · [letter inscription](../../tables/entries/epistolary-time.md) — Time of writing limits the information a writer could have used.

**Initial reading** · The attribution and date of access both need support.

**Change one input** · A signed memo places the same reason in the manager's own account. It was written after the decision.

**Source of the statement** · biographer → manager. All other check inputs stay fixed.

**Revised reading** · The manager did offer that explanation. The record still lacks an early report showing it was available when the choice was made.

Trace `late-reason-initial` (incomplete) → `late-reason-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
